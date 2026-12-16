import type { Request, Response } from 'express';

import * as categoryService from '../services/category.service.js';
import { parseId } from '../validators/id.validator.js';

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

  if (id === null) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'ID must be a positive integer.',
      },
    });

    return;
  }

  const category = await categoryService.getCategoryById(id);

  if (!category) {
    res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Category not found.',
      },
    });

    return;
  }

  res.status(200).json(category);
}