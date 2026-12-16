import { prisma } from '../config/prisma.js';
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../validators/category.validator.js';

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { id: 'asc' },
  });
}

export async function getCategoryById(id: number) {
  return prisma.category.findUnique({
    where: { id },
  });
}

export async function createCategory(data: CreateCategoryInput) {
  return prisma.category.create({
    data,
  });
}

export async function updateCategory(
  id: number,
  data: UpdateCategoryInput,
) {
  return prisma.category.update({
    where: { id },
    data,
  });
}