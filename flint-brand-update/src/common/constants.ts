// ---------------------------------------------------------------------------
// Flint K12 Brand Update -- Navigation, workspace & app-wide constants
// ---------------------------------------------------------------------------

import type {
  FlintClass,
  NavItem,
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

/** Primary sidebar links — teacher & admin (matches v1 IA). */
export const teacherNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/chats/new', label: 'My chats', icon: 'MessageSquare' },
  { href: '/activities', label: 'My activities', icon: 'Zap' },
  { href: '/analytics', label: 'Analytics', icon: 'ChartBar' },
];

/** Settings entry point (rendered after Analytics, matches v1). */
export const settingsNavItem: NavItem = {
  href: '/settings/general', label: 'Settings & members', icon: 'Settings',
};

/** Library links (below More Flint, above Classes). */
export const libraryNavItems: NavItem[] = [
  { href: '/libraries', label: 'School library', icon: 'Library' },
  { href: '/libraries/public', label: 'Public library', icon: 'Globe' },
];

/** Primary sidebar links — student (reduced set). */
export const studentNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/activities', label: 'My Work', icon: 'Zap' },
];

/** @deprecated Use teacherNavItems/studentNavItems instead */
export const mainNavItems: NavItem[] = [
  { href: '/notifications', label: 'Notifications', icon: 'Bell' },
  { href: '/search', label: 'Search', icon: 'Search' },
  { href: '/', label: 'Home', icon: 'Home' },
  { href: '/activities', label: 'My activities', icon: 'Zap' },
];

// ---------------------------------------------------------------------------
// Workspace
// ---------------------------------------------------------------------------

export const workspace = {
  id: 'ocean-school',
  name: 'Ocean School',
  logo: null as string | null,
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

/** Admin persona (Hanlin Charleston — Principal). */
export const adminUser: UserProfile = {
  id: 'admin-1',
  name: 'Hanlin Charleston',
  initials: 'HC',
  email: 'hanlin.charleston@oceanschool.edu',
  avatar:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face',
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

/** Paris's enrolled class IDs. */
export const studentClassIds = [
  'honors-chemistry-10',
  'honors-biology-10',
  'ap-english-10',
  'world-history-10',
  'precalculus-honors-10',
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
