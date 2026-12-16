import { prisma } from '../config/prisma.js';

export async function getCuisines() {
  return prisma.cuisine.findMany({
    orderBy: {
      id: 'asc',
    },
  });
}

export async function getCuisineById(id: number) {
  return prisma.cuisine.findUnique({
    where: { id },
  });
}