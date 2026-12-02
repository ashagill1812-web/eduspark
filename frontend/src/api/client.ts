import type {
  ChatMessage,
  Course,
  NotificationItem,
  QuizDeck,
  StudyResource,
} from '../types/eduspark';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  return (await response.json()) as T;
}

export interface LearningSnapshotResponse {
  student: {
    id: string;
    name: string;
    initials: string;
    weeklyGoalCompleted: number;
    weeklyGoalTarget: number;
    studyStreakDays: number;
  };
  enrolledCourseIds: string[];
  completedLessonsByCourse: Record<string, number>;
}

export const api = {
  getCourses: () => request<{ courses: Course[] }>('/api/courses'),

  getLearningState: () => request<LearningSnapshotResponse>('/api/learning'),

  enrollCourse: (courseId: string) =>
    request<LearningSnapshotResponse>('/api/learning/enrollments', {
      method: 'POST',
      body: JSON.stringify({ courseId }),
    }),

  unenrollCourse: (courseId: string) =>
    request<LearningSnapshotResponse>(`/api/learning/enrollments/${encodeURIComponent(courseId)}`, {
      method: 'DELETE',
    }),

  completeLesson: (courseId: string) =>
    request<LearningSnapshotResponse>(
      `/api/learning/courses/${encodeURIComponent(courseId)}/complete-lesson`,
      { method: 'POST' }
    ),

  getNotifications: () =>
    request<{ notifications: NotificationItem[]; unreadCount: number }>('/api/notifications'),

  markAllNotificationsRead: () =>
    request<{ notifications: NotificationItem[]; unreadCount: number }>(
      '/api/notifications/read-all',
      { method: 'POST' }
    ),

  getResources: () => request<{ resources: StudyResource[] }>('/api/resources'),

  toggleResourceBookmark: (resourceId: string) =>
    request<{ resourceId: string; bookmarked: boolean }>(
      `/api/resources/${encodeURIComponent(resourceId)}/bookmark`,
      { method: 'POST' }
    ),

  getQuizzes: () => request<{ decks: QuizDeck[] }>('/api/quizzes'),

  submitQuiz: (deckId: string, answers: number[]) =>
    request<{ deckId: string; score: number; total: number }>(
      `/api/quizzes/${encodeURIComponent(deckId)}/submit`,
      {
        method: 'POST',
        body: JSON.stringify({ answers }),
      }
    ),

  getAssistantMessages: () => request<{ messages: ChatMessage[] }>('/api/assistant/messages'),

  sendAssistantMessage: (message: string) =>
    request<{ messages: ChatMessage[]; latestReply: ChatMessage }>('/api/assistant/chat', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),

  resetAssistantMessages: () =>
    request<{ messages: ChatMessage[] }>('/api/assistant/messages', {
      method: 'DELETE',
    }),
};
