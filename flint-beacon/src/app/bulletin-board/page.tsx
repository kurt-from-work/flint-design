'use client'

import { useState } from 'react'
import {
  Plus,
  Pin,
  MoreVertical,
  MessageCircle,
  Clock,
  Users,
  Eye,
  Pencil,
  Trash2,
  ChevronDown,
  Send,
  Megaphone,
  Sparkles,
} from 'lucide-react'
import { PageHeader } from '@/client/components/layout/page-header'
import { ContentArea } from '@/client/components/layout/content-area'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import { mockClasses, studentClassIds } from '@/common/constants'
import { useRole } from '@/client/components/role-context'
import { toast } from 'sonner'

/* ── Mock bulletin posts ── */
const mockPosts = [
  // ── Admin / School-wide posts from Hanlin Charleston ──
  {
    id: 'post-1',
    title: 'Spring Science Fair — March 15th',
    content: 'The annual Chilton Preparatory Spring Science Fair is scheduled for Saturday, March 15th. All science students are encouraged to submit project proposals by March 1st. Judging criteria and registration forms are available in the main office. Teams of up to 3 students are welcome.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'all' as const,
    pinned: true,
    createdAt: '2026-02-22T09:00:00Z',
    reactions: { views: 156, comments: 14 },
  },
  {
    id: 'post-2',
    title: 'Parent-Teacher Conferences — March 20',
    content: 'Spring parent-teacher conferences are scheduled for Friday, March 20th from 4:00-8:00 PM. Please use the sign-up link sent to your email to book a 15-minute slot with each teacher. If you need accommodations or an interpreter, contact the main office by March 13th.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'parents' as const,
    pinned: true,
    createdAt: '2026-02-21T08:00:00Z',
    reactions: { views: 89, comments: 11 },
  },
  {
    id: 'post-3',
    title: 'Honor Roll Assembly — March 1st',
    content: 'We will celebrate our Fall semester Honor Roll students at an assembly on March 1st at 10:00 AM in the auditorium. Parents are welcome to attend. Students who earned a 3.5 GPA or higher will be recognized.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-20T10:00:00Z',
    reactions: { views: 124, comments: 8 },
  },
  {
    id: 'post-4',
    title: 'Sparky AI Now Available in All Classes',
    content: 'We\'re excited to announce that Sparky AI is now enabled across all Chilton classes. Students can use Sparky for guided study sessions, practice quizzes, and homework help. Teachers: please review the AI guidelines document shared via email and configure Sparky settings for your classes in Settings > Sparky.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-18T11:00:00Z',
    reactions: { views: 201, comments: 22 },
  },
  {
    id: 'post-5',
    title: 'College Visit: Yale University — March 8',
    content: 'Yale University admissions representatives will visit Chilton on March 8th at 10:00 AM. Juniors and seniors interested in attending should sign up in the counseling office by March 5th. Business casual dress is requested.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-17T14:00:00Z',
    reactions: { views: 67, comments: 5 },
  },

  // ── Max Medina — Science department posts ──
  {
    id: 'post-6',
    title: 'Chemistry Lab Safety Reminder',
    content: 'Reminder: All chemistry students must wear safety goggles and closed-toe shoes during lab sessions this week. We will be working with acids and bases. Please review the safety checklist posted in Room 204 before arriving. If you need a new pair of goggles, see me before class.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-chemistry-10', 'ap-chemistry-11', 'ap-chemistry-12'],
    visibility: 'all' as const,
    pinned: true,
    createdAt: '2026-02-22T10:00:00Z',
    reactions: { views: 42, comments: 3 },
  },
  {
    id: 'post-7',
    title: 'Stoichiometry Problem Set — Due Feb 26',
    content: 'The Stoichiometry Problem Set has been posted on Flint. This covers mole-to-mole conversions, limiting reagents, and percent yield. You may work in pairs but must submit individually. Office hours are Tuesday and Thursday 3:30-4:30 PM in Room 204.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-chemistry-10', 'ap-chemistry-11'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-21T14:30:00Z',
    reactions: { views: 28, comments: 6 },
  },
  {
    id: 'post-8',
    title: 'Biology Field Trip — Wetland Preserve',
    content: 'We\'re planning a spring field trip to the Hartford Wetland Preserve for all biology classes. Permission slips will be sent home next week. The trip is tentatively scheduled for the last week of March. Students will collect water samples and conduct biodiversity surveys.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['biology-9', 'honors-biology-10', 'ap-biology-11', 'ap-biology-12'],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-20T16:00:00Z',
    reactions: { views: 35, comments: 7 },
  },
  {
    id: 'post-9',
    title: 'Midterm Exam Schedule — Chemistry & Biology',
    content: 'Midterm exams are approaching. Chemistry midterms will be on March 5th and Biology midterms on March 6th. Study guides have been uploaded to each class on Flint. Review sessions will be held the week before — check the calendar for times. Parents: please ensure your student is getting adequate rest.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-chemistry-10', 'ap-chemistry-11', 'honors-biology-10', 'ap-biology-11'],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-19T09:00:00Z',
    reactions: { views: 51, comments: 9 },
  },
  {
    id: 'post-10',
    title: 'Science Fair Mentorship Available',
    content: 'I\'m offering mentorship for any student entering the Spring Science Fair. If you\'re interested in a chemistry or biology project, sign up during office hours. I can help with experimental design, data analysis, and presentation preparation. Teams of up to 3 are recommended.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: [],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-18T15:00:00Z',
    reactions: { views: 23, comments: 4 },
  },
  {
    id: 'post-11',
    title: 'Cell Division Lab Report — Due Feb 24',
    content: 'The Cell Division Lab Report is due Tuesday at 3:00 PM. Remember to include labeled diagrams of each mitosis phase, your data table from the onion root tip slides, and a conclusion connecting your observations to the cell cycle. Use the rubric posted on Flint.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-biology-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-20T11:00:00Z',
    reactions: { views: 19, comments: 2 },
  },

  // ── Other teachers ──
  {
    id: 'post-12',
    title: 'AP English: Rhetorical Analysis Due Feb 24',
    content: 'Your rhetorical analysis of the assigned speech is due Monday at 11:59 PM. This is a formal essay — MLA format, minimum 4 pages, at least 3 rhetorical devices analyzed. Late submissions will lose 10% per day. See me during lunch if you need clarification.',
    author: 'Dr. Louise Grant',
    authorInitials: 'LG',
    classIds: ['ap-english-10'],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-21T10:00:00Z',
    reactions: { views: 24, comments: 3 },
  },
  {
    id: 'post-13',
    title: 'World History: WWII Documentary Viewing',
    content: 'On February 28th we will be watching a documentary on the Pacific Theater during class. Please bring your notebooks for guided questions. This will be on the unit test. Parents: the documentary is rated PG and has been pre-approved by the department.',
    author: 'Mr. James Sawyer',
    authorInitials: 'JS',
    classIds: ['world-history-10'],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-20T13:00:00Z',
    reactions: { views: 18, comments: 1 },
  },
  {
    id: 'post-14',
    title: 'Precalculus: Midterm Review Sessions',
    content: 'Midterm review sessions for Precalculus Honors will be held Monday and Wednesday after school from 3:30-4:30 PM in Room 112. Topics covered: trigonometric functions, polynomial operations, and rational expressions. Bring your practice problems.',
    author: 'Ms. Rachel Kim',
    authorInitials: 'RK',
    classIds: ['precalculus-honors-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-19T15:00:00Z',
    reactions: { views: 15, comments: 2 },
  },
  {
    id: 'post-15',
    title: 'World History Museum Trip — March 12',
    content: 'We\'ll be visiting the Hartford History Museum on March 12th for our WWII unit. The bus leaves at 8:30 AM sharp. Please bring a packed lunch and wear comfortable walking shoes. Permission slips must be returned by March 5th.',
    author: 'Mr. James Sawyer',
    authorInitials: 'JS',
    classIds: ['world-history-10'],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-18T09:00:00Z',
    reactions: { views: 20, comments: 4 },
  },
  {
    id: 'post-16',
    title: 'Math Competition — Regional Qualifier',
    content: 'Students interested in the Regional Math Competition on March 14th should sign up by February 28th. We\'ll hold practice sessions every Friday after school. Last year Chilton placed 3rd — let\'s aim higher this year!',
    author: 'Ms. Rachel Kim',
    authorInitials: 'RK',
    classIds: ['precalculus-honors-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-17T11:00:00Z',
    reactions: { views: 12, comments: 3 },
  },

  // ── Older school-wide posts ──
  {
    id: 'post-17',
    title: 'Welcome Back — Spring Semester 2026',
    content: 'Welcome back to Chilton Preparatory School for the spring semester! I hope everyone had a restful winter break. Please review updated syllabi and class expectations posted by your teachers on Flint. Let\'s make this semester our best yet.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-01-15T08:00:00Z',
    reactions: { views: 312, comments: 28 },
  },
  {
    id: 'post-18',
    title: 'SAT Prep Workshop — March 10',
    content: 'A free SAT Prep Workshop will be held on March 10th from 3:00-5:00 PM in the library. The workshop covers test-taking strategies, time management, and practice with real SAT questions. Open to all sophomores and juniors.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-16T10:00:00Z',
    reactions: { views: 45, comments: 6 },
  },
  {
    id: 'post-19',
    title: 'AP English: Great Gatsby Essay — Due March 7',
    content: 'Your Great Gatsby literary analysis essay is due March 7th. Focus on symbolism, the American Dream theme, or character development. 5-6 pages, MLA format. I\'ve posted sample essay outlines and the rubric on Flint.',
    author: 'Dr. Louise Grant',
    authorInitials: 'LG',
    classIds: ['ap-english-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-19T12:00:00Z',
    reactions: { views: 21, comments: 5 },
  },
  {
    id: 'post-20',
    title: 'Spring Break — March 22 to March 29',
    content: 'Spring break begins March 22nd after noon dismissal and runs through March 29th. Classes resume Monday, March 30th. Teachers: please submit final grades for the first marking period by March 20th.',
    author: 'Hanlin Charleston',
    authorInitials: 'HC',
    classIds: [],
    visibility: 'all' as const,
    pinned: false,
    createdAt: '2026-02-15T09:00:00Z',
    reactions: { views: 178, comments: 15 },
  },
  {
    id: 'post-21',
    title: 'Genetics Punnett Square Quiz — Feb 27',
    content: 'Quick reminder: the Genetics Punnett Square Quiz is this Thursday. It covers monohybrid and dihybrid crosses, incomplete dominance, and codominance. Review the practice problems from class and the Sparky practice quiz.',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-biology-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-22T15:00:00Z',
    reactions: { views: 16, comments: 1 },
  },
  {
    id: 'post-22',
    title: 'Periodic Table Trends Quiz — Due Feb 25',
    content: 'The Periodic Table Trends Quiz is due Tuesday at 11:59 PM. It covers atomic radius, ionization energy, electronegativity, and electron affinity trends. This is open-note but timed at 30 minutes. Good luck!',
    author: 'Max Medina',
    authorInitials: 'MM',
    classIds: ['honors-chemistry-10'],
    visibility: 'students' as const,
    pinned: false,
    createdAt: '2026-02-22T12:00:00Z',
    reactions: { views: 22, comments: 2 },
  },
]

function getVisibilityLabel(visibility: string) {
  switch (visibility) {
    case 'all': return 'Everyone'
    case 'students': return 'Students Only'
    case 'parents': return 'Parents Only'
    case 'teachers': return 'Teachers Only'
    default: return 'Everyone'
  }
}

function getVisibilityColor(visibility: string) {
  switch (visibility) {
    case 'all': return 'bg-primary/10 text-primary'
    case 'students': return 'bg-ui-green/10 text-ui-green'
    case 'parents': return 'bg-ui-orange/10 text-ui-orange'
    case 'teachers': return 'bg-ui-blue/10 text-ui-blue'
    default: return 'bg-secondary text-muted-foreground'
  }
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  if (hours < 1) return 'Just now'
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  const weeks = Math.floor(days / 7)
  return `${weeks}w ago`
}

export default function BulletinBoardPage() {
  const { isStudent } = useRole()
  if (isStudent) return <StudentBulletinBoard />
  return <TeacherBulletinBoard />
}

/* ══════════════════════════════════════════════
   STUDENT BULLETIN BOARD — Filtered + Ask a Question
   ══════════════════════════════════════════════ */

function StudentBulletinBoard() {
  const [filterClassId, setFilterClassId] = useState<string>('all')
  const [askOpen, setAskOpen] = useState(false)
  const [selectedClassId, setSelectedClassId] = useState<string>(studentClassIds[0])
  const [questionText, setQuestionText] = useState('')
  const [askSparky, setAskSparky] = useState(false)

  const studentClasses = mockClasses.filter((cls) => studentClassIds.includes(cls.id))

  // Filter: student's classes + school-wide, exclude parents-only
  const studentPosts = mockPosts.filter((post) => {
    if (post.visibility === 'parents') return false
    const isSchoolWide = post.classIds.length === 0
    const isStudentClass = post.classIds.some((cid) => studentClassIds.includes(cid))
    if (!isSchoolWide && !isStudentClass) return false
    if (filterClassId !== 'all') {
      if (filterClassId === 'school-wide') return isSchoolWide
      return post.classIds.includes(filterClassId)
    }
    return true
  })

  const sortedPosts = [...studentPosts].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const handlePostQuestion = () => {
    setAskOpen(false)
    setQuestionText('')
    toast.success('Question posted!', { description: 'Your teacher will respond soon.' })
  }

  return (
    <>
      <PageHeader
        title="Bulletin Board"
        subtitle="News and announcements from your school."
        actions={
          <button
            onClick={() => setAskOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="size-4" />
            Ask a Question
          </button>
        }
      />
      <ContentArea>
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Filter chips — student's classes only */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterClassId('all')}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                filterClassId === 'all'
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-foreground border-border hover:bg-secondary'
              )}
            >
              All
            </button>
            {studentClasses.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setFilterClassId(cls.id)}
                className={cn(
                  'inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                  filterClassId === cls.id
                    ? 'text-white border-transparent'
                    : 'bg-card text-foreground border-border hover:bg-secondary'
                )}
                style={filterClassId === cls.id ? { backgroundColor: cls.color } : undefined}
              >
                {cls.emoji} {cls.name}
              </button>
            ))}
          </div>

          {/* Posts — no edit/delete buttons for students */}
          <div className="space-y-4">
            {sortedPosts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-12 text-center">
                <Megaphone className="size-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No announcements yet.</p>
              </div>
            ) : (
              sortedPosts.map((post) => (
                <Card key={post.id} className="p-5 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                      {post.authorInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="text-sm font-semibold text-foreground">{post.title}</h3>
                        {post.pinned && <Pin className="size-3 text-primary" />}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>·</span>
                        <span className="flex items-center gap-0.5">
                          <Clock className="size-3" />
                          {timeAgo(post.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[13px] text-foreground leading-relaxed">{post.content}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {post.classIds.length > 0 ? (
                      post.classIds.map((cid) => {
                        const cls = mockClasses.find((c) => c.id === cid)
                        return cls ? (
                          <Badge key={cid} variant="secondary" className="text-[11px]">
                            {cls.emoji} {cls.name}
                          </Badge>
                        ) : null
                      })
                    ) : (
                      <Badge variant="secondary" className="text-[11px]">All classes</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 pt-3 border-t border-border">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Eye className="size-3" /> {post.reactions.views} views
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageCircle className="size-3" /> {post.reactions.comments} comments
                    </span>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </ContentArea>

      {/* Ask a Question dialog */}
      <Dialog open={askOpen} onOpenChange={setAskOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Ask Your Teacher a Question</DialogTitle>
            <DialogDescription>Post a question visible to your teacher and classmates.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Class</label>
              <div className="flex gap-2">
                {studentClasses.map((cls) => (
                  <button
                    key={cls.id}
                    onClick={() => setSelectedClassId(cls.id)}
                    className={cn(
                      'inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                      selectedClassId === cls.id
                        ? 'text-white border-transparent'
                        : 'bg-card text-foreground border-border hover:bg-secondary'
                    )}
                    style={selectedClassId === cls.id ? { backgroundColor: cls.color } : undefined}
                  >
                    {cls.emoji} {cls.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Your question</label>
              <textarea
                placeholder="Type your question..."
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground resize-y"
              />
            </div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={askSparky}
                onChange={(e) => setAskSparky(e.target.checked)}
                className="accent-primary mt-0.5"
              />
              <div>
                <span className="text-xs font-medium text-foreground flex items-center gap-1">
                  <Sparkles className="size-3 text-sparky" />
                  Ask Sparky first
                </span>
                <p className="text-[11px] text-muted-foreground mt-0.5">Get an AI-powered answer before posting</p>
              </div>
            </label>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setAskOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handlePostQuestion}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                <Send className="size-3.5" />
                Post Question
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

/* ══════════════════════════════════════════════
   TEACHER / ADMIN BULLETIN BOARD
   ══════════════════════════════════════════════ */

function TeacherBulletinBoard() {
  const { isAdmin } = useRole()
  const [composeOpen, setComposeOpen] = useState(false)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)
  const [filterClassId, setFilterClassId] = useState<string>('all')
  const [selectedVisibility, setSelectedVisibility] = useState<string>('all')
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>([])

  const filteredPosts = mockPosts.filter((post) => {
    if (filterClassId === 'all') return true
    if (filterClassId === 'all-classes') return post.classIds.length === 0
    return post.classIds.includes(filterClassId)
  })

  // Sort: pinned first, then by date
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const toggleComposeClass = (classId: string) => {
    setSelectedClassIds((prev) =>
      prev.includes(classId) ? prev.filter((id) => id !== classId) : [...prev, classId]
    )
  }

  return (
    <>
      <PageHeader
        title="Bulletin Board"
        subtitle="Post announcements visible to students and parents."
        actions={
          <button
            onClick={() => setComposeOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
          >
            <Plus className="size-4" />
            New post
          </button>
        }
      />
      <ContentArea>
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterClassId('all')}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                filterClassId === 'all'
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-foreground border-border hover:bg-secondary'
              )}
            >
              All posts
            </button>
            <button
              onClick={() => setFilterClassId('all-classes')}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                filterClassId === 'all-classes'
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-foreground border-border hover:bg-secondary'
              )}
            >
              School-wide
            </button>
            {mockClasses.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setFilterClassId(cls.id)}
                className={cn(
                  'inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all',
                  filterClassId === cls.id
                    ? 'text-white border-transparent'
                    : 'bg-card text-foreground border-border hover:bg-secondary'
                )}
                style={filterClassId === cls.id ? { backgroundColor: cls.color } : undefined}
              >
                {cls.emoji} {cls.name}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {sortedPosts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-12 text-center">
                <Megaphone className="size-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-3">No posts for this filter.</p>
                <button
                  onClick={() => setComposeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
                >
                  Create your first post
                </button>
              </div>
            ) : (
              sortedPosts.map((post) => (
                <Card key={post.id} className="p-5 gap-4 transition-all hover:shadow-md">
                  {/* Post header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B4A68] to-[#8B5A8B] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                        {post.authorInitials}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="text-sm font-semibold text-foreground">{post.title}</h3>
                          {post.pinned && <Pin className="size-3 text-primary" />}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{post.author}</span>
                          <span>·</span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="size-3" />
                            {timeAgo(post.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors bg-transparent border-none cursor-pointer" aria-label="More options">
                      <MoreVertical className="size-4" />
                    </button>
                  </div>

                  {/* Post content */}
                  <p className="text-[13px] text-foreground leading-relaxed">
                    {post.content}
                  </p>

                  {/* Tags & metadata */}
                  <div className="flex flex-wrap items-center gap-2">
                    {post.classIds.length > 0 ? (
                      post.classIds.map((cid) => {
                        const cls = mockClasses.find((c) => c.id === cid)
                        return cls ? (
                          <Badge key={cid} variant="secondary" className="text-[11px]">
                            {cls.emoji} {cls.name}
                          </Badge>
                        ) : null
                      })
                    ) : (
                      <Badge variant="secondary" className="text-[11px]">All classes</Badge>
                    )}
                    <span className={cn('text-[11px] font-semibold px-2 py-0.5 rounded-full', getVisibilityColor(post.visibility))}>
                      <Eye className="size-3 inline mr-0.5 -mt-px" />
                      {getVisibilityLabel(post.visibility)}
                    </span>
                  </div>

                  {/* Post footer */}
                  <div className="flex items-center gap-4 pt-3 border-t border-border">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Eye className="size-3" />
                      {post.reactions.views} views
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageCircle className="size-3" />
                      {post.reactions.comments} comments
                    </span>
                    <div className="flex items-center gap-1 ml-auto">
                      <button onClick={() => toast.info('Edit mode coming soon')} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors bg-transparent border-none cursor-pointer" aria-label="Edit post">
                        <Pencil className="size-3.5" />
                      </button>
                      <button onClick={() => setDeleteConfirmId(post.id)} className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors bg-transparent border-none cursor-pointer" aria-label="Delete post">
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </ContentArea>

      {/* ═══ Compose Post Modal ═══ */}
      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>New Bulletin Post</DialogTitle>
            <DialogDescription>Create an announcement visible to students and parents.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Title</label>
              <input
                type="text"
                placeholder="Post title..."
                className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Message</label>
              <textarea
                placeholder="Write your announcement..."
                rows={5}
                className="w-full px-3 py-2.5 border border-border rounded-lg text-sm text-foreground bg-card outline-none transition-colors focus:border-muted-foreground resize-y"
              />
            </div>

            {/* Class selection */}
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Send to classes</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedClassIds([])}
                  className={cn(
                    'px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all',
                    selectedClassIds.length === 0
                      ? 'bg-foreground text-background border-foreground'
                      : 'bg-card text-foreground border-border hover:bg-secondary'
                  )}
                >
                  All classes
                </button>
                {mockClasses.map((cls) => (
                  <button
                    key={cls.id}
                    onClick={() => toggleComposeClass(cls.id)}
                    className={cn(
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer transition-all',
                      selectedClassIds.includes(cls.id)
                        ? 'text-white border-transparent'
                        : 'bg-card text-foreground border-border hover:bg-secondary'
                    )}
                    style={selectedClassIds.includes(cls.id) ? { backgroundColor: cls.color } : undefined}
                  >
                    {cls.emoji} {cls.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Visibility</label>
              <div className="flex gap-2">
                {[
                  { value: 'all', label: 'Everyone' },
                  { value: 'students', label: 'Students Only' },
                  { value: 'parents', label: 'Parents Only' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedVisibility(opt.value)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all',
                      selectedVisibility === opt.value
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-foreground border-border hover:bg-secondary'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-primary" />
                <span className="text-xs text-foreground">Pin to top</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-primary" />
                <span className="text-xs text-foreground">Send email notification</span>
              </label>
            </div>

            {/* Sparky hint */}
            <div className="p-3 rounded-lg bg-sparky-100 border border-sparky-border flex items-start gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sparky.png" alt="" className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Tip:</strong> Sparky can help you draft announcements, translate messages for multilingual families, or suggest the best time to send based on parent engagement patterns.
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button onClick={() => setComposeOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-card text-muted-foreground border border-border cursor-pointer transition-all hover:bg-secondary">
                Cancel
              </button>
              <button
                onClick={() => {
                  setComposeOpen(false)
                  toast.success('Post published!', {
                    description: selectedClassIds.length > 0
                      ? `Sent to ${selectedClassIds.length} class${selectedClassIds.length > 1 ? 'es' : ''}`
                      : 'Sent to all classes',
                  })
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground border-none cursor-pointer transition-colors hover:bg-primary/90"
              >
                <Send className="size-3.5" />
                Publish post
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteConfirmId !== null} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this post?</AlertDialogTitle>
            <AlertDialogDescription>
              This post will be permanently removed and will no longer be visible to students or parents. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const post = mockPosts.find(p => p.id === deleteConfirmId)
                setDeleteConfirmId(null)
                toast.success('Post deleted', {
                  description: post ? `"${post.title}" has been removed.` : 'The post has been removed.',
                })
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete post
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
