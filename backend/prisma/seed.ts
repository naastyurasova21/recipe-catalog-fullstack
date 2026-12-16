import { z } from 'zod';

import { prisma } from '../src/config/prisma.js';
import { Difficulty } from '../src/generated/prisma/enums.js';

const recipeSchema = z.object({
  name: z.string().trim().min(1),
  image: z.url(),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  prepTimeMinutes: z.number().int().nonnegative(),
  cookTimeMinutes: z.number().int().nonnegative(),
  ingredients: z.array(z.string().trim().min(1)).min(1),
  instructions: z.array(z.string().trim().min(1)).min(1),
  cuisine: z.string().trim().min(1),
  mealType: z.array(z.string().trim().min(1)).min(1),
});

const responseSchema = z.object({
  recipes: z.array(recipeSchema).min(1),
});

const difficultyMap = {
  Easy: Difficulty.EASY,
  Medium: Difficulty.MEDIUM,
  Hard: Difficulty.HARD,
};

function normalizeCuisine(cuisine: string): string {
  switch (cuisine) {
    case 'Smoothie':
      return 'International';
    case 'Cocktail':
      return 'Cuban';
    default:
      return cuisine;
  }
}

function normalizeCategory(
  category: string,
  cuisine: string,
): string {
  if (cuisine === 'Smoothie' || cuisine === 'Cocktail') {
    return 'Beverage';
  }

  return category === 'Snacks' ? 'Snack' : category;
}

async function main() {
  const existingRecipes = await prisma.recipe.count();

  if (existingRecipes > 0) {
    console.log('Database already contains recipes. Seed skipped.');
    return;
  }

  console.log('Fetching recipes from DummyJSON...');

  const response = await fetch(
    'https://dummyjson.com/recipes?limit=0',
    { signal: AbortSignal.timeout(15000) },
  );

  if (!response.ok) {
    throw new Error(`DummyJSON returned HTTP ${response.status}`);
  }

  const data = responseSchema.parse(await response.json());

  await prisma.$transaction(async (tx) => {
    for (const recipe of data.recipes) {
      const cuisineName = normalizeCuisine(recipe.cuisine);

      const categoryName = normalizeCategory(
        recipe.mealType[0],
        recipe.cuisine,
      );

      const cookingTime =
        recipe.prepTimeMinutes + recipe.cookTimeMinutes;

      if (cookingTime <= 0) {
        throw new Error(`Invalid cooking time: ${recipe.name}`);
      }

      const cuisine = await tx.cuisine.upsert({
        where: { name: cuisineName },
        update: {},
        create: {
          name: cuisineName,
          description: `Recipes from ${cuisineName} cuisine.`,
        },
      });

      const category = await tx.category.upsert({
        where: { name: categoryName },
        update: {},
        create: {
          name: categoryName,
          description: `Recipes in the ${categoryName} category.`,
        },
      });

      await tx.recipe.create({
        data: {
          name: recipe.name,
          image: recipe.image,
          difficulty: difficultyMap[recipe.difficulty],
          cookingTime,
          ingredients: recipe.ingredients,
          instructions: recipe.instructions,
          cuisineId: cuisine.id,
          categoryId: category.id,
        },
      });
    }
  }, {
    timeout: 60000,
  });

  console.log(`Successfully imported ${data.recipes.length} recipes.`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });