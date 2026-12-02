import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import type { EduSparkDatabase } from './db/database.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createAssistantRouter } from './routes/assistant.js';
import { createCoursesRouter } from './routes/courses.js';
import { createHealthRouter } from './routes/health.js';
import { createLearningRouter } from './routes/learning.js';
import { createNotificationsRouter } from './routes/notifications.js';
import { createOverviewRouter } from './routes/overview.js';
import { createQuizzesRouter } from './routes/quizzes.js';
import { createResourcesRouter } from './routes/resources.js';

export interface CreateAppOptions {
  db: EduSparkDatabase;
  corsOrigin: string;
  geminiApiKey?: string;
  disableLogging?: boolean;
}

export function createApp({
  db,
  corsOrigin,
  geminiApiKey,
  disableLogging = false,
}: CreateAppOptions): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigin.split(',').map((origin) => origin.trim()),
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));
  if (!disableLogging) {
    app.use(morgan('dev'));
  }

  app.use('/api/health', createHealthRouter(db));
  app.use('/api/overview', createOverviewRouter());
  app.use('/api/courses', createCoursesRouter(db));
  app.use('/api/learning', createLearningRouter(db));
  app.use('/api/resources', createResourcesRouter(db));
  app.use('/api/quizzes', createQuizzesRouter(db));
  app.use('/api/notifications', createNotificationsRouter(db));
  app.use('/api/assistant', createAssistantRouter(db, geminiApiKey));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
