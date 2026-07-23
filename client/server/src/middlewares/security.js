import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

export const securityMiddleware = [
  helmet(),
  cors({ origin: env.clientOrigin.split(',').map((origin) => origin.trim()), methods: ['GET', 'POST', 'PATCH', 'DELETE'], credentials: true }),
  compression(),
  morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'),
];

export const apiRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false });
export const uploadRateLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false });