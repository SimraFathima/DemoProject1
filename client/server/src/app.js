import express from 'express';
import { securityMiddleware, apiRateLimit } from './middlewares/security.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';
import routes from './routes/index.js';

const app = express();
app.disable('x-powered-by');
app.use(securityMiddleware);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '1mb' }));
app.get('/health', (_request, response) => response.json({ success: true, data: { status: 'ok', timestamp: new Date().toISOString() } }));
app.use('/api/v1', apiRateLimit, routes);
app.use(notFound);
app.use(errorHandler);
export default app;