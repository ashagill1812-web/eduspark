import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { createDatabase, type EduSparkDatabase } from '../src/db/database.js';
import { seedDatabase } from '../src/db/seed.js';

describe('EduSpark Backend API', () => {
  let db: EduSparkDatabase;
  let baseUrl: string;
  let closeServer: () => Promise<void>;

  before(async () => {
    db = createDatabase(':memory:');
    seedDatabase(db);
    const app = createApp({
      db,
      corsOrigin: 'http://localhost:5173',
      disableLogging: true,
    });

    await new Promise<void>((resolve) => {
      const server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address() as AddressInfo;
        baseUrl = `http://127.0.0.1:${addr.port}`;
        closeServer = () =>
          new Promise<void>((res, rej) => {
            server.close((err) => (err ? rej(err) : res()));
          });
        resolve();
      });
    });
  });

  after(async () => {
    await closeServer();
    db.close();
  });

  it('returns healthy status from GET /api/health', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { status: string; database: string };
    assert.equal(body.status, 'ok');
    assert.equal(body.database, 'connected');
  });

  it('lists and filters courses cleanly via GET /api/courses', async () => {
    const allRes = await fetch(`${baseUrl}/api/courses`);
    assert.equal(allRes.status, 200);
    const allData = (await allRes.json()) as { courses: Array<{ id: string }> };
    assert.equal(allData.courses.length, 6);

    const filteredRes = await fetch(
      `${baseUrl}/api/courses?category=${encodeURIComponent('Data & AI')}&search=science`
    );
    assert.equal(filteredRes.status, 200);
    const filteredData = (await filteredRes.json()) as { courses: Array<{ id: string }> };
    assert.equal(filteredData.courses.length, 1);
    assert.equal(filteredData.courses[0].id, 'data-science');
  });

  it('enrolls, completes a lesson, and unenrolls via /api/learning', async () => {
    const enrollRes = await fetch(`${baseUrl}/api/learning/enrollments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId: 'web-development' }),
    });
    assert.equal(enrollRes.status, 201);
    const enrollData = (await enrollRes.json()) as {
      enrolledCourseIds: string[];
      completedLessonsByCourse: Record<string, number>;
    };
    assert.ok(enrollData.enrolledCourseIds.includes('web-development'));
    assert.equal(enrollData.completedLessonsByCourse['web-development'], 1);

    const lessonRes = await fetch(
      `${baseUrl}/api/learning/courses/web-development/complete-lesson`,
      { method: 'POST' }
    );
    assert.equal(lessonRes.status, 200);
    const lessonData = (await lessonRes.json()) as {
      student: { weeklyGoalCompleted: number };
      completedLessonsByCourse: Record<string, number>;
    };
    assert.equal(lessonData.completedLessonsByCourse['web-development'], 2);
    assert.equal(lessonData.student.weeklyGoalCompleted, 5);

    const deleteRes = await fetch(`${baseUrl}/api/learning/enrollments/web-development`, {
      method: 'DELETE',
    });
    assert.equal(deleteRes.status, 200);
    const deleteData = (await deleteRes.json()) as { enrolledCourseIds: string[] };
    assert.equal(deleteData.enrolledCourseIds.includes('web-development'), false);
  });

  it('toggles study resource bookmarks via /api/resources', async () => {
    const toggleOn = await fetch(`${baseUrl}/api/resources/res-semantic-html/bookmark`, {
      method: 'POST',
    });
    assert.equal(toggleOn.status, 200);
    const onData = (await toggleOn.json()) as { bookmarked: boolean };
    assert.equal(onData.bookmarked, true);

    const listRes = await fetch(`${baseUrl}/api/resources`);
    const listData = (await listRes.json()) as {
      resources: Array<{ id: string; bookmarked: boolean }>;
    };
    const item = listData.resources.find((r) => r.id === 'res-semantic-html');
    assert.equal(item?.bookmarked, true);
  });

  it('grades quiz submissions and persists attempts via /api/quizzes', async () => {
    const submitRes = await fetch(`${baseUrl}/api/quizzes/quiz-web-fundamentals/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: [1, 2, 0] }),
    });
    assert.equal(submitRes.status, 200);
    const result = (await submitRes.json()) as { score: number; total: number };
    assert.equal(result.score, 2);
    assert.equal(result.total, 3);
  });

  it('marks notifications read and persists AI assistant chat messages', async () => {
    const readRes = await fetch(`${baseUrl}/api/notifications/read-all`, { method: 'POST' });
    assert.equal(readRes.status, 200);
    const readData = (await readRes.json()) as { unreadCount: number };
    assert.equal(readData.unreadCount, 0);

    const chatRes = await fetch(`${baseUrl}/api/assistant/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Explain neural networks' }),
    });
    assert.equal(chatRes.status, 201);
    const chatData = (await chatRes.json()) as {
      messages: Array<{ sender: string; text: string }>;
      latestReply: { text: string };
    };
    assert.ok(chatData.messages.length >= 3);
    assert.ok(chatData.latestReply.text.toLowerCase().includes('neural'));
  });
});
