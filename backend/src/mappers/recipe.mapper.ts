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

const difficultyToDb = {
  'Лёгкая': Difficulty.EASY,
  'Средняя': Difficulty.MEDIUM,
  'Сложная': Difficulty.HARD,
} as const;

export function toRecipeResponse(recipe: RecipeWithRelations) {
  return {
    ...recipe,
    difficulty: difficultyToApi[recipe.difficulty],
  };
}

export function toDbDifficulty(
  difficulty: keyof typeof difficultyToDb,
): Difficulty {
  return difficultyToDb[difficulty];
}