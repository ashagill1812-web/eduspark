export type CourseCategory =
  | 'Technology'
  | 'Data & AI'
  | 'Marketing'
  | 'Communication'
  | 'Design';

export type CourseBadgeTone = 'sky' | 'lavender' | 'mint' | 'peach';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  badgeTone: CourseBadgeTone;
  rating: number;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  duration: string;
  lessonsCount: number;
  description: string;
  imageUrl: string;
  imageAlt: string;
  syllabus: string[];
}

export interface StatMetric {
  id: string;
  value: string;
  label: string;
  icon: string;
  containerClass: string;
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  cardBgClass: string;
  iconTextClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl: string;
}

export interface StudyResource {
  id: string;
  title: string;
  category: CourseCategory;
  format: 'Study Guide' | 'Cheat Sheet' | 'Practice Sheet' | 'Video Notes';
  readTime: string;
  summary: string;
  badgeTone: CourseBadgeTone;
  bookmarked?: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizDeck {
  id: string;
  title: string;
  category: CourseCategory;
  difficulty: 'Beginner' | 'Intermediate' | 'All Levels';
  estimatedMinutes: number;
  badgeTone: CourseBadgeTone;
  questions: QuizQuestion[];
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  initials: string;
  weeklyGoalCompleted: number;
  weeklyGoalTarget: number;
  studyStreakDays: number;
}

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  createdAt: string;
}
