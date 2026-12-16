import { z } from 'zod';

export const nonEmptyString = z.string().trim().min(1);

export const positiveInteger = z
  .number()
  .int()
  .positive()
  .max(2147483647);

export const nonEmptyStringArray = z
  .array(nonEmptyString)
  .min(1);