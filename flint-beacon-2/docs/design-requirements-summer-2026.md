# Flint Summer 2026 Revamp — Design Requirements Document

**Prepared by:** Sanskarbot (Principal Engineer) for Kurt Jeske (Design Lead)
**Date:** March 3, 2026
**Source:** Flint 6-Month Product Roadmap (Dec 2025), 40+ PRDs

---

## Part 1: High-Level Design Goals

### The Strategic Shift

Flint is transitioning from "AI teaching assistant" to **comprehensive learning acceleration platform**. The roadmap's own framing says it clearly: *"Flint is an educational product that happens to use AI and gives educators and institutions the ability to gather, analyze, and act upon data and insights from that data to improve student learning personalization and outcomes."*

Through a product design lens, the Summer 2026 revamp is about three things:

**1. From tool to system.** Flint today is a collection of useful features — chat, activities, gradebook, analytics — that don't yet feel like a unified platform. The revamp stitches them together into a coherent system where data flows between features, roles see what they need, and every page earns its screen time. The design challenge is making a more complex product feel *simpler*, not harder.

**2. From AI novelty to institutional trust.** Schools are moving past "wow, AI in education" to "prove this improves outcomes." The design must shift from showcasing AI capabilities to demonstrating measurable learning impact. That means richer analytics, curriculum alignment evidence, grade passback, and admin-facing dashboards that answer the question principals ask: *"Is this working?"*

**3. From teacher-centric to multi-stakeholder.** Today Flint primarily serves teachers and students. The revamp adds meaningful experiences for administrators (curriculum, school-wide analytics, LMS integration) and lays groundwork for parents/guardians. Every major page needs to be role-aware — not just access-controlled, but *purpose-built* for each viewer.

### Design Principles for the Revamp

1. **Role-first information architecture.** Every page should answer: "What does THIS person need from THIS view right now?" Don't just hide/show elements — reshape the entire page purpose per role.

2. **Data as narrative.** Analytics, gradebook, and profile pages should tell a story about learning progress, not just display numbers. Use trends, comparisons, and AI-generated insights to make data actionable.

3. **Progressive complexity.** New users see a clean, focused experience. Power users unlock depth. The UI Refresh and New UI/UX PRDs both call out onboarding and "delightful loading states" — the design should reward continued use.

4. **LMS-grade reliability, AI-native intelligence.** The activity management, deadline, and gradebook features must feel as sturdy as Canvas or Google Classroom, while Sparky's suggestions and insights add intelligence competitors can't match.

5. **Accessibility as foundation, not afterthought.** WCAG 2.2 AA compliance is a V1 requirement. Dark mode, responsive design, and localization are on the roadmap. Build the token system and component architecture to support all of these from day one.

---

## Part 2: Aggregate Design Requirements

### 2.1 All New Features — Consolidated

The roadmap contains **42 feature items** across 6 categories. Of these, **16 are flagged as part of the Summer Revamp**. Here is every feature organized by its design impact:

#### Summer Revamp Features (16) — Design-Critical

| # | Feature | Owner | Design Deadline | Eng Deadline | Category |
|---|---------|-------|-----------------|--------------|----------|
| 1 | UI Refresh | Kurt | Feb 25–26 | Mar 2026 | Repairs |
| 2 | New UI/UX for core pages | Kurt | Mar 2–4 | May 2026 | Organization |
| 3 | Administering activities to multiple groups | Kurt | Mar 9–12 | Apr 2026 | Organization |
| 4 | Admin curriculum input | Lulu | Mar 4–10 | Mar 2026 | Personalization |
| 5 | Fuller student profile/background | Lulu | Mar 11–13 | Apr 2026 | Personalization |
| 6 | Full gradebook #2 | Kurt | Mar 11–16 | Apr 2026 | Assessment |
| 7 | Suggestions in product | Kurt | Mar 16–20 | June 2026 | Personalization |
| 8 | More interactive teacher tools #1 | Kurt | Mar 16–20 | May 2026 | Interaction |
| 9 | Admin curricular goals analytics | Lulu | Mar 16–20 | June 2026 | Assessment |
| 10 | Stricter mastery progression | Lulu | Mar 18–20 | Apr 2026 | Interaction |
| 11 | Easier ways to try Flint | Kurt | Mar 4–10 | Apr 2026 | Interaction |
| 12 | Multi-user interactions | Kurt | Apr 6–8 | Apr 2026 | Interaction |
| 13 | Add Flint Academy capabilities | Lulu | — | May 2026 | Interaction |
| 14 | LTI / Edlink / Google Drive / OneDrive | Lulu | — | Apr 2026 | Personalization |
| 15 | Activity deadline & availability management | Lulu | — | Apr 2026 | Organization |
| 16 | Context window expansion / RAG | Lulu | — | Mar 2026 | Repairs |

#### Non-Summer Features with Design Implications (15+)

- Student learning reports (Mar 2026)
- More powerful rubrics (May 2026)
- Expanded admin analytics (Mar 2026)
- Organization of user-created content (Mar 2026)
- Community learning / libraries (May 2026)
- More holistic Sparky memory (Apr 2026)
- Follow-up sessions (Apr 2026)
- Improved follow-up activity flow (Apr 2026)
- Suggestions via email (Mar 2026)
- Interactive learning experiences #2 — code, games, visualizations (June 2026)
- Interactive learning experiences #4 — co-learning with AI (June 2026)
- Audio-visual analysis (May 2026)
- More teacher input/feedback (Mar 2026)
- More roles in Flint (Mar 2026)
- Improving Sparky's feedback quality (Mar 2026)
- External moderation tool (Mar 2026)
- Language localization (June 2026)
- Controls on access (Unplanned)

### 2.2 Cross-Cutting Design Requirements

These requirements emerge from reading ALL PRDs together. They are not tied to a single feature — they are systemic.

#### A. Role-Aware Page Architecture

**Requirement:** Every major page must render differently based on role (Teacher, Student, Admin, and eventually Parent/Advisor).

**Affected pages:** Home, Activity Overview, Group/Class Detail, Gradebook, Analytics, Settings, Student Profile, Libraries, Activity Builder/Settings

**What this means for design:**
- Define the information hierarchy for each role on each page
- Create a role-switching mechanism for prototyping and QA
- Document which data points are visible, editable, or hidden per role
- Admin views should aggregate across classes/groups; student views should be personal; teacher views should balance management with pedagogy

**Research needed:**
- Interview 3–5 admins about what they look for when they open Flint
- Audit competitor role differentiation (Google Classroom admin vs. teacher, Canvas dashboard)
- Understand what "helpful" means for a student home page vs. a teacher home page — the PRD says "more recommendations and timely, relevant information" but specifics need validation

#### B. Curriculum-Connected Data Model

**Requirement:** Multiple features depend on curriculum data flowing through the system — admin curriculum upload, suggestions in product, admin curricular goals analytics, fuller student profiles, and the gradebook V2. This is not one feature; it's a data backbone.

**What this means for design:**
- Design the curriculum upload/connection flow (admin) — file upload, LMS import via Edlink, manual selection from standard lists
- Design how curriculum goals surface across pages: student profiles (progress toward standards), group analytics (class coverage), admin dashboards (school-wide gaps)
- Design the "edit imported data" flow — the Edlink call notes warn that LMS/SIS data can be messy, so admins need to review and correct
- Design how Sparky references curriculum in suggestions and insights

**Research needed:**
- What does curriculum data actually look like? Get sample exports from Canvas, Google Classroom, Schoology
- How do IB, AP, and Common Core standards map to Flint's current activity structure?
- Talk to 2–3 admins about their current workflow for tracking curriculum coverage

#### C. Sparky's Expanding Role

**Requirement:** Across the roadmap, Sparky evolves from "chat assistant" to "intelligent system layer." Sparky needs to: remember across sessions, give proactive suggestions, grade student work, plan lessons, generate presentations, moderate content, and surface insights. Each of these is a different PRD, but the design must present a *unified* Sparky experience.

**What this means for design:**
- Define Sparky's personality and interaction patterns across contexts (chat, activity builder, gradebook assistant, analytics chat, suggestion cards)
- Design Sparky's proactive surface: where do suggestions appear? How are they dismissed? How does Sparky earn trust without being annoying?
- Design the "Sparky memory" indicator — users should know what Sparky remembers and be able to correct it
- Create a framework for Sparky's tool-use UI (presentation slides, code execution, flashcards, whiteboard) that scales to new tools

**Research needed:**
- User sentiment research on Sparky's current helpfulness — the PRD references a video about Sparky being "too pushy"
- Competitive analysis of proactive AI suggestions (GitHub Copilot, Notion AI, Canva Magic)
- Teacher feedback on where Sparky's suggestions would be most valuable vs. most intrusive

#### D. Assessment & Gradebook Depth

**Requirement:** The gradebook is expanding from a simple score list to a comprehensive assessment hub with qualitative analysis, grade weighting, imported grades, mastery visualization, curriculum gap analysis, and teacher notes.

**What this means for design:**
- Redesign gradebook as a multi-view experience: spreadsheet view (current), summary view (aggregates + insights), student view (individual portfolio)
- Design grade weighting UI and import flow (grades from outside Flint)
- Design qualitative analysis display: AI-generated strengths/weaknesses, comparison to syllabus objectives
- Design the teacher notes/comments layer on grades
- Design student-facing grade views that motivate rather than discourage

**Research needed:**
- How do teachers currently use their LMS gradebook? What are the top 3 frustrations with Canvas/Schoology gradebooks?
- What qualitative data do teachers actually want summarized? Get examples from real Flint sessions.
- Student research: how do students prefer to see their grades? (Progress bars vs. letter grades vs. mastery levels)

#### E. Multi-User & Social Learning

**Requirement:** Activities will support multiple students in a single session — group discussions, debates, collaborative research, language practice. This fundamentally changes the session UI from 1:1 to N:many.

**What this means for design:**
- Design the multi-user session UI: who is typing, message attribution, Sparky's role controls (after every message vs. on demand)
- Design the teacher configuration for multi-user activities: group size, Sparky interaction level, session membership
- Design the "presence" indicators (who's in the session, who's crafting a response)
- Consider mobile/tablet: students may be on different devices in the same classroom
- Design the session summary for teachers reviewing multi-user sessions

**Research needed:**
- How do teachers currently facilitate group discussions? What are the pain points?
- Study existing collaborative learning tools (Padlet, Pear Deck, Nearpod) for UX patterns
- The PRD lists 4 key journeys (group discussion, language practice, facilitated debates, group research) — prototype each

#### F. Activity Management at Scale

**Requirement:** Teachers managing multiple classes need: multi-group activity assignment, bulk deadline editing, deadline overrides per group, calendar view of assignments, and activity pause/availability controls. This is the "LMS replacement" functionality.

**What this means for design:**
- Design the multi-group assignment flow: select classes, set per-group deadlines, override defaults
- Design a calendar/timeline view of activity deadlines across groups
- Design bulk editing UI for deadlines and availability
- Design the activity card to communicate status at a glance (available, paused, deadline, privacy)
- Design how settings sync or diverge between the same activity in different groups

**Research needed:**
- Shadow 2–3 teachers managing assignments across multiple sections — what's their current workflow?
- Audit Canvas, Google Classroom, and Schoology for multi-section assignment patterns
- What information do teachers need at the group/class level to manage assignments effectively?

### 2.3 Experience Goals (System-Wide)

| Goal | Description | How We Measure |
|------|-------------|----------------|
| **Faster time-to-value** | New teachers should create and assign their first activity in under 5 minutes | Onboarding funnel completion rate; time-to-first-activity |
| **Role clarity** | Every user should immediately understand what Flint offers them based on their role | Task completion rate per role; "I know where to find X" survey score |
| **Data legibility** | Analytics, gradebook, and profile data should be understandable without explanation | Comprehension test with new users; support ticket volume for analytics questions |
| **Trust in Sparky** | Users should feel confident in Sparky's suggestions, grades, and insights | Sparky suggestion acceptance rate; teacher override rate on AI grades |
| **LMS parity + AI advantage** | Core LMS tasks (assign, grade, deadline) should feel as reliable as incumbents, but smarter | Feature comparison score vs. Canvas; NPS among teachers switching from other LMS |
| **Accessibility** | Meet WCAG 2.2 AA across all new and refreshed pages | Automated accessibility audit pass rate; manual screen reader testing |

### 2.4 Success Metrics (System-Wide)

| Metric | Baseline | Target | Measurement |
|--------|----------|--------|-------------|
| Teacher weekly active usage | Current WAU | +30% by end of Summer 2026 | Mixpanel/analytics |
| Student session completion rate | Current rate | +15% | Session data |
| Admin login frequency | Current | 2x current | Analytics |
| Activities assigned to multiple groups | 0% (not possible) | 40% of all assignments | Feature adoption |
| Curriculum uploaded per workspace | 0 | 60% of paid workspaces | Admin settings data |
| Gradebook views per teacher/week | Current | 3x current | Page view analytics |
| Time from activity creation to first student session | Current avg | -40% | Funnel analytics |
| WCAG 2.2 AA compliance | Partial | 100% of new/refreshed pages | Automated audit |
| Net Promoter Score (teachers) | Current | +10 points | Quarterly survey |

---

## Part 3: PRD-Level Design Breakdown

### PRD 1: UI Refresh

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Feb 25–26 | **Summer Revamp:** Yes

#### Design Requirements
- Align visual language to current Flint branding (colors, typography, spacing, iconography)
- Build/update a design token system that supports light mode, dark mode (V2), and WCAG 2.2 AA contrast ratios
- Create or update a component library (buttons, inputs, cards, tables, navigation, modals) that all subsequent features build on
- Ensure the design system handles responsive breakpoints for tablet and mobile (V2)

#### Userflow Overview

**Designer/Developer Token Workflow:**
1. Designer opens the Flint Design System Figma file → reviews current brand guidelines (colors, type scale, spacing grid)
2. Designer creates/updates design token definitions → maps each token to light mode, dark mode (V2), and high-contrast values
3. Tokens are exported to code (CSS custom properties / Tailwind config) → developer integrates into the codebase
4. Component library is built/updated using new tokens → each component (button, input, card, table, nav, modal) is verified against WCAG 2.2 AA
5. Pages are refreshed one at a time, starting with highest-traffic pages (homepage, activity overview, gradebook) → each page is visually QA'd in both themes
6. Automated accessibility audit runs on every refreshed page → failures are logged and fixed before deployment
7. Design system documentation is updated with usage examples → published for team reference

**End-User Experience (implicit):**
1. User logs in → sees updated visual language (new colors, typography, spacing) without layout changes that break muscle memory
2. User navigates across pages → visual consistency is maintained (same card styles, button variants, spacing rhythm)
3. User in dark mode → all pages render correctly with proper contrast and no broken elements
4. User with assistive technology → all interactive elements have proper focus states, labels, and keyboard navigation

#### Context & Research Needed
- Audit current Flint UI for accessibility failures (contrast, focus states, screen reader compatibility)
- Benchmark against competitor visual quality (School.AI, MagicSchool, Khan Academy)
- Determine which components are most reused and prioritize those in the system
- The PRD links to flint-redesign GitHub repo — ensure the new system is compatible with the migration path from Mantine to Tailwind/shadcn

#### Experience Goals
- The product should feel modern, warm, and trustworthy — not clinical or generic
- Teachers and students should notice the refresh feels "better" without being disoriented
- Accessibility should be invisible — just works, no need to enable special modes

#### Success Metrics
- WCAG 2.2 AA pass rate: 100% on refreshed pages
- User satisfaction with visual quality: measured via in-app survey post-launch
- Design system adoption: 100% of new Summer 2026 features use the new system
- Zero visual regressions reported in first 2 weeks post-launch

---

### PRD 2: New UI/UX for Core Pages and Processes

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Mar 2–4 | **Summer Revamp:** Yes

#### Design Requirements
- **Homepage redesign**: Role-differentiated layouts for Teacher (upcoming deadlines, recent submissions, analytics snippets, Sparky suggestions), Student (assignments due, grades, study suggestions), Admin (school-wide metrics, staff activity, system health)
- **Group/class page redesign**: Role-specific tabs and content. Teachers see activities + student progress + needs-attention alerts. Students see their assignments + grades + upcoming. Admins see aggregate performance.
- **Activity overview page redesign**: Teacher sees session metrics, needs-attention flags, AI analysis. Student sees mastery progress, their sessions, teacher feedback. Admin sees read-only aggregate.
- **Settings reorganization**: Clarify workspace vs. term vs. profile settings hierarchy. Make it intuitive which settings carry over between terms.
- **Activity card updates**: Show at-a-glance availability status (paused, private, deadline)

#### Userflow Overview

**Teacher Homepage (returning):**
1. Teacher logs in → lands on personalized homepage with greeting, time-aware context
2. Teacher scans "Needs Attention" section → sees flagged students/activities requiring review → clicks a flag to navigate directly to the relevant activity or student profile
3. Teacher scans "Coming Up" section → sees upcoming deadlines, scheduled activities across all groups → clicks to open activity settings or calendar
4. Teacher uses the ChatBox → types a prompt to Sparky ("Create a warm-up for tomorrow's chemistry class") → gets an activity draft or resource
5. Teacher checks "Celebrations" → sees top-performing students and class milestones
6. Teacher notices a "Suggested Activity" card based on curriculum gaps → clicks to preview → decides to assign

**Student Homepage (returning):**
1. Student logs in → sees personalized greeting + assignments due soon (sorted by urgency)
2. Student scans "My Work" → identifies the next assignment due → clicks to enter the activity session
3. Student checks mastery progress bars → sees per-class progress → clicks a class to view detailed grades
4. Student uses ChatBox → asks Sparky for help ("Explain covalent bonds") → gets a contextual response
5. Student sees "Sparky Recommends" → optional study suggestions based on weak areas → clicks to start a practice session

**Admin Homepage (returning):**
1. Admin logs in → sees school-wide metrics dashboard (total students, active teachers, sessions this week, engagement rate)
2. Admin scans "Needs Attention" → sees low-engagement classes, flagged content, or inactive teachers → clicks to drill into analytics
3. Admin checks "Curriculum Progress" widget → sees which standards have coverage gaps → clicks to open curriculum page
4. Admin reviews "Staff Activity" feed → sees which teachers are creating/assigning activities → clicks a teacher to view their profile
5. Admin clicks "Generate Report" → selects date range and metrics → exports for board presentation

**Parent Homepage (returning):**
1. Parent logs in → sees children cards (Paris + Eli) with at-a-glance metrics (grade average, activities completed, upcoming deadlines)
2. Parent clicks a child's card → navigates to child's full student profile (grades, assignments, teacher feedback)
3. Parent scans "Upcoming Deadlines" → sees combined deadlines for both children, sorted by date
4. Parent reads "Recent Teacher Feedback" → sees comments on recent activities, tagged by child
5. Parent uses ChatBox → asks Sparky "How is Paris doing in Chemistry?" → gets a personalized summary

**New-User Variant (all roles):**
1. New user logs in for the first time → sees welcome message + role-specific onboarding cards
2. Teacher: "Create your first class" → "Upload curriculum" → "Try a library activity" → "Set up gradebook"
3. Admin: "Set up workspace" → "Connect LMS" → "Upload curriculum" → "Invite teachers"
4. Student: "Welcome to Flint" → enrolled classes shown with "No assignments yet" → "Try chatting with Sparky"
5. Parent: "Welcome" → children cards with empty metrics → "Explore your child's profile"
6. User completes onboarding steps → cards are checked off → homepage transitions to returning-user layout as data populates

**Settings Reorganization:**
1. User navigates to Settings from sidebar → sees clear hierarchy: Profile, Workspace, Term (for teachers/admins)
2. User selects a settings category → sees grouped controls with labels explaining scope ("This applies to all terms" vs. "This applies to the current term only")
3. User makes a change → saves → confirmation with scope clarification ("Updated for Spring 2026 term")
4. Admin: sees additional "Integrations" section → manages LMS connections, SSO, data sync

#### Context & Research Needed
- Run a card sort exercise with 5 teachers to validate homepage information priority
- Interview students about what information they want when they first open Flint
- Audit current settings confusion — the PRD notes "there's a lot that could be workspace-wide settings but they're actually term-based" — map the actual settings architecture
- The PRD links to a separate "New Homepage/UI" Notion doc with more context — review that for detailed requirements
- The PRD explicitly warns: "we should avoid disrupting the platform too much right at the end of school" — the design needs a rollout strategy (gradual or opt-in?)

#### Experience Goals
- Every role should feel like Flint was designed *for them* when they land on the homepage
- The homepage should reduce the number of clicks to reach the most common task by 50%
- "Needs Work" flags should expand to catch more meaningful issues (the PRD calls this out specifically)
- Settings should be navigable without documentation

#### Success Metrics
- Clicks-to-task for top 3 tasks per role: -50%
- Homepage engagement: time-on-page increase (indicates content is useful) or time-to-action decrease (indicates efficiency)
- Settings-related support tickets: -40%
- User feedback: "I can find what I need" score on post-launch survey

---

### PRD 3: Administering Activities to Multiple Groups

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Mar 9–12 | **Summer Revamp:** Yes

#### Design Requirements
- Design the multi-group assignment flow: when creating/editing an activity, teacher selects which groups receive it
- Two possible models (the PRD presents both): (a) "master activity" that syncs across groups, or (b) duplicated activities with sync/management UI. Design should explore both and recommend.
- Per-group deadline overrides: same activity can have different due dates per group
- Group-level view of all assigned activities with their status
- Notification option: when assigning to a group, optionally email-notify all members

#### Userflow Overview

**Assigning an Activity to Multiple Groups (creation):**
1. Teacher creates a new activity (or opens an existing one) → navigates to Settings tab
2. Teacher sees "Assign to Groups" section → a checklist of all their groups with student counts displayed
3. Teacher checks the groups this activity should be assigned to (e.g., Honors Chemistry, AP Chemistry, AP Chemistry Senior)
4. For each selected group, an optional deadline field appears → teacher sets per-group deadlines (or leaves blank for no deadline)
5. Teacher optionally toggles "Notify students" per group → email notification sent on assignment
6. Teacher saves → activity is now visible in all selected groups with their respective deadlines
7. A confirmation summary appears: "Assigned to 3 groups · 64 students total"

**Managing an Existing Multi-Group Activity:**
1. Teacher opens the activity overview page → sees multi-group badges showing which groups have this activity
2. Teacher clicks "Edit Assignment" → the group selector re-opens, pre-populated with current assignments
3. Teacher adds/removes groups or adjusts deadlines → saves
4. If removing a group: confirmation modal warns "12 students in AP Chemistry have already started sessions. Remove anyway?"
5. Changes propagate to all groups immediately

**Editing a Multi-Group Activity (content changes):**
1. Teacher opens activity settings → edits the activity content (questions, prompts, sections)
2. On save, a modal appears: "This activity is assigned to 3 groups. Apply changes to all?" → options: "Update all groups" / "Update only [selected group]" / "Cancel"
3. Teacher confirms → changes apply to selected scope

**Student Experience:**
1. Student opens their "My Work" page or class page → sees the activity with their group-specific deadline
2. Student starts the activity → standard session experience (no awareness of multi-group mechanics)

**Admin Experience:**
1. Admin views activity overview → sees all assigned groups and aggregate metrics across groups
2. Admin sees per-group breakdown: completion rates, average scores, deadline status per group

#### Context & Research Needed
- Decide: master activity vs. synced duplicates? This is an architectural decision that affects the entire UX. Needs eng + product alignment before design.
- How do Canvas and Google Classroom handle multi-section assignments? What works, what frustrates teachers?
- How many groups does an average Flint teacher manage? (Data from current usage)
- What happens when a teacher edits an activity that's assigned to 5 groups? Does it update everywhere? Design needs to handle the "edit propagation" question.

#### Experience Goals
- A teacher with 5 sections of the same course should be able to assign one activity to all 5 in under 30 seconds
- Teachers should always know which groups have an activity and its status in each
- The mental model should feel like "one assignment, many classes" — not "managing 5 copies"

#### Success Metrics
- Adoption: % of activities assigned to 2+ groups (target: 40% within 3 months)
- Time to assign activity to multiple groups: <30 seconds
- Teacher-reported ease of managing multi-group activities: 4+/5 survey
- Reduction in duplicate activity creation: -60%

---

### PRD 4: Admin Curriculum Input

**Status:** Not started | **Owner:** Lulu | **Design deadline:** Mar 4–10 | **Summer Revamp:** Yes

#### Design Requirements
- Design the admin curriculum upload/connection flow: file upload (PDF, DOCX), selection from standard curriculum lists (AP, IB, Common Core, state standards), and LMS import via Edlink
- Design the "review and edit imported data" experience — the PRD warns LMS data can be messy
- Design how uploaded curriculum surfaces to teachers: viewable and editable syllabuses per group
- Design how Sparky uses curriculum context in suggestions and analysis
- Allow leadership to upload subject curriculum for multiple groups simultaneously

#### Userflow Overview

**Admin: First-Time Curriculum Upload:**
1. Admin navigates to Curriculum page from sidebar (or from onboarding card on new-user homepage)
2. Admin sees an empty state with three upload paths: "Upload Files" (PDF/DOCX), "Select Standards" (AP/IB/Common Core/State), "Import from LMS" (Edlink)
3. **Path A — File Upload**: Admin drags/drops curriculum documents → system processes and extracts standards → Admin reviews extracted standards in an editable table (standard code, title, description, subject, grade level) → Admin corrects any misparses → confirms
4. **Path B — Standards Selection**: Admin selects framework (e.g., AP Chemistry) → system loads pre-built standards list → Admin reviews and deselects any that don't apply → confirms
5. **Path C — LMS Import**: Admin connects LMS via Edlink (redirects to LTI setup if not connected) → selects curriculum data to import → reviews imported data in editable table → confirms
6. After any path: Admin sees a curriculum overview dashboard — standards listed by subject, with coverage indicators ("0 activities aligned" for new uploads)
7. Admin assigns curriculum to relevant groups → "AP Chemistry standards → AP Chemistry 11, AP Chemistry 12"
8. Confirmation: "Curriculum uploaded. Sparky and teachers can now see curriculum context."

**Admin: Managing Existing Curriculum:**
1. Admin opens Curriculum page → sees all uploaded curricula organized by subject/framework
2. Admin clicks a standard → sees which activities are aligned, which groups it applies to, and coverage %
3. Admin edits a standard (update title, description) or removes standards no longer relevant
4. Admin views "Curriculum Gaps" panel → standards with zero activity coverage are highlighted → admin can share gaps with teachers or create suggested activities

**Teacher: Viewing Curriculum (read-only):**
1. Teacher opens Curriculum page from sidebar → sees the school's curriculum filtered to their subjects
2. Teacher clicks a standard → sees alignment info: which of their activities cover this standard, and gaps
3. Teacher sees "Gap Insights" panel: "No activities cover Standard 3.2: Thermodynamics" → clicks to create a new activity pre-tagged with that standard
4. When creating/editing activities, teacher sees a "Curriculum Alignment" section showing which standards this activity addresses

**Sparky Integration (implicit):**
1. After curriculum upload, Sparky has access to curriculum context in all sessions for aligned groups
2. When a teacher asks Sparky to "create an activity for Unit 3," Sparky references curriculum standards for that unit
3. Sparky's suggestions on the homepage and in the gradebook now reference specific curriculum standards

#### Context & Research Needed
- **Critical**: What format does curriculum data come in? Get real samples from partner schools.
- Talk to Edlink about what curriculum data their API can actually provide vs. what the PRD assumes
- The PRD says "data in LMS/SIS systems might be a bit messy on the school's side so we should very visibly show them what context is added there and allow them to edit it" — this needs a real data quality audit
- What does "curriculum coverage" visualization look like? Progress bars per standard? Heat maps? Gap lists?

#### Experience Goals
- An admin should be able to connect their school's curriculum in under 15 minutes
- Teachers should see curriculum context without having to set it up themselves
- The system should clearly communicate what Sparky "knows" about the curriculum
- Admins should trust that the data is correct — the review/edit step is crucial

#### Success Metrics
- % of paid workspaces with curriculum uploaded: target 60% within 6 months
- Admin time to complete curriculum setup: <15 minutes
- Teacher awareness of curriculum context: survey question "I know what standards my activities align to"
- Sparky suggestion relevance score (when curriculum is available vs. not)

---

### PRD 5: Fuller Student Profile / Background

**Status:** In progress | **Owner:** Lulu | **Design deadline:** Mar 11–13 | **Summer Revamp:** Yes

#### Design Requirements
- Expand student profile to include: learning differences/preferences, accommodations (visible only to teachers + AI), grade level, learning goals, and external context from LMS
- Design the input flow for admins and teachers to add profile context (batch import via Edlink, manual entry)
- Design how Sparky uses profile context in sessions — students with accommodations should automatically get adjusted interactions
- Design teacher-facing profile view: comprehensive but not overwhelming
- Design the privacy model: what do students see about their own profile? What's teacher/admin only?

#### Userflow Overview

**Admin: Bulk Student Data Import:**
1. Admin navigates to Settings & Members → Students tab (or triggered from onboarding)
2. Admin selects import method: "Import from LMS" (Edlink) or "Upload CSV"
3. **Edlink path**: System pulls student roster data → Admin reviews a preview table of students with fields: name, grade level, classes enrolled, learning preferences (if available)
4. **CSV path**: Admin uploads a CSV → system maps columns to Flint fields → Admin reviews/corrects the mapping
5. Admin reviews imported data → flags any records that need correction → confirms import
6. System creates/updates student profiles for 500+ students → progress bar with count → "Import complete: 487 students updated, 13 need review"
7. Admin reviews the 13 flagged records → manually corrects or dismisses

**Teacher: Enriching Individual Student Profiles:**
1. Teacher opens a student's profile page (from gradebook, class page, or "Needs Attention" flag)
2. Teacher sees existing profile data: name, grade, enrolled classes, grades, activity history
3. Teacher clicks "Edit Profile" or expands the "Learning Context" section
4. Teacher adds/edits: learning differences, accommodations (IEP/504 notes), learning goals, personal notes
5. Teacher toggles visibility: "Visible to student" vs. "Teacher & AI only" per field
6. Teacher saves → a confirmation: "Sparky will now use this context when working with [student name]"

**Teacher: Reviewing a Profile:**
1. Teacher opens student profile → sees a comprehensive view: grades across classes, activity history, Sparky memory summary, teacher notes, strengths/growth areas
2. Teacher reads "AI Insights" section: Sparky-generated summary of learning patterns ("Paris excels at analytical writing but struggles with formula derivation")
3. Teacher adds their own notes → notes persist across sessions and are visible to other teachers with access
4. Teacher clicks "Message Parent" (if parent is linked) → starts a message thread about the student

**Student: Their Own Profile View:**
1. Student navigates to their profile → sees: grades, completed activities, mastery progress per subject, teacher feedback
2. Student does NOT see: accommodations, teacher-only notes, AI-generated insights about their learning gaps
3. Student sees learning goals (if set by teacher and marked as student-visible): "Goal: Improve essay structure by end of semester"

**Parent: Viewing Child's Profile:**
1. Parent clicks child's name in sidebar (e.g., "Paris Geller") → navigates to child's student profile
2. Parent sees: grades, completed activities, upcoming deadlines, mastery progress, teacher feedback
3. Parent sees "Sparky Insights": "Paris is excelling in Chemistry but struggling with essay structure in English"
4. Parent clicks "Message Teacher" → starts a message thread about their child
5. Parent does NOT see: IEP/504 accommodation details, teacher-only notes

#### Context & Research Needed
- **Legal/compliance**: What student data can be stored and who can see it? FERPA, COPPA implications.
- How do IEP/504 accommodations translate into Sparky behavior changes? (e.g., extended time, simplified language, scaffolded prompts)
- What profile fields do teachers actually find useful? Survey or interview 5 teachers.
- How do competing platforms handle student accommodations? (Google Classroom, Clever, ClassLink)

#### Experience Goals
- Teachers should feel Sparky "knows" their students without having to explain everything every session
- Students should feel understood, not labeled — accommodations should be invisible to the student experience
- Admin bulk import should handle 500+ students without pain

#### Success Metrics
- % of student profiles with enriched data: target 50% in workspaces using Edlink
- Teacher satisfaction with Sparky's personalization: survey score
- Accommodation accuracy: 0 reported cases of accommodations being visible to students
- Sparky interaction quality improvement for students with profiles vs. without (A/B if possible)

---

### PRD 6: Full Gradebook #2

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Mar 11–16 | **Summer Revamp:** Yes

#### Design Requirements
- **Grade weighting**: UI for teachers to set weights per assignment category
- **External grade import**: Flow to bring in grades from assignments done outside Flint (manual entry or file import)
- **Qualitative analysis**: AI-generated summaries of strengths/weaknesses across activities, compared to syllabus objectives. "Student portfolio maps" visualization.
- **Teacher comments on grades**: Inline note system (for teacher's eyes only + shareable feedback)
- **Curriculum gap visualization**: Show mastery of curricular goals per student, per class, connected to uploaded curriculum

#### Userflow Overview

**Teacher: Configuring Grade Weights:**
1. Teacher opens Gradebook → selects a class → clicks "Settings" or gear icon
2. Teacher sees current grade categories (e.g., Activities, Quizzes, Homework, Participation) with default equal weighting
3. Teacher adjusts weight sliders or enters percentages for each category → total must equal 100%
4. Teacher clicks "Save Weights" → grade calculations update across the class → weighted averages recalculate in real-time
5. Weighted averages now appear in the gradebook column header and per-student rows

**Teacher: Importing External Grades:**
1. Teacher opens Gradebook → clicks "Import Grades" button
2. Teacher selects import method: "Upload CSV," "Manual Entry," or "Import from LMS"
3. **CSV path**: Teacher uploads a CSV file → system shows column mapping preview (student name ↔ Flint student, grade column ↔ assignment name) → Teacher reviews and confirms mapping → grades populate into a new assignment column in the gradebook
4. **Manual Entry path**: Teacher clicks "Add Assignment" → names the assignment, selects category → a new column appears → Teacher enters grades cell by cell or pastes from clipboard
5. **LMS Import path**: Teacher connects to LMS (or uses existing connection) → selects assignments to import → grades map to students → Teacher reviews and confirms
6. Imported grades are tagged with a badge ("External") so teachers know which came from outside Flint

**Teacher: Reviewing Qualitative Analysis:**
1. Teacher opens a student's row in the gradebook → clicks the student name to expand the detail panel
2. Teacher sees an AI-generated qualitative summary: "Strengths: analytical reasoning, lab methodology. Areas for growth: mathematical modeling, writing clarity"
3. Summary is clearly labeled "AI-generated based on activity performance" with a "Regenerate" option
4. Teacher edits the summary or adds their own notes → saved notes appear alongside the AI summary
5. Teacher can mark insights as "Share with student" or "Share with parent" → controls what appears on the student profile and parent view

**Teacher: Adding Comments on Grades:**
1. Teacher clicks a specific grade cell in the gradebook → a popover appears with the score and a "Add Comment" text field
2. Teacher types a comment ("Great improvement on balancing equations, but watch unit conversions")
3. Teacher toggles: "Private note" (teacher eyes only) or "Student feedback" (visible to student)
4. Comment saves → a small comment indicator icon appears on the cell → student sees the feedback on their grades page

**Teacher: Viewing Curriculum Gap Analysis:**
1. Teacher opens Gradebook → clicks "Curriculum View" tab (only visible if curriculum is uploaded)
2. Gradebook pivots from assignment-based to standards-based view: rows = students, columns = curriculum standards
3. Each cell shows a mastery indicator (not met / approaching / met / exceeded) based on activities aligned to that standard
4. Empty columns = standards with no aligned activities → these are highlighted as "Gaps"
5. Teacher clicks a gap → option to "Create Activity for This Standard" or "View Library Activities"

**Student: Viewing Their Grades:**
1. Student opens Gradebook from sidebar → sees grades across all enrolled classes
2. Student selects a class → sees their scores per assignment with weighted calculations visible
3. Student sees teacher feedback on individual grades (comment icon) → clicks to read
4. Student sees mastery progress bars per subject → visual trend indicators (improving ↑, stable →, declining ↓)
5. Student sees AI-generated study suggestion at bottom: "Based on your scores, focus on [topic] for improvement"

#### Context & Research Needed
- What does "student portfolio maps" look like? This is mentioned in the PRD but undefined — needs concept exploration.
- How do grade weights work in existing LMS gradebooks? Mirror the mental model teachers already have.
- What format do external grades come in? CSV? Manual entry? LMS API? Design for all three.
- The qualitative analysis is AI-generated — how confident are teachers in AI-summarized learning gaps? Need trust-building design patterns.

#### Experience Goals
- The gradebook should feel like a complete picture of student performance — not just Flint activity scores
- Teachers should be able to answer "how is this student doing overall?" from the gradebook without opening other pages
- Qualitative insights should feel additive, not prescriptive — teachers are the experts

#### Success Metrics
- Gradebook views per teacher per week: 3x current
- % of teachers using grade weighting: target 40%
- % of teachers importing external grades: target 25%
- Teacher rating of gradebook completeness: 4+/5 survey

---

### PRD 7: Suggestions in Product

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Mar 16–20 | **Summer Revamp:** Yes

#### Design Requirements
- Design proactive suggestion surfaces: where in the UI do Sparky suggestions appear? (Home page, activity overview, group page, gradebook, student profile)
- Types of suggestions: activity recommendations to fill curriculum gaps, teaching strategies based on student performance, study suggestions for students
- Design the suggestion card component: clear call-to-action, dismiss/snooze option, explanation of "why" this suggestion
- Auto-detect and display grade level and subject for groups
- Display curriculum gap insights in lesson plans, group analytics, student profiles

#### Userflow Overview

**Teacher: Curriculum Gap Suggestion on Homepage:**
1. Teacher logs in → sees homepage with a "Suggested for You" section
2. A suggestion card appears: "📊 No activities cover Standard 3.2: Thermodynamics. Your students scored low on related content in Unit 2."
3. Card has clear CTA buttons: "Create Activity" / "Browse Library" / "Dismiss"
4. Teacher clicks "Browse Library" → navigates to library pre-filtered to thermodynamics activities → teacher previews and assigns one
5. Suggestion card updates or disappears once the gap is addressed

**Teacher: Contextual Suggestion on Activity Overview:**
1. Teacher views an activity's overview page → sees session completion data
2. A suggestion appears in-context (inline, not modal): "💡 Students averaging 62% on question 4. Consider adding a scaffolding section on [topic]."
3. Teacher clicks the suggestion → opens activity settings with the relevant section highlighted → teacher edits the activity
4. Or teacher dismisses: "Not now" (snoozes for 7 days) or "Not relevant" (removes permanently for this activity)

**Teacher: Grade-Based Suggestion in Gradebook:**
1. Teacher reviews gradebook → a student is flagged with a suggestion badge
2. Teacher hovers/clicks the badge → "Paris has declined 12 points in writing-heavy activities. Consider reviewing essay structure."
3. Suggestion links to: student profile, relevant activities, or "Ask Sparky for teaching strategies"

**Student: Study Suggestion on Homepage:**
1. Student logs in → sees "Sparky Recommends" section on homepage
2. A suggestion card: "🧪 You're close to mastering covalent bonds. Try this practice activity to push past 75%."
3. Student clicks → enters the suggested activity → completes it → mastery score updates
4. Student can also dismiss: "Not interested" → suggestion is replaced with a different one

**Auto-Detection of Grade Level/Subject:**
1. Teacher creates a new group → enters group name (e.g., "AP Chemistry 11")
2. System auto-detects: Subject = Chemistry, Grade Level = 11, Framework = AP → shows detected values with "Edit" option
3. Teacher confirms or corrects → detected values drive future suggestions and curriculum alignment
4. On the group page, a badge displays: "AP Chemistry · Grade 11" → suggestions are contextually filtered

#### Context & Research Needed
- How do teachers feel about proactive suggestions? Risk of feeling surveilled or micromanaged. Need tone research.
- When during the workflow are suggestions most welcome vs. most annoying? (Before creating activity? After reviewing grades? During session review?)
- How do competitors handle proactive AI suggestions? (Notion AI suggestions, Google's "smart compose" patterns)
- The PRD says "hold teachers accountable" to curriculum — this framing might not land well with teachers. Design should reframe as "supporting" curriculum goals.

#### Experience Goals
- Suggestions should feel helpful, not nagging
- Teachers should discover features and workflows they didn't know existed through contextual suggestions
- Students should feel guided, not directed — suggestions should invite exploration
- Suggestions should reference specific data ("Based on your students' scores in Unit 3...")

#### Success Metrics
- Suggestion interaction rate (click/accept vs. dismiss): target 25% acceptance
- Feature discovery through suggestions: track if suggestions lead to adoption of new features
- Teacher sentiment on suggestions: survey score
- Student engagement with suggested activities: click-through and completion rates

---

### PRD 8: More Interactive/Powerful Teacher Tools #1

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Mar 16–20 | **Summer Revamp:** Yes

#### Design Requirements
- **Presentation generator**: Sparky creates slide decks from prompts. Design the creation flow, in-Flint editing, and export (Google Slides, PPT).
- **Grading assistant**: Teachers upload student work, Sparky grades against a rubric. Design the upload flow, grade review/edit, gradebook integration, and feedback dispatch to students.
- **Lesson planning assistant**: Sparky helps plan curriculum-aligned lessons. Design the planning interface, curriculum connection, and output format.
- **Activity-level analytics chat**: Teachers can ask questions about specific activity performance. Design the scoped analytics conversation UI.

#### Userflow Overview

**Presentation Generator:**
1. Teacher opens Sparky panel → selects "Create Presentation" from tool mode selector (or types "Create a presentation on [topic]")
2. Sparky asks clarifying questions: "What topic? How many slides? What grade level? Any specific content to include?"
3. Teacher provides context: "10-slide presentation on cellular respiration for AP Biology, include a warm-up question and exit ticket"
4. Sparky generates a slide outline → Teacher reviews the outline (titles + key points per slide) → requests edits ("Add more visuals on slide 3", "Remove slide 7")
5. Sparky generates the full slide deck → Teacher previews slides inline in the Sparky panel
6. Teacher clicks "Edit" to make direct modifications to individual slides → rich text editing, image suggestions, layout adjustments
7. Teacher clicks "Export" → selects format: Google Slides (opens in Google), PowerPoint (.pptx download), or PDF
8. Presentation is saved to the activity/class library for reuse

**Grading Assistant:**
1. Teacher opens Sparky panel → selects "Grade Student Work" from tool mode selector
2. Teacher uploads student submissions: drag-and-drop or file picker (supports PDF, DOCX, images of handwritten work)
3. Teacher selects or creates a rubric for this assignment → rubric criteria load (or Sparky suggests criteria based on the activity)
4. Sparky processes submissions → generates a grade breakdown per student: score per rubric criterion, overall grade, written feedback
5. Teacher reviews grades in a table view → each row shows: student name, AI-suggested grade, AI-generated feedback, "Accept" / "Edit" / "Reject" buttons
6. Teacher clicks "Edit" on specific students → adjusts the grade or modifies the feedback text
7. Teacher clicks "Finalize" → grades are written to the gradebook → feedback is dispatched to students (with teacher control over timing)
8. A summary appears: "24 submissions graded. 18 accepted as-is, 6 edited."

**Lesson Planning Assistant:**
1. Teacher opens Sparky panel → selects "Plan a Lesson" (or types "Help me plan a lesson on [topic]")
2. Sparky asks: "What subject/class? What standards should this cover? How long is the class period? Any activities you want to include?"
3. If curriculum is uploaded: Sparky auto-suggests relevant standards and prior activities that covered related content
4. Sparky generates a structured lesson plan: learning objectives, warm-up, direct instruction notes, activity, assessment, closure
5. Teacher reviews each section → edits inline → reorders sections via drag-and-drop
6. Teacher links Flint activities to lesson sections → clicking "Add Activity" shows matching activities or option to create new
7. Teacher saves the lesson plan → it appears in the class calendar/timeline
8. Teacher exports: PDF, Google Doc, or shares with other teachers

**Activity-Level Analytics Chat:**
1. Teacher opens an activity's overview page → clicks "Ask about this data" or opens the analytics chat panel
2. Sparky greets with context: "I can see the data for 'French Daily Routines Flashcards' across 3 groups. What would you like to know?"
3. Teacher asks: "Which students are struggling with this activity?" → Sparky responds with a list + data points
4. Teacher asks: "What question do students get wrong most often?" → Sparky shows the specific content area + suggested remediation
5. Teacher asks: "Compare performance between my morning and afternoon classes" → Sparky shows a side-by-side comparison
6. Teacher can follow up with actions: "Create a follow-up activity for the struggling students" → Sparky transitions to activity creation mode with context pre-loaded

#### Context & Research Needed
- For the presentation generator: what existing tools do teachers use? (Google Slides, Canva, Prezi) What's the minimum viable quality of generated slides?
- For the grading assistant: what types of student work do teachers want to upload? (Photos of handwritten work? PDFs? Typed essays?) How much do teachers trust AI grading? This needs careful trust-building.
- For lesson planning: how do teachers currently plan lessons? What artifacts do they produce? How does this connect to the curriculum upload feature?
- All of these are "could have for V1" in the PRD — need to prioritize which gets designed first

#### Experience Goals
- These tools should save teachers 30+ minutes per week
- The grading assistant should feel like a "first pass" that teachers refine, not a replacement for teacher judgment
- Generated artifacts (slides, plans) should be editable and exportable — no lock-in
- Analytics chat should feel conversational and answer questions a teacher would actually ask

#### Success Metrics
- Tool adoption: % of teachers using at least one new tool within 3 months
- Time saved per teacher per week: self-reported and estimated from task completion data
- Grading assistant trust: % of AI grades accepted without modification
- Presentation generator exports: number of slides exported to Google Slides/PPT

---

### PRD 9: Admin Curricular / School-Wide Goals Analytics

**Status:** Not started | **Owner:** Lulu | **Design deadline:** Mar 16–20 | **Summer Revamp:** Yes

#### Design Requirements
- Design a school-wide analytics dashboard for admins showing curriculum coverage and goal progress
- **Connective evaluation**: Skills developed in activities/chats should be tracked, added to student profiles, and connected to curriculum goals
- **Soft skills / developmental criteria analytics**: Evidence gathering for vague goals like school pillars, character traits, "ideal student" characteristics. This is unique and hard — design needs to make abstract concepts measurable.
- Dashboard should show department/subject breakdowns, teacher activity, and student engagement

#### Userflow Overview

**Admin: First-Time Dashboard Setup:**
1. Admin navigates to Analytics from sidebar → sees the school-wide analytics dashboard
2. If curriculum is uploaded: dashboard auto-populates with curriculum goal progress. If not: prompt to "Upload curriculum to unlock curricular analytics" → links to Curriculum page
3. Admin is prompted to define school pillars/goals (if not already set): "What are your school's core developmental goals?" → Admin enters 3–5 goals (e.g., "Critical Thinking," "Collaboration," "Global Citizenship")
4. System maps existing activity data to these goals where possible → Admin reviews the mapping → confirms or adjusts
5. Dashboard populates with: goal progress bars, department breakdowns, top/bottom performing areas

**Admin: Daily Dashboard Review:**
1. Admin opens Analytics → sees at-a-glance metrics: total active students, sessions this week, average engagement score, curriculum coverage %
2. Admin scans "Curriculum Goals Progress" section → sees each uploaded standard with a coverage/mastery bar
3. Admin clicks a standard with low mastery → drills down to see: which classes cover it, which teachers are assigned, student performance distribution
4. Admin checks "Soft Skills / School Pillars" section → sees evidence counts per pillar (e.g., "Critical Thinking: 342 evidence points from 28 activities")
5. Admin clicks a pillar → sees examples of student work that demonstrate the skill, tagged by Sparky

**Admin: Department/Subject Breakdown:**
1. Admin clicks "Department View" tab → sees analytics grouped by subject area (Science, Math, English, etc.)
2. Each department card shows: # teachers, # classes, # activities, average student engagement, curriculum coverage %
3. Admin clicks a department → sees individual teacher activity, class-level metrics, and comparative performance
4. Admin identifies outliers: a class with 30% engagement → clicks to see details → decides to discuss with the teacher

**Admin: Generating a Board Report:**
1. Admin clicks "Generate Report" → selects date range (this semester, this quarter, custom)
2. Admin selects which metrics to include: checkboxes for curriculum progress, engagement, soft skills, department breakdown, highlights/concerns
3. System generates a formatted report preview → Admin reviews and edits section narratives
4. Admin exports: PDF, Google Slides deck, or shareable link
5. Report includes data visualizations, key insights, and AI-generated narrative summaries

**Admin: Conversational Analytics (Talk-to-Data):**
1. Admin clicks "Ask about this data" → analytics chat opens in a side panel
2. Admin asks: "Which department has the highest student engagement?" → Sparky responds with data + visualization
3. Admin asks: "Show me students who haven't completed any activities this month" → Sparky provides a list with drill-down links
4. Admin asks: "How does this semester compare to last?" → Sparky shows trend comparison (if historical data exists)
5. Admin can export any answer as a chart or add it to a report

#### Context & Research Needed
- **This is the hardest design challenge in the entire roadmap.** How do you visualize progress toward abstract goals like "exemplifying school pillars"? Needs extensive exploration.
- What do admin analytics dashboards look like at competing platforms? (PowerSchool analytics, Panorama Education, BrightBytes)
- Talk to 3 admins: what questions do they ask about their school's learning outcomes? What would they show to their board?
- The PRD mentions "mission and background, curricula, and educational expectations like school pillars" — these need to be defined as data structures before the UI can be designed

#### Experience Goals
- Admins should be able to produce a "state of learning" report for their board in under 5 minutes
- The dashboard should answer: "Are our students progressing toward our curricular goals?" and "Where are the biggest gaps?"
- Evidence of soft skill development should feel credible, not hand-wavy

#### Success Metrics
- Admin dashboard usage: weekly active admin engagement with analytics
- Time to generate a report: <5 minutes
- Admin-reported confidence in learning outcome data: survey score
- Board presentation adoption: % of admin analytics exported/shared externally

---

### PRD 10: Stricter Mastery Progression

**Status:** In progress | **Owner:** Lulu | **Design deadline:** Mar 18–20 | **Summer Revamp:** Yes

#### Design Requirements
- Design **in-session progress bars** that communicate: what tasks are required, how far the student has come, and what % mastery they've achieved
- Design the **submit gate**: students can't submit until they reach the mastery threshold (configurable by teacher, default 90%)
- Design the teacher configuration UI: set mastery threshold, define required tasks/sections, enable/disable the gate
- Design the student-facing mastery feedback: "You're at 68%, you need 75% to submit" with clear next steps
- Consider minimum session length (time or message count) as an additional gate

#### Userflow Overview

**Teacher: Configuring Mastery Requirements:**
1. Teacher opens an activity's Settings page → scrolls to "Mastery Threshold" section
2. Teacher sees a slider (0–100%) with current value displayed prominently → adjusts to desired threshold (e.g., 75%)
3. Teacher sees a text explanation that updates in real-time: "Students must reach 75% mastery to submit"
4. Teacher toggles "Required" vs. "Optional" → Required = students cannot submit below threshold; Optional = students see progress but can submit anytime
5. Optionally: Teacher defines per-section mastery → "Section 1: Vocabulary (80%), Section 2: Reading Comprehension (70%)" (V2)
6. Teacher sets minimum session length (optional): time-based (e.g., "at least 10 minutes") or message-based (e.g., "at least 15 exchanges")
7. Teacher saves → mastery configuration applies to all groups the activity is assigned to

**Student: Experiencing Mastery Progression In-Session:**
1. Student opens an assigned activity → starts a session with Sparky
2. A progress bar appears at the top (or in a sidebar) showing current mastery: "0% — Just getting started"
3. As the student engages (answers questions, completes tasks), the progress bar updates in real-time: 25% → 45% → 62%
4. At each milestone, a brief positive indicator: "Nice work! You've mastered vocabulary. Moving on to comprehension."
5. Student attempts to submit early (below threshold) → sees a friendly gate message: "You're at 62% — keep going! You need 75% to submit. Try answering the practice questions on [topic]."
6. Submit button is visually disabled with the threshold indicator → not a hard block, but a clear signal
7. Student continues working → reaches 75% → submit button activates with a celebration micro-interaction: "🎉 You've reached mastery! Ready to submit?"
8. Student clicks Submit → session closes → submission recorded with mastery score

**Student: Understanding What's Left:**
1. Student hovers/clicks the progress bar → sees a breakdown: "Vocabulary: ✅ 90% | Comprehension: 🔄 55% | Application: ⬜ Not started"
2. Each section shows clear next steps: "Answer 2 more comprehension questions to reach 70%"
3. Student can ask Sparky: "What do I need to do to submit?" → Sparky explains remaining requirements

**Teacher: Reviewing Mastery Data:**
1. Teacher opens activity overview → sees mastery distribution chart: how many students are at each mastery level
2. Teacher sees a "Gated students" list: students who attempted to submit but were below threshold → with their current % and time spent
3. Teacher can manually override the gate for individual students: "Allow [student] to submit at 62%" with a reason field
4. Teacher reviews submitted work → sees mastery score alongside the submission → higher confidence in work quality

#### Context & Research Needed
- The PRD references a video about Sparky being "too pushy" — the progress UI needs to balance motivation with pressure
- How do students currently know when they're "done"? The PRD says "students have often said they're not sure when they're ready to submit"
- Research gamification patterns for mastery: Duolingo, Khan Academy mastery levels, language learning apps
- How does mastery progression interact with multi-section activities? (e.g., 5 short answers then a writing piece — can a teacher require section-by-section mastery?)

#### Experience Goals
- Students should always know where they stand and what to do next
- The progress UI should motivate continued effort, not create anxiety
- Teachers should feel confident that submitted work represents genuine mastery
- The gate should feel fair, not arbitrary — clear criteria, transparent scoring

#### Success Metrics
- Student session completion rate: +15% (students know when to submit)
- Average mastery score at submission: increase (students submit when ready)
- Teacher satisfaction with submission quality: survey score
- Student reported clarity: "I knew what I needed to do to finish" survey question

---

### PRD 11: Easier Ways to Try Flint Out

**Status:** Not started | **Owner:** Kurt | **Design deadline:** Mar 4–10 | **Summer Revamp:** Yes

#### Design Requirements
- **Quick-try from library**: Redesign the library activity card to allow instant preview/try without duplicating + starting a session
- **Student mode for teachers**: Allow teachers to experience Flint as a student (for onboarding, PD, parent demos)
- **Improved preview in activity settings**: The current preview is ignored by teachers — redesign to be more prominent and intuitive. (Teachers call it "that blurry part")
- **Section-specific preview**: Let teachers jump to a specific part of a multi-section activity to preview just that portion
- Potentially: externally-facing activities for parents/conference attendees

#### Userflow Overview

**Quick-Try from Library:**
1. Teacher (or any user) browses the School Library or Public Library → sees activity cards with metadata (subject, grade, type, rating)
2. Each card has a prominent "Quick Try" button (in addition to the existing "Duplicate" and "View" options)
3. Teacher clicks "Quick Try" → an inline preview panel opens (or modal/overlay) showing the activity from a student's perspective
4. Teacher interacts with Sparky as if they were a student → types messages, sees responses, experiences the full activity flow
5. A "This is a preview" banner is always visible → teacher knows this isn't a real session and no data is recorded
6. Teacher finishes → closes preview → can now "Duplicate to My Activities" or "Assign to Group" directly from the preview exit state
7. No duplicate activity is created unless the teacher explicitly chooses to

**Preview as Student (Activity Settings):**
1. Teacher opens an activity they're building → clicks "Preview as Student" button (prominent in the header, not buried)
2. The page transitions to a student-perspective view: Sparky greeting, activity instructions, the full session experience
3. A persistent banner: "You're previewing as a student. No data is saved." with a "Back to Settings" button
4. Teacher interacts with the activity → tests different student paths → verifies the experience is correct
5. Teacher clicks "Back to Settings" → returns to the activity editor with the preview closed

**Section-Specific Preview:**
1. Teacher is editing a multi-section activity → each section header has a small "Preview this section" icon
2. Teacher clicks the icon on Section 3 → preview opens directly at Section 3, skipping prior sections
3. Teacher tests just that section → closes → returns to editor

**Student Mode for PD / Onboarding:**
1. Teacher opens their profile or uses a Sparky command: "Switch to student mode"
2. The entire Flint interface switches to the student perspective: student homepage, student sidebar, student gradebook
3. A persistent top bar: "You're viewing Flint as a student. [Exit Student Mode]"
4. Teacher navigates around → sees exactly what their students see → understands the student experience
5. Teacher exits student mode → returns to their normal teacher interface

**External / Parent Try-It (V2):**
1. Teacher generates a "Try It" link for an activity (from activity settings or library) → link is shareable
2. Parent/visitor opens the link in a browser → sees a landing page: "Try [Activity Name] — a Flint learning experience"
3. Visitor clicks "Start" → enters a limited session with Sparky (no account required, time-limited to 5 minutes)
4. Visitor experiences the activity → sees a closing screen: "This is how students learn with Flint. [Learn More]"
5. No data is saved, no account is created

#### Context & Research Needed
- How do teachers currently experience Flint for the first time in PD sessions? What's the facilitation flow?
- The PRD quotes a teacher at Westminster: "most parent concerns would be solved if they could just experience Flint" — validate this with 2–3 more schools
- How does the current preview work? Why do teachers miss it? Observational research needed.
- What's the minimum viable "try it" experience? Full session or abbreviated walkthrough?

#### Experience Goals
- A teacher should be able to try any library activity in under 60 seconds
- The "preview as student" experience should be indistinguishable from the real student experience
- Parents/visitors should be able to understand Flint's value through a 3-minute hands-on experience
- Teachers should use preview habitually as part of their activity creation workflow

#### Success Metrics
- Library activity try rate: % of library visitors who try an activity (target: 30%)
- Time from library browse to trying an activity: <60 seconds
- Teacher use of preview during activity creation: target 50%
- PD session feedback: teacher confidence rating post-tryout

---

### PRD 12: Multi-User Interactions

**Status:** In progress | **Owner:** Kurt | **Design deadline:** Apr 6–8 | **Summer Revamp:** Yes

#### Design Requirements
- Design the **multi-user session UI**: message attribution (who said what), typing indicators, user avatars, Sparky presence
- Design the **teacher configuration**: Sparky interaction mode (after every message, only when prompted, facilitator-only), group size limits, session membership controls
- Design the **session initiation**: any member can start + add others, or teacher pre-assigns groups
- Design **cross-device support**: same session on multiple devices with real-time sync
- Design the **teacher review view**: summarized session, individual contributions, Sparky's assessment of group dynamics
- Support TTS across devices in same session

#### Userflow Overview

**Teacher: Creating a Multi-User Activity:**
1. Teacher creates a new activity → in activity settings, finds "Interaction Mode" section
2. Teacher selects "Multi-User" (vs. default "Individual") → additional configuration options appear
3. Teacher sets group size: 2 (pair), 3–4 (small group), or "whole class"
4. Teacher configures Sparky's role: "After every message" (active facilitator), "Only when prompted" (available on request), "Facilitator mode" (Sparky manages turn-taking and prompts discussion)
5. Teacher sets the activity prompt/scenario for the group interaction (e.g., "Debate whether nuclear energy is viable for developing nations")
6. Teacher configures group formation: "Teacher assigns groups" (manual), "Random groups" (auto-assign), or "Students choose" (open join)
7. Teacher saves → activity is ready for multi-user sessions

**Teacher: Assigning Groups (Manual):**
1. Teacher opens the activity → clicks "Manage Groups"
2. Teacher sees a list of enrolled students → drags students into group slots (Group 1, Group 2, etc.)
3. Or: Teacher clicks "Auto-Assign" → system creates balanced groups → Teacher reviews and adjusts
4. Teacher clicks "Start Sessions" → all groups are notified → sessions begin

**Student: Joining a Multi-User Session:**
1. Student opens the activity from "My Work" → sees "This is a group activity with [partner names]"
2. Student clicks "Join Session" → enters a shared chat interface
3. The chat shows: all participant avatars at the top, Sparky's avatar, and a message thread
4. Each message is attributed: "[Paris]: I think nuclear energy is..." / "[Sparky]: Great point, Paris. [Eli], what do you think?"
5. Typing indicators show when other participants are composing a message
6. Sparky facilitates based on teacher configuration: prompts quieter students, redirects off-topic discussions, poses follow-up questions

**Student: In-Session Experience:**
1. Student types a message → it appears in the shared thread, attributed to them
2. If Sparky is in "facilitator mode": Sparky manages turn-taking ("It's Eli's turn to respond") and ensures balanced participation
3. If a student goes off-topic: Sparky gently redirects ("That's interesting! Let's bring it back to the debate topic...")
4. TTS is available: students can listen to messages read aloud (useful for language practice scenarios)
5. Session ends when: mastery threshold is met, time limit is reached, or teacher manually closes

**Teacher: Reviewing Multi-User Sessions:**
1. Teacher opens the activity overview → sees group-level session summaries (not just individual)
2. Teacher clicks a group → sees the full conversation transcript with participant contributions highlighted
3. Teacher sees participation metrics: messages per student, word count, on-topic %, engagement score
4. Teacher sees Sparky's assessment: "Paris led the discussion. Eli contributed substantively but less frequently. Both demonstrated understanding of the core arguments."
5. Teacher adds feedback per group or per individual → feedback is visible to students on their session history

**Cross-Device Support:**
1. Two students open the same session on different devices (laptop + Chromebook) → messages sync in real-time
2. If a student disconnects and reconnects: they see the full conversation history and can continue participating
3. Teacher can observe any session in real-time from their device → a "Live Sessions" panel on the activity overview page

#### Context & Research Needed
- **This is a net-new interaction paradigm.** Extensive prototyping and usability testing needed.
- The PRD lists 4 key journeys — prototype each:
  1. Group discussion ("turn to your partner and discuss themes")
  2. Language practice ("take turns asking and answering questions")
  3. Facilitated debates ("pick a side and debate your partner")
  4. Group research ("work with a partner to research this topic")
- Study how Discord, Slack, and WhatsApp handle multi-user real-time messaging UX
- Study how Pear Deck and Nearpod handle teacher-controlled group activities
- What happens when a student goes off-topic in a group session? How does Sparky moderate?

#### Experience Goals
- Group sessions should feel natural and low-friction — like a real classroom discussion, not a chat app
- Teachers should feel confident that Sparky is facilitating productively
- Students should feel equally heard in the conversation
- The experience should work on a Chromebook in a noisy classroom

#### Success Metrics
- Multi-user activity creation rate: % of new activities that are multi-user enabled
- Student participation equity: variance in message count per student per session
- Teacher satisfaction with group facilitation: survey score
- Completion rate of multi-user sessions vs. single-user sessions

---

### PRD 13: Add Flint Academy / Its Capabilities

**Status:** In progress | **Owner:** Lulu | **Design deadline:** Not set | **Summer Revamp:** Yes

#### Design Requirements
- Design **whiteboard-based interaction**: Sparky can draw on a shared whiteboard during sessions
- Design the text-first whiteboard experience (voice is V2)
- Design the **account connection flow**: linking Flint and Flint Academy accounts
- Design admin visibility into Flint Academy usage from within the main Flint dashboard

#### Context & Research Needed
- **Open question**: Does Academy stay standalone or fold into the main app? This architectural decision affects all design work. Push for a decision.
- What whiteboard interactions are most valuable? (Diagrams, math steps, concept maps, annotated images)
- How does tldraw (current Academy whiteboard) translate to the main Flint experience?
- Cost concerns around realtime voice — design the text experience first, make voice feel like a natural upgrade

#### Userflow Overview

**Student: Using Whiteboard in a Session (text-first):**
1. Student starts an activity session → Sparky greets and begins the lesson
2. When a visual explanation would help (math problem, diagram, concept map), Sparky says: "Let me draw this out for you" → a whiteboard panel opens alongside the chat
3. Sparky draws on the whiteboard in real-time: step-by-step math solutions, labeled diagrams, concept maps, annotated images
4. Student can interact with the whiteboard: draw their own additions, point to areas they don't understand, annotate Sparky's drawings
5. Student types in chat: "I don't understand step 3" → Sparky highlights step 3 on the whiteboard and adds more detail
6. Whiteboard content persists for the session → student can scroll back to previous drawings
7. Session ends → whiteboard snapshots are saved to the student's session history for later review

**Student: Requesting Whiteboard Help:**
1. Student is in a text-only session → needs visual help → clicks a "Whiteboard" button in the toolbar (or types "Can you draw this?")
2. Whiteboard panel opens → Sparky begins a visual explanation
3. Student toggles whiteboard on/off as needed → chat continues alongside

**Admin: Connecting Flint and Academy Accounts:**
1. Admin navigates to Settings → Integrations → "Flint Academy" section
2. Admin clicks "Connect Academy" → authorizes the connection between the two platforms
3. System links student accounts across both platforms (matched by email or student ID)
4. Confirmation: "47 student accounts linked. Academy data will appear in analytics."
5. Admin sees Academy usage metrics on the Analytics dashboard: sessions, time spent, subjects covered

**Admin: Viewing Academy Usage:**
1. Admin opens Analytics → sees an "Academy" section alongside main Flint analytics
2. Metrics: Academy sessions this week, most-used subjects, average session length, student engagement
3. Admin clicks into detail → sees per-student Academy usage → can compare with main Flint engagement

**Teacher: Seeing Academy Data:**
1. Teacher opens a student profile → sees an "Academy Sessions" section (if Academy is connected)
2. Shows: recent voice/whiteboard tutoring sessions, topics covered, time spent
3. Teacher uses this to understand what students are working on outside of assigned activities

#### Experience Goals
- The whiteboard should make abstract concepts concrete — especially for math and science
- The interaction should feel like a tutor drawing on a napkin, not a formal presentation tool
- Transition between Academy and main Flint should be seamless for students

#### Success Metrics
- Whiteboard interaction adoption: % of sessions that use whiteboard tools
- Student comprehension improvement: A/B test whiteboard vs. text-only for visual subjects
- Account connection rate: % of Academy users linked to main Flint accounts

---

### PRD 14: LTI through Edlink, Google Drive, and Microsoft OneDrive

**Status:** Not started | **Owner:** Lulu | **Design deadline:** Not set | **Summer Revamp:** Yes

#### Design Requirements
- Design the **admin integration setup flow**: connect LMS/SIS via Edlink, select data to import (assignments, submissions, rubrics, classes, courses)
- Design the **data review/mapping screen**: preview imported data, resolve conflicts, mark data to ignore
- Design **sync settings**: live connection vs. manual refresh, auto-renewal, data freshness indicators
- Design the **Google Drive / OneDrive connection**: folder selection for curriculum documents
- Design the **grade passback flow**: teacher-triggered push of Flint grades back to LMS
- Design error states: connection failures, stale data, sync conflicts

#### Userflow Overview

**Admin: Initial LMS Connection via Edlink:**
1. Admin navigates to Settings → Integrations tab → clicks "Connect LMS"
2. Admin selects their LMS from a list: Canvas, Google Classroom, Schoology, PowerSchool, Blackboard, etc.
3. System redirects to Edlink's guided OAuth flow → Admin authenticates with their LMS credentials → grants Flint access
4. Connection established → Admin returns to Flint → sees a success confirmation: "Connected to Canvas"
5. Admin selects what data to import: checkboxes for Classes, Students, Assignments, Rubrics, Grades
6. System previews the data: "Found 10 classes, 287 students, 45 assignments" → Admin reviews in a table view
7. Admin identifies and resolves issues: duplicate students, misnamed classes, unmatched data → edits or dismisses flagged items
8. Admin confirms import → data syncs → progress bar → "Import complete"
9. Integration status card now shows: "Canvas · Connected · Last synced: just now · [Sync Now] [Settings] [Disconnect]"

**Admin: Configuring Sync Settings:**
1. Admin opens the integration settings for a connected LMS → sees sync options
2. Admin selects sync mode: "Live connection" (auto-sync every 6 hours) or "Manual refresh" (sync on demand)
3. Admin sets auto-renewal preferences → connection renews automatically unless manually disconnected
4. Data freshness indicators are always visible: "Student roster last synced 2h ago" → stale data (>24h) shows a warning

**Admin: Connecting Google Drive / OneDrive:**
1. Admin clicks "Connect Cloud Storage" → selects Google Drive or OneDrive
2. OAuth flow → Admin authenticates → grants folder access
3. Admin selects specific folders to sync for curriculum documents → "Curriculum" folder, "Lesson Plans" folder
4. System indexes documents in selected folders → available for curriculum upload and Sparky context
5. Status: "Google Drive · Connected · 3 folders synced · 47 documents indexed"

**Teacher: Grade Passback to LMS:**
1. Teacher opens Gradebook → sees a "Push to LMS" button (only visible if LMS is connected)
2. Teacher selects which grades/assignments to push back → checkboxes per assignment or "Select All"
3. Preview screen shows: assignment names as they'll appear in the LMS, student grades, any mapping conflicts
4. Teacher reviews and confirms → clicks "Push Grades"
5. System sends grades to the LMS via Edlink → progress indicator → "24 grades pushed to Canvas successfully"
6. Any errors are shown: "3 students couldn't be matched. Review manually." → Teacher resolves
7. LMS gradebook now reflects Flint grades → the LMS is the "source of truth" for final grades

**Error States:**
1. Connection failure: "Unable to connect to Canvas. Check your credentials and try again." → "Retry" button
2. Stale data: "Student roster hasn't synced in 7 days. [Sync Now]" → warning badge on integration card
3. Sync conflict: "Student [name] exists in both Flint and Canvas with different emails. [Resolve]" → resolution modal

#### Context & Research Needed
- What does the Edlink admin setup flow actually look like? Walk through the Edlink API docs and demo.
- The PRD warns: "data in LMS/SIS systems might be a bit messy" — get real examples of messy data from partner schools
- What are the must-have vs. nice-to-have data imports? Assignments and classes are must-have; attendance is questionable.
- Grade passback legal/policy implications: some schools have policies about which systems are "source of truth" for grades

#### Experience Goals
- An admin should be able to connect their LMS in under 10 minutes with Edlink's guided flow
- The data review screen should feel trustworthy — admins need to verify before data flows to Sparky
- Grade passback should feel controlled and intentional — never automatic without teacher action
- Connection status should always be visible: "Last synced 2 hours ago" with clear sync/disconnect options

#### Success Metrics
- LMS connection rate: % of paid workspaces with at least one LMS connected (target: 50%)
- Time to complete integration setup: <10 minutes
- Grade passback adoption: % of teachers using grade passback to LMS
- Data quality issues reported: <5% of imports require manual correction

---

### PRD 15: Activity Deadline & Availability Management

**Status:** Not started | **Owner:** Lulu | **Design deadline:** Not set | **Summer Revamp:** Yes

#### Design Requirements
- Design a **unified deadline management view**: all activities across all groups in one place (table or calendar)
- Design **bulk editing**: select multiple activities, set/change deadlines for all at once
- Design **per-group deadline overrides**: same activity, different deadlines per group
- Design **availability controls**: "available from" dates, pause/unpause, and how these display to students
- Design **settings sync between groups**: when teacher changes deadline for one group, option to apply to all

#### Userflow Overview

**Teacher: Viewing All Deadlines (Dashboard View):**
1. Teacher navigates to Calendar from sidebar (or clicks "Manage Deadlines" from a class page)
2. Teacher sees a unified deadline view: all activities across all groups in one place
3. Teacher toggles between views: **Calendar view** (monthly/weekly with activity blocks) or **Table view** (spreadsheet-like with sortable columns: activity name, group, deadline, status, submissions)
4. Teacher filters by: group, subject, status (active, upcoming, past due, paused)
5. Color-coded indicators: green = on track, yellow = deadline approaching, red = past due, gray = paused

**Teacher: Setting Individual Deadlines:**
1. Teacher opens an activity (from calendar, table, or activity settings) → clicks the deadline field
2. A date picker opens with options: "Set deadline" (date + optional time), "Available from" (start date), "No deadline"
3. If the activity is assigned to multiple groups: per-group deadline fields appear → teacher sets different dates per group
4. Teacher saves → deadlines appear on student homepages and class pages

**Teacher: Bulk Editing Deadlines:**
1. From the table view: Teacher selects multiple activities via checkboxes (or Shift+click for range)
2. An action bar appears at the top: "X activities selected · [Set Deadline] [Pause] [Unpause] [Remove Deadline]"
3. Teacher clicks "Set Deadline" → enters a date → options: "Apply to all groups" or "Set per-group"
4. Teacher confirms → all selected activities update at once
5. A summary: "Updated deadlines for 8 activities across 3 groups"

**Teacher: Pausing / Unpausing Activities:**
1. Teacher selects an activity → clicks "Pause" (or right-click → "Pause activity")
2. A modal appears: "How should paused activities appear to students?" → options:
   - "Visible but locked" — students see the activity but can't start it, with a message: "This activity is paused by your teacher"
   - "Hidden" — activity doesn't appear in student views at all
3. Teacher selects and saves → activity status updates in the calendar/table view
4. Teacher can unpause at any time → activity returns to normal with the original or new deadline

**Teacher: Syncing Deadlines Between Groups:**
1. Teacher changes the deadline for an activity in one group
2. A prompt appears: "Apply this change to all groups?" → options: "Yes, update all groups" / "No, only this group" / "Choose groups"
3. If "Choose groups": teacher checks which groups should get the new deadline → confirms

**Student: Seeing Deadlines:**
1. Student opens homepage → "My Work" section shows assignments sorted by due date (nearest first)
2. Each activity card shows: activity name, group/class, due date with urgency indicator (e.g., "Due tomorrow" in red, "Due in 5 days" in yellow)
3. Student opens class page → Assignments tab shows all activities with deadlines for that class
4. Student opens Calendar from sidebar → sees a personal calendar with all their deadlines across all classes
5. Paused activities: either hidden or shown as "Locked — check back later" depending on teacher setting

#### Context & Research Needed
- Calendar view vs. table view: which do teachers prefer? (Some schools have strong calendar-centric workflows)
- How do deadline/availability settings interact with multi-group assignments? These two PRDs are deeply linked.
- What does "paused" look like to a student? Hidden entirely? Visible but locked? With a message?
- Bulk operations UX research: what patterns work for batch editing? (Spreadsheet-like? Multi-select + action bar?)

#### Experience Goals
- Managing deadlines across 5 classes should take minutes, not a class-by-class slog
- Students should always know what's available and when it's due — no ambiguity
- The calendar/timeline view should give teachers a bird's-eye view of their semester

#### Success Metrics
- Teacher time spent managing deadlines: -50% vs. current workflow
- Student on-time submission rate: +10% (clearer deadlines = better compliance)
- Bulk edit feature adoption: % of deadline changes made via bulk vs. individual
- Teacher-reported ease of deadline management: 4+/5 survey

---

### PRD 16: Context Window Expansion / RAG

**Status:** Not started | **Owner:** Lulu | **Design deadline:** Not set | **Summer Revamp:** Yes

#### Design Requirements
- Design the **context limit UX**: clear indication when approaching/hitting the limit
- Design the **graceful degradation**: what happens when the limit is hit? Options to continue, summarize and continue, or start new session
- Design how expanded context (curriculum docs, student profiles, previous sessions) is visually represented to users — "Sparky is using X to help you"
- This is primarily an engineering challenge, but the UX of context limits is a design problem

#### Userflow Overview

**Student/Teacher: Normal Session (Expanded Context Working Invisibly):**
1. User starts a session → Sparky has access to: curriculum standards, student profile, previous session history (via RAG)
2. Sparky's responses are contextually richer without the user doing anything: references specific curriculum standards, remembers what the student worked on last time, adapts to learning accommodations
3. A subtle context indicator appears in the session UI: a small icon or badge showing "Using: Curriculum · Previous session · Student profile"
4. User can hover/click the indicator → sees what context Sparky is drawing from → builds trust

**Student/Teacher: Approaching Context Limit:**
1. During a long session, the context window fills up → a subtle warning appears: "This session is getting long. Sparky may start forgetting earlier parts of the conversation."
2. The warning is non-intrusive: a thin banner or tooltip, not a modal → doesn't interrupt the flow
3. User continues working → Sparky begins using summarized context for earlier parts of the conversation

**Student/Teacher: Hitting the Context Limit:**
1. User reaches the context limit → a clear but gentle notification: "This session has reached its memory limit."
2. Three options are presented:
   - **"Continue with summary"** — Sparky summarizes the conversation so far and continues with a fresh context window + summary. The session feels continuous.
   - **"Start a new session"** — closes this session and opens a fresh one. Previous session is saved and accessible.
   - **"Save and exit"** — saves the session for later review. Work is not lost.
3. If "Continue with summary": Sparky generates a summary → user sees a brief "Catching up..." indicator → conversation continues seamlessly
4. User never sees raw technical details like "token limit" — the language is always user-friendly

**Teacher/Admin: Understanding Context Usage:**
1. In activity settings, a "Context" section shows what data Sparky uses: curriculum alignment, student profiles, session history
2. Teacher can toggle context sources on/off per activity: "Use curriculum context" ✅ / "Use previous session history" ✅ / "Use student profile" ✅
3. When context is disabled, Sparky operates with less information → useful for clean-slate assessments

**Follow-Up Session Integration (related to Follow-Up Sessions PRD):**
1. Student opens a previously completed activity → sees option: "Continue from last time" or "Start fresh"
2. If "Continue": Sparky loads summarized context from the previous session → greets with reference to prior work: "Last time we covered [topic]. Ready to continue?"
3. Student picks up where they left off → no need to re-explain or re-establish context

#### Context & Research Needed
- Current frustration level: how many users hit the context limit? How do they react? (The PRD says "a big frustration")
- How does ChatGPT handle context limits? How does Notion AI? Patterns for graceful degradation.
- This is prerequisite for curriculum upload (Apr 2026) — design the context UX before curriculum goes live

#### Experience Goals
- Users should never feel "cut off" — even at the limit, there should be a clear, useful path forward
- The expanded context should be invisible in success cases — users just notice Sparky is "smarter"
- When context is being used (curriculum, previous session), a subtle indicator builds trust

#### Success Metrics
- User-reported frustration with context limits: -60% via survey
- Context limit abandonment rate: % of sessions abandoned at limit (target: <10%)
- Sessions per user that leverage expanded context: tracking metric

---

### Non-Summer PRDs with Significant Design Implications

#### Expanded Admin Analytics (Mar 2026)
- More proactive AI suggestions in admin dashboard
- More informative data visualization
- Conversational analytics (talk-to-data)
- **Design need:** Admin analytics dashboard redesign with AI-powered insights layer

#### Student Learning Reports (Mar 2026)
- Cross-group grade aggregation
- Student progress analytics
- **Design need:** Student profile page showing cumulative learning journey

#### More Powerful Rubrics (May 2026)
- Multi-dimensional rubrics, point matching, saving/sharing rubrics, delayed grading
- **Design need:** Rubric builder UI overhaul, rubric library, grade-delay toggle

#### Organization of User-Created Content (Mar 2026)
- Folders for activities within groups, multi-select organization
- **Design need:** Folder system UI, folder view vs. all-activities view, drag-and-drop organization

#### Community Learning / Libraries (May 2026)
- Better search, publisher comments, grade/level tagging, review system
- **Design need:** Library browsing experience redesign, activity card with richer metadata

#### More Teacher Input/Feedback (Mar 2026)
- Inline comments on individual messages within sessions
- Real-time teacher feedback during student sessions
- **Design need:** Message-level annotation UI, notification to students, private teacher notes space

#### More Roles in Flint (Mar 2026)
- "Advisor" role with view + moderation but no edit permissions
- **Design need:** Role definition in settings, advisor-specific navigation and dashboards

#### Audio-Visual Analysis (May 2026)
- YouTube, MP4, MP3, music analysis
- **Design need:** Media player integration in sessions, Sparky's response to audio/visual content

#### Follow-Up Sessions (Apr 2026)
- Sparky remembers previous sessions, offers follow-up vs. fresh start
- **Design need:** Session start flow with "continue from last time" option, context indicator

#### Language Localization (June 2026)
- Full UI in multiple languages
- **Design need:** Design system must support RTL, variable-length strings, locale formatting from day one

---

## Part 4: Design Process Recommendations

### Phase 1: Foundation (Feb 25 – Mar 10)
- UI Refresh (design system, tokens, components)
- Core page wireframes (homepage, group page, activity overview)
- Admin curriculum input flow
- Easier ways to try Flint
- Activity multi-group assignment flow

### Phase 2: Depth (Mar 11 – Mar 20)
- Student profile enrichment
- Gradebook V2 (weights, imports, qualitative)
- Suggestions in product (surface design)
- Teacher tools (presentation, grading, lesson plan)
- Admin curricular goals analytics
- Mastery progression UI

### Phase 3: New Paradigms (Apr 6 – Apr 8+)
- Multi-user interaction design
- LTI / Edlink integration flows
- Activity deadline management

### Phase 4: Validation
- Usability testing with 5+ teachers, 5+ students, 3+ admins
- Accessibility audit of all new pages
- Prototype reviews with partner schools (SBS, Westminster, Valor)

### Research Backlog (Prioritized)
1. **Role-specific homepage card sort** — what do teachers, students, and admins want on their homepage?
2. **Curriculum data format audit** — get real samples from 3 partner schools
3. **Multi-user session prototype testing** — the 4 key journeys need usability testing before engineering begins
4. **Gradebook user research** — what makes a gradebook "complete" for a teacher?
5. **Admin analytics interview** — what do admins show their board? What questions do they ask?
6. **Student mastery progression research** — how do students feel about progress bars and gates?
7. **Teacher preview observation** — why do teachers ignore the current preview? Watch them.
8. **Sparky suggestion tone research** — where are suggestions welcome vs. intrusive?

---

*This document should be treated as a living artifact. As design work progresses and research fills gaps, update the requirements, experience goals, and success metrics accordingly.*
