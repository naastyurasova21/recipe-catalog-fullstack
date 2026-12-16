import { prisma } from '../config/prisma.js';

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: {
      id: 'asc',
    },
  });
}

export async function getCategoryById(id: number) {
  return prisma.category.findUnique({
    where: { id },
  });
}