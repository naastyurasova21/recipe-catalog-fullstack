import type { Request, Response } from 'express';

import * as recipeService from '../services/recipe.service.js';
import { parseId } from '../validators/id.validator.js';
import { toRecipeResponse } from '../mappers/recipe.mapper.js';
import { AppError } from '../errors/app-error.js';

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

  const recipe = await recipeService.getRecipeById(id);

  if (!recipe) {
    throw new AppError(
      404,
      'NOT_FOUND',
      'Recipe not found.',
    );
  }

  res.status(200).json(
    toRecipeResponse(recipe),
  );
}