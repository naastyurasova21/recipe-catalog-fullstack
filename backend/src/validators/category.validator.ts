import { z } from 'zod';

import { nonEmptyString } from './common.validator.js';

export const createCategorySchema = z.strictObject({
  name: nonEmptyString,
  description: nonEmptyString,
});

export const updateCategorySchema = createCategorySchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'At least one field must be provided.',
    },
  );

export type CreateCategoryInput = z.infer<
  typeof createCategorySchema
>;

export type UpdateCategoryInput = z.infer<
  typeof updateCategorySchema
>;