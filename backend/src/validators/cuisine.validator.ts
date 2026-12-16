import { z } from 'zod';

import { nonEmptyString } from './common.validator.js';

export const createCuisineSchema = z.strictObject({
  name: nonEmptyString,
  description: nonEmptyString,
});

export const updateCuisineSchema = createCuisineSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'At least one field must be provided.',
    },
  );

export type CreateCuisineInput = z.infer<
  typeof createCuisineSchema
>;

export type UpdateCuisineInput = z.infer<
  typeof updateCuisineSchema
>;