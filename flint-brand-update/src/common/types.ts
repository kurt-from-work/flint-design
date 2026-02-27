// ---------------------------------------------------------------------------
// Flint K12 Brand Update -- Shared TypeScript interfaces
// ---------------------------------------------------------------------------

/** Role for persona switching (teacher, admin, student). */
export type Role = 'teacher' | 'admin' | 'student';

/** Authenticated user profile. */
export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  email: string;
  avatar: string | null;
  role: Role;
}

/** A Flint activity (flashcard set, quiz, chat-based lesson, etc.). */
export interface Activity {
  id: string;
  emoji: string;
  name: string;
  description: string;
  creatorName: string;
  creatorAvatar: string | null;
  createdAt: string;
  groupName?: string;
  groupEmoji?: string;
  assignmentLabel?: string;
  assignmentVariant?: 'blue' | 'green';
  visibility: 'unlisted' | 'open' | 'private';
  sessionCount: number;
  chatPreview: string;
}

/** A single chat conversation entry. */
export interface ChatItem {
  id: string;
  title: string;
  createdAt: string;
  preview?: string;
}

/** A workspace group (class section, cohort, etc.). */
export interface GroupItem {
  id: string;
  name: string;
  emoji: string;
  color: string;
  memberCount: number;
  createdAt: string;
  creatorName: string;
  visibility: 'unlisted' | 'open' | 'private';
}

/** A notification feed entry. */
export interface NotificationItem {
  id: string;
  message: string;
  createdAt: string;
  avatar?: string;
  icon?: string;
}

/** A workspace member (student, teacher, admin, or unassigned). */
export interface MemberItem {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  role: 'admin' | 'teacher' | 'student' | 'unassigned';
}

/** An academic term configuration. */
export interface TermItem {
  id: string;
  label: string;
  status: 'active' | 'invisible';
  durationSet: boolean;
}

/** Primary sidebar navigation link. */
export interface NavItem {
  href: string;
  label: string;
  icon: string;
}

/** Settings page sub-tab link. */
export interface SettingsTab {
  href: string;
  label: string;
  icon: string;
}

// ---------------------------------------------------------------------------
// Beacon-ported types (role system, gradebook, insights, student view)
// ---------------------------------------------------------------------------

/** A class/section (e.g. "Honors Chemistry 10th"). */
export interface FlintClass {
  id: string;
  emoji: string;
  name: string;
  studentCount: number;
  color: string;
  teacher?: string;
  grade?: string;
  subject?: string;
  department?: string;
}

/** A student enrolled in one or more classes. */
export interface Student {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  email?: string;
  grade?: string;
  classIds: string[];
  overallScore?: number;
  trend?: 'up' | 'down' | 'stable';
  strengths?: string[];
  areasOfGrowth?: string[];
  lastActive?: string;
}

/** A single gradebook score entry. */
export interface GradebookEntry {
  studentId: string;
  activityId: string;
  score: number | null;
  status: 'completed' | 'in-progress' | 'not-started';
  submittedAt?: string;
}

/** A metric card for homepage dashboards. */
export interface MetricData {
  label: string;
  value: number | string;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  unit?: string;
}

/** An insight card (needs-attention, opportunity, celebration). */
export interface InsightData {
  id: string;
  type: 'needs-attention' | 'opportunity' | 'celebration';
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  priority: 'high' | 'medium' | 'low';
}

/** A Beacon-style activity with scores/classes (used in teacher & admin views). */
export interface BeaconActivity {
  id: string;
  title: string;
  type: 'activity' | 'brainstorm';
  subject?: string;
  status: 'draft' | 'active' | 'completed' | 'archived';
  classIds: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  sessionCount: number;
  averageScore?: number;
  needsAttention?: number;
  icon?: string;
  dueDate?: string;
  source?: 'flint' | 'external';
}

/** A brainstorm conversation entry. */
export interface BrainstormConversation {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
  messageCount: number;
}

/** An assignment from the student's perspective. */
export interface StudentAssignment {
  id: string;
  activityId: string;
  title: string;
  classId: string;
  className: string;
  classEmoji: string;
  subject: string;
  dueDate: string;
  status: 'completed' | 'in-progress' | 'not-started';
  score: number | null;
  submittedAt: string | null;
}

/** A Sparky AI recommendation for students. */
export interface SparkyRecommendation {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
}

// ---------------------------------------------------------------------------
// Additional types for full page migration
// ---------------------------------------------------------------------------

/** A calendar event (assignment due date, meeting, etc.). */
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  classId?: string;
  type: 'assignment' | 'event' | 'meeting';
}

/** A bulletin board announcement. */
export interface BulletinPost {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  createdAt: string;
  pinned?: boolean;
}

/** A library of curated activities. */
export interface LibraryItem {
  id: string;
  title: string;
  subject: string;
  description: string;
  activityCount: number;
  author: string;
  popularity: number;
}

/** A notification in the notification feed. */
export interface Notification {
  id: string;
  avatars: string[];
  boldText: string;
  text: string;
  time: string;
  read: boolean;
}
