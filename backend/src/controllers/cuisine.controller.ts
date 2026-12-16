import type { Request, Response } from 'express';

import * as cuisineService from '../services/cuisine.service.js';
import { parseId } from '../validators/id.validator.js';
import { AppError } from '../errors/app-error.js';

import {
  createCuisineSchema,
  updateCuisineSchema,
} from '../validators/cuisine.validator.js';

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

export async function createCuisine(
  req: Request,
  res: Response,
) {
  const data = createCuisineSchema.parse(req.body);

  const cuisine = await cuisineService.createCuisine(data);

  res.status(201).json(cuisine);
}

export async function updateCuisine(
  req: Request,
  res: Response,
) {
  const id = parseId(req.params.id);
  const data = updateCuisineSchema.parse(req.body);

  const cuisine = await cuisineService.updateCuisine(id, data);

  res.status(200).json(cuisine);
}