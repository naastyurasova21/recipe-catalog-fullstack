import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  FRONTEND_URL: z.url().default('http://localhost:3000'),
  DATABASE_URL: z.url(),
});

export const env = envSchema.parse(process.env);