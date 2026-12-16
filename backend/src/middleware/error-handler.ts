import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import { ZodError } from 'zod';
import { AppError } from '../errors/app-error.js';

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      error: {
        code: error.code,
        message: error.message,
      },
    });

    return;
  }

  if (error instanceof ZodError) {
    const message = error.issues
      .map((issue) => {
        const path = issue.path.join('.');

        return path
          ? `${path}: ${issue.message}`
          : issue.message;
      })
      .join('; ');

    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message,
      },
    });

    return;
  }

  if (
    error instanceof SyntaxError &&
    'type' in error &&
    error.type === 'entity.parse.failed'
  ) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid JSON body.',
      },
    });

    return;
  }

  console.error('Unexpected error:', error);

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error.',
    },
  });
}