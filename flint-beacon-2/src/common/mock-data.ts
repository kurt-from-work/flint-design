// ---------------------------------------------------------------------------
// Flint K12 Brand Update -- Mock data for all pages
// ---------------------------------------------------------------------------

import type {
  Activity,
  BeaconActivity,
  BrainstormConversation,
  BulletinPost,
  CalendarEvent,
  ChatItem,
  GradebookEntry,
  GroupItem,
  InsightData,
  LibraryItem,
  MemberItem,
  MetricData,
  NotificationItem,
  ParentMessage,
  SparkyRecommendation,
  Student,
  StudentAssignment,
  ContentBlock,
  RubricEntry,
  BuilderChatMessage,
} from './types';

// ---------------------------------------------------------------------------
// Activities  (Home / My Activities)
// ---------------------------------------------------------------------------

export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    emoji: '\ud83c\uddeb\ud83c\uddf7',
    name: 'French Daily Routines Flashcards',
    description:
      'Practice everyday French vocabulary with spaced-repetition flashcards covering morning, afternoon, and evening routines.',
    creatorName: 'Kurt Jeske',
    creatorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-04-12T14:30:00Z',
    groupName: 'French 2',
    groupEmoji: '🇫🇷',
    assignmentLabel: 'Assigned · Due in 3 days',
    assignmentVariant: 'blue',
    visibility: 'open',
    sessionCount: 42,
    chatPreview: 'Translate "Je me brosse les dents" into English.',
  },
  {
    id: 'act-2',
    emoji: '\ud83c\udfa8',
    name: 'Design Wizard Chat',
    description:
      'An open-ended creative assistant that helps students brainstorm and critique design projects.',
    creatorName: 'Kurt Jeske',
    creatorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-03-28T09:15:00Z',
    visibility: 'open',
    sessionCount: 18,
    chatPreview: 'What color palette works best for a nature-themed poster?',
  },
  {
    id: 'act-3',
    emoji: '\ud83d\udcca',
    name: 'Mean Median Mode and Range Quiz',
    description:
      'Ten-question formative assessment on measures of central tendency for 6th-grade math.',
    creatorName: 'Thomas Steinman',
    creatorAvatar: null,
    createdAt: '2025-04-01T11:00:00Z',
    groupName: '6th Grade Math',
    groupEmoji: '📐',
    assignmentLabel: 'Assigned · Open',
    assignmentVariant: 'blue',
    visibility: 'open',
    sessionCount: 87,
    chatPreview:
      'Find the median of the data set: 3, 7, 7, 12, 15.',
  },
  {
    id: 'act-4',
    emoji: '\ud83d\udcdd',
    name: 'Persuasive Essay Peer Review',
    description:
      'Guided peer-review workflow where Sparky helps students give constructive feedback on persuasive essays.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-02-14T16:45:00Z',
    visibility: 'unlisted',
    sessionCount: 23,
    chatPreview:
      'Does this thesis statement clearly express a debatable claim?',
  },
  {
    id: 'act-5',
    emoji: '\ud83e\uddea',
    name: 'Lab Safety Scenarios',
    description:
      'Interactive scenarios teaching proper lab safety protocol through real-world situations.',
    creatorName: 'Kurt Jeske',
    creatorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-01-20T08:30:00Z',
    groupName: 'Honors Chemistry 10',
    groupEmoji: '⚗️',
    assignmentLabel: 'Ready for review',
    assignmentVariant: 'green',
    visibility: 'private',
    sessionCount: 56,
    chatPreview:
      'A student spills a chemical on their hand. What should they do first?',
  },
];

// ---------------------------------------------------------------------------
// Beacon-style Activities (18 — teacher/admin graded activities with scores)
// ---------------------------------------------------------------------------

export const beaconActivities: BeaconActivity[] = [
  // Chemistry activities
  { id: 'bact-1', title: 'Periodic Table Trends Quiz', type: 'activity', subject: 'Chemistry', status: 'active', classIds: ['honors-chemistry-10'], createdAt: '2026-02-10T09:00:00Z', updatedAt: '2026-02-21T14:30:00Z', createdBy: 'user-1', sessionCount: 22, averageScore: 86, needsAttention: 2, icon: 'table', dueDate: '2026-02-25', source: 'flint' },
  { id: 'bact-2', title: 'Stoichiometry Problem Set', type: 'activity', subject: 'Chemistry', status: 'active', classIds: ['honors-chemistry-10', 'ap-chemistry-11'], createdAt: '2026-02-12T10:00:00Z', updatedAt: '2026-02-20T11:00:00Z', createdBy: 'user-1', sessionCount: 38, averageScore: 79, needsAttention: 6, icon: 'calculator', dueDate: '2026-02-26', source: 'flint' },
  { id: 'bact-3', title: 'Acid-Base Titration Lab', type: 'activity', subject: 'Chemistry', status: 'active', classIds: ['ap-chemistry-11', 'ap-chemistry-12'], createdAt: '2026-02-14T08:00:00Z', updatedAt: '2026-02-19T16:00:00Z', createdBy: 'user-1', sessionCount: 34, averageScore: 82, needsAttention: 4, icon: 'flask', dueDate: '2026-02-28', source: 'flint' },
  { id: 'bact-4', title: 'Molecular Bonding Analysis', type: 'activity', subject: 'Chemistry', status: 'completed', classIds: ['honors-chemistry-10'], createdAt: '2026-01-20T09:00:00Z', updatedAt: '2026-02-05T10:00:00Z', createdBy: 'user-1', sessionCount: 24, averageScore: 88, needsAttention: 0, icon: 'file', source: 'flint' },
  { id: 'bact-5', title: 'Thermodynamics Unit Exam', type: 'activity', subject: 'Chemistry', status: 'active', classIds: ['ap-chemistry-12'], createdAt: '2026-02-18T08:00:00Z', updatedAt: '2026-02-22T09:00:00Z', createdBy: 'user-1', sessionCount: 16, averageScore: 77, needsAttention: 3, icon: 'calculator', dueDate: '2026-03-01', source: 'external' },
  { id: 'bact-6', title: 'Chemical Equilibrium Discussion', type: 'activity', subject: 'Chemistry', status: 'draft', classIds: ['ap-chemistry-11'], createdAt: '2026-02-22T08:00:00Z', updatedAt: '2026-02-22T08:00:00Z', createdBy: 'user-1', sessionCount: 0, averageScore: undefined, needsAttention: 0, icon: 'message', source: 'flint' },
  // Biology activities
  { id: 'bact-7', title: 'Cell Division Lab Report', type: 'activity', subject: 'Biology', status: 'active', classIds: ['honors-biology-10', 'ap-biology-11'], createdAt: '2026-02-08T09:00:00Z', updatedAt: '2026-02-20T15:00:00Z', createdBy: 'user-1', sessionCount: 40, averageScore: 83, needsAttention: 5, icon: 'flask', dueDate: '2026-02-24', source: 'flint' },
  { id: 'bact-8', title: 'Genetics Punnett Square Quiz', type: 'activity', subject: 'Biology', status: 'completed', classIds: ['biology-9'], createdAt: '2026-01-28T10:00:00Z', updatedAt: '2026-02-10T14:00:00Z', createdBy: 'user-1', sessionCount: 28, averageScore: 81, needsAttention: 0, icon: 'table', source: 'flint' },
  { id: 'bact-9', title: 'Ecosystem Analysis Project', type: 'activity', subject: 'Biology', status: 'active', classIds: ['honors-biology-10'], createdAt: '2026-02-15T09:00:00Z', updatedAt: '2026-02-21T10:00:00Z', createdBy: 'user-1', sessionCount: 24, averageScore: 87, needsAttention: 1, icon: 'file', dueDate: '2026-03-03', source: 'flint' },
  { id: 'bact-10', title: 'Photosynthesis vs Respiration', type: 'activity', subject: 'Biology', status: 'active', classIds: ['biology-9', 'honors-biology-10'], createdAt: '2026-02-05T08:00:00Z', updatedAt: '2026-02-18T12:00:00Z', createdBy: 'user-1', sessionCount: 48, averageScore: 85, needsAttention: 3, icon: 'bookmarked', dueDate: '2026-02-27', source: 'flint' },
  { id: 'bact-11', title: 'Evolution Evidence Presentation', type: 'activity', subject: 'Biology', status: 'completed', classIds: ['ap-biology-11', 'ap-biology-12'], createdAt: '2026-01-15T09:00:00Z', updatedAt: '2026-02-01T16:00:00Z', createdBy: 'user-1', sessionCount: 32, averageScore: 89, needsAttention: 0, icon: 'file', source: 'flint' },
  { id: 'bact-12', title: 'Human Anatomy Review', type: 'activity', subject: 'Biology', status: 'draft', classIds: ['ap-biology-12'], createdAt: '2026-02-21T08:00:00Z', updatedAt: '2026-02-21T08:00:00Z', createdBy: 'user-1', sessionCount: 0, averageScore: undefined, needsAttention: 0, icon: 'bookmarked', source: 'flint' },
  // External / in-class graded activities
  { id: 'bact-13', title: 'Lab Safety Assessment (In-Class)', type: 'activity', subject: 'Chemistry', status: 'completed', classIds: ['honors-chemistry-10', 'ap-chemistry-11', 'ap-chemistry-12'], createdAt: '2026-01-10T08:00:00Z', updatedAt: '2026-01-15T16:00:00Z', createdBy: 'user-1', sessionCount: 64, averageScore: 92, needsAttention: 0, icon: 'table', source: 'external' },
  { id: 'bact-14', title: 'Midterm Exam — Chemistry', type: 'activity', subject: 'Chemistry', status: 'active', classIds: ['honors-chemistry-10', 'ap-chemistry-11'], createdAt: '2026-02-20T08:00:00Z', updatedAt: '2026-02-22T10:00:00Z', createdBy: 'user-1', sessionCount: 42, averageScore: 80, needsAttention: 5, icon: 'calculator', dueDate: '2026-03-05', source: 'external' },
  { id: 'bact-15', title: 'Midterm Exam — Biology', type: 'activity', subject: 'Biology', status: 'active', classIds: ['honors-biology-10', 'ap-biology-11'], createdAt: '2026-02-20T08:00:00Z', updatedAt: '2026-02-22T10:00:00Z', createdBy: 'user-1', sessionCount: 40, averageScore: 83, needsAttention: 4, icon: 'calculator', dueDate: '2026-03-06', source: 'external' },
  { id: 'bact-16', title: 'Microscope Skills Practical', type: 'activity', subject: 'Biology', status: 'active', classIds: ['biology-9'], createdAt: '2026-02-17T09:00:00Z', updatedAt: '2026-02-21T14:00:00Z', createdBy: 'user-1', sessionCount: 26, averageScore: 90, needsAttention: 1, icon: 'flask', dueDate: '2026-02-25', source: 'external' },
  { id: 'bact-17', title: 'Organic Chemistry Intro', type: 'activity', subject: 'Chemistry', status: 'draft', classIds: ['ap-chemistry-12'], createdAt: '2026-02-23T08:00:00Z', updatedAt: '2026-02-23T08:00:00Z', createdBy: 'user-1', sessionCount: 0, averageScore: undefined, needsAttention: 0, icon: 'file', source: 'flint' },
  { id: 'bact-18', title: 'DNA Extraction Lab', type: 'activity', subject: 'Biology', status: 'archived', classIds: ['ap-biology-11'], createdAt: '2025-12-01T09:00:00Z', updatedAt: '2026-01-10T16:00:00Z', createdBy: 'user-1', sessionCount: 20, averageScore: 91, needsAttention: 0, icon: 'flask', source: 'flint' },
];

// ---------------------------------------------------------------------------
// Students (28 — enrolled in Max's classes, ~70% with avatars)
// ---------------------------------------------------------------------------

export const mockStudents: Student[] = [
  // Paris Geller — the student persona (enrolled in 5 classes: 2 Max's + 3 other teachers)
  { id: 'stu-1', name: 'Paris Geller', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face', initials: 'PG', email: 'paris.geller@chiltonprep.edu', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10', 'ap-english-10', 'world-history-10', 'precalculus-honors-10'], overallScore: 95, trend: 'up', strengths: ['Analytical reasoning', 'Lab technique', 'Scientific writing'], areasOfGrowth: ['Collaborative work'], lastActive: '1 hour ago' },
  // 10th graders (Honors Chemistry + Honors Biology)
  { id: 'stu-2', name: 'Ethan Nakamura', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face', initials: 'EN', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10'], overallScore: 88, trend: 'up', strengths: ['Problem solving', 'Data analysis'], areasOfGrowth: ['Written explanations'], lastActive: '3 hours ago' },
  { id: 'stu-3', name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face', initials: 'SC', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10'], overallScore: 91, trend: 'stable', strengths: ['Research', 'Lab reports'], areasOfGrowth: ['Oral presentations'], lastActive: '2 hours ago' },
  { id: 'stu-4', name: 'Marcus Williams', initials: 'MW', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10'], overallScore: 72, trend: 'down', strengths: ['Hands-on experiments'], areasOfGrowth: ['Chemical equations', 'Test preparation'], lastActive: '1 day ago' },
  { id: 'stu-5', name: 'Aria Patel', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=face', initials: 'AP', grade: '10th', classIds: ['honors-chemistry-10'], overallScore: 84, trend: 'up', strengths: ['Molecular modeling', 'Attention to detail'], areasOfGrowth: ['Time management'], lastActive: '4 hours ago' },
  { id: 'stu-6', name: 'Jordan Brooks', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=face', initials: 'JB', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10'], overallScore: 67, trend: 'down', strengths: ['Visual learning'], areasOfGrowth: ['Stoichiometry', 'Lab calculations'], lastActive: '2 days ago' },
  { id: 'stu-7', name: 'Isabella Torres', initials: 'IT', grade: '10th', classIds: ['honors-biology-10'], overallScore: 93, trend: 'up', strengths: ['Ecology', 'Scientific writing'], areasOfGrowth: ['Peer review'], lastActive: '5 hours ago' },
  { id: 'stu-8', name: 'Daniel Kim', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=64&h=64&fit=crop&crop=face', initials: 'DK', grade: '10th', classIds: ['honors-chemistry-10', 'honors-biology-10'], overallScore: 79, trend: 'stable', strengths: ['Lab technique'], areasOfGrowth: ['Abstract reasoning'], lastActive: '6 hours ago' },
  // 11th graders (AP Chemistry + AP Biology)
  { id: 'stu-9', name: 'Olivia Washington', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=64&h=64&fit=crop&crop=face', initials: 'OW', grade: '11th', classIds: ['ap-chemistry-11', 'ap-biology-11'], overallScore: 90, trend: 'up', strengths: ['Titration technique', 'Research design'], areasOfGrowth: ['Statistical analysis'], lastActive: '1 hour ago' },
  { id: 'stu-10', name: "Liam O'Connor", initials: 'LO', grade: '11th', classIds: ['ap-chemistry-11', 'ap-biology-11'], overallScore: 86, trend: 'stable', strengths: ['Chemical equilibrium', 'Genetics'], areasOfGrowth: ['Lab report formatting'], lastActive: '3 hours ago' },
  { id: 'stu-11', name: 'Zara Ahmed', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=face', initials: 'ZA', grade: '11th', classIds: ['ap-chemistry-11'], overallScore: 94, trend: 'up', strengths: ['Organic chemistry', 'Critical thinking'], areasOfGrowth: ['Group lab work'], lastActive: '2 hours ago' },
  { id: 'stu-12', name: 'Ryan Mehta', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=64&h=64&fit=crop&crop=face', initials: 'RM', grade: '11th', classIds: ['ap-chemistry-11', 'ap-biology-11'], overallScore: 75, trend: 'down', strengths: ['Lab enthusiasm'], areasOfGrowth: ['Thermodynamics', 'Time management'], lastActive: '1 day ago' },
  { id: 'stu-13', name: 'Maya Johnson', initials: 'MJ', grade: '11th', classIds: ['ap-biology-11'], overallScore: 88, trend: 'up', strengths: ['Evolution concepts', 'Essay writing'], areasOfGrowth: ['Molecular biology'], lastActive: '4 hours ago' },
  { id: 'stu-14', name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=64&h=64&fit=crop&crop=face', initials: 'AR', grade: '11th', classIds: ['ap-chemistry-11', 'ap-biology-11'], overallScore: 82, trend: 'stable', strengths: ['Data interpretation'], areasOfGrowth: ['Acid-base concepts'], lastActive: '5 hours ago' },
  // 12th graders (AP Chemistry Senior + AP Biology Senior)
  { id: 'stu-15', name: 'Emma Fitzgerald', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop&crop=face', initials: 'EF', grade: '12th', classIds: ['ap-chemistry-12', 'ap-biology-12'], overallScore: 96, trend: 'up', strengths: ['Advanced organic chemistry', 'Research methodology'], areasOfGrowth: ['Mentoring peers'], lastActive: '1 hour ago' },
  { id: 'stu-16', name: 'James Park', initials: 'JP', grade: '12th', classIds: ['ap-chemistry-12', 'ap-biology-12'], overallScore: 91, trend: 'stable', strengths: ['Thermodynamics', 'Anatomy'], areasOfGrowth: ['Lab documentation'], lastActive: '3 hours ago' },
  { id: 'stu-17', name: 'Chloe Martinez', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=64&h=64&fit=crop&crop=face', initials: 'CM', grade: '12th', classIds: ['ap-chemistry-12'], overallScore: 87, trend: 'up', strengths: ['Chemical kinetics'], areasOfGrowth: ['Equilibrium calculations'], lastActive: '6 hours ago' },
  { id: 'stu-18', name: 'Nathan Lee', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=64&h=64&fit=crop&crop=face', initials: 'NL', grade: '12th', classIds: ['ap-biology-12'], overallScore: 93, trend: 'up', strengths: ['Molecular biology', 'Bioinformatics'], areasOfGrowth: ['Ecology fieldwork'], lastActive: '2 hours ago' },
  // 9th graders (Biology)
  { id: 'stu-19', name: 'Mia Thompson', avatar: 'https://images.unsplash.com/photo-1502767089025-6572583495f9?w=64&h=64&fit=crop&crop=face', initials: 'MT', grade: '9th', classIds: ['biology-9'], overallScore: 85, trend: 'up', strengths: ['Curiosity', 'Lab journal'], areasOfGrowth: ['Scientific vocabulary'], lastActive: '4 hours ago' },
  { id: 'stu-20', name: 'Tyler Jackson', initials: 'TJ', grade: '9th', classIds: ['biology-9'], overallScore: 71, trend: 'down', strengths: ['Hands-on learning'], areasOfGrowth: ['Cell biology concepts', 'Study habits'], lastActive: '2 days ago' },
  { id: 'stu-21', name: 'Ava Petrov', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=64&h=64&fit=crop&crop=face', initials: 'AVP', grade: '9th', classIds: ['biology-9'], overallScore: 89, trend: 'stable', strengths: ['Ecosystem understanding', 'Note-taking'], areasOfGrowth: ['Lab technique'], lastActive: '3 hours ago' },
  { id: 'stu-22', name: 'Samuel Wright', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=64&h=64&fit=crop&crop=face', initials: 'SW', grade: '9th', classIds: ['biology-9'], overallScore: 78, trend: 'up', strengths: ['Classification'], areasOfGrowth: ['Lab report writing'], lastActive: '5 hours ago' },
  { id: 'stu-23', name: 'Grace Liu', initials: 'GL', grade: '9th', classIds: ['biology-9'], overallScore: 92, trend: 'up', strengths: ['Scientific method', 'Data collection'], areasOfGrowth: ['Hypothesis formation'], lastActive: '1 hour ago' },
  // Additional students spread across classes
  { id: 'stu-24', name: 'Noah Bennett', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=64&h=64&fit=crop&crop=face', initials: 'NB', grade: '10th', classIds: ['honors-chemistry-10'], overallScore: 76, trend: 'stable', strengths: ['Visual models'], areasOfGrowth: ['Balancing equations', 'Test anxiety'], lastActive: '1 day ago' },
  { id: 'stu-25', name: 'Hannah Cooper', initials: 'HC', grade: '11th', classIds: ['ap-chemistry-11'], overallScore: 83, trend: 'up', strengths: ['Lab precision'], areasOfGrowth: ['Reaction mechanisms'], lastActive: '6 hours ago' },
  { id: 'stu-26', name: 'Oscar Ramirez', avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=64&h=64&fit=crop&crop=face', initials: 'ORA', grade: '12th', classIds: ['ap-chemistry-12', 'ap-biology-12'], overallScore: 89, trend: 'stable', strengths: ['Biochemistry', 'Lab technique'], areasOfGrowth: ['Time management'], lastActive: '4 hours ago' },
  { id: 'stu-27', name: 'Lily Chang', avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=64&h=64&fit=crop&crop=face', initials: 'LC', grade: '10th', classIds: ['honors-biology-10'], overallScore: 86, trend: 'up', strengths: ['Genetics', 'Research skills'], areasOfGrowth: ['Data visualization'], lastActive: '2 hours ago' },
  { id: 'stu-28', name: 'David Okafor', initials: 'DO', grade: '11th', classIds: ['ap-biology-11'], overallScore: 80, trend: 'stable', strengths: ['Field observation'], areasOfGrowth: ['Molecular biology', 'Lab calculations'], lastActive: '8 hours ago' },
];

// ---------------------------------------------------------------------------
// Teacher Insights (Max Medina)
// ---------------------------------------------------------------------------

export const teacherInsights: InsightData[] = [
  {
    id: 'ins-1',
    type: 'needs-attention',
    title: '3 students struggling in Honors Chemistry',
    description: 'Marcus, Jordan, and Noah scored below 75% on the last 3 activities. Consider targeted review or office hours sessions.',
    actionLabel: 'View students',
    actionHref: '/analytics',
    priority: 'high',
  },
  {
    id: 'ins-2',
    type: 'needs-attention',
    title: '6 unfinished Stoichiometry submissions',
    description: "The Stoichiometry Problem Set closes tomorrow. 6 students across Honors Chemistry and AP Chemistry haven't submitted yet.",
    actionLabel: 'Open gradebook',
    actionHref: '/gradebook',
    priority: 'high',
  },
  {
    id: 'ins-3',
    type: 'celebration',
    title: 'AP Biology scores trending up — 91% avg',
    description: 'Your AP Biology classes improved from 84% to 91% average over the past month. Excellent progress across both sections!',
    actionLabel: 'View analytics',
    actionHref: '/analytics',
    priority: 'low',
  },
];

// ---------------------------------------------------------------------------
// Admin Insights (Hanlin Charleston)
// ---------------------------------------------------------------------------

export const adminInsights: InsightData[] = [
  {
    id: 'adm-ins-1',
    type: 'celebration',
    title: 'Science department showing strongest growth',
    description: "Science scores up 8% school-wide this quarter, led by Mr. Medina's chemistry and biology classes. Consider sharing best practices across departments.",
    actionLabel: 'View Science analytics',
    actionHref: '/analytics',
    priority: 'low',
  },
  {
    id: 'adm-ins-2',
    type: 'opportunity',
    title: '12 students flagged for attendance concerns',
    description: 'These students have missed 3+ sessions this week across multiple classes. Early intervention recommended before midterms.',
    actionLabel: 'View students',
    actionHref: '/analytics',
    priority: 'high',
  },
  {
    id: 'adm-ins-3',
    type: 'celebration',
    title: 'Sparky AI adoption up 45% this quarter',
    description: '89% of Chilton Preparatory teachers are active Flint users this week. Students are averaging 6.2 Sparky interactions per session — highest in our district.',
    actionLabel: 'View usage',
    actionHref: '/analytics',
    priority: 'low',
  },
];

// ---------------------------------------------------------------------------
// Teacher Metrics (homepage summary)
// ---------------------------------------------------------------------------

export const teacherMetrics: MetricData[] = [
  { label: 'Active activities', value: 12, change: 3, trend: 'up' },
  { label: 'Students needing attention', value: 5, change: -1, trend: 'down' },
  { label: 'Avg. class score', value: 84, unit: '%', change: 4, trend: 'up' },
  { label: 'Sessions this week', value: 218, change: 24, trend: 'up' },
];

// ---------------------------------------------------------------------------
// Admin Metrics (dashboard)
// ---------------------------------------------------------------------------

export const adminMetrics: MetricData[] = [
  { label: 'Active teachers', value: 42, change: 3, trend: 'up' },
  { label: 'Student sessions', value: '3,847', change: 312, trend: 'up' },
  { label: 'Chats created', value: '1,284', change: 89, trend: 'up' },
  { label: 'Activities created', value: 156, change: 18, trend: 'up' },
  { label: 'Sparky conversations', value: 892, change: 127, trend: 'up' },
  { label: 'Classes active', value: 68, change: 4, trend: 'up' },
];

// ---------------------------------------------------------------------------
// Recent items for teacher homepage
// ---------------------------------------------------------------------------

export const recentItems = [
  { icon: 'table' as const, type: 'Activity', title: 'Periodic Table Trends Quiz', time: '2 hours ago', color: 'peach' as const, href: '/activities', emoji: '⚗️' },
  { icon: 'calculator' as const, type: 'Activity', title: 'Stoichiometry Problem Set', time: '4 hours ago', color: 'blue' as const, href: '/activities', emoji: '🧪' },
  { icon: 'message' as const, type: 'Brainstorm', title: 'Lab safety protocol review', time: '1 day ago', color: 'green' as const, href: '/chats', emoji: '🛡️' },
  { icon: 'flask' as const, type: 'Activity', title: 'Acid-Base Titration Lab', time: '2 days ago', color: 'purple' as const, href: '/activities', emoji: '🧫' },
];

// ---------------------------------------------------------------------------
// Professional development (teacher)
// ---------------------------------------------------------------------------

export const professionalDev = [
  { title: 'Sparky for Lab Sciences', desc: 'Design interactive lab simulations with AI-powered student guidance', color: 'blue' as const, icon: 'bot' as const, emoji: '🤖' },
  { title: 'AI-Powered Assessment Design', desc: 'Create adaptive quizzes that adjust to student performance levels', color: 'green' as const, icon: 'lightbulb' as const, emoji: '💡' },
  { title: 'Data-Driven Instruction', desc: 'Using Flint analytics to personalize science instruction for every learner', color: 'purple' as const, icon: 'trending' as const, emoji: '📈' },
];

// ---------------------------------------------------------------------------
// Admin professional development (Sparky capabilities & AI literacy)
// ---------------------------------------------------------------------------

export const adminProfessionalDev = [
  { title: 'Sparky Capabilities Overview', desc: 'Comprehensive overview of Sparky AI features for classroom use across all subjects', color: 'blue' as const, icon: 'bot' as const, emoji: '🤖' },
  { title: 'AI Literacy for Educators', desc: 'Train your staff on responsible AI usage and help them integrate Sparky into daily teaching', color: 'green' as const, icon: 'lightbulb' as const, emoji: '🧠' },
  { title: 'Sharing AI Best Practices', desc: 'Strategies for fostering AI literacy among both students and teachers school-wide', color: 'purple' as const, icon: 'trending' as const, emoji: '🤝' },
];

// ---------------------------------------------------------------------------
// Admin recent activity (school-wide)
// ---------------------------------------------------------------------------

export const adminRecentActivity = [
  { teacher: 'Max Medina', action: 'created', item: 'Periodic Table Trends Quiz', time: '2 hours ago' },
  { teacher: 'Dr. Louise Grant', action: 'graded', item: 'AP English Rhetorical Analysis', time: '3 hours ago' },
  { teacher: 'Ms. Rachel Kim', action: 'created', item: 'Precalculus Integration Test', time: '4 hours ago' },
  { teacher: 'Mr. James Sawyer', action: 'shared', item: 'World War II Document Analysis', time: '5 hours ago' },
  { teacher: 'Ms. Patricia Yang', action: 'created', item: 'Spanish Conversation Practice', time: '6 hours ago' },
];

// ---------------------------------------------------------------------------
// Gradebook entries (seed data for gradebook context overlay)
// ---------------------------------------------------------------------------

export const mockGradebookEntries: GradebookEntry[] = [
  // Paris Geller (stu-1) — high achiever
  { studentId: 'stu-1', activityId: 'bact-1', score: 96, status: 'completed', submittedAt: '2026-02-21T14:00:00Z' },
  { studentId: 'stu-1', activityId: 'bact-2', score: 94, status: 'completed', submittedAt: '2026-02-20T10:00:00Z' },
  { studentId: 'stu-1', activityId: 'bact-4', score: 97, status: 'completed', submittedAt: '2026-02-04T09:00:00Z' },
  { studentId: 'stu-1', activityId: 'bact-7', score: 95, status: 'completed', submittedAt: '2026-02-19T15:00:00Z' },
  { studentId: 'stu-1', activityId: 'bact-9', score: null, status: 'in-progress' },
  { studentId: 'stu-1', activityId: 'bact-10', score: 93, status: 'completed', submittedAt: '2026-02-17T12:00:00Z' },
  { studentId: 'stu-1', activityId: 'bact-13', score: 98, status: 'completed', submittedAt: '2026-01-14T10:00:00Z' },
  // Ethan Nakamura (stu-2)
  { studentId: 'stu-2', activityId: 'bact-1', score: 88, status: 'completed', submittedAt: '2026-02-21T15:00:00Z' },
  { studentId: 'stu-2', activityId: 'bact-2', score: 82, status: 'completed', submittedAt: '2026-02-20T11:00:00Z' },
  { studentId: 'stu-2', activityId: 'bact-7', score: 85, status: 'completed', submittedAt: '2026-02-19T16:00:00Z' },
  { studentId: 'stu-2', activityId: 'bact-10', score: 87, status: 'completed', submittedAt: '2026-02-17T13:00:00Z' },
  // Marcus Williams (stu-4) — struggling
  { studentId: 'stu-4', activityId: 'bact-1', score: 68, status: 'completed', submittedAt: '2026-02-21T16:00:00Z' },
  { studentId: 'stu-4', activityId: 'bact-2', score: 62, status: 'completed', submittedAt: '2026-02-20T14:00:00Z' },
  { studentId: 'stu-4', activityId: 'bact-4', score: 71, status: 'completed', submittedAt: '2026-02-05T10:00:00Z' },
  // Jordan Brooks (stu-6) — struggling
  { studentId: 'stu-6', activityId: 'bact-1', score: 65, status: 'completed', submittedAt: '2026-02-21T17:00:00Z' },
  { studentId: 'stu-6', activityId: 'bact-2', score: null, status: 'not-started' },
  { studentId: 'stu-6', activityId: 'bact-7', score: 67, status: 'completed', submittedAt: '2026-02-20T15:00:00Z' },
  // Emma Fitzgerald (stu-15) — top senior
  { studentId: 'stu-15', activityId: 'bact-3', score: 98, status: 'completed', submittedAt: '2026-02-18T14:00:00Z' },
  { studentId: 'stu-15', activityId: 'bact-5', score: 95, status: 'completed', submittedAt: '2026-02-21T10:00:00Z' },
  { studentId: 'stu-15', activityId: 'bact-11', score: 97, status: 'completed', submittedAt: '2026-01-30T16:00:00Z' },
  // Tyler Jackson (stu-20) — struggling 9th grader
  { studentId: 'stu-20', activityId: 'bact-8', score: 64, status: 'completed', submittedAt: '2026-02-09T14:00:00Z' },
  { studentId: 'stu-20', activityId: 'bact-10', score: 68, status: 'completed', submittedAt: '2026-02-17T14:00:00Z' },
  { studentId: 'stu-20', activityId: 'bact-16', score: null, status: 'not-started' },
];

// ---------------------------------------------------------------------------
// Student Assignments (Paris Geller's perspective — 8 assignments from 5 classes)
// ---------------------------------------------------------------------------

export const studentAssignments: StudentAssignment[] = [
  // Completed
  {
    id: 'sa-1',
    activityId: 'bact-1',
    title: 'Periodic Table Trends Quiz',
    classId: 'honors-chemistry-10',
    className: 'Honors Chemistry',
    classEmoji: '⚗️',
    subject: 'Chemistry',
    dueDate: '2026-02-25',
    status: 'completed',
    score: 96,
    submittedAt: '2026-02-21T14:00:00Z',
  },
  {
    id: 'sa-2',
    activityId: 'bact-4',
    title: 'Molecular Bonding Analysis',
    classId: 'honors-chemistry-10',
    className: 'Honors Chemistry',
    classEmoji: '⚗️',
    subject: 'Chemistry',
    dueDate: '2026-02-05',
    status: 'completed',
    score: 97,
    submittedAt: '2026-02-04T09:00:00Z',
  },
  {
    id: 'sa-3',
    activityId: 'bact-10',
    title: 'Photosynthesis vs Respiration',
    classId: 'honors-biology-10',
    className: 'Honors Biology',
    classEmoji: '🔬',
    subject: 'Biology',
    dueDate: '2026-02-27',
    status: 'completed',
    score: 93,
    submittedAt: '2026-02-17T12:00:00Z',
  },
  // In-progress
  {
    id: 'sa-4',
    activityId: 'bact-2',
    title: 'Stoichiometry Problem Set',
    classId: 'honors-chemistry-10',
    className: 'Honors Chemistry',
    classEmoji: '⚗️',
    subject: 'Chemistry',
    dueDate: '2026-02-26',
    status: 'in-progress',
    score: null,
    submittedAt: null,
  },
  {
    id: 'sa-5',
    activityId: 'bact-9',
    title: 'Ecosystem Analysis Project',
    classId: 'honors-biology-10',
    className: 'Honors Biology',
    classEmoji: '🔬',
    subject: 'Biology',
    dueDate: '2026-03-03',
    status: 'in-progress',
    score: null,
    submittedAt: null,
  },
  // Not started
  {
    id: 'sa-6',
    activityId: 'bact-7',
    title: 'Cell Division Lab Report',
    classId: 'honors-biology-10',
    className: 'Honors Biology',
    classEmoji: '🔬',
    subject: 'Biology',
    dueDate: '2026-02-24',
    status: 'not-started',
    score: null,
    submittedAt: null,
  },
  {
    id: 'sa-7',
    activityId: 'bact-14',
    title: 'Midterm Exam — Chemistry',
    classId: 'honors-chemistry-10',
    className: 'Honors Chemistry',
    classEmoji: '⚗️',
    subject: 'Chemistry',
    dueDate: '2026-03-05',
    status: 'not-started',
    score: null,
    submittedAt: null,
  },
  {
    id: 'sa-8',
    activityId: 'bact-15',
    title: 'Midterm Exam — Biology',
    classId: 'honors-biology-10',
    className: 'Honors Biology',
    classEmoji: '🔬',
    subject: 'Biology',
    dueDate: '2026-03-06',
    status: 'not-started',
    score: null,
    submittedAt: null,
  },
];

// ---------------------------------------------------------------------------
// Sparky Recommendations for student (Paris Geller)
// ---------------------------------------------------------------------------

export const sparkyRecommendations: SparkyRecommendation[] = [
  {
    id: 'rec-1',
    title: 'Stoichiometry Practice Problems',
    description: 'Your Stoichiometry Problem Set is due soon. Sparky has extra practice problems to help you master mole conversions and limiting reagents.',
    subject: 'Chemistry',
    difficulty: 'medium',
    estimatedTime: '15 min',
  },
  {
    id: 'rec-2',
    title: 'Cell Division Deep Dive',
    description: 'Based on your upcoming Cell Division Lab Report, review the stages of mitosis and meiosis with interactive diagrams.',
    subject: 'Biology',
    difficulty: 'medium',
    estimatedTime: '20 min',
  },
  {
    id: 'rec-3',
    title: 'Periodic Table Trends Mastery',
    description: 'You scored 96% on the quiz — excellent! Challenge yourself with these advanced electronegativity and ionization energy problems.',
    subject: 'Chemistry',
    difficulty: 'hard',
    estimatedTime: '12 min',
  },
  {
    id: 'rec-4',
    title: 'Ecosystem Vocabulary Review',
    description: 'Quick review of key ecology terms and concepts before your Ecosystem Analysis Project deadline.',
    subject: 'Biology',
    difficulty: 'easy',
    estimatedTime: '8 min',
  },
];

// ---------------------------------------------------------------------------
// "Fun with Sparky" activities for students (AI learning focus)
// ---------------------------------------------------------------------------

export const funWithSparky = [
  { title: 'AI Study Buddy Techniques', desc: 'Learn how to ask Sparky the right questions to get the best study help and explanations', color: 'blue' as const, icon: 'bot' as const, emoji: '🤖' },
  { title: 'Prompt Crafting for Homework', desc: 'Master the art of writing clear prompts so Sparky can help you work through tough problems step by step', color: 'green' as const, icon: 'lightbulb' as const, emoji: '✏️' },
  { title: 'Fact-Checking with AI', desc: 'Learn how to verify information from AI responses and build critical thinking skills', color: 'purple' as const, icon: 'trending' as const, emoji: '🔍' },
];

// ---------------------------------------------------------------------------
// Chats  (My Chats)
// ---------------------------------------------------------------------------

export const mockChats: ChatItem[] = [
  {
    id: 'chat-1',
    title: 'Student Flint Usage Data...',
    createdAt: '2025-04-18T10:22:00Z',
    preview:
      'Analyzing weekly active student counts and session durations across all activities.',
  },
  {
    id: 'chat-2',
    title: 'Flint Usage Analysis and F...',
    createdAt: '2025-04-17T15:05:00Z',
    preview:
      'Comparing feature adoption rates between teacher and student roles.',
  },
  {
    id: 'chat-3',
    title: 'Improving French Langua...',
    createdAt: '2025-04-15T09:30:00Z',
    preview:
      'Strategies to increase engagement with the French flashcard activity.',
  },
  {
    id: 'chat-4',
    title: 'Casual AI Greeting',
    createdAt: '2025-04-12T14:00:00Z',
    preview: 'Hey Sparky, just testing a quick hello!',
  },
  {
    id: 'chat-5',
    title: 'Understanding ActivityRe...',
    createdAt: '2025-04-10T11:45:00Z',
    preview:
      'Breaking down the ActivityReport component data model and API shape.',
  },
];

// ---------------------------------------------------------------------------
// Members  (Settings > Members)
// ---------------------------------------------------------------------------

export const mockMembers: MemberItem[] = [
  {
    id: 'mem-1',
    name: 'Sohan Choudhury',
    email: 'sohan.choudhury@chiltonprep.edu',
    avatar: null,
    role: 'admin',
  },
  {
    id: 'mem-2',
    name: 'Sanskar Agrawal',
    email: 'sanskar.agrawal@chiltonprep.edu',
    avatar: null,
    role: 'unassigned',
  },
  {
    id: 'mem-3',
    name: 'Thomas Steinman',
    email: 'thomas.steinman@chiltonprep.edu',
    avatar: null,
    role: 'admin',
  },
  {
    id: 'mem-4',
    name: 'Kurt Jeske',
    email: 'kurt.jeske@chiltonprep.edu',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    role: 'admin',
  },
  {
    id: 'mem-5',
    name: 'Lulu Gao',
    email: 'lulu.gao@chiltonprep.edu',
    avatar: null,
    role: 'student',
  },
  {
    id: 'mem-6',
    name: 'Maria Gonzalez',
    email: 'maria.gonzalez@chiltonprep.edu',
    avatar: null,
    role: 'teacher',
  },
  {
    id: 'mem-7',
    name: 'James Park',
    email: 'james.park@chiltonprep.edu',
    avatar: null,
    role: 'student',
  },
  {
    id: 'mem-8',
    name: 'Priya Patel',
    email: 'priya.patel@chiltonprep.edu',
    avatar: null,
    role: 'teacher',
  },
  {
    id: 'mem-9',
    name: 'David Kim',
    email: 'david.kim@chiltonprep.edu',
    avatar: null,
    role: 'student',
  },
  {
    id: 'mem-10',
    name: 'Rachel Chen',
    email: 'rachel.chen@chiltonprep.edu',
    avatar: null,
    role: 'unassigned',
  },
];

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    message:
      'Graphing Lines and Geometry Review activity was shared with your workspace.',
    createdAt: '2025-04-18T08:00:00Z',
    icon: 'Share2',
  },
  {
    id: 'notif-2',
    message: 'Lulu Gao created a chat in French Daily Routines Flashcards.',
    createdAt: '2025-04-17T14:22:00Z',
    avatar: undefined,
  },
  {
    id: 'notif-3',
    message:
      'Thomas Steinman published Mean Median Mode and Range Quiz to the school library.',
    createdAt: '2025-04-16T09:10:00Z',
    avatar: undefined,
  },
  {
    id: 'notif-4',
    message: 'New member Sanskar Agrawal joined Chilton Preparatory.',
    createdAt: '2025-04-15T17:30:00Z',
    icon: 'UserPlus',
  },
  {
    id: 'notif-5',
    message:
      'Your activity Lab Safety Scenarios reached 50 sessions!',
    createdAt: '2025-04-14T12:00:00Z',
    icon: 'Trophy',
  },
];

// ---------------------------------------------------------------------------
// Groups  (Home sidebar)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Teacher groups (Max Medina — 8 science-focused groups)
// ---------------------------------------------------------------------------

export const teacherGroups: GroupItem[] = [
  { id: 'grp-t1', name: 'Honors Chemistry 10', emoji: '⚗️', color: '#6366f1', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t2', name: 'AP Chemistry 11', emoji: '🧪', color: '#818CF8', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t3', name: 'AP Chemistry Senior', emoji: '🧬', color: '#3730A3', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t4', name: 'Biology 9', emoji: '🌿', color: '#10b981', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t5', name: 'Honors Biology 10', emoji: '🔬', color: '#059669', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t6', name: 'AP Biology 11', emoji: '🧫', color: '#14b8a6', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t7', name: 'AP Biology Senior', emoji: '🦠', color: '#0d9488', memberCount: 16, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-t8', name: 'Science Dept Planning', emoji: '📋', color: '#8b5cf6', memberCount: 8, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Max Medina', visibility: 'private' },
];

// ---------------------------------------------------------------------------
// Student groups (Paris Geller — 8 different-subject groups)
// ---------------------------------------------------------------------------

export const studentGroups: GroupItem[] = [
  { id: 'grp-s1', name: 'Honors Chemistry 10', emoji: '⚗️', color: '#6366f1', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-s2', name: 'Honors Biology 10', emoji: '🔬', color: '#059669', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-s3', name: 'AP English Language', emoji: '📚', color: '#f59e0b', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-s4', name: 'World History', emoji: '🌍', color: '#ef4444', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-s5', name: 'Precalculus Honors', emoji: '📐', color: '#3b82f6', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-s6', name: 'Studio Art', emoji: '🎨', color: '#ec4899', memberCount: 18, createdAt: '2025-08-20T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-s7', name: 'PE & Wellness', emoji: '🏃', color: '#22c55e', memberCount: 30, createdAt: '2025-08-20T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-s8', name: 'Student Council', emoji: '🏛️', color: '#a855f7', memberCount: 15, createdAt: '2025-09-05T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
];

// ---------------------------------------------------------------------------
// Admin groups (~100 — all teachers' groups across the school)
// ---------------------------------------------------------------------------

export const adminGroups: GroupItem[] = [
  // Science (Max Medina) — 7
  { id: 'grp-a1', name: 'Honors Chemistry 10', emoji: '⚗️', color: '#6366f1', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a2', name: 'AP Chemistry 11', emoji: '🧪', color: '#818CF8', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a3', name: 'AP Chemistry Senior', emoji: '🧬', color: '#3730A3', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a4', name: 'Biology 9', emoji: '🌿', color: '#10b981', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a5', name: 'Honors Biology 10', emoji: '🔬', color: '#059669', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a6', name: 'AP Biology 11', emoji: '🧫', color: '#14b8a6', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  { id: 'grp-a7', name: 'AP Biology Senior', emoji: '🦠', color: '#0d9488', memberCount: 16, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Max Medina', visibility: 'open' },
  // English (Dr. Louise Grant) — 8
  { id: 'grp-a8', name: 'English 9', emoji: '📖', color: '#f59e0b', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a9', name: 'AP English Language 10', emoji: '📚', color: '#d97706', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a10', name: 'American Literature 11', emoji: '🗽', color: '#b45309', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a11', name: 'AP English Lit 12', emoji: '✍️', color: '#92400e', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a12', name: 'Creative Writing', emoji: '🖊️', color: '#78350f', memberCount: 18, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a13', name: 'Journalism', emoji: '📰', color: '#fbbf24', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a14', name: 'Speech & Debate', emoji: '🎤', color: '#fcd34d', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  { id: 'grp-a15', name: 'Reading Workshop 9', emoji: '📕', color: '#fde68a', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Dr. Louise Grant', visibility: 'open' },
  // Math (Ms. Rachel Kim) — 8
  { id: 'grp-a16', name: 'Algebra 1', emoji: '🔢', color: '#3b82f6', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a17', name: 'Geometry', emoji: '📐', color: '#2563eb', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a18', name: 'Algebra 2', emoji: '➕', color: '#1d4ed8', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a19', name: 'Precalculus Honors', emoji: '📊', color: '#1e40af', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a20', name: 'AP Calculus AB', emoji: '∫', color: '#1e3a8a', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a21', name: 'AP Calculus BC', emoji: '∑', color: '#172554', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a22', name: 'AP Statistics', emoji: '📈', color: '#60a5fa', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  { id: 'grp-a23', name: 'Math Lab 9', emoji: '🧮', color: '#93c5fd', memberCount: 15, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Rachel Kim', visibility: 'open' },
  // Social Studies (Mr. James Sawyer) — 8
  { id: 'grp-a24', name: 'World Geography 9', emoji: '🗺️', color: '#ef4444', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a25', name: 'World History 10', emoji: '🌍', color: '#dc2626', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a26', name: 'US History 11', emoji: '🇺🇸', color: '#b91c1c', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a27', name: 'AP US History', emoji: '📜', color: '#991b1b', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a28', name: 'AP Government', emoji: '🏛️', color: '#7f1d1d', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a29', name: 'Economics', emoji: '💰', color: '#f87171', memberCount: 24, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a30', name: 'AP European History', emoji: '🏰', color: '#fca5a5', memberCount: 18, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  { id: 'grp-a31', name: 'Current Events Seminar', emoji: '📰', color: '#fecaca', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. James Sawyer', visibility: 'open' },
  // World Languages (Ms. Patricia Yang) — 8
  { id: 'grp-a32', name: 'Spanish 1', emoji: '🇪🇸', color: '#a855f7', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a33', name: 'Spanish 2', emoji: '🌮', color: '#9333ea', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a34', name: 'Spanish 3 Honors', emoji: '🇲🇽', color: '#7e22ce', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a35', name: 'AP Spanish', emoji: '💃', color: '#6b21a8', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a36', name: 'French 1', emoji: '🇫🇷', color: '#c084fc', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a37', name: 'French 2', emoji: '🥐', color: '#d8b4fe', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a38', name: 'Mandarin 1', emoji: '🇨🇳', color: '#e9d5ff', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  { id: 'grp-a39', name: 'Mandarin 2', emoji: '🐉', color: '#f3e8ff', memberCount: 16, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Patricia Yang', visibility: 'open' },
  // Arts (Ms. Sarah Lin) — 7
  { id: 'grp-a40', name: 'Studio Art 1', emoji: '🎨', color: '#ec4899', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a41', name: 'Studio Art 2', emoji: '🖌️', color: '#db2777', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a42', name: 'AP Studio Art', emoji: '🖼️', color: '#be185d', memberCount: 14, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a43', name: 'Ceramics', emoji: '🏺', color: '#9d174d', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a44', name: 'Photography', emoji: '📷', color: '#f9a8d4', memberCount: 18, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a45', name: 'Digital Media', emoji: '💻', color: '#fbcfe8', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  { id: 'grp-a46', name: 'Theater Arts', emoji: '🎭', color: '#fce7f3', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Sarah Lin', visibility: 'open' },
  // PE (Coach Williams) — 6
  { id: 'grp-a47', name: 'PE 9', emoji: '🏃', color: '#22c55e', memberCount: 30, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-a48', name: 'PE 10', emoji: '⚽', color: '#16a34a', memberCount: 30, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-a49', name: 'Health & Wellness', emoji: '❤️', color: '#15803d', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-a50', name: 'Strength & Conditioning', emoji: '💪', color: '#166534', memberCount: 24, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-a51', name: 'Varsity Athletics', emoji: '🏆', color: '#14532d', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  { id: 'grp-a52', name: 'JV Athletics', emoji: '🥈', color: '#4ade80', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Coach Williams', visibility: 'open' },
  // Comp Sci (Mr. David Torres) — 7
  { id: 'grp-a53', name: 'Intro to CS', emoji: '🖥️', color: '#06b6d4', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a54', name: 'AP Computer Science A', emoji: '☕', color: '#0891b2', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a55', name: 'AP CS Principles', emoji: '🌐', color: '#0e7490', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a56', name: 'Web Development', emoji: '🕸️', color: '#155e75', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a57', name: 'Robotics', emoji: '🤖', color: '#164e63', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a58', name: 'Data Science', emoji: '📊', color: '#22d3ee', memberCount: 18, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  { id: 'grp-a59', name: 'Game Design', emoji: '🎮', color: '#67e8f9', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. David Torres', visibility: 'open' },
  // Music (Mrs. Angela Russo) — 6
  { id: 'grp-a60', name: 'Concert Band', emoji: '🎵', color: '#f97316', memberCount: 40, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  { id: 'grp-a61', name: 'Jazz Ensemble', emoji: '🎷', color: '#ea580c', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  { id: 'grp-a62', name: 'Orchestra', emoji: '🎻', color: '#c2410c', memberCount: 35, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  { id: 'grp-a63', name: 'Choir', emoji: '🎶', color: '#9a3412', memberCount: 45, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  { id: 'grp-a64', name: 'Music Theory', emoji: '🎼', color: '#7c2d12', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  { id: 'grp-a65', name: 'AP Music Theory', emoji: '🎹', color: '#fdba74', memberCount: 14, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mrs. Angela Russo', visibility: 'open' },
  // Additional teachers filling to ~100
  // Ms. Karen Phelps — Science 2
  { id: 'grp-a66', name: 'Earth Science 9', emoji: '🌎', color: '#84cc16', memberCount: 28, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  { id: 'grp-a67', name: 'Environmental Science', emoji: '🌱', color: '#65a30d', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  { id: 'grp-a68', name: 'AP Environmental Sci', emoji: '♻️', color: '#4d7c0f', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  { id: 'grp-a69', name: 'Astronomy', emoji: '🌟', color: '#3f6212', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  { id: 'grp-a70', name: 'Physics Honors', emoji: '⚡', color: '#365314', memberCount: 20, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  { id: 'grp-a71', name: 'AP Physics 1', emoji: '🔧', color: '#a3e635', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Ms. Karen Phelps', visibility: 'open' },
  // Mr. Robert Chen — Math 2
  { id: 'grp-a72', name: 'Math Foundations', emoji: '🔟', color: '#0ea5e9', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Robert Chen', visibility: 'open' },
  { id: 'grp-a73', name: 'Geometry Honors', emoji: '📏', color: '#0284c7', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Robert Chen', visibility: 'open' },
  { id: 'grp-a74', name: 'Trigonometry', emoji: '📐', color: '#0369a1', memberCount: 22, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Robert Chen', visibility: 'open' },
  { id: 'grp-a75', name: 'Linear Algebra', emoji: '🧊', color: '#075985', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. Robert Chen', visibility: 'open' },
  { id: 'grp-a76', name: 'SAT Math Prep', emoji: '✏️', color: '#0c4a6e', memberCount: 30, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. Robert Chen', visibility: 'open' },
  // Mrs. Lisa Park — English 2
  { id: 'grp-a77', name: 'English 9 Honors', emoji: '📗', color: '#eab308', memberCount: 24, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Lisa Park', visibility: 'open' },
  { id: 'grp-a78', name: 'World Literature', emoji: '📙', color: '#ca8a04', memberCount: 26, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mrs. Lisa Park', visibility: 'open' },
  { id: 'grp-a79', name: 'SAT Writing Prep', emoji: '✒️', color: '#a16207', memberCount: 28, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mrs. Lisa Park', visibility: 'open' },
  { id: 'grp-a80', name: 'Film Studies', emoji: '🎬', color: '#854d0e', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mrs. Lisa Park', visibility: 'open' },
  // Additional misc groups
  { id: 'grp-a81', name: 'Latin 1', emoji: '🏛️', color: '#d946ef', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Anthony Ricci', visibility: 'open' },
  { id: 'grp-a82', name: 'Latin 2', emoji: '📜', color: '#c026d3', memberCount: 14, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Anthony Ricci', visibility: 'open' },
  { id: 'grp-a83', name: 'AP Latin', emoji: '🦅', color: '#a21caf', memberCount: 12, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Mr. Anthony Ricci', visibility: 'open' },
  { id: 'grp-a84', name: 'Psychology', emoji: '🧠', color: '#86198f', memberCount: 24, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Michelle Santos', visibility: 'open' },
  { id: 'grp-a85', name: 'AP Psychology', emoji: '💭', color: '#701a75', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Michelle Santos', visibility: 'open' },
  { id: 'grp-a86', name: 'Sociology', emoji: '👥', color: '#4a044e', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Dr. Michelle Santos', visibility: 'open' },
  { id: 'grp-a87', name: 'Culinary Arts 1', emoji: '👨‍🍳', color: '#e11d48', memberCount: 18, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Chef Marcus Brown', visibility: 'open' },
  { id: 'grp-a88', name: 'Culinary Arts 2', emoji: '🍽️', color: '#be123c', memberCount: 16, createdAt: '2025-08-15T08:00:00Z', creatorName: 'Chef Marcus Brown', visibility: 'open' },
  { id: 'grp-a89', name: 'Nutrition Science', emoji: '🥗', color: '#9f1239', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Chef Marcus Brown', visibility: 'open' },
  { id: 'grp-a90', name: 'Woodworking', emoji: '🪵', color: '#78716c', memberCount: 16, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. Tom Henderson', visibility: 'open' },
  { id: 'grp-a91', name: 'Engineering Design', emoji: '⚙️', color: '#57534e', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. Tom Henderson', visibility: 'open' },
  { id: 'grp-a92', name: 'Architecture', emoji: '🏗️', color: '#44403c', memberCount: 18, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Mr. Tom Henderson', visibility: 'open' },
  { id: 'grp-a93', name: 'Business Foundations', emoji: '💼', color: '#0f766e', memberCount: 24, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Jennifer Walsh', visibility: 'open' },
  { id: 'grp-a94', name: 'Entrepreneurship', emoji: '🚀', color: '#115e59', memberCount: 20, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Jennifer Walsh', visibility: 'open' },
  { id: 'grp-a95', name: 'Personal Finance', emoji: '🏦', color: '#134e4a', memberCount: 26, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Jennifer Walsh', visibility: 'open' },
  { id: 'grp-a96', name: 'Marketing', emoji: '📢', color: '#042f2e', memberCount: 22, createdAt: '2025-09-01T08:00:00Z', creatorName: 'Ms. Jennifer Walsh', visibility: 'open' },
  // Admin/school-wide groups
  { id: 'grp-a97', name: 'Faculty Meeting', emoji: '👔', color: '#334155', memberCount: 42, createdAt: '2025-08-01T08:00:00Z', creatorName: 'Hanlin Charleston', visibility: 'private' },
  { id: 'grp-a98', name: 'Dept Heads', emoji: '⭐', color: '#475569', memberCount: 10, createdAt: '2025-08-01T08:00:00Z', creatorName: 'Hanlin Charleston', visibility: 'private' },
  { id: 'grp-a99', name: 'New Teacher Onboarding', emoji: '🎒', color: '#64748b', memberCount: 8, createdAt: '2025-08-01T08:00:00Z', creatorName: 'Hanlin Charleston', visibility: 'private' },
  { id: 'grp-a100', name: 'Student Council', emoji: '🏫', color: '#94a3b8', memberCount: 15, createdAt: '2025-09-05T08:00:00Z', creatorName: 'Hanlin Charleston', visibility: 'open' },
];

// Backward-compat alias — defaults to teacher groups
export const mockGroups: GroupItem[] = teacherGroups;

// ---------------------------------------------------------------------------
// Group Activities  (Group detail page)
// ---------------------------------------------------------------------------

export const mockGroupActivities: Activity[] = [
  {
    id: 'ga-1',
    emoji: '\ud83c\uddeb\ud83c\uddf7',
    name: 'French Restaurant Role-play',
    description:
      'Practice ordering food in French through an immersive restaurant role-play with Sparky.',
    creatorName: 'Kurt Jeske',
    creatorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-03-15T10:00:00Z',
    groupName: '6th Grade Math',
    visibility: 'open',
    sessionCount: 34,
    chatPreview: 'Bonjour! Bienvenue au restaurant. Qu\'est-ce que vous d\u00e9sirez?',
  },
  {
    id: 'ga-2',
    emoji: '\ud83d\udcdd',
    name: 'Math Placement Test',
    description:
      'Adaptive placement assessment covering arithmetic through pre-algebra concepts.',
    creatorName: 'Thomas Steinman',
    creatorAvatar: null,
    createdAt: '2025-02-20T09:00:00Z',
    groupName: '6th Grade Math',
    visibility: 'open',
    sessionCount: 65,
    chatPreview: 'Solve for x: 3x + 7 = 22',
  },
  {
    id: 'ga-3',
    emoji: '\ud83d\udcf1',
    name: 'Digital Citizenship Challenge',
    description:
      'Scenario-based quiz on responsible technology use, privacy, and online safety.',
    creatorName: 'Maria Gonzalez',
    creatorAvatar: null,
    createdAt: '2025-03-01T13:00:00Z',
    groupName: '6th Grade Math',
    visibility: 'open',
    sessionCount: 29,
    chatPreview:
      'Is it okay to share your password with your best friend? Why or why not?',
  },
  {
    id: 'ga-4',
    emoji: '\u222b',
    name: 'Polynomial Derivatives Practice',
    description:
      'Step-by-step guided practice on finding derivatives of polynomial functions.',
    creatorName: 'Thomas Steinman',
    creatorAvatar: null,
    createdAt: '2025-04-05T08:00:00Z',
    groupName: '6th Grade Math',
    visibility: 'open',
    sessionCount: 41,
    chatPreview: 'Find the derivative of f(x) = 3x^4 - 2x^2 + 5.',
  },
  {
    id: 'ga-5',
    emoji: '\ud83c\udfa8',
    name: 'Design Wizard Chat',
    description:
      'An open-ended creative assistant that helps students brainstorm and critique design projects.',
    creatorName: 'Kurt Jeske',
    creatorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-03-28T09:15:00Z',
    groupName: '6th Grade Math',
    visibility: 'open',
    sessionCount: 18,
    chatPreview: 'What color palette works best for a nature-themed poster?',
  },
];

// ---------------------------------------------------------------------------
// School Library Activities
// ---------------------------------------------------------------------------

export const mockLibraryActivities: Activity[] = [
  {
    id: 'lib-1',
    emoji: '\u2697\ufe0f',
    name: 'AP Chem Unit 1 Review',
    description:
      'Comprehensive review of atomic structure, periodicity, and bonding for AP Chemistry Unit 1.',
    creatorName: 'Priya Patel',
    creatorAvatar: null,
    createdAt: '2025-03-10T08:00:00Z',
    visibility: 'open',
    sessionCount: 112,
    chatPreview:
      'Explain the difference between ionic and covalent bonding.',
  },
  {
    id: 'lib-2',
    emoji: '\ud83d\udcc9',
    name: 'Finding Zeros of Parabolas',
    description:
      'Interactive practice on finding x-intercepts of quadratic functions using factoring and the quadratic formula.',
    creatorName: 'Thomas Steinman',
    creatorAvatar: null,
    createdAt: '2025-02-28T11:00:00Z',
    visibility: 'open',
    sessionCount: 78,
    chatPreview: 'Find the zeros of f(x) = x^2 - 5x + 6.',
  },
  {
    id: 'lib-3',
    emoji: '\ud83d\udcdc',
    name: 'Declaration of Independence Quiz',
    description:
      'Short quiz on the key ideas, authors, and historical context of the Declaration of Independence.',
    creatorName: 'Maria Gonzalez',
    creatorAvatar: null,
    createdAt: '2025-01-15T10:30:00Z',
    visibility: 'open',
    sessionCount: 93,
    chatPreview:
      'Who was the primary author of the Declaration of Independence?',
  },
  {
    id: 'lib-4',
    emoji: '\ud83d\udcf1',
    name: 'Social Media Age Restrictions Debate',
    description:
      'Structured debate activity exploring whether social media platforms should enforce stricter age limits.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-03-20T14:00:00Z',
    visibility: 'open',
    sessionCount: 47,
    chatPreview:
      'Should the minimum age for social media accounts be raised to 16?',
  },
  {
    id: 'lib-5',
    emoji: '\ud83c\udf0e',
    name: 'Cuban Missile Crisis',
    description:
      'Deep-dive historical analysis of the 1962 Cuban Missile Crisis with primary-source document review.',
    creatorName: 'Maria Gonzalez',
    creatorAvatar: null,
    createdAt: '2025-02-05T09:00:00Z',
    visibility: 'open',
    sessionCount: 61,
    chatPreview:
      'What role did diplomatic back-channels play in resolving the crisis?',
  },
];

// ---------------------------------------------------------------------------
// Public Library Activities
// ---------------------------------------------------------------------------

export const mockPublicLibraryActivities: Activity[] = [
  {
    id: 'pub-1',
    emoji: '\ud83d\udcdd',
    name: 'AP English Language FRQ Practice & Grader',
    subject: 'English',
    description:
      'Practice free-response questions for the AP English Language and Composition exam with AI feedback.',
    creatorName: 'Ronin Patel',
    creatorAvatar: null,
    createdAt: '2024-03-15T08:00:00Z',
    visibility: 'open',
    sessionCount: 3600,
    chatPreview:
      'Welcome to the AP Lang Essay Writing Simulator! First, let\u2019s decide which type of essay you\u2019d like to practice today. You can choose from:\n1. Synthesis Essay\n2. Rhetorical Analysis Essay',
  },
  {
    id: 'pub-2',
    emoji: '\ud83e\udd16',
    name: 'AI Literacy for Students Unit 1: AI Terminology',
    subject: 'Comp Sci',
    description:
      'Introduction to artificial intelligence concepts: what AI is, how it learns, and its role in everyday life.',
    creatorName: 'Sun Paik',
    creatorAvatar: null,
    createdAt: '2025-05-01T10:00:00Z',
    visibility: 'open',
    sessionCount: 2700,
    chatPreview:
      'Hello! I\u2019m Sparky, your AI Literacy guide. Today, we\u2019ll be exploring basic AI terminology to build your understanding of artificial intelligence concepts.',
  },
  {
    id: 'pub-3',
    emoji: '\ud83e\udd16',
    name: 'AI Literacy for Students Unit 2: Is AI Good at This?',
    subject: 'Comp Sci',
    description:
      'Deeper exploration of machine learning, bias in AI, and responsible AI usage for students.',
    creatorName: 'Sun Paik',
    creatorAvatar: null,
    createdAt: '2025-05-15T10:00:00Z',
    visibility: 'open',
    sessionCount: 1900,
    chatPreview:
      'Hello! Today we\u2019re going to explore AI\u2019s strengths and weaknesses by analyzing different scenarios.',
  },
  {
    id: 'pub-4',
    emoji: '\ud83d\udcda',
    name: 'Personal Study Companion',
    subject: 'Science',
    description:
      'A general-purpose study helper that adapts to any subject, quizzing students and explaining concepts.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-02-10T08:00:00Z',
    visibility: 'open',
    sessionCount: 1700,
    chatPreview:
      'Hello! I\u2019m here to help you review and understand your study materials. You can share your notes, textbook excerpts, or any other content you\u2019d like to review.',
  },
  {
    id: 'pub-5',
    emoji: '\ud83d\ude80',
    name: 'AI Literacy for Students Unit 4: AI in Your Dream Career Journey',
    subject: 'Comp Sci',
    description:
      'Explore how artificial intelligence is transforming various career fields and what skills students will need.',
    creatorName: 'Sun Paik',
    creatorAvatar: null,
    createdAt: '2025-01-25T12:00:00Z',
    visibility: 'open',
    sessionCount: 1500,
    chatPreview:
      'Hi! I\u2019m excited to explore your dream career and how AI is shaping it. What\u2019s your dream job or career?',
  },
  {
    id: 'pub-6',
    emoji: '\ud83d\ude0a',
    name: 'Friendly AI',
    subject: 'Science',
    description:
      'An open-ended AI chat companion for classroom conversations and brainstorming.',
    creatorName: 'Sam Chan',
    creatorAvatar: null,
    createdAt: '2024-12-01T08:00:00Z',
    visibility: 'open',
    sessionCount: 1400,
    chatPreview: 'What would you like to chat about today?',
  },
  {
    id: 'pub-7',
    emoji: '\ud83e\udd16',
    name: 'AI Literacy for Students Unit 5: Meet Flint!',
    subject: 'Comp Sci',
    description:
      'Unit 5 of the AI Literacy Certification Course: Using Flint Responsibly!',
    creatorName: 'Sun Paik',
    creatorAvatar: null,
    createdAt: '2025-05-20T10:00:00Z',
    visibility: 'open',
    sessionCount: 1200,
    chatPreview:
      'Hello! I\u2019m Flint, your AI teaching assistant. Welcome to Unit 5 of the AI Literacy Certification Course: Using Flint Responsibly!',
  },
  {
    id: 'pub-8',
    emoji: '\u2695\ufe0f',
    name: 'AI in Medicine Debate',
    subject: 'Science',
    description:
      'Discuss the use of AI for patient diagnosis and hospital management.',
    creatorName: 'Lulu Gao',
    creatorAvatar: null,
    createdAt: '2024-02-01T08:00:00Z',
    visibility: 'open',
    sessionCount: 1100,
    chatPreview:
      'Welcome to the AI in Medicine Debate! Let\u2019s discuss the use of AI for patient diagnosis and hospital management. Please pick a stance.',
  },
];

export const mockSchoolLibraryActivities: Activity[] = [
  {
    id: 'slib-1',
    emoji: '\u2697\ufe0f',
    name: 'AP Chem Unit 1 Review [MCQ, FRQ + Study Guide]',
    subject: 'Science',
    description: 'AP Chemistry Unit 1 Review: Atomic Structure and Properties.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-05-10T09:00:00Z',
    visibility: 'open',
    sessionCount: 1,
    chatPreview:
      'Hello! I\u2019m your AP Chemistry teaching assistant. Today, we\u2019ll be reviewing Unit 1: Atomic Structure and Properties through a series of multiple-choice and free-response questions.',
  },
  {
    id: 'slib-2',
    emoji: '\ud83d\udcc8',
    name: 'Finding Zeros of Parabolas',
    subject: 'Math',
    description: 'Practice how to find the zeros (or roots) of parabolas using multiple methods.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-05-10T10:00:00Z',
    visibility: 'open',
    sessionCount: 1,
    chatPreview:
      'Hello! In this activity, we\u2019ll be practicing how to find the zeros (or roots) of parabolas. Zeros are the x-values where the function equals zero.',
  },
  {
    id: 'slib-3',
    emoji: '\ud83c\uddfa\ud83c\uddf8',
    name: 'Declaration of Independence Quiz',
    subject: 'Social Studies',
    description: 'Test your knowledge on the lasting impact and significance of the Declaration of Independence.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-09-15T08:00:00Z',
    visibility: 'open',
    sessionCount: 0,
    chatPreview:
      'Welcome to this quiz on the lasting impact and significance of the Declaration of Independence! We\u2019ll explore how this foundational document shaped American government.',
  },
  {
    id: 'slib-4',
    emoji: '\ud83d\udcf1',
    name: 'Social Media Age Restrictions Debate',
    subject: 'English',
    description: 'Should websites block kids under 13 from using social media? Argue your position.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-05-10T11:00:00Z',
    visibility: 'open',
    sessionCount: 0,
    chatPreview:
      'Hi there! Today we\u2019re talking about social media. Do you think websites should block kids under 13 from using social media? Why or why not?',
  },
  {
    id: 'slib-5',
    emoji: '\ud83c\udf0e',
    name: 'Cuban Missile Crisis Presidential Advisory Debate',
    subject: 'Social Studies',
    description: 'Role-play as advisors during the Cuban Missile Crisis and debate the best course of action.',
    creatorName: 'Sohan Choudhury',
    creatorAvatar: null,
    createdAt: '2025-05-10T12:00:00Z',
    visibility: 'open',
    sessionCount: 0,
    chatPreview:
      'Good evening, my fellow Americans. As you know, we face a grave crisis. Soviet offensive missile sites are now being constructed in Cuba.',
  },
  {
    id: 'slib-6',
    emoji: '\ud83e\uddec',
    name: 'Cell Division Mitosis vs Meiosis',
    subject: 'Science',
    description: 'Compare and contrast mitosis and meiosis through guided questions and diagrams.',
    creatorName: 'Max Medina',
    creatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face',
    createdAt: '2025-06-01T09:00:00Z',
    visibility: 'open',
    sessionCount: 14,
    chatPreview:
      'Today we\u2019re comparing two types of cell division. Can you name the two processes and tell me one key difference between them?',
  },
  {
    id: 'slib-7',
    emoji: '\ud83d\udcbb',
    name: 'Intro to Python Variables',
    subject: 'Comp Sci',
    description: 'Learn about variables, data types, and basic operations in Python.',
    creatorName: 'Ms. Rachel Kim',
    creatorAvatar: null,
    createdAt: '2025-07-01T08:00:00Z',
    visibility: 'open',
    sessionCount: 8,
    chatPreview:
      'Welcome to Python! Let\u2019s start with variables. If I write x = 5, what type of data is stored in x?',
  },
  {
    id: 'slib-8',
    emoji: '\ud83c\udfa8',
    name: 'Color Theory Exploration',
    subject: 'Arts',
    description: 'Explore the color wheel, complementary colors, and color harmony in visual design.',
    creatorName: 'Dr. Louise Grant',
    creatorAvatar: null,
    createdAt: '2025-08-01T10:00:00Z',
    visibility: 'open',
    sessionCount: 5,
    chatPreview:
      'Let\u2019s explore color theory! Look at the color wheel. What happens when you mix a primary color with the secondary color opposite to it?',
  },
];

// ---------------------------------------------------------------------------
// Search / Library filter categories
// ---------------------------------------------------------------------------

export const searchCategories: string[] = [
  'Math',
  'English',
  'Social Studies',
  'Science',
  'Comp Sci',
  'World Lang',
  'Arts',
  'Physical Ed',
];

// ---------------------------------------------------------------------------
// Brainstorm Conversations
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Calendar events
// ---------------------------------------------------------------------------

export const mockCalendarEvents: CalendarEvent[] = [
  { id: 'ce-1', title: 'Stoichiometry Quiz', date: '2025-04-03', classId: 'honors-chemistry-10', type: 'assignment' },
  { id: 'ce-2', title: 'Lab Report Due', date: '2025-04-07', classId: 'honors-biology-10', type: 'assignment' },
  { id: 'ce-3', title: 'Science Dept Meeting', date: '2025-04-08', type: 'meeting' },
  { id: 'ce-4', title: 'AP Chemistry Exam Prep', date: '2025-04-10', classId: 'ap-chemistry-11', type: 'assignment' },
  { id: 'ce-5', title: 'Parent-Teacher Conference', date: '2025-04-14', type: 'event' },
  { id: 'ce-6', title: 'Biology Field Trip', date: '2025-04-16', classId: 'biology-9', type: 'event' },
  { id: 'ce-7', title: 'Mid-term Grades Due', date: '2025-04-18', type: 'assignment' },
  { id: 'ce-8', title: 'Faculty PD Day', date: '2025-04-21', type: 'event' },
  { id: 'ce-9', title: 'Cell Division Test', date: '2025-04-22', classId: 'honors-biology-10', type: 'assignment' },
  { id: 'ce-10', title: 'AP Bio Review Session', date: '2025-04-24', classId: 'ap-biology-11', type: 'event' },
  { id: 'ce-11', title: 'Periodic Table Quiz', date: '2025-04-28', classId: 'honors-chemistry-10', type: 'assignment' },
  { id: 'ce-12', title: 'Spring Assembly', date: '2025-04-30', type: 'event' },
];

// ---------------------------------------------------------------------------
// Libraries
// ---------------------------------------------------------------------------

export const mockLibraries: LibraryItem[] = [
  { id: 'lib-1', title: 'Chemistry Fundamentals', subject: 'Chemistry', description: 'Core concepts from atomic structure to chemical bonding. Perfect for introductory and honors chemistry courses.', activityCount: 18, author: 'Max Medina', popularity: 142 },
  { id: 'lib-2', title: 'Biology Lab Collection', subject: 'Biology', description: 'Hands-on lab activities covering cell biology, genetics, ecology, and evolution.', activityCount: 24, author: 'Max Medina', popularity: 98 },
  { id: 'lib-3', title: 'AP Science Prep Bundle', subject: 'Science', description: 'Comprehensive review activities for AP Chemistry and AP Biology exams.', activityCount: 32, author: 'Flint Team', popularity: 256 },
  { id: 'lib-4', title: 'Science Writing Skills', subject: 'Science', description: 'Activities focused on scientific writing, lab reports, and data analysis communication.', activityCount: 12, author: 'Dr. Louise Grant', popularity: 67 },
  { id: 'lib-5', title: 'STEM Problem Solving', subject: 'STEM', description: 'Cross-disciplinary problem-solving challenges integrating math, science, and engineering.', activityCount: 15, author: 'Ms. Rachel Kim', popularity: 89 },
];

// ---------------------------------------------------------------------------
// Brainstorms
// ---------------------------------------------------------------------------

export const mockBrainstorms: BrainstormConversation[] = [
  {
    id: 'bs-1',
    title: 'Stoichiometry Lesson Ideas',
    preview: 'I need ideas for teaching stoichiometry in a way that connects to real-world applications.',
    updatedAt: '2026-02-25T14:30:00Z',
    messageCount: 8,
  },
  {
    id: 'bs-2',
    title: 'Lab Safety Scenarios',
    preview: 'Help me create realistic lab safety scenarios that students can practice responding to.',
    updatedAt: '2026-02-24T10:15:00Z',
    messageCount: 12,
  },
  {
    id: 'bs-3',
    title: 'Periodic Table Game',
    preview: 'Can we brainstorm a competitive game that helps students memorize element properties?',
    updatedAt: '2026-02-23T16:00:00Z',
    messageCount: 6,
  },
  {
    id: 'bs-4',
    title: 'Biology Field Trip Plans',
    preview: 'Planning a field trip to the marine biology center. Need activity ideas for before, during, and after.',
    updatedAt: '2026-02-22T09:00:00Z',
    messageCount: 10,
  },
  {
    id: 'bs-5',
    title: 'Differentiated Homework',
    preview: 'How can I create tiered homework assignments that challenge advanced students without overwhelming struggling ones?',
    updatedAt: '2026-02-20T11:45:00Z',
    messageCount: 14,
  },
  {
    id: 'bs-6',
    title: 'Parent Conference Prep',
    preview: 'Help me prepare talking points for upcoming parent-teacher conferences about student progress.',
    updatedAt: '2026-02-18T13:30:00Z',
    messageCount: 5,
  },
];

// ---------------------------------------------------------------------------
// Bulletin Board Posts
// ---------------------------------------------------------------------------

export const mockBulletinPosts: BulletinPost[] = [
  {
    id: 'bp-1',
    title: 'Spring Science Fair — March 15',
    content: 'All students are encouraged to submit their science fair projects by March 10. Setup begins at 8 AM on the 15th in the main gymnasium. Judges from local universities will attend.',
    author: 'Hanlin Charleston',
    createdAt: '2026-02-25T08:00:00Z',
    pinned: true,
  },
  {
    id: 'bp-2',
    title: 'Professional Development Day — No Classes Feb 28',
    content: 'Reminder: Friday February 28 is a teacher professional development day. No student classes will be held. Faculty should report to the auditorium by 8:30 AM.',
    author: 'Hanlin Charleston',
    createdAt: '2026-02-24T09:00:00Z',
    pinned: true,
  },
  {
    id: 'bp-3',
    title: 'New Flint Features: Gradebook Sync',
    content: 'We have enabled automatic gradebook syncing across all classes. Scores now update in real-time when students complete activities. Check the Analytics page for new insights.',
    author: 'Max Medina',
    createdAt: '2026-02-23T14:00:00Z',
    pinned: false,
  },
  {
    id: 'bp-4',
    title: 'Honors Biology Lab Schedule Change',
    content: 'Due to equipment maintenance, Honors Biology labs will be held in Room 204 instead of Room 210 for the next two weeks. Please update your students.',
    author: 'Max Medina',
    createdAt: '2026-02-22T11:00:00Z',
    pinned: false,
  },
  {
    id: 'bp-5',
    title: 'Student Council Elections',
    content: 'Student council elections are coming up on March 1. Candidates should submit their nomination forms to the main office by Feb 27. Campaign posters may be displayed starting Feb 25.',
    author: 'Ms. Patricia Yang',
    createdAt: '2026-02-21T10:30:00Z',
    pinned: false,
  },
  {
    id: 'bp-6',
    title: 'Math Team Competition Results',
    content: 'Congratulations to our Math Team for placing 2nd at the regional competition! Special shoutout to the Precalculus Honors students who scored in the top 10.',
    author: 'Ms. Rachel Kim',
    createdAt: '2026-02-20T15:00:00Z',
    pinned: false,
  },
];

// ---------------------------------------------------------------------------
// Parent-specific mock data
// ---------------------------------------------------------------------------

/** Parent home: child summary cards. */
export const parentChildSummaries = [
  {
    studentId: 'stu-1',
    name: 'Paris Geller',
    grade: '10th',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face',
    gradeAvg: 94,
    activitiesThisWeek: 5,
    upcomingDeadlines: 3,
    trend: 'up' as const,
    topClass: 'Honors Chemistry',
    classCount: 5,
  },
  {
    studentId: 'eli-1',
    name: 'Eli Geller',
    grade: '7th',
    avatar: 'https://images.unsplash.com/photo-1504006833117-8886a355efbf?w=128&h=128&fit=crop&crop=face',
    gradeAvg: 87,
    activitiesThisWeek: 3,
    upcomingDeadlines: 2,
    trend: 'stable' as const,
    topClass: '7th Grade Science',
    classCount: 3,
  },
];

/** Parent home: combined upcoming deadlines across children. */
export const parentUpcomingDeadlines = [
  { title: 'Cell Division Lab Report', child: 'Paris', className: 'Honors Biology', emoji: '🔬', dueDate: 'Tomorrow', urgent: true },
  { title: 'Periodic Table Trends Quiz', child: 'Paris', className: 'Honors Chemistry', emoji: '⚗️', dueDate: 'Feb 25', urgent: true },
  { title: 'Science Vocabulary Worksheet', child: 'Eli', className: '7th Grade Science', emoji: '🔭', dueDate: 'Feb 26', urgent: false },
  { title: 'Stoichiometry Problem Set', child: 'Paris', className: 'Honors Chemistry', emoji: '🧪', dueDate: 'Feb 26', urgent: false },
  { title: 'English Book Report', child: 'Eli', className: '7th Grade English', emoji: '📖', dueDate: 'Mar 1', urgent: false },
];

/** Parent home: recent teacher feedback. */
export const parentTeacherFeedback = [
  { teacher: 'Max Medina', child: 'Paris', comment: 'Paris showed excellent analytical skills in the titration lab. Strong work!', subject: 'Honors Chemistry', time: '2 days ago' },
  { teacher: 'Ms. Angela Torres', child: 'Eli', comment: 'Eli is improving steadily in science. Encouraged to participate more in class discussions.', subject: '7th Grade Science', time: '3 days ago' },
  { teacher: 'Dr. Louise Grant', child: 'Paris', comment: "Excellent rhetorical analysis essay. Paris's writing continues to be among the strongest in the class.", subject: 'AP English', time: '1 week ago' },
];

/** Parent messages (teacher threads). */
export const parentMessages: ParentMessage[] = [
  { id: 'pm-1', teacherName: 'Max Medina', teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face', childName: 'Paris Geller', subject: 'Lab Safety Incident Follow-up', lastMessage: 'No worries at all — Paris handled it well.', lastMessageAt: '2026-02-24T16:30:00Z', unread: false },
  { id: 'pm-2', teacherName: 'Ms. Angela Torres', childName: 'Eli Geller', subject: 'Science Fair Project Guidance', lastMessage: 'Eli has picked a great topic! I\'ll help him refine the hypothesis.', lastMessageAt: '2026-02-23T11:00:00Z', unread: true },
  { id: 'pm-3', teacherName: 'Dr. Louise Grant', childName: 'Paris Geller', subject: 'AP English Reading List', lastMessage: 'The summer reading list is now available on the class page.', lastMessageAt: '2026-02-20T09:00:00Z', unread: false },
  { id: 'pm-4', teacherName: 'Mrs. Linda Hoffman', childName: 'Eli Geller', subject: 'Math Extra Help Sessions', lastMessage: 'We offer Tuesday/Thursday after-school tutoring for anyone who wants extra practice.', lastMessageAt: '2026-02-18T14:00:00Z', unread: false },
];

// ---------------------------------------------------------------------------
// Admin school-wide metrics (expanded for dashboard)
// ---------------------------------------------------------------------------

export const adminSchoolMetrics = {
  totalStudents: 342,
  activeTeachers: 28,
  activitiesThisWeek: 47,
  avgEngagement: 78,
  totalClasses: 13,
  curriculumCoverage: 64,
};

// ---------------------------------------------------------------------------
// Student Learning Context (PRD 5: Fuller Student Profile)
// ---------------------------------------------------------------------------

export interface LearningGoal {
  text: string
  visibleToStudent: boolean
}

export interface TeacherNote {
  author: string
  date: string
  text: string
}

export interface StudentLearningContext {
  differences: string
  accommodations: string
  goals: LearningGoal[]
  teacherNotes: TeacherNote[]
  sparkyInsight: string
  sparkySessionCount: number
}

export const studentLearningContext: Record<string, StudentLearningContext> = {
  'stu-1': {
    differences: 'Visual learner, benefits from diagrams and structured outlines. Responds well to open-ended prompts that encourage analytical thinking.',
    accommodations: 'Extended time on assessments (IEP). Preferential seating near the front.',
    goals: [
      { text: 'Improve essay structure and conclusion writing by end of semester', visibleToStudent: true },
      { text: 'Master stoichiometry calculations for AP Chemistry exam', visibleToStudent: true },
      { text: 'Develop time management strategies for timed assessments', visibleToStudent: false },
    ],
    teacherNotes: [
      { author: 'Max Medina', date: '2026-02-25', text: 'Paris responds well to open-ended lab prompts that let her explore concepts independently. She excels when given context before diving into calculations. Consider pairing with students who benefit from her explanations — teaching reinforces her understanding.' },
      { author: 'Dr. Louise Grant', date: '2026-02-20', text: 'Strong analytical writer with a mature voice. Tends to rush through conclusions — encourage her to spend equal time on closing arguments. Her rhetorical analysis skills are above grade level.' },
      { author: 'Mr. James Park', date: '2026-02-15', text: 'Paris shows solid precalculus foundations. She occasionally second-guesses correct answers on timed work. Building her confidence with practice tests should help.' },
    ],
    sparkyInsight: 'Paris excels at analytical reasoning and lab methodology. She demonstrates strong conceptual understanding across sciences but struggles with time management on timed assessments, tending to rush through essay conclusions. Sparky has adapted to provide more structured time-management prompts and encourages her to review conclusions before submitting. She responds best to scaffolded explanations that build from fundamentals to application.',
    sparkySessionCount: 47,
  },
  'eli-1': {
    differences: 'Kinesthetic learner, needs scaffolding for multi-step problems. Responds well to visual explanations and real-world examples. Benefits from breaking complex tasks into smaller steps.',
    accommodations: '',
    goals: [
      { text: 'Build confidence with multi-step word problems in math', visibleToStudent: true },
      { text: 'Improve reading comprehension speed for longer passages', visibleToStudent: true },
      { text: 'Participate more actively in class discussions', visibleToStudent: false },
    ],
    teacherNotes: [
      { author: 'Ms. Angela Torres', date: '2026-02-22', text: 'Eli is making great progress in science. His lab work is meticulous and he asks thoughtful questions. Encourage him to speak up more during class discussions — his ideas are strong but he holds back.' },
      { author: 'Mrs. Linda Hoffman', date: '2026-02-18', text: 'Eli has improved in math this semester. He still needs scaffolding for multi-step problems but is gaining confidence with practice. The Tuesday tutoring sessions are helping.' },
    ],
    sparkyInsight: 'Eli shows strong conceptual understanding but needs scaffolding for multi-step problems. He responds well to visual explanations and real-world examples that connect abstract concepts to things he can observe. Sparky breaks problems into smaller steps and checks understanding at each stage. Eli has shown the most improvement in science vocabulary and basic algebraic operations.',
    sparkySessionCount: 23,
  },
};

// ---------------------------------------------------------------------------
// Curriculum Standards Detail (PRD 4: Admin Curriculum Input)
// ---------------------------------------------------------------------------

export interface CurriculumStandard {
  id: string
  code: string
  title: string
  description: string
  coveredByActivities: number
  activityNames: string[]
  mastery: number | null // null = no data
}

export const curriculumStandardsDetail: Record<string, CurriculumStandard[]> = {
  'ap-chemistry': [
    { id: 'sap-1a', code: 'SAP-1.A', title: 'Atomic Structure & Electron Configuration', description: 'Represent the electron configuration of an element or ions.', coveredByActivities: 3, activityNames: ['Atomic Structure Practice', 'Electron Config Quiz', 'Periodic Trends Activity'], mastery: 88 },
    { id: 'sap-2a', code: 'SAP-2.A', title: 'Coulombic Attraction & Periodic Trends', description: 'Explain relative sizes of atoms and ions based on attraction.', coveredByActivities: 2, activityNames: ['Periodic Table Trends Quiz', 'Ionic vs Covalent Bonding'], mastery: 82 },
    { id: 'sap-3a', code: 'SAP-3.A', title: 'Metallic & Ionic Bonding Models', description: 'Explain properties of metals and ionic compounds.', coveredByActivities: 2, activityNames: ['Metallic Bonding Flashcards', 'Ionic Compounds Lab'], mastery: 79 },
    { id: 'sap-4a', code: 'SAP-4.A', title: 'Molecular Geometry & Lewis Structures', description: 'Represent a molecule with a Lewis diagram.', coveredByActivities: 1, activityNames: ['Lewis Structure Practice'], mastery: 85 },
    { id: 'sap-5a', code: 'SAP-5.A', title: 'Intermolecular Forces', description: 'Identify types of intermolecular forces.', coveredByActivities: 2, activityNames: ['IMF Comparison Activity', 'Phase Diagram Lab'], mastery: 76 },
    { id: 'sap-6a', code: 'SAP-6.A', title: 'Solutions & Solubility', description: 'Explain solubility based on intermolecular interactions.', coveredByActivities: 1, activityNames: ['Solubility Rules Practice'], mastery: 71 },
    { id: 'sap-7a', code: 'SAP-7.A', title: 'Gas Laws & Kinetic Molecular Theory', description: 'Explain the relationship between macroscopic gas properties.', coveredByActivities: 0, activityNames: [], mastery: null },
    { id: 'tpe-1a', code: 'TPE-1.A', title: 'Endothermic & Exothermic Processes', description: 'Explain changes in energy in terms of bonds broken and formed.', coveredByActivities: 2, activityNames: ['Thermochemistry Intro', 'Calorimetry Lab'], mastery: 83 },
    { id: 'ene-1a', code: 'ENE-1.A', title: 'Reaction Rates & Rate Laws', description: 'Explain the relationship between rate and concentration.', coveredByActivities: 1, activityNames: ['Kinetics Practice Set'], mastery: 74 },
    { id: 'ene-2a', code: 'ENE-2.A', title: 'Activation Energy & Catalysis', description: 'Explain the relationship between activation energy and reaction rate.', coveredByActivities: 1, activityNames: ['Catalyst Effect Simulation'], mastery: 80 },
    { id: 'ene-3a', code: 'ENE-3.A', title: 'Equilibrium & Le Chatelier', description: 'Predict the response of a system at equilibrium to a disturbance.', coveredByActivities: 2, activityNames: ['Equilibrium Constants Lab', 'Le Chatelier Practice'], mastery: 77 },
    { id: 'ene-4b', code: 'ENE-4.B', title: 'Entropy & Gibbs Free Energy', description: 'Predict the thermodynamic favorability of a process.', coveredByActivities: 0, activityNames: [], mastery: null },
  ],
};

// ---------------------------------------------------------------------------
// Activity Builder — mock data
// ---------------------------------------------------------------------------

export const mockContentBlocks: ContentBlock[] = [
  {
    id: 'cb-1',
    type: 'document',
    title: 'Lab Safety Guidelines',
    content: 'Always wear safety goggles and a lab coat when working with chemicals. Never eat or drink in the laboratory. Know the location of safety equipment including the eyewash station, fire extinguisher, and emergency shower.',
  },
  {
    id: 'cb-2',
    type: 'code',
    title: 'pH Calculation Formula',
    content: 'def calculate_ph(concentration):\n    import math\n    if concentration <= 0:\n        raise ValueError("Concentration must be positive")\n    return -math.log10(concentration)\n\n# Example: 0.01 M HCl\nprint(f"pH = {calculate_ph(0.01)}")',
    language: 'python',
  },
  {
    id: 'cb-3',
    type: 'equation',
    title: 'Henderson-Hasselbalch Equation',
    content: 'pH = pKₐ + log([A⁻] / [HA])',
  },
  {
    id: 'cb-4',
    type: 'whiteboard',
    title: 'Titration Curve Diagram',
    content: '',
  },
];

export const mockRubricEntries: RubricEntry[] = [
  { id: 'r-1', criterion: 'Understanding', description: 'Demonstrates understanding of acid-base concepts and titration principles', maxPoints: 25 },
  { id: 'r-2', criterion: 'Application', description: 'Correctly applies formulas and calculations to solve titration problems', maxPoints: 25 },
  { id: 'r-3', criterion: 'Communication', description: 'Explains reasoning clearly using proper chemistry terminology', maxPoints: 25 },
  { id: 'r-4', criterion: 'Engagement', description: 'Actively participates, asks clarifying questions, and explores concepts', maxPoints: 25 },
];

export const mockBuilderChat: BuilderChatMessage[] = [
  {
    id: 'bc-1',
    role: 'assistant',
    content: "Hey! I'm ready to help you build a new activity. What subject and topic should we focus on?",
  },
  {
    id: 'bc-2',
    role: 'user',
    content: 'I want to create a chemistry activity about acid-base titrations for my AP Chemistry class.',
  },
  {
    id: 'bc-3',
    role: 'assistant',
    content: "Great choice! I'll set up an acid-base titration activity. Let me configure the basics and add some reference materials.",
    toolCall: { type: 'update_name', label: 'Updated activity: Acid-Base Titration Lab' },
  },
  {
    id: 'bc-4',
    role: 'assistant',
    content: "I've added a lab safety document students should review before starting.",
    toolCall: { type: 'create_block', label: 'Created document: Lab Safety Guidelines' },
  },
  {
    id: 'bc-5',
    role: 'assistant',
    content: "Here's a pH calculation formula they can reference during the activity.",
    toolCall: { type: 'create_block', label: 'Created code block: pH Calculation Formula' },
  },
  {
    id: 'bc-6',
    role: 'assistant',
    content: 'And the Henderson-Hasselbalch equation as a quick reference.',
    toolCall: { type: 'create_block', label: 'Created equation: Henderson-Hasselbalch' },
  },
  {
    id: 'bc-7',
    role: 'assistant',
    content: "I've also set up a 4-criterion grading rubric worth 100 points total. The activity is ready to preview on the right — want me to adjust anything?",
    toolCall: { type: 'create_rubric', label: 'Created rubric with 4 criteria (100 pts total)' },
  },
];

export const mockBuilderSuggestions = [
  'Add a whiteboard for diagrams',
  'Set mastery threshold to 80%',
  'Assign to AP Chemistry',
  'Change the grading rubric',
  'Generate practice problems',
];

// ---------------------------------------------------------------------------
// Admin — Teacher Usage Metrics (Homepage persona restructure)
// ---------------------------------------------------------------------------

export const adminTeacherMetrics = {
  activeTeachers: 42,
  totalTeachers: 48,
  activitiesCreatedThisWeek: 23,
  avgSessionsPerTeacher: 8.4,
  topTeachers: [
    { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop&crop=face', activities: 12, sessions: 34 },
    { name: 'Marcus Webb', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=128&h=128&fit=crop&crop=face', activities: 8, sessions: 28 },
    { name: 'Diana Reyes', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&h=128&fit=crop&crop=face', activities: 7, sessions: 25 },
  ],
};

// ---------------------------------------------------------------------------
// Admin — Student Engagement Metrics (Homepage persona restructure)
// ---------------------------------------------------------------------------

export const adminStudentMetrics = {
  activeStudents: 847,
  totalStudents: 920,
  sessionsThisWeek: 2340,
  completionRate: 78,
  trend: 'up' as const,
  trendDelta: 5,
};

// ---------------------------------------------------------------------------
// Admin — Workspace Health (Homepage persona restructure)
// ---------------------------------------------------------------------------

export const adminWorkspaceHealth = {
  setupCompletion: 85,
  gaps: [
    'LMS integration not connected',
    '6 teachers haven\'t uploaded curriculum standards',
  ],
};

// ---------------------------------------------------------------------------
// Admin — Setup Checklist (shared by new + returning admin homepages)
// ---------------------------------------------------------------------------

export interface AdminSetupStep {
  emoji: string
  title: string
  desc: string
  href: string
  cta: string
  done: boolean
}

export const adminSetupChecklist: AdminSetupStep[] = [
  { emoji: '🏫', title: 'Set up your workspace', desc: 'Configure your school name, term dates, and grade levels.', href: '/settings', cta: 'Configure workspace', done: true },
  { emoji: '📅', title: 'Set term dates', desc: 'Define semester start/end dates and grading periods.', href: '/settings', cta: 'Set dates', done: true },
  { emoji: '🔗', title: 'Connect your LMS', desc: 'Link your learning management system for automatic roster sync.', href: '/settings', cta: 'Connect LMS', done: false },
  { emoji: '📋', title: 'Upload curriculum standards', desc: 'Upload AP, IB, or Common Core standards for alignment tracking.', href: '/curriculum', cta: 'Upload curriculum', done: false },
  { emoji: '👥', title: 'Invite teachers', desc: 'Add teachers and staff to your workspace so they can start creating.', href: '/staff', cta: 'Invite teachers', done: false },
  { emoji: '📚', title: 'Create class groups', desc: 'Organize students into classes and assign teachers.', href: '/classes', cta: 'Create groups', done: false },
  { emoji: '🎯', title: 'Review grading policies', desc: 'Set up grade scales, weighting, and report card formats.', href: '/gradebook', cta: 'Review policies', done: false },
  { emoji: '📊', title: 'Configure analytics', desc: 'Choose which engagement and performance metrics to track.', href: '/analytics', cta: 'Set up dashboards', done: false },
];

// ---------------------------------------------------------------------------
// Teacher — Suggested Activity Ideas (6 batches × 4 = 24 ideas)
// ---------------------------------------------------------------------------

export interface SuggestedActivity {
  title: string
  description: string
  className: string
  emoji: string
  prompt: string
}

export const suggestedActivityIdeas: SuggestedActivity[] = [
  // Batch 0 (initial)
  { title: 'Mitosis Sequence Sort', description: 'Students drag-and-drop mitosis phases into correct order with visual diagrams', className: 'Honors Biology', emoji: '🧬', prompt: 'Build an interactive mitosis sequence sorting activity for Honors Biology' },
  { title: 'Periodic Table Scavenger Hunt', description: 'Find elements by clues about their properties, electron configs, and uses', className: 'Honors Chemistry', emoji: '⚗️', prompt: 'Build a periodic table scavenger hunt activity for Honors Chemistry' },
  { title: 'Lab Report Peer Review', description: 'Guided peer review rubric for the Cell Division lab with feedback prompts', className: 'Honors Biology', emoji: '🔬', prompt: 'Build a lab report peer review activity for Honors Biology Cell Division lab' },
  { title: 'Mole Conversion Challenge', description: 'Timed problem set converting between moles, grams, and particles', className: 'AP Chemistry', emoji: '🧪', prompt: 'Build a mole conversion challenge activity for AP Chemistry' },
  // Batch 1
  { title: 'Ecosystem Food Web Builder', description: 'Construct food webs from species cards and predict impact of removing a species', className: 'Honors Biology', emoji: '🌿', prompt: 'Build an ecosystem food web builder activity for Honors Biology' },
  { title: 'Acid-Base Titration Sim', description: 'Virtual titration with indicator color changes and pH curve graphing', className: 'AP Chemistry', emoji: '🧫', prompt: 'Build a virtual acid-base titration simulation for AP Chemistry' },
  { title: 'DNA Replication Walkthrough', description: 'Step-by-step annotation of DNA replication with enzyme identification', className: 'AP Biology', emoji: '🧬', prompt: 'Build a DNA replication walkthrough activity for AP Biology' },
  { title: 'Balancing Equations Race', description: 'Competitive timed activity to balance chemical equations with increasing difficulty', className: 'Honors Chemistry', emoji: '⚖️', prompt: 'Build a balancing equations race activity for Honors Chemistry' },
  // Batch 2
  { title: 'Cell Organelle Trading Cards', description: 'Students create trading cards for organelles with stats, functions, and analogies', className: 'Biology 9', emoji: '🃏', prompt: 'Build a cell organelle trading cards activity for Biology 9' },
  { title: 'Reaction Rate Factors Lab', description: 'Design experiments testing temperature, concentration, and catalyst effects on rate', className: 'AP Chemistry', emoji: '⏱️', prompt: 'Build a reaction rate factors virtual lab for AP Chemistry' },
  { title: 'Natural Selection Simulation', description: 'Run generations of a population with varying traits and environmental pressures', className: 'AP Biology', emoji: '🦎', prompt: 'Build a natural selection simulation for AP Biology' },
  { title: 'Lewis Structure Workshop', description: 'Draw Lewis structures and predict molecular geometry for common compounds', className: 'Honors Chemistry', emoji: '⚛️', prompt: 'Build a Lewis structure drawing workshop for Honors Chemistry' },
  // Batch 3
  { title: 'Photosynthesis vs Respiration Venn', description: 'Compare and contrast the two processes with drag-and-drop fact sorting', className: 'Honors Biology', emoji: '☀️', prompt: 'Build a photosynthesis vs respiration comparison activity for Honors Biology' },
  { title: 'Stoichiometry Word Problems', description: 'Real-world stoichiometry scenarios: baking, industrial chemistry, medicine dosing', className: 'AP Chemistry', emoji: '📐', prompt: 'Build real-world stoichiometry word problems for AP Chemistry' },
  { title: 'Microscope Skills Challenge', description: 'Identify specimens from microscope images with progressive difficulty levels', className: 'Biology 9', emoji: '🔬', prompt: 'Build a microscope skills challenge for Biology 9' },
  { title: 'Thermodynamics Energy Diagrams', description: 'Draw and interpret energy diagrams for exothermic and endothermic reactions', className: 'AP Chemistry', emoji: '🔥', prompt: 'Build a thermodynamics energy diagram activity for AP Chemistry' },
  // Batch 4
  { title: 'Genetics Probability Lab', description: 'Calculate offspring probabilities using Punnett squares and chi-square analysis', className: 'AP Biology', emoji: '🎲', prompt: 'Build a genetics probability lab for AP Biology' },
  { title: 'Electrochemistry Cell Builder', description: 'Construct galvanic and electrolytic cells by selecting electrodes and solutions', className: 'AP Chemistry', emoji: '🔋', prompt: 'Build an electrochemistry cell builder for AP Chemistry' },
  { title: 'Biome Classification Activity', description: 'Sort organisms and climate data to identify and characterize major biomes', className: 'Biology 9', emoji: '🌍', prompt: 'Build a biome classification activity for Biology 9' },
  { title: 'Gas Laws Problem Set', description: 'Apply Boyle\'s, Charles\'s, and ideal gas law to solve real-world scenarios', className: 'Honors Chemistry', emoji: '💨', prompt: 'Build a gas laws problem set for Honors Chemistry' },
  // Batch 5
  { title: 'Protein Folding Challenge', description: 'Explore how amino acid sequences determine protein structure and function', className: 'AP Biology', emoji: '🧩', prompt: 'Build a protein folding challenge for AP Biology' },
  { title: 'Redox Reaction Identifier', description: 'Assign oxidation numbers and identify what\'s oxidized vs reduced in reactions', className: 'AP Chemistry', emoji: '⚡', prompt: 'Build a redox reaction identifier activity for AP Chemistry' },
  { title: 'Plant Cell vs Animal Cell', description: 'Interactive comparison with labeled diagrams and function matching', className: 'Biology 9', emoji: '🌱', prompt: 'Build a plant cell vs animal cell comparison for Biology 9' },
  { title: 'Solution Dilution Calculator', description: 'Practice M1V1=M2V2 with visual beaker representations and real lab contexts', className: 'Honors Chemistry', emoji: '💧', prompt: 'Build a solution dilution calculator activity for Honors Chemistry' },
];
