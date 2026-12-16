import { Router } from 'express';
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
} from '../controllers/recipe.controller.js';

export const recipeRouter = Router();

recipeRouter.get('/', getRecipes);
recipeRouter.get('/:id', getRecipeById);
recipeRouter.post('/', createRecipe);
recipeRouter.patch('/:id', updateRecipe);