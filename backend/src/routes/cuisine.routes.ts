import { Router } from 'express';

import {
  getCuisines,
  getCuisineById,
} from '../controllers/cuisine.controller.js';

export const cuisineRouter = Router();

cuisineRouter.get('/', getCuisines);
cuisineRouter.get('/:id', getCuisineById);