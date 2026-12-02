import type { EduSparkDatabase } from './database.js';
import type {
  Course,
  FeaturePillar,
  NotificationItem,
  QuizDeck,
  StatMetric,
  StudyResource,
  Testimonial,
} from '../types/eduspark.js';

export const DEFAULT_STUDENT_ID = 'student-aarav';

export const HERO_ILLUSTRATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDjaLpVcfLd5NdLU1-NGCFet7_84nn3jMR0FQqya-1bfuLh3QKJSEvo-3I6adqk_9wYOyGU8HNR4B0DdmZE6FBmYUET_JJPPy9ZGKut9_35SPbKTtMRtQDFGqznFZBy-WvmioBCF7uRtiF6IICHZnzozbs0BpCRZ_DDApW8QbfEkhbZEhVlHfXwf578S0mOlWTTD7H3dvxXB4YGYPpKhtfYyxCXhCeCPTzuj19g4oX_A3zZWFN1_QF2o0JFnBFJLRo';

export const LEARNING_STATS: StatMetric[] = [
  {
    id: 'active-learners',
    value: '10,000+',
    label: 'Active Learners',
    icon: 'groups',
    containerClass: 'bg-soft-lavender text-light-primary',
  },
  {
    id: 'learning-resources',
    value: '500+',
    label: 'Learning Resources',
    icon: 'menu_book',
    containerClass: 'bg-sky-blue text-light-on-secondary-container',
  },
  {
    id: 'expert-courses',
    value: '100+',
    label: 'Expert Courses',
    icon: 'workspace_premium',
    containerClass: 'bg-mint-green text-light-on-tertiary-container',
  },
  {
    id: 'learning-satisfaction',
    value: '95%',
    label: 'Learning Satisfaction',
    icon: 'sentiment_satisfied',
    containerClass: 'bg-soft-peach text-warning',
  },
];

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'own-pace',
    title: 'Learn at Your Own Pace',
    description:
      'Short, focused lessons let you study around school, college, or work without falling behind.',
    icon: 'schedule',
    cardBgClass: 'bg-soft-lavender',
    iconTextClass: 'text-light-primary',
  },
  {
    id: 'expert-led',
    title: 'Expert-Led Courses',
    description:
      'Clear explanations and real-world projects guided by experienced teachers and practitioners.',
    icon: 'verified',
    cardBgClass: 'bg-sky-blue',
    iconTextClass: 'text-light-on-secondary-container',
  },
  {
    id: 'interactive-practice',
    title: 'Interactive Practice',
    description:
      'Reinforce every concept with smart quizzes, flashcards, and instant AI study hints.',
    icon: 'quiz',
    cardBgClass: 'bg-mint-green',
    iconTextClass: 'text-light-on-tertiary-container',
  },
  {
    id: 'track-progress',
    title: 'Track Your Progress',
    description:
      'Visual milestones and gentle weekly summaries help you stay motivated without burnout.',
    icon: 'insights',
    cardBgClass: 'bg-soft-peach',
    iconTextClass: 'text-warning',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'priya-nair',
    quote:
      'EduSpark turned exam prep from stressful cramming into calm, 20-minute daily sessions. The AI Study Assistant explains tricky topics so clearly.',
    author: 'Priya Nair',
    role: 'Computer Science Sophomore',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAJ8K_vTNP687Mwrm1mADc1I3tIWyzKGlq7XwyOvk5OFitddOzfQzYrplKxKl2xC3BYNaP5yu2djRwJxvMi89RKgOWdzprGH2RoM4kmep_AoT-kQp6l7CyEodWmP9TnRSEmfqqLnCKy9th8Uag9-7oIRhnphCq6L9ei3vEhD27xHk3tv9UxmMwJrMwEWqby01aZbJtA9DxLQzBVq0HpT0xookmz1Cr5XC4WNICBERYvK6z_BocUWK-Bf6LX',
  },
  {
    id: 'jordan-brooks',
    quote:
      'I built my first portfolio website through the Web Development track and landed a summer internship. Everything is easy to find and distraction-free.',
    author: 'Jordan Brooks',
    role: 'Independent Learner',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBfE3rxwrBepA5B43DMlNYC3aupIGLqR9p0F_IeHtLyinB5aQBdyXiZzsIyuf0C8zviZ5pDK2kr_Zb_9q8xuStPP-oU9tjIOJv_Y0VLtIvkitThDWP8UDw4ACtAMEQ-Yla52ueQ21MfmM8Es2G0NlGww2BbFXM83deM_1pmKFPtDcaWZpFNZomfcq9m1sUxyp6bScC1abbVem_nI1McQgCRR9qaakdw1m_ub1xocEFb10LClcA-bnT2QOs',
  },
  {
    id: 'chloe-tan',
    quote:
      'The Practice & Quizzes tab helped me raise my AP scores while keeping my evenings free. Seeing my weekly goal bar fill up keeps me motivated.',
    author: 'Chloe Tan',
    role: 'High School Senior',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdm4OI0bJU73OVSANxLqvFuam4oQA8S4xkZ7XzeouedUttfmHBdTPOsU_2dIKgV9V2bORH0w5nC0JBCx7pI36YguT_B9qKrIAWrnobcS-2rvC0YG9JjLIW8w_AzcNgou2UYDEZ7xlWPf72cVSO6ZuJsb6jUa4WIx6WrIEefvbh1eN3tlicsps0VrfOcPztmxTqmotMquiW8pSv6xSiaIpY2NcXmIlSGoKorfxKv0AeonNYedsLGDPdi2Q',
  },
];

const SEED_COURSES: Course[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    instructor: 'Dr. Maya Lin',
    category: 'Technology',
    badgeTone: 'sky',
    rating: 4.9,
    level: 'Beginner',
    duration: '8 Weeks',
    lessonsCount: 24,
    description:
      'Build responsive, accessible web applications from scratch using semantic HTML, modern CSS, TypeScript, and React.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBz_jGDlrpLr-29Z7_MhGlCorNdVWKXFc9ReFjIKodUIV0Y4dHdVZ0cjBgLBEuv6XNse56viqaB_XqdMR4NRcgMBU7ObfK1pK9-hDx6ejgzzDjopshTe_V65C0IIoCXcBAZhy-Dl5YZZZK1P1RMBRyHgqcCWG3s9xNlFF8f8Y2VBDii9vCfJcUuZ2srS4hl6xiEGu75Ww14_OR2zqRYvoiYpP3bof_uftNNEp2jJqGRTF5-UViHLouF',
    imageAlt: 'Web Development course illustration',
    syllabus: [
      'Semantic HTML5 & Accessibility Foundations',
      'Modern Flexbox, Grid & Responsive Design',
      'JavaScript & TypeScript Essentials',
      'Component Architecture with React',
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    instructor: 'Prof. Arjun Mehta',
    category: 'Data & AI',
    badgeTone: 'lavender',
    rating: 4.8,
    level: 'Intermediate',
    duration: '10 Weeks',
    lessonsCount: 30,
    description:
      'Understand core machine learning concepts, neural networks, prompt engineering, and responsible AI applications.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCyB0UYkaWdGlFlIuvq__OO8xd5s8ewgtO9OP4H2fiUH-kKLx3iJq78ZqVOApdD6w2TD-5E2y4eQj14F7eMS3gcnQNQWxDqUkYftiBdTmH0cHVReP4tLguGXJIr5RKfQvRX__toagq3FP9hJmEB9Ke-WvawgOyqKEwfbrDnlHnBc31U7Y3D-J2Q3Y_u1aSce7fySxdLSsWq_JYIRkb9Cqu1FMfa09juO4-q75hSuTzpJg17MQ',
    imageAlt: 'Artificial Intelligence course illustration',
    syllabus: [
      'Search, Logic & Knowledge Representation',
      'Supervised & Unsupervised Learning',
      'Neural Networks & Transformers Overview',
      'Applied AI Mini-Capstone Project',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    instructor: 'Elena Rostova',
    category: 'Data & AI',
    badgeTone: 'mint',
    rating: 4.9,
    level: 'Intermediate',
    duration: '9 Weeks',
    lessonsCount: 27,
    description:
      'Master exploratory data analysis, statistical thinking, SQL querying, and clear visual storytelling with real datasets.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDqebIXXtGy9wFC7ZHkMGDpGCWXMEEO3rR8KlduPzT6r24a0zFqzoS1jx5sDIagkwDpesY6Fchf7Rb8OFKPxG8UcVuCNY3S-KLw6GWEzDS40x6jnJjA9GEeEwVI8OrA7RP_zuVDSMTfXFetQBmraMC9QDPbromvwKM-uNkDIN7bW_RkR3STWqKgTlzgR1PC5Uf6-7dvxgH671aq3o_9k2keWnxFh-hk9_BSeZv15FgibJM59JXz5x24lJl_Xtnf',
    imageAlt: 'Data Science course illustration',
    syllabus: [
      'Data Cleaning & Exploratory Analysis',
      'Probability, Distributions & Hypothesis Testing',
      'SQL Joins & Analytical Aggregations',
      'Communicating Insights with Charts',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    instructor: 'Marcus Vance',
    category: 'Marketing',
    badgeTone: 'peach',
    rating: 4.7,
    level: 'Beginner',
    duration: '6 Weeks',
    lessonsCount: 18,
    description:
      'Learn audience research, ethical SEO, content strategy, and campaign analytics to grow ideas and brands online.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCD9R86rCgPGQaICfy9M8TaUntnOcj_BYudaje2-yYpOOiJ8vC49WEkPaIIjehe-VuZSoP2ydzfGijt_VNp44Mr8q2sOL9gIQ-bPmzfUcnxlbDDCjBilDdLtCnUADHZmxJCHCBVN9UByQp-9RTBmfo25ODjyBdAqSDIQW_8TTK_fIKd2nhCiDG_ktQR0E7RYGTIMCB1r6UY1K1HVtnOR-82iQif4kOaNvvj3t7GtFR3-gxlWM9g2oPOnKWyU2sxfddSyQ',
    imageAlt: 'Digital Marketing course illustration',
    syllabus: [
      'Understanding Learner & Customer Personas',
      'Search Intent & Content Strategy',
      'Email & Community Growth Loops',
      'Reading Funnel & Retention Metrics',
    ],
  },
  {
    id: 'communication-skills',
    title: 'Communication Skills',
    instructor: 'Claire Bennett',
    category: 'Communication',
    badgeTone: 'mint',
    rating: 4.9,
    level: 'All Levels',
    duration: '4 Weeks',
    lessonsCount: 14,
    description:
      'Present ideas with confidence, write structured arguments, and collaborate empathetically in classrooms and teams.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAVr-58KwTlNjCm8hN4cSXDQsTCtCX2Bko67JHIhGdYgtI6NteTYqVB9uEtHl7HrIhZrQbg97MJwL3rMHgKt_I6cQ0uVReEmh9xFDAcCu02xbbwFlCQ3tKpYqOG-q0E97J_hFb6cVyZmS1qByOl5m-0qlqohwdm5ApC0nLAHA2VG6zl2PajsvadbahdBsgr3rG2tHmdyzIJu7RCtPkR3zu4mIVvhivCKFJpM0_hnTXLHjcevFS2wUF4QmvhU9tTBQ',
    imageAlt: 'Communication Skills course illustration',
    syllabus: [
      'Structuring Clear Spoken Presentations',
      'Active Listening & Constructive Feedback',
      'Crisp Academic & Workplace Writing',
      'Handling Q&A Calmly Under Pressure',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    instructor: 'Mateo Silva',
    category: 'Design',
    badgeTone: 'lavender',
    rating: 4.8,
    level: 'Beginner',
    duration: '6 Weeks',
    lessonsCount: 20,
    description:
      'Explore visual hierarchy, color harmony, typography pairings, and layout grids to craft clean digital visuals.',
    imageUrl: '/images/graphic-design-course.png',
    imageAlt: 'Graphic Design course illustration',
    syllabus: [
      'Visual Hierarchy, Balance & Whitespace',
      'Typography Systems & Pairing Rules',
      'Accessible Color Palettes & Contrast',
      'Designing Social & Portfolio Graphics',
    ],
  },
];

const SEED_RESOURCES: StudyResource[] = [
  {
    id: 'res-semantic-html',
    title: 'Semantic HTML5 & ARIA Landmarks Reference',
    category: 'Technology',
    format: 'Cheat Sheet',
    readTime: '6 min read',
    summary:
      'A crisp one-page guide to accessible landmarks, heading hierarchy, and keyboard focus management.',
    badgeTone: 'sky',
  },
  {
    id: 'res-neural-nets',
    title: 'How Gradient Descent Works Intuitively',
    category: 'Data & AI',
    format: 'Study Guide',
    readTime: '10 min read',
    summary:
      'Step-by-step visual walkthrough of loss functions, learning rates, and backpropagation without heavy calculus.',
    badgeTone: 'lavender',
  },
  {
    id: 'res-sql-joins',
    title: 'SQL Joins & Window Functions Pocket Sheet',
    category: 'Data & AI',
    format: 'Practice Sheet',
    readTime: '8 min read',
    summary:
      'Compare INNER, LEFT, and FULL joins alongside practical analytical examples you can test immediately.',
    badgeTone: 'mint',
  },
  {
    id: 'res-marketing-funnel',
    title: 'Ethical Growth & Content Funnel Blueprint',
    category: 'Marketing',
    format: 'Study Guide',
    readTime: '7 min read',
    summary:
      'Map learner awareness, trust building, and clear calls to action for community-first digital campaigns.',
    badgeTone: 'peach',
  },
  {
    id: 'res-presentation-prep',
    title: 'The 3-Act Presentation Structure',
    category: 'Communication',
    format: 'Video Notes',
    readTime: '5 min read',
    summary:
      'Structure class talks and project demos with a memorable hook, clear evidence, and confident takeaway.',
    badgeTone: 'mint',
  },
  {
    id: 'res-typography-grid',
    title: '8px Spacing Rhythm & Type Scale Guide',
    category: 'Design',
    format: 'Cheat Sheet',
    readTime: '6 min read',
    summary:
      'Pair geometric display fonts with high-legibility body typography using balanced vertical rhythm.',
    badgeTone: 'lavender',
  },
];

const SEED_QUIZZES: QuizDeck[] = [
  {
    id: 'quiz-web-fundamentals',
    title: 'Web Development Fundamentals',
    category: 'Technology',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    badgeTone: 'sky',
    questions: [
      {
        id: 'q-web-1',
        prompt: 'Which HTML element best represents the primary navigation links of a page?',
        options: ['<section>', '<nav>', '<aside>', '<header>'],
        correctIndex: 1,
        explanation:
          'The <nav> landmark signals major navigation blocks to browsers and screen readers.',
      },
      {
        id: 'q-web-2',
        prompt: 'In CSS Flexbox, which property aligns items along the cross axis?',
        options: ['justify-content', 'flex-direction', 'align-items', 'gap'],
        correctIndex: 2,
        explanation:
          'align-items controls alignment on the cross axis, while justify-content aligns along the main axis.',
      },
      {
        id: 'q-web-3',
        prompt: 'Why should React list items use stable unique keys instead of array indexes when reordered?',
        options: [
          'To skip CSS compilation',
          'To help React reconcile moved or updated items accurately',
          'To allow inline HTML styles',
          'To automatically fetch API data',
        ],
        correctIndex: 1,
        explanation:
          'Stable keys let React track each item’s identity across renders so state and DOM nodes stay matched.',
      },
    ],
  },
  {
    id: 'quiz-data-ai',
    title: 'Data Science & AI Checkup',
    category: 'Data & AI',
    difficulty: 'Intermediate',
    estimatedMinutes: 6,
    badgeTone: 'lavender',
    questions: [
      {
        id: 'q-ai-1',
        prompt: 'Why do we split a dataset into training, validation, and test sets?',
        options: [
          'To make CSV files smaller',
          'To evaluate generalization and tune hyperparameters without leaking test data',
          'To remove missing columns automatically',
          'To convert strings into integers',
        ],
        correctIndex: 1,
        explanation:
          'Keeping the test set unseen until final evaluation prevents overfitting to your evaluation metrics.',
      },
      {
        id: 'q-ai-2',
        prompt: 'Which SQL clause filters groups after an aggregation such as COUNT(*) or AVG()?',
        options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
        correctIndex: 2,
        explanation:
          'WHERE filters individual rows before grouping, whereas HAVING filters grouped results after aggregation.',
      },
      {
        id: 'q-ai-3',
        prompt: 'What does a high precision score indicate for a binary classifier?',
        options: [
          'Most predicted positives are actually positive',
          'The model trained in under 10 epochs',
          'All negative cases were ignored',
          'The dataset had zero null values',
        ],
        correctIndex: 0,
        explanation:
          'Precision measures TP / (TP + FP) — how trustworthy the model is when it predicts the positive class.',
      },
    ],
  },
  {
    id: 'quiz-design-comm',
    title: 'Visual Hierarchy & Communication',
    category: 'Design',
    difficulty: 'All Levels',
    estimatedMinutes: 4,
    badgeTone: 'mint',
    questions: [
      {
        id: 'q-des-1',
        prompt: 'Which CSS font-variant setting keeps numbers aligned cleanly in stat cards and tables?',
        options: [
          'font-style: italic',
          'font-variant-numeric: tabular-nums',
          'text-transform: uppercase',
          'word-break: keep-all',
        ],
        correctIndex: 1,
        explanation:
          'tabular-nums gives every digit equal width so metrics, ratings, and timers align vertically.',
      },
      {
        id: 'q-des-2',
        prompt: 'What is the main benefit of an 8px spacing scale in UI design?',
        options: [
          'Consistent rhythm and visual breathing room across components',
          'Smaller PNG image file sizes',
          'Automatic dark mode switching',
          'Removing the need for typography',
        ],
        correctIndex: 0,
        explanation:
          'A predictable spacing rhythm makes cards, grids, and section breaks feel calm and cohesive.',
      },
    ],
  },
];

const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: '12-Day Study Streak Active',
    detail: 'Complete 1 more lesson this week to hit your 5-lesson Weekly Goal.',
    time: '10m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'New Practice Deck Added',
    detail: 'Web Development Fundamentals (3 quick questions) is ready in Practice & Quizzes.',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Dr. Maya Lin posted a tip',
    detail: 'Check out the Semantic HTML5 & ARIA Landmarks Reference in Study Resources.',
    time: 'Yesterday',
    unread: false,
  },
];

export function seedDatabase(db: EduSparkDatabase): void {
  const existingStudent = db
    .prepare('SELECT id FROM students WHERE id = ?')
    .get(DEFAULT_STUDENT_ID) as { id: string } | undefined;

  if (!existingStudent) {
    db.prepare(
      `INSERT INTO students (id, name, initials, weekly_goal_completed, weekly_goal_target, study_streak_days)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(DEFAULT_STUDENT_ID, 'Aarav Kapoor', 'AK', 4, 5, 12);
  }

  const insertCourse = db.prepare(`
    INSERT OR IGNORE INTO courses (
      id, title, instructor, category, badge_tone, rating, level, duration,
      lessons_count, description, image_url, image_alt, syllabus_json, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  SEED_COURSES.forEach((course, index) => {
    insertCourse.run(
      course.id,
      course.title,
      course.instructor,
      course.category,
      course.badgeTone,
      course.rating,
      course.level,
      course.duration,
      course.lessonsCount,
      course.description,
      course.imageUrl,
      course.imageAlt,
      JSON.stringify(course.syllabus),
      index
    );
  });

  const insertResource = db.prepare(`
    INSERT OR IGNORE INTO study_resources (
      id, title, category, format, read_time, summary, badge_tone, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  SEED_RESOURCES.forEach((resource, index) => {
    insertResource.run(
      resource.id,
      resource.title,
      resource.category,
      resource.format,
      resource.readTime,
      resource.summary,
      resource.badgeTone,
      index
    );
  });

  const insertQuiz = db.prepare(`
    INSERT OR IGNORE INTO quiz_decks (
      id, title, category, difficulty, estimated_minutes, badge_tone, questions_json, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  SEED_QUIZZES.forEach((quiz, index) => {
    insertQuiz.run(
      quiz.id,
      quiz.title,
      quiz.category,
      quiz.difficulty,
      quiz.estimatedMinutes,
      quiz.badgeTone,
      JSON.stringify(quiz.questions),
      index
    );
  });

  const insertNotification = db.prepare(`
    INSERT OR IGNORE INTO notifications (
      id, student_id, title, detail, time_label, unread, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  SEED_NOTIFICATIONS.forEach((item, index) => {
    insertNotification.run(
      item.id,
      DEFAULT_STUDENT_ID,
      item.title,
      item.detail,
      item.time,
      item.unread ? 1 : 0,
      index
    );
  });

  const existingMessage = db
    .prepare('SELECT id FROM assistant_messages WHERE student_id = ? LIMIT 1')
    .get(DEFAULT_STUDENT_ID) as { id: string } | undefined;

  if (!existingMessage) {
    db.prepare(
      `INSERT INTO assistant_messages (id, student_id, sender, text)
       VALUES (?, ?, 'assistant', ?)`
    ).run(
      'welcome',
      DEFAULT_STUDENT_ID,
      'Hi Aarav! I am your EduSpark AI Study Assistant. Ask me to simplify a tricky topic, build a calm 20-minute study plan, or quiz you on any course.'
    );
  }
}
