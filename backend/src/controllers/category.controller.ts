import type { Request, Response } from 'express';
import * as categoryService from '../services/category.service.js';
import { AppError } from '../errors/app-error.js';
import { parseId } from '../validators/id.validator.js';
import {
  createCategorySchema,
  updateCategorySchema,
} from '../validators/category.validator.js';

export async function getCategories(
  _req: Request,
  res: Response,
) {
  const categories = await categoryService.getCategories();

  res.status(200).json(categories);
}

export async function getCategoryById(
  req: Request,
  res: Response,
) {
  const id = parseId(req.params.id);
  const category = await categoryService.getCategoryById(id);

  if (!category) {
    throw new AppError(404, 'NOT_FOUND', 'Category not found.');
  }

  res.status(200).json(category);
}

export async function createCategory(
  req: Request,
  res: Response,
) {
  const data = createCategorySchema.parse(req.body);
  const category = await categoryService.createCategory(data);

  res.status(201).json(category);
}

export async function updateCategory(
  req: Request,
  res: Response,
) {
  const id = parseId(req.params.id);
  const data = updateCategorySchema.parse(req.body);

  const category = await categoryService.updateCategory(id, data);

  res.status(200).json(category);
}