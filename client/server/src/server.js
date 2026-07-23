import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase, closeDatabase } from './config/database.js';

await connectDatabase();
const server = app.listen(env.port, () => console.log(`API listening on port ${env.port}`));

async function shutdown(signal) {
  console.log(`${signal} received, closing server`);
  server.close(async () => { await closeDatabase(); process.exit(0); });
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));