import express from 'express';
import cors from 'cors';

import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

import { cuisineRouter } from './routes/cuisine.routes.js';
import { categoryRouter } from './routes/category.routes.js';
import { recipeRouter } from './routes/recipe.routes.js';

import { AppError } from './errors/app-error.js';
import { errorHandler } from './middleware/error-handler.js';

export const app = express();

app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: 'ok',
      database: 'connected',
    });
  } catch (error) {
    console.error('Database health check failed:', error);

    res.status(503).json({
      status: 'error',
      database: 'disconnected',
    });
  }
});

app.use('/api/cuisines', cuisineRouter);
app.use('/api/categories', categoryRouter);
app.use('/api/recipes', recipeRouter);

app.use((_req, _res, next) => {
  next(
    new AppError(
      404,
      'NOT_FOUND',
      'Route not found.',
    ),
  );
});

app.use(errorHandler);