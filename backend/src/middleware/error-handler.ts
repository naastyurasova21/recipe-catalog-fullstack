import type {
  Request,
  Response,
  NextFunction,
} from 'express';

import { ZodError } from 'zod';
import { AppError } from '../errors/app-error.js';
import { Prisma } from '../generated/prisma/client.js';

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

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      res.status(409).json({
        error: {
          code: 'CONFLICT',
          message: 'A record with this unique value already exists.',
        },
      });

      return;
    }

    if (error.code === 'P2025') {
      res.status(404).json({
        error: {
          code: 'NOT_FOUND',
          message: 'Record not found.',
        },
      });

      return;
    }

    if (error.code === 'P2003') {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Referenced record does not exist.',
        },
      });

      return;
    }
  }

  console.error('Unexpected error:', error);

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error.',
    },
  });
}