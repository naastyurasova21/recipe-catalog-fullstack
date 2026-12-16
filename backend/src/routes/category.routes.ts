import { Router } from 'express';

import {
  getCategories,
  getCategoryById,
} from '../controllers/category.controller.js';

export const categoryRouter = Router();

categoryRouter.get('/', getCategories);
categoryRouter.get('/:id', getCategoryById);