import { prisma } from '../config/prisma.js';

import type {
  CreateCuisineInput,
  UpdateCuisineInput,
} from '../validators/cuisine.validator.js';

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

export async function createCuisine(
  data: CreateCuisineInput,
) {
  return prisma.cuisine.create({
    data,
  });
}

export async function updateCuisine(
  id: number,
  data: UpdateCuisineInput,
) {
  return prisma.cuisine.update({
    where: { id },
    data,
  });
}