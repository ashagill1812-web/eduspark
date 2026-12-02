import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from '../api/client';
import { INITIAL_NOTIFICATIONS } from '../data/mockData';
import type { NotificationItem } from '../types/eduspark';

interface LearningContextValue {
  enrolledCourseIds: string[];
  toggleEnrollment: (courseId: string) => void;
  isEnrolled: (courseId: string) => boolean;
  completedLessonsByCourse: Record<string, number>;
  completeNextLesson: (courseId: string, maxLessons: number) => void;
  weeklyGoalCompleted: number;
  weeklyGoalTarget: number;
  studyStreakDays: number;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
}

const STORAGE_KEY = 'eduspark_learning_state_v1';

interface StoredState {
  enrolledCourseIds: string[];
  completedLessonsByCourse: Record<string, number>;
  weeklyGoalCompleted: number;
  weeklyGoalTarget: number;
  studyStreakDays: number;
}

const DEFAULT_STORED_STATE: StoredState = {
  enrolledCourseIds: [],
  completedLessonsByCourse: {},
  weeklyGoalCompleted: 4,
  weeklyGoalTarget: 5,
  studyStreakDays: 12,
};

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORED_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      enrolledCourseIds: Array.isArray(parsed.enrolledCourseIds)
        ? parsed.enrolledCourseIds
        : DEFAULT_STORED_STATE.enrolledCourseIds,
      completedLessonsByCourse:
        parsed.completedLessonsByCourse && typeof parsed.completedLessonsByCourse === 'object'
          ? parsed.completedLessonsByCourse
          : DEFAULT_STORED_STATE.completedLessonsByCourse,
      weeklyGoalCompleted:
        typeof parsed.weeklyGoalCompleted === 'number'
          ? parsed.weeklyGoalCompleted
          : DEFAULT_STORED_STATE.weeklyGoalCompleted,
      weeklyGoalTarget:
        typeof parsed.weeklyGoalTarget === 'number'
          ? parsed.weeklyGoalTarget
          : DEFAULT_STORED_STATE.weeklyGoalTarget,
      studyStreakDays:
        typeof parsed.studyStreakDays === 'number'
          ? parsed.studyStreakDays
          : DEFAULT_STORED_STATE.studyStreakDays,
    };
  } catch {
    return DEFAULT_STORED_STATE;
  }
}

export function LearningProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  useEffect(() => {
    let cancelled = false;

    async function hydrateFromApi() {
      try {
        const [learningRes, notifRes] = await Promise.all([
          api.getLearningState(),
          api.getNotifications(),
        ]);

        if (cancelled) return;

        setState({
          enrolledCourseIds: learningRes.enrolledCourseIds,
          completedLessonsByCourse: learningRes.completedLessonsByCourse,
          weeklyGoalCompleted: learningRes.student.weeklyGoalCompleted,
          weeklyGoalTarget: learningRes.student.weeklyGoalTarget,
          studyStreakDays: learningRes.student.studyStreakDays,
        });
        setNotifications(notifRes.notifications);
      } catch {
        // Keep local fallback state when backend server is offline
      }
    }

    void hydrateFromApi();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const applyServerSnapshot = (snapshot: Awaited<ReturnType<typeof api.getLearningState>>) => {
    setState({
      enrolledCourseIds: snapshot.enrolledCourseIds,
      completedLessonsByCourse: snapshot.completedLessonsByCourse,
      weeklyGoalCompleted: snapshot.student.weeklyGoalCompleted,
      weeklyGoalTarget: snapshot.student.weeklyGoalTarget,
      studyStreakDays: snapshot.student.studyStreakDays,
    });
  };

  const toggleEnrollment = (courseId: string) => {
    const exists = state.enrolledCourseIds.includes(courseId);

    setState((prev) => {
      const enrolledCourseIds = exists
        ? prev.enrolledCourseIds.filter((id) => id !== courseId)
        : [...prev.enrolledCourseIds, courseId];

      return {
        ...prev,
        enrolledCourseIds,
        completedLessonsByCourse: exists
          ? prev.completedLessonsByCourse
          : {
              ...prev.completedLessonsByCourse,
              [courseId]: prev.completedLessonsByCourse[courseId] ?? 1,
            },
      };
    });

    const requestPromise = exists ? api.unenrollCourse(courseId) : api.enrollCourse(courseId);
    void requestPromise.then(applyServerSnapshot).catch(() => {
      // Optimistic state already applied
    });
  };

  const completeNextLesson = (courseId: string, maxLessons: number) => {
    setState((prev) => {
      const current = prev.completedLessonsByCourse[courseId] ?? 0;
      if (current >= maxLessons) return prev;
      return {
        ...prev,
        completedLessonsByCourse: {
          ...prev.completedLessonsByCourse,
          [courseId]: current + 1,
        },
        weeklyGoalCompleted: Math.min(prev.weeklyGoalTarget, prev.weeklyGoalCompleted + 1),
      };
    });

    void api
      .completeLesson(courseId)
      .then(applyServerSnapshot)
      .catch(() => {
        // Optimistic state already applied
      });
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    void api
      .markAllNotificationsRead()
      .then((res) => setNotifications(res.notifications))
      .catch(() => {
        // Optimistic state already applied
      });
  };

  const value = useMemo<LearningContextValue>(
    () => ({
      enrolledCourseIds: state.enrolledCourseIds,
      toggleEnrollment,
      isEnrolled: (courseId: string) => state.enrolledCourseIds.includes(courseId),
      completedLessonsByCourse: state.completedLessonsByCourse,
      completeNextLesson,
      weeklyGoalCompleted: state.weeklyGoalCompleted,
      weeklyGoalTarget: state.weeklyGoalTarget,
      studyStreakDays: state.studyStreakDays,
      notifications,
      unreadCount: notifications.filter((n) => n.unread).length,
      markAllNotificationsRead,
    }),
    [state, notifications]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return ctx;
}
