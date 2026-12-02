import { Router } from 'express';
import type { EduSparkDatabase } from '../db/database.js';

export function createHealthRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    const row = db.prepare('SELECT 1 AS ok').get() as { ok: number };
    res.json({
      status: 'ok',
      service: 'eduspark-backend',
      database: row?.ok === 1 ? 'connected' : 'error',
      timestamp: new Date().toISOString(),
    });
  });

  return router;
}
