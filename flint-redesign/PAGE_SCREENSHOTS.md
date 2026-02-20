# Flint K12 Redesign - Page Screenshots & Components

Visit http://localhost:8765/flint-redesign-v5.html and take screenshots of each page.

---

## 1. Home Page
**Route:** `home` (default)

**Components Used:**
- Sidebar Navigation (collapsible)
- Sidebar Logo + Org Switcher
- Nav Items with badges
- Nav Dividers
- Groups Section with colored dots
- User Profile Footer
- Greeting Header (GT Super Display)
- Tab Navigation (Chats, Activities, Courses, Events, Analytics)
- Chat Editor with Toolbar
- Quick Action Chips (Lesson plan, Rubric, Worksheet, Simplify text)
- Recent Items List
- Activity/Chat Item Cards

---

## 2. Chats Page
**Route:** `chats`

**Components Used:**
- Sidebar Navigation (collapsed)
- Split View Layout
- Chat List Panel (left)
  - Search Input
  - Start a Chat Button
  - Chat List Items (with timestamps)
- Chat Conversation Panel (right)
  - Chat Header with avatar
  - Sparky AI Message Bubble
  - Listen Button
  - Suggested Prompt Cards
  - Message Input with Toolbar

---

## 3. Activities Page
**Route:** `activities`

**Components Used:**
- Sidebar Navigation (collapsed)
- Page Header with Search
- Sort Dropdown
- Import Activities Button
- Public Library Link
- Activity Cards Grid (auto-fill)
  - Activity Card Icon (emoji + color)
  - Activity Title
  - Activity Description Preview
  - Creator Avatar + Timestamp
  - Session Count Badge
  - Visibility Badge (Public/Unlisted/School library)
- Create Activity Card (dashed border)

---

## 4. Activity Detail Page
**Route:** `activity-detail`

**Components Used:**
- Page Header with Breadcrumb
- Expand Button (inline with breadcrumb)
- Action Buttons (Duplicate, Settings, Share)
- Activity Hero Section
  - Large Activity Icon
  - Activity Title (GT Super)
  - Description with Show More
  - Creator Avatars
  - Metadata Row (visibility, sessions)
  - Cover Image
- Activity Analysis Section (placeholder)
- Needs Attention Section with LIVE badge
- Sessions Table
  - Table Header (sortable columns)
  - Table Rows with avatars
  - Search Sessions Input
  - Download CSV Button
  - Start Session Button (primary)

---

## 5. Activity Builder Page
**Route:** `activity-builder`

**Components Used:**
- Page Header with Back Arrow
- Activity Icon + Title (editable)
- Update Activity Button (primary)
- Split View Layout
- Builder Panel (left)
  - Tab Toggle (Build with Sparky / Build manually)
  - Vertical Tab Navigation (icons)
  - Form Sections:
    - Emoji Picker
    - Color Dropdown
    - Name Input
    - Summary Textarea
- Session Preview Panel (right)
  - Simulate Dropdown
  - Play Button
  - Activity Preview Card
  - Chat Preview with Sparky greeting

---

## 6. Analytics Page
**Route:** `analytics`

**Components Used:**
- Page Header with Breadcrumb
- Expand Button (inline)
- Split View Layout
- Sparky Chat Panel (left)
  - AI Message Bubble
  - Listen Button
  - Suggested Analytics Prompts
  - Message Input with Toolbar
- Dashboard Panel (right)
  - Date Range Selector (Last 30 days)
  - Students' Strengths Carousel Cards
  - Inappropriate Messages Alert Section
  - Metrics Section
    - Total Members Line Chart
    - Activities/Sessions/Chats Bar Chart

---

## 7. Libraries Page
**Route:** `libraries`

**Components Used:**
- Sidebar Navigation (collapsed)
- Page Header (GT Super)
- Tab Toggle (School library / District library)
- Search Input
- Category Icons Row
  - Math, English, Social Studies, Science
  - Comp Sci, World Lang, Arts, Phys Ed
- Activity Cards Grid
- Publish Activity Card (dashed border)

---

## Design System Components Summary

### Navigation
- Sidebar (light panel, chalkboard active state)
- Nav Items, Badges, Dividers
- Breadcrumb with home icon
- Tab Navigation

### Layout
- Split View (left/right panels)
- Page Header
- Content Area

### Cards
- Activity Card
- Chat List Item
- Suggested Prompt Card
- Metric Card
- Student Strength Card

### Forms
- Text Input
- Textarea
- Search Input
- Dropdown/Select
- Toggle Switch
- Emoji Picker
- Color Picker

### Buttons
- Primary Button (orange)
- Secondary Button (outlined)
- Ghost Button
- Icon Button
- Chip Button

### Data Display
- Data Table with sortable headers
- Avatar (single and stack)
- Badge (notification, status, visibility)
- Charts (line, bar)

### Feedback
- LIVE Badge
- Alert Section
- Empty State

### Chat
- Message Bubble (user/assistant)
- Editor Toolbar
- Send Button
