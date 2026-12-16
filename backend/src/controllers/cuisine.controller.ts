import type { Request, Response } from 'express';

import * as cuisineService from '../services/cuisine.service.js';
import { parseId } from '../validators/id.validator.js';
import { AppError } from '../errors/app-error.js';

export async function getCuisines(
  _req: Request,
  res: Response,
) {
  const cuisines = await cuisineService.getCuisines();

  res.status(200).json(cuisines);
}

export async function getCuisineById(
  req: Request,
  res: Response,
) {
  const id = parseId(req.params.id);

  const cuisine = await cuisineService.getCuisineById(id);

  if (!cuisine) {
    throw new AppError(
      404,
      'NOT_FOUND',
      'Cuisine not found.',
    );
  }

  res.status(200).json(cuisine);
}