import express from 'express';
import cors from 'cors';

import { env } from './config/env.js';

export const app = express();

app.use(cors({
  origin: env.FRONTEND_URL,
}));

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
  });
});