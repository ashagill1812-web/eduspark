import { Router } from 'express';
import type { EduSparkDatabase } from '../db/database.js';
import { DEFAULT_STUDENT_ID } from '../db/seed.js';
import type { NotificationItem } from '../types/eduspark.js';

interface NotificationRow {
  id: string;
  title: string;
  detail: string;
  time_label: string;
  unread: number;
}

function getNotificationsForStudent(db: EduSparkDatabase): {
  notifications: NotificationItem[];
  unreadCount: number;
} {
  const rows = db
    .prepare('SELECT * FROM notifications WHERE student_id = ? ORDER BY sort_order ASC')
    .all(DEFAULT_STUDENT_ID) as unknown as NotificationRow[];

  const notifications = rows.map((row) => ({
    id: row.id,
    title: row.title,
    detail: row.detail,
    time: row.time_label,
    unread: row.unread === 1,
  }));

  return {
    notifications,
    unreadCount: notifications.filter((n) => n.unread).length,
  };
}

export function createNotificationsRouter(db: EduSparkDatabase): Router {
  const router = Router();

  router.get('/', (_req, res) => {
    res.json(getNotificationsForStudent(db));
  });

  router.post('/read-all', (_req, res) => {
    db.prepare('UPDATE notifications SET unread = 0 WHERE student_id = ?').run(DEFAULT_STUDENT_ID);
    res.json(getNotificationsForStudent(db));
  });

  return router;
}
