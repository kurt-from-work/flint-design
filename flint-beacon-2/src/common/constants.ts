// ---------------------------------------------------------------------------
// Flint K12 Brand Update -- Navigation, workspace & app-wide constants
// ---------------------------------------------------------------------------

import type {
  ChildLink,
  FlintClass,
  NavItem,
  ParentProfile,
  SettingsTab,
  TermItem,
  UserProfile,
} from './types';

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

/** Action items (not page nav — trigger overlays). */
export const actionNavItems: NavItem[] = [
  { href: '/notifications', label: 'Notifications', icon: 'Bell' },
  { href: '/search', label: 'Search', icon: 'Search' },
];

/** Primary sidebar links — teacher (10 items per v4 IA). */
export const teacherNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/chats', label: 'Brainstorms', icon: 'MessageSquare' },
  { href: '/activities', label: 'My activities', icon: 'Zap' },
  { href: '/analytics', label: 'Analytics', icon: 'ChartBar' },
  { href: '/gradebook', label: 'Gradebook', icon: 'ClipboardList' },
  { href: '/curriculum', label: 'Curriculum', icon: 'BookOpen' },
];

/** Settings entry point. */
export const settingsNavItem: NavItem = {
  href: '/settings/general', label: 'Settings & members', icon: 'Settings',
};

/** Library links (teacher + admin). */
export const libraryNavItems: NavItem[] = [
  { href: '/libraries', label: 'School library', icon: 'Library' },
  { href: '/libraries/public', label: 'Public library', icon: 'Globe' },
];

/** Primary sidebar links — admin (8 items per v4 IA, full class access). */
export const adminNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/analytics', label: 'Analytics', icon: 'ChartBar' },
  { href: '/curriculum', label: 'Curriculum', icon: 'BookOpen' },
  { href: '/gradebook', label: 'Gradebook', icon: 'ClipboardList' },
  { href: '/settings/general', label: 'Settings & members', icon: 'Settings' },
  { href: '/libraries', label: 'School library', icon: 'Library' },
  { href: '/staff', label: 'Staff & members', icon: 'Users' },
];

/** Primary sidebar links — student (5 items per v4 IA). */
export const studentNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/activities', label: 'My Work', icon: 'Zap' },
  { href: '/gradebook', label: 'My Grades', icon: 'ClipboardList' },
  { href: '/calendar', label: 'Calendar', icon: 'Calendar' },
  { href: '/libraries', label: 'School library', icon: 'Library' },
];

/** Primary sidebar links — parent (3 items). */
export const parentNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/students/stu-1', label: 'Paris Geller', icon: 'User' },
  { href: '/students/eli-1', label: 'Eli Geller', icon: 'User' },
];

// ---------------------------------------------------------------------------
// Workspace
// ---------------------------------------------------------------------------

export const workspace = {
  id: 'ocean-school',
  name: 'Ocean School',
  logo: '/images/ocean-school-logo.svg',
  color: '#E84530',
} as const;

export const workspaces = [
  { id: 'pingry', name: 'The Pingry School', color: '#6366F1' },
  { id: 'orchard', name: 'Orchard Academy', color: '#dc2626' },
  { id: 'ocean-school', name: 'Ocean School', color: '#E84530' },
] as const;

// ---------------------------------------------------------------------------
// User profiles (persona switching)
// ---------------------------------------------------------------------------

/** Default: teacher persona (Max Medina — Science teacher). */
export const teacherUser: UserProfile = {
  id: 'user-1',
  name: 'Max Medina',
  initials: 'MM',
  email: 'max.medina@oceanschool.edu',
  avatar:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
  role: 'teacher',
};

/** Admin persona (Dr. Sarah Chen — Principal). */
export const adminUser: UserProfile = {
  id: 'admin-1',
  name: 'Dr. Sarah Chen',
  initials: 'SC',
  email: 'sarah.chen@oceanschool.edu',
  avatar:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=128&h=128&fit=crop&crop=face',
  role: 'admin',
};

/** Student persona (Paris Geller — 10th grade, high achiever). */
export const studentUser: UserProfile = {
  id: 'stu-1',
  name: 'Paris Geller',
  initials: 'PG',
  email: 'paris.geller@oceanschool.edu',
  avatar:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
  role: 'student',
};

/** Backward-compat alias — defaults to teacher. */
export const currentUser: UserProfile = teacherUser;

/** Paris's enrolled class IDs (10th grade). */
export const studentClassIds = [
  'honors-chemistry-10',
  'honors-biology-10',
  'ap-english-10',
  'world-history-10',
  'precalculus-honors-10',
];

/** Eli's enrolled class IDs (7th grade). */
export const eliClassIds = [
  'science-7',
  'english-7',
  'math-7',
];

/** Parent persona (David Geller — father of Paris & Eli). */
export const parentUser: UserProfile = {
  id: 'parent-1',
  name: 'David Geller',
  initials: 'DG',
  email: 'david.geller@gmail.com',
  avatar:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=face',
  role: 'parent',
};

/** Parent's children links. */
export const parentChildren: ChildLink[] = [
  {
    studentId: 'stu-1',
    name: 'Paris Geller',
    grade: '10th',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
    classIds: studentClassIds,
  },
  {
    studentId: 'eli-1',
    name: 'Eli Geller',
    grade: '7th',
    avatar: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=128&h=128&fit=crop&crop=face',
    classIds: eliClassIds,
  },
];

// ---------------------------------------------------------------------------
// Classes (10 — mix of teachers and subjects)
// ---------------------------------------------------------------------------

export const mockClasses: FlintClass[] = [
  // Max Medina's science classes (7)
  { id: 'honors-chemistry-10', emoji: '⚗️', name: 'Honors Chemistry', studentCount: 24, color: '#6366f1', teacher: 'Max Medina', grade: '10th', subject: 'Chemistry', department: 'Science' },
  { id: 'ap-chemistry-11', emoji: '🧪', name: 'AP Chemistry', studentCount: 22, color: '#818CF8', teacher: 'Max Medina', grade: '11th', subject: 'Chemistry', department: 'Science' },
  { id: 'ap-chemistry-12', emoji: '🧬', name: 'AP Chemistry (Senior)', studentCount: 18, color: '#3730A3', teacher: 'Max Medina', grade: '12th', subject: 'Chemistry', department: 'Science' },
  { id: 'biology-9', emoji: '🌿', name: 'Biology', studentCount: 28, color: '#10b981', teacher: 'Max Medina', grade: '9th', subject: 'Biology', department: 'Science' },
  { id: 'honors-biology-10', emoji: '🔬', name: 'Honors Biology', studentCount: 26, color: '#059669', teacher: 'Max Medina', grade: '10th', subject: 'Biology', department: 'Science' },
  { id: 'ap-biology-11', emoji: '🧫', name: 'AP Biology', studentCount: 20, color: '#14b8a6', teacher: 'Max Medina', grade: '11th', subject: 'Biology', department: 'Science' },
  { id: 'ap-biology-12', emoji: '🦠', name: 'AP Biology (Senior)', studentCount: 16, color: '#0d9488', teacher: 'Max Medina', grade: '12th', subject: 'Biology', department: 'Science' },
  // Other teachers' classes (visible in admin view, Paris enrolled)
  { id: 'ap-english-10', emoji: '📚', name: 'AP English Language', studentCount: 24, color: '#f59e0b', teacher: 'Dr. Louise Grant', grade: '10th', subject: 'English', department: 'English' },
  { id: 'world-history-10', emoji: '🌍', name: 'World History', studentCount: 28, color: '#ef4444', teacher: 'Mr. James Sawyer', grade: '10th', subject: 'History', department: 'Social Studies' },
  { id: 'precalculus-honors-10', emoji: '📐', name: 'Precalculus Honors', studentCount: 22, color: '#3b82f6', teacher: 'Ms. Rachel Kim', grade: '10th', subject: 'Math', department: 'Math' },
  // 7th grade classes (Eli Geller enrolled)
  { id: 'science-7', emoji: '🔭', name: '7th Grade Science', studentCount: 26, color: '#8b5cf6', teacher: 'Ms. Angela Torres', grade: '7th', subject: 'Science', department: 'Science' },
  { id: 'english-7', emoji: '📖', name: '7th Grade English', studentCount: 24, color: '#ec4899', teacher: 'Mr. David Park', grade: '7th', subject: 'English', department: 'English' },
  { id: 'math-7', emoji: '🔢', name: '7th Grade Math', studentCount: 22, color: '#06b6d4', teacher: 'Mrs. Linda Hoffman', grade: '7th', subject: 'Math', department: 'Math' },
];

// ---------------------------------------------------------------------------
// Terms
// ---------------------------------------------------------------------------

export const terms: TermItem[] = [
  {
    id: 'spring-2025',
    label: 'spring 2025',
    status: 'invisible',
    durationSet: false,
  },
  {
    id: 'spring-2025-2',
    label: 'Spring 2025',
    status: 'invisible',
    durationSet: false,
  },
  {
    id: 'default',
    label: 'Default term',
    status: 'active',
    durationSet: true,
  },
];

// ---------------------------------------------------------------------------
// "Hey Sparky" dropdown items
// ---------------------------------------------------------------------------

export const sparkyChats = {
  /** Quick-start chat shortcuts (matches production "Start a chat" section). */
  startChatItems: [
    { id: 'sc-1', label: 'Lower reading level', emoji: '📄' },
    { id: 'sc-2', label: 'Create a worksheet', emoji: '📁' },
    { id: 'sc-3', label: 'Create a lesson plan', emoji: '🍔' },
    { id: 'sc-4', label: 'Create a grading rubric', emoji: '🎯' },
    { id: 'sc-5', label: 'Grade papers/worksheets', emoji: '💯' },
    { id: 'sc-6', label: 'Write report card comments', emoji: '📝' },
    { id: 'sc-7', label: 'Write an email', emoji: '💌' },
    { id: 'sc-8', label: 'Help me with something else', emoji: '🤔' },
  ],
  /** Activity creation shortcuts (matches production "Create an activity" section). */
  createActivityItems: [
    { id: 'ca-1', label: 'Quiz my students on material', emoji: '📊' },
    { id: 'ca-2', label: 'Give problem solving practice', emoji: '🧩' },
    { id: 'ca-3', label: 'Speak a world language with them', emoji: '🗣️' },
    { id: 'ca-4', label: 'Give them writing feedback', emoji: '✍️' },
    { id: 'ca-5', label: 'Debate against them', emoji: '🤹' },
    { id: 'ca-6', label: 'Tutor them on a topic', emoji: '📚' },
    { id: 'ca-7', label: 'Create a custom activity', emoji: '➕' },
  ],
} as const;

// ---------------------------------------------------------------------------
// Layout breakpoints & sidebar dimensions
// ---------------------------------------------------------------------------

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
} as const;

export const SIDEBAR_WIDTH = {
  expanded: 231,
  collapsed: 64,
} as const;

// ---------------------------------------------------------------------------
// Sparky quick-action chips per role
// ---------------------------------------------------------------------------

export const sparkyQuickActions = {
  teacher: [
    { id: 'tq-1', label: 'Lesson plan', emoji: '📋' },
    { id: 'tq-2', label: 'Rubric', emoji: '🎯' },
    { id: 'tq-3', label: 'Worksheet', emoji: '📝' },
    { id: 'tq-4', label: 'Grade papers', emoji: '💯' },
  ],
  admin: [
    { id: 'aq-1', label: 'School report', emoji: '📊' },
    { id: 'aq-2', label: 'Usage stats', emoji: '📈' },
    { id: 'aq-3', label: 'Curriculum gaps', emoji: '🔍' },
    { id: 'aq-4', label: 'Staff overview', emoji: '👥' },
  ],
  student: [
    { id: 'sq-1', label: 'Help with homework', emoji: '📚' },
    { id: 'sq-2', label: 'Quiz me', emoji: '🧠' },
    { id: 'sq-3', label: 'Explain this', emoji: '💡' },
    { id: 'sq-4', label: 'Study plan', emoji: '📅' },
  ],
  parent: [
    { id: 'pq-1', label: "How is Paris doing?", emoji: '📊' },
    { id: 'pq-2', label: 'Upcoming deadlines', emoji: '📅' },
    { id: 'pq-3', label: 'Teacher feedback', emoji: '💬' },
    { id: 'pq-4', label: "Eli's progress", emoji: '📈' },
  ],
} as const;

export const sparkyGreetings = {
  teacher: 'Hey! What would you like to work on today?',
  admin: 'Hi Dr. Chen! How can I help with school operations today?',
  student: 'Hey Paris! What would you like to learn today?',
  parent: 'Hi David! Ask me anything about Paris or Eli.',
} as const;

export const sparkyChatBoxPlaceholders = {
  teacher: 'Ask Sparky to create a lesson plan, rubric, or worksheet...',
  admin: 'Ask Sparky about school performance, generate reports...',
  student: 'Ask Sparky for help with homework, explain a concept, or quiz you...',
  parent: "Ask Sparky about your children's progress, upcoming deadlines...",
} as const;
