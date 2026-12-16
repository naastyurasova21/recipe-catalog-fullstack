import { prisma } from '../config/prisma.js';
import { toDbDifficulty } from '../mappers/recipe.mapper.js';
import type {
  CreateRecipeInput,
  UpdateRecipeInput,
} from '../validators/recipe.validator.js';

export async function getRecipes() {
  return prisma.recipe.findMany({
    include: {
      cuisine: true,
      category: true,
    },
    orderBy: { id: 'asc' },
  });
}

export async function getRecipeById(id: number) {
  return prisma.recipe.findUnique({
    where: { id },
    include: {
      cuisine: true,
      category: true,
    },
  });
}

export async function createRecipe(data: CreateRecipeInput) {
  return prisma.recipe.create({
    data: {
      ...data,
      difficulty: toDbDifficulty(data.difficulty),
    },
    include: {
      cuisine: true,
      category: true,
    },
  });
}

export async function updateRecipe(
  id: number,
  data: UpdateRecipeInput,
) {
  const { difficulty, ...fields } = data;

  return prisma.recipe.update({
    where: { id },
    data: {
      ...fields,
      ...(difficulty !== undefined
        ? { difficulty: toDbDifficulty(difficulty) }
        : {}),
    },
    include: {
      cuisine: true,
      category: true,
    },
  });
}