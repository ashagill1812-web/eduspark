import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '../..');

export interface EnvConfig {
  port: number;
  corsOrigin: string;
  dbPath: string;
  geminiApiKey: string | undefined;
}

export function getEnv(): EnvConfig {
  const portRaw = Number(process.env.PORT ?? 4000);
  const port = Number.isFinite(portRaw) && portRaw > 0 ? portRaw : 4000;
  const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:5173';
  const rawDbPath = process.env.DB_PATH ?? './data/eduspark.db';
  const dbPath =
    rawDbPath === ':memory:'
      ? ':memory:'
      : path.isAbsolute(rawDbPath)
        ? rawDbPath
        : path.resolve(backendRoot, rawDbPath);

  return {
    port,
    corsOrigin,
    dbPath,
    geminiApiKey: process.env.GEMINI_API_KEY?.trim() || undefined,
  };
}
