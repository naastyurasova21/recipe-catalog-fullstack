import { z } from 'zod';

import {
  nonEmptyString,
  positiveInteger,
  nonEmptyStringArray,
} from './common.validator.js';

export const createRecipeSchema = z.strictObject({
  name: nonEmptyString,

  image: z.url({
    protocol: /^https?$/,
  }),

  difficulty: z.enum([
    'Лёгкая',
    'Средняя',
    'Сложная',
  ]),

  cookingTime: positiveInteger,

  ingredients: nonEmptyStringArray,
  instructions: nonEmptyStringArray,

  cuisineId: positiveInteger,
  categoryId: positiveInteger,
});

export const updateRecipeSchema = createRecipeSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: 'At least one field must be provided.',
    },
  );

export type CreateRecipeInput = z.infer<
  typeof createRecipeSchema
>;

export type UpdateRecipeInput = z.infer<
  typeof updateRecipeSchema
>;