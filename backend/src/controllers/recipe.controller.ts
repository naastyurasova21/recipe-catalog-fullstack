import type { Request, Response } from 'express';

import * as recipeService from '../services/recipe.service.js';
import { parseId } from '../validators/id.validator.js';
import { toRecipeResponse } from '../mappers/recipe.mapper.js';

export async function getRecipes(
  _req: Request,
  res: Response,
) {
  const recipes = await recipeService.getRecipes();

  res.status(200).json(
    recipes.map(toRecipeResponse),
  );
}

export async function getRecipeById(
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

  const recipe = await recipeService.getRecipeById(id);

  if (!recipe) {
    res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Recipe not found.',
      },
    });

    return;
  }

  res.status(200).json(
    toRecipeResponse(recipe),
  );
}