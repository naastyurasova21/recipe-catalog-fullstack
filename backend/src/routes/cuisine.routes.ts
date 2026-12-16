import { Router } from 'express';

import {
  getCuisines,
  getCuisineById,
  createCuisine,
  updateCuisine,
} from '../controllers/cuisine.controller.js';

export const cuisineRouter = Router();

cuisineRouter.get('/', getCuisines);
cuisineRouter.get('/:id', getCuisineById);

cuisineRouter.post('/', createCuisine);
cuisineRouter.patch('/:id', updateCuisine);