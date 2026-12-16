import { Router } from 'express';

import {
  getRecipes,
  getRecipeById,
} from '../controllers/recipe.controller.js';

export const recipeRouter = Router();

recipeRouter.get('/', getRecipes);
recipeRouter.get('/:id', getRecipeById);