import { Router } from 'express';
import { z } from 'zod';
import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';
import { HttpError } from '../middleware/errorHandler.js';
import type { CourseBadgeTone, CourseCategory, QuizDeck, QuizQuestion } from '../types/eduspark.js';

interface QuizRow {
  id: string;
  title: string;
  category: CourseCategory;
  difficulty: QuizDeck['difficulty'];
  estimated_minutes: number;
  badge_tone: CourseBadgeTone;
  questions_json: string;
}

const submitQuizSchema = z.object({
  answers: z.array(z.number().int().min(0)),
});

export function createQuizzesRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM quiz_decks ORDER BY sort_order ASC')
      .all() as unknown as QuizRow[];

    const decks: QuizDeck[] = rows.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      difficulty: row.difficulty,
      estimatedMinutes: row.estimated_minutes,
      badgeTone: row.badge_tone,
      questions: JSON.parse(row.questions_json) as QuizQuestion[],
    }));

    const attempts = db
      .prepare(
        `SELECT deck_id AS deckId, score, total, created_at AS createdAt
         FROM quiz_attempts
         WHERE student_id = ?
         ORDER BY id DESC
         LIMIT 10`
      )
      .all(DEFAULT_STUDENT_ID);

    res.json({ decks, recentAttempts: attempts });
  });

  router.post('/:id/submit', (req, res, next) => {
    try {
      const { answers } = submitQuizSchema.parse(req.body);
      const row = db
        .prepare('SELECT * FROM quiz_decks WHERE id = ?')
        .get(req.params.id) as unknown as QuizRow | undefined;

      if (!row) {
        throw new HttpError(404, 'Quiz deck not found');
      }

      const questions = JSON.parse(row.questions_json) as QuizQuestion[];
      if (answers.length !== questions.length) {
        throw new HttpError(
          400,
          `Expected ${questions.length} answers, received ${answers.length}`
        );
      }

      let score = 0;
      const results = questions.map((q, index) => {
        const selectedIndex = answers[index];
        const correct = selectedIndex === q.correctIndex;
        if (correct) score += 1;
        return {
          questionId: q.id,
          selectedIndex,
          correctIndex: q.correctIndex,
          correct,
          explanation: q.explanation,
        };
      });

      db.prepare(
        'INSERT INTO quiz_attempts (student_id, deck_id, score, total) VALUES (?, ?, ?, ?)'
      ).run(DEFAULT_STUDENT_ID, row.id, score, questions.length);

      res.json({
        deckId: row.id,
        title: row.title,
        score,
        total: questions.length,
        results,
      });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
