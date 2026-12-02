import crypto from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';
import { generateAssistantReply } from '../services/assistantService.js';
import type { ChatMessage } from '../types/eduspark.js';

interface MessageRow {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  created_at: string;
}

const chatSchema = z.object({
  message: z.string().trim().min(1, 'Message cannot be empty').max(1500),
});

function getMessages(db: EduSparkDatabase): ChatMessage[] {
  const rows = db
    .prepare(
      'SELECT id, sender, text, created_at FROM assistant_messages WHERE student_id = ? ORDER BY rowid ASC'
    )
    .all(DEFAULT_STUDENT_ID) as unknown as MessageRow[];

  return rows.map((row) => ({
    id: row.id,
    sender: row.sender,
    text: row.text,
    createdAt: row.created_at,
  }));
}

export function createAssistantRouter(
  db: EduSparkDatabase,
  geminiApiKey?: string
): Router {
  const router = Router();

  router.get('/messages', (_req, res) => {
    res.json({ messages: getMessages(db) });
  });

  router.post('/chat', async (req, res, next) => {
    try {
      const { message } = chatSchema.parse(req.body);

      const userId = `user-${crypto.randomUUID()}`;
      db.prepare(
        'INSERT INTO assistant_messages (id, student_id, sender, text) VALUES (?, ?, ?, ?)'
      ).run(userId, DEFAULT_STUDENT_ID, 'user', message);

      const replyText = await generateAssistantReply(db, message, geminiApiKey);
      const assistantId = `assistant-${crypto.randomUUID()}`;
      db.prepare(
        'INSERT INTO assistant_messages (id, student_id, sender, text) VALUES (?, ?, ?, ?)'
      ).run(assistantId, DEFAULT_STUDENT_ID, 'assistant', replyText);

      res.status(201).json({
        messages: getMessages(db),
        latestReply: {
          id: assistantId,
          sender: 'assistant',
          text: replyText,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  router.delete('/messages', (_req, res) => {
    db.prepare('DELETE FROM assistant_messages WHERE student_id = ?').run(DEFAULT_STUDENT_ID);
    db.prepare(
      'INSERT INTO assistant_messages (id, student_id, sender, text) VALUES (?, ?, ?, ?)'
    ).run(
      'welcome',
      DEFAULT_STUDENT_ID,
      'assistant',
      'Hi Aarav! I am your EduSpark AI Study Assistant. Ask me to simplify a tricky topic, build a calm 20-minute study plan, or quiz you on any course.'
    );
    res.json({ messages: getMessages(db) });
  });

  return router;
}
