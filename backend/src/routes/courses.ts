import { Router } from 'express';
import type { EduSparkDatabase } from '../db/database.js';
import { HttpError } from '../middleware/errorHandler.js';
import type { Course, CourseBadgeTone, CourseCategory } from '../types/eduspark.js';

interface CourseRow {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  badge_tone: CourseBadgeTone;
  rating: number;
  level: Course['level'];
  duration: string;
  lessons_count: number;
  description: string;
  image_url: string;
  image_alt: string;
  syllabus_json: string;
}

function mapCourseRow(row: CourseRow): Course {
  return {
    id: row.id,
    title: row.title,
    instructor: row.instructor,
    category: row.category,
    badgeTone: row.badge_tone,
    rating: row.rating,
    level: row.level,
    duration: row.duration,
    lessonsCount: row.lessons_count,
    description: row.description,
    imageUrl: row.image_url,
    imageAlt: row.image_alt,
    syllabus: JSON.parse(row.syllabus_json) as string[],
  };
}

export function createCoursesRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const level = typeof req.query.level === 'string' ? req.query.level.trim() : '';
    const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';

    const rows = db
      .prepare('SELECT * FROM courses ORDER BY sort_order ASC')
      .all() as unknown as CourseRow[];

    const courses = rows.map(mapCourseRow).filter((course) => {
      const matchesCategory = !category || category === 'All' || course.category === category;
      const matchesLevel = !level || level === 'All' || course.level === level;
      const searchable = `${course.title} ${course.instructor} ${course.category} ${course.level}`.toLowerCase();
      const matchesSearch = !search || searchable.includes(search);
      return matchesCategory && matchesLevel && matchesSearch;
    });

    res.json({ courses });
  });

  router.get('/:id', (req, res, next) => {
    const row = db
      .prepare('SELECT * FROM courses WHERE id = ?')
      .get(req.params.id) as unknown as CourseRow | undefined;

    if (!row) {
      next(new HttpError(404, 'Course not found'));
      return;
    }

    res.json({ course: mapCourseRow(row) });
  });

  return router;
}
