import { AppError } from '../errors/app-error.js';

export function parseId(value: unknown): number {
  if (
    typeof value !== 'string' ||
    !/^[1-9]\d*$/.test(value)
  ) {
    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'ID must be a positive integer.',
    );
  }

  const id = Number(value);

  if (
    !Number.isSafeInteger(id) ||
    id > 2147483647
  ) {
    throw new AppError(
      400,
      'VALIDATION_ERROR',
      'ID must be a positive integer.',
    );
  }

  return id;
}