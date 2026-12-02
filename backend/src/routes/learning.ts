import { Router } from 'express';
import { z } from 'zod';
import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';
import { HttpError } from '../middleware/errorHandler.js';

interface StudentRow {
  id: string;
  name: string;
  initials: string;
  weekly_goal_completed: number;
  weekly_goal_target: number;
  study_streak_days: number;
}

interface EnrollmentRow {
  course_id: string;
  completed_lessons: number;
}

const enrollSchema = z.object({
  courseId: z.string().min(1, 'courseId is required'),
});

export function getLearningSnapshot(db: EduSparkDatabase, studentId = DEFAULT_STUDENT_ID) {
  const student = db
    .prepare('SELECT * FROM students WHERE id = ?')
    .get(studentId) as unknown as StudentRow | undefined;

  if (!student) {
    throw new HttpError(404, 'Student profile not found');
  }

  const enrollments = db
    .prepare('SELECT course_id, completed_lessons FROM enrollments WHERE student_id = ? ORDER BY enrolled_at ASC')
    .all(studentId) as unknown as EnrollmentRow[];

  const completedLessonsByCourse: Record<string, number> = {};
  const enrolledCourseIds: string[] = [];

  for (const row of enrollments) {
    enrolledCourseIds.push(row.course_id);
    completedLessonsByCourse[row.course_id] = row.completed_lessons;
  }

  return {
    student: {
      id: student.id,
      name: student.name,
      initials: student.initials,
      weeklyGoalCompleted: student.weekly_goal_completed,
      weeklyGoalTarget: student.weekly_goal_target,
      studyStreakDays: student.study_streak_days,
    },
    enrolledCourseIds,
    completedLessonsByCourse,
  };
}

export function createLearningRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (_req, res, next) => {
    try {
      res.json(getLearningSnapshot(db));
    } catch (err) {
      next(err);
    }
  });

  router.post('/enrollments', (req, res, next) => {
    try {
      const { courseId } = enrollSchema.parse(req.body);
      const course = db.prepare('SELECT id FROM courses WHERE id = ?').get(courseId) as
        | { id: string }
        | undefined;

      if (!course) {
        throw new HttpError(404, 'Course not found');
      }

      const existing = db
        .prepare('SELECT course_id FROM enrollments WHERE student_id = ? AND course_id = ?')
        .get(DEFAULT_STUDENT_ID, courseId) as { course_id: string } | undefined;

      if (!existing) {
        db.prepare(
          'INSERT INTO enrollments (student_id, course_id, completed_lessons) VALUES (?, ?, 1)'
        ).run(DEFAULT_STUDENT_ID, courseId);
      }

      res.status(existing ? 200 : 201).json(getLearningSnapshot(db));
    } catch (err) {
      next(err);
    }
  });

  router.delete('/enrollments/:courseId', (req, res, next) => {
    try {
      const { courseId } = req.params;
      db.prepare('DELETE FROM enrollments WHERE student_id = ? AND course_id = ?').run(
        DEFAULT_STUDENT_ID,
        courseId
      );
      res.json(getLearningSnapshot(db));
    } catch (err) {
      next(err);
    }
  });

  router.post('/courses/:courseId/complete-lesson', (req, res, next) => {
    try {
      const { courseId } = req.params;
      const course = db
        .prepare('SELECT id, lessons_count FROM courses WHERE id = ?')
        .get(courseId) as { id: string; lessons_count: number } | undefined;

      if (!course) {
        throw new HttpError(404, 'Course not found');
      }

      const enrollment = db
        .prepare(
          'SELECT completed_lessons FROM enrollments WHERE student_id = ? AND course_id = ?'
        )
        .get(DEFAULT_STUDENT_ID, courseId) as { completed_lessons: number } | undefined;

      if (!enrollment) {
        throw new HttpError(400, 'Student is not enrolled in this course');
      }

      if (enrollment.completed_lessons < course.lessons_count) {
        db.prepare(
          'UPDATE enrollments SET completed_lessons = completed_lessons + 1 WHERE student_id = ? AND course_id = ?'
        ).run(DEFAULT_STUDENT_ID, courseId);

        db.prepare(
          `UPDATE students
           SET weekly_goal_completed = MIN(weekly_goal_target, weekly_goal_completed + 1)
           WHERE id = ?`
        ).run(DEFAULT_STUDENT_ID);
      }

      res.json(getLearningSnapshot(db));
    } catch (err) {
      next(err);
    }
  });

  return router;
}
