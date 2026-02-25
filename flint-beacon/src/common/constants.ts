/* ── Flint Beacon — Constants & Navigation ── */

import type { FlintClass, UserProfile } from './types'

/* ── Navigation items ── */
export const mainNavItems = [
  { href: '/', label: 'Home', icon: 'Home' as const },
  { href: '/activities', label: 'Activities', icon: 'LayoutGrid' as const },
  { href: '/brainstorms', label: 'Brainstorms', icon: 'MessageCircle' as const },
  { href: '/gradebook', label: 'Gradebook', icon: 'Table2' as const },
  { href: '/analytics', label: 'Analytics', icon: 'BarChart3' as const },
  { href: '/calendar', label: 'Calendar', icon: 'CalendarDays' as const },
  { href: '/bulletin-board', label: 'Bulletin Board', icon: 'Megaphone' as const },
]

/* ── Mock classes ── */
export const mockClasses: FlintClass[] = [
  // Max Medina's science classes (7)
  { id: 'honors-chemistry-10', emoji: '⚗️', name: 'Honors Chemistry', studentCount: 24, color: '#6366f1', teacher: 'Max Medina', grade: '10th', subject: 'Chemistry', department: 'Science' },
  { id: 'ap-chemistry-11', emoji: '🧪', name: 'AP Chemistry', studentCount: 22, color: '#8b5cf6', teacher: 'Max Medina', grade: '11th', subject: 'Chemistry', department: 'Science' },
  { id: 'ap-chemistry-12', emoji: '🧬', name: 'AP Chemistry (Senior)', studentCount: 18, color: '#a855f7', teacher: 'Max Medina', grade: '12th', subject: 'Chemistry', department: 'Science' },
  { id: 'biology-9', emoji: '🌿', name: 'Biology', studentCount: 28, color: '#10b981', teacher: 'Max Medina', grade: '9th', subject: 'Biology', department: 'Science' },
  { id: 'honors-biology-10', emoji: '🔬', name: 'Honors Biology', studentCount: 26, color: '#059669', teacher: 'Max Medina', grade: '10th', subject: 'Biology', department: 'Science' },
  { id: 'ap-biology-11', emoji: '🧫', name: 'AP Biology', studentCount: 20, color: '#14b8a6', teacher: 'Max Medina', grade: '11th', subject: 'Biology', department: 'Science' },
  { id: 'ap-biology-12', emoji: '🦠', name: 'AP Biology (Senior)', studentCount: 16, color: '#0d9488', teacher: 'Max Medina', grade: '12th', subject: 'Biology', department: 'Science' },
  // Other teachers' classes (visible in admin view, Paris enrolled)
  { id: 'ap-english-10', emoji: '📚', name: 'AP English Language', studentCount: 24, color: '#f59e0b', teacher: 'Dr. Louise Grant', grade: '10th', subject: 'English', department: 'English' },
  { id: 'world-history-10', emoji: '🌍', name: 'World History', studentCount: 28, color: '#ef4444', teacher: 'Mr. James Sawyer', grade: '10th', subject: 'History', department: 'Social Studies' },
  { id: 'precalculus-honors-10', emoji: '📐', name: 'Precalculus Honors', studentCount: 22, color: '#3b82f6', teacher: 'Ms. Rachel Kim', grade: '10th', subject: 'Math', department: 'Math' },
]

/* ── Teacher user (Max Medina — Science teacher) ── */
export const currentUser: UserProfile = {
  id: 'user-1',
  name: 'Max Medina',
  initials: 'MM',
  email: 'max.medina@chiltonprep.edu',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
  role: 'teacher',
}

/* ── Admin user (Hanlin Charleston — Principal) ── */
export const adminUser: UserProfile = {
  id: 'admin-1',
  name: 'Hanlin Charleston',
  initials: 'HC',
  email: 'hanlin.charleston@chiltonprep.edu',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face',
  role: 'admin',
}

/* ── Student user (Paris Geller — 10th grade, high achiever) ── */
export const studentUser: UserProfile = {
  id: 'stu-1',
  name: 'Paris Geller',
  initials: 'PG',
  email: 'paris.geller@chiltonprep.edu',
  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
  role: 'student',
}

/* ── Student class enrollment (Paris's 5 classes) ── */
export const studentClassIds = ['honors-chemistry-10', 'honors-biology-10', 'ap-english-10', 'world-history-10', 'precalculus-honors-10']

/* ── Workspace info ── */
export const workspace = {
  id: 'chilton',
  name: 'Chilton Preparatory',
  logo: null as string | null, // Uses inline ChiltonCrest SVG component
}

/* ── Terms ── */
export const terms = [
  { id: '25-26', label: '2025-26 School Year', active: true },
  { id: '24-25', label: '2024-25 School Year' },
]

/* ── Breakpoints (matching Tailwind v4) ── */
export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
} as const

/* ── Sidebar widths ── */
export const SIDEBAR_WIDTH = {
  expanded: 231,
  collapsed: 56,
} as const

/* ── Sparky panel widths ── */
export const SPARKY_PANEL_WIDTH = 400
