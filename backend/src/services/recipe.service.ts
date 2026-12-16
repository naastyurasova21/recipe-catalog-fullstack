import { prisma } from '../config/prisma.js';

export async function getRecipes() {
  return prisma.recipe.findMany({
    include: {
      cuisine: true,
      category: true,
    },
    orderBy: {
      id: 'asc',
    },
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