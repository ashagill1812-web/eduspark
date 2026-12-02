import { createApp } from './app.js';
import { getEnv } from './config/env.js';
import { createDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';

const env = getEnv();
const db = createDatabase(env.dbPath);
seedDatabase(db);

const app = createApp({
  db,
  corsOrigin: env.corsOrigin,
  geminiApiKey: env.geminiApiKey,
});

const server = app.listen(env.port, () => {
  console.log(`EduSpark API running on http://localhost:${env.port}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
