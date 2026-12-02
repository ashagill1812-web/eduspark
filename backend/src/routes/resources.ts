import { Router } from 'express';
import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';
import { HttpError } from '../middleware/errorHandler.js';
import type { CourseBadgeTone, CourseCategory, StudyResource } from '../types/eduspark.js';

interface ResourceRow {
  id: string;
  title: string;
  category: CourseCategory;
  format: StudyResource['format'];
  read_time: string;
  summary: string;
  badge_tone: CourseBadgeTone;
  bookmarked: number;
}

export function createResourcesRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';

    const rows = db
      .prepare(
        `SELECT r.*, CASE WHEN b.resource_id IS NOT NULL THEN 1 ELSE 0 END AS bookmarked
         FROM study_resources r
         LEFT JOIN resource_bookmarks b
           ON r.id = b.resource_id AND b.student_id = ?
         ORDER BY r.sort_order ASC`
      )
      .all(DEFAULT_STUDENT_ID) as unknown as ResourceRow[];

    const resources: StudyResource[] = rows
      .map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        format: row.format,
        readTime: row.read_time,
        summary: row.summary,
        badgeTone: row.badge_tone,
        bookmarked: row.bookmarked === 1,
      }))
      .filter((item) => {
        const matchesCat = !category || category === 'All' || item.category === category;
        const searchable = `${item.title} ${item.summary} ${item.format}`.toLowerCase();
        const matchesSearch = !search || searchable.includes(search);
        return matchesCat && matchesSearch;
      });

    res.json({ resources });
  });

  router.post('/:id/bookmark', (req, res, next) => {
    const resourceId = req.params.id;
    const resource = db.prepare('SELECT id FROM study_resources WHERE id = ?').get(resourceId) as
      | { id: string }
      | undefined;

    if (!resource) {
      next(new HttpError(404, 'Study resource not found'));
      return;
    }

    const existing = db
      .prepare('SELECT resource_id FROM resource_bookmarks WHERE student_id = ? AND resource_id = ?')
      .get(DEFAULT_STUDENT_ID, resourceId) as { resource_id: string } | undefined;

    if (existing) {
      db.prepare('DELETE FROM resource_bookmarks WHERE student_id = ? AND resource_id = ?').run(
        DEFAULT_STUDENT_ID,
        resourceId
      );
      res.json({ resourceId, bookmarked: false });
      return;
    }

    db.prepare('INSERT INTO resource_bookmarks (student_id, resource_id) VALUES (?, ?)').run(
      DEFAULT_STUDENT_ID,
      resourceId
    );
    res.json({ resourceId, bookmarked: true });
  });

  return router;
}
