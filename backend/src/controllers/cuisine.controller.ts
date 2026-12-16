import type { Request, Response } from 'express';

import * as cuisineService from '../services/cuisine.service.js';
import { parseId } from '../validators/id.validator.js';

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

  if (id === null) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'ID must be a positive integer.',
      },
    });

    return;
  }

  const cuisine = await cuisineService.getCuisineById(id);

  if (!cuisine) {
    res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Cuisine not found.',
      },
    });

    return;
  }

  res.status(200).json(cuisine);
}