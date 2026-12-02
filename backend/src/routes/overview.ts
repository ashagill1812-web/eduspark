import { Router } from 'express';
import {
  FEATURE_PILLARS,
  HERO_ILLUSTRATION_URL,
  LEARNING_STATS,
  TESTIMONIALS,
} from '../db/seed.js';

export function createOverviewRouter(): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    res.json({
      heroIllustrationUrl: HERO_ILLUSTRATION_URL,
      stats: LEARNING_STATS,
      featurePillars: FEATURE_PILLARS,
      testimonials: TESTIMONIALS,
    });
  });

  return router;
}
