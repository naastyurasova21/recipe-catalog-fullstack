import type { Prisma } from '../generated/prisma/client.js';
import { Difficulty } from '../generated/prisma/enums.js';

type RecipeWithRelations = Prisma.RecipeGetPayload<{
  include: {
    cuisine: true;
    category: true;
  };
}>;

const difficultyToApi = {
  [Difficulty.EASY]: 'Лёгкая',
  [Difficulty.MEDIUM]: 'Средняя',
  [Difficulty.HARD]: 'Сложная',
} as const;

export function toRecipeResponse(recipe: RecipeWithRelations) {
  return {
    ...recipe,
    difficulty: difficultyToApi[recipe.difficulty],
  };
}