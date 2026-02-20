# LM EdTech Design System - Complete Guide
## From Zero to Professional Design System (Figma + Code)

---

# TABLE OF CONTENTS

1. [What IS a Design System?](#1-what-is-a-design-system)
2. [The Foundation: Design Tokens](#2-the-foundation-design-tokens)
3. [Color System](#3-color-system)
4. [Typography System](#4-typography-system)
5. [Spacing & Layout System](#5-spacing--layout-system)
6. [How Padding & Margin Work](#6-how-padding--margin-work)
7. [Border Radius (Rounded Corners)](#7-border-radius)
8. [Shadows & Elevation](#8-shadows--elevation)
9. [Components (Building Blocks)](#9-components)
10. [Figma Setup Step-by-Step](#10-figma-setup)
11. [Figma Variables](#11-figma-variables)
12. [Figma Auto-Layout (How Padding Works in Figma)](#12-figma-auto-layout)
13. [Figma Components & Variants](#13-figma-components--variants)
14. [Code Implementation](#14-code-implementation)
15. [Workflow: Figma to Code](#15-workflow-figma-to-code)
16. [Component Checklist for EdTech Website](#16-component-checklist)
17. [Page Templates You'll Need](#17-page-templates)

---

# 1. WHAT IS A DESIGN SYSTEM?

Think of a design system like LEGO blocks. Instead of drawing every screen from
scratch, you build reusable pieces (buttons, cards, headers) that snap together
to make pages.

**A design system has 3 layers:**

```
Layer 1: TOKENS (the raw values)
   Colors: #1E40AF (a specific blue)
   Fonts: Inter, 16px
   Spacing: 8px, 16px, 24px

Layer 2: COMPONENTS (reusable pieces)
   Buttons, Cards, Navigation, Forms, etc.
   Each component USES the tokens above

Layer 3: PAGES (assembled from components)
   Homepage = Hero + Features Card + CTA Button + Footer
   Pricing = Header + Pricing Cards + FAQ + Footer
```

**Why this matters:** When you want to change your brand blue, you change ONE
token, and every button, link, and header updates automatically. Without a
design system, you'd have to find and change the color in 200 places.

---

# 2. THE FOUNDATION: DESIGN TOKENS

**What are tokens?** Named values that replace raw numbers/colors. Instead of
typing `#1E40AF` every time you need blue, you name it `--color-primary` and
use that name everywhere.

**Analogy:** Tokens are like nicknames. Instead of saying "that specific shade
of blue that's hex 1E40AF," you say "primary." Everyone knows what you mean,
and if you decide primary should be a different blue, you change it once.

**In Figma:** These become "Variables" (we'll set these up in Section 11)
**In Code:** These become "CSS Custom Properties" (we'll set these up in Section 14)

---

# 3. COLOR SYSTEM

## 3.1 What You Need

Every design system needs these color categories:

### Primary Colors (Your Brand)
The main color people associate with your brand. For an EdTech startup, blues
and teals work well (trust, knowledge, growth).

### Neutral Colors (Grays)
Used for text, backgrounds, borders, dividers. You need a full scale from
almost-white to almost-black.

### Semantic Colors (Meaning)
Colors that communicate status:
- **Success/Green:** "This worked!" - form submitted, correct answer
- **Warning/Yellow:** "Pay attention" - expiring trial, incomplete profile
- **Error/Red:** "Something's wrong" - failed login, wrong answer
- **Info/Blue:** "FYI" - tips, notifications

### Surface Colors
Background colors for cards, modals, page backgrounds.

## 3.2 Your EdTech Color Palette

```
PRIMARY (Brand Blue)
  primary-50:  #EFF6FF   (very light tint - subtle backgrounds)
  primary-100: #DBEAFE   (light tint - hover backgrounds)
  primary-200: #BFDBFE   (light - borders, dividers)
  primary-300: #93C5FD   (medium light - disabled states)
  primary-400: #60A5FA   (medium - secondary actions)
  primary-500: #3B82F6   (BASE - your main brand blue)
  primary-600: #2563EB   (dark - hover states on buttons)
  primary-700: #1D4ED8   (darker - active/pressed states)
  primary-800: #1E40AF   (very dark - headings, emphasis)
  primary-900: #1E3A8A   (darkest - rarely used)

NEUTRAL (Gray Scale)
  gray-0:    #FFFFFF    (white)
  gray-50:   #F9FAFB    (page background)
  gray-100:  #F3F4F6    (card background, subtle)
  gray-200:  #E5E7EB    (borders, dividers)
  gray-300:  #D1D5DB    (disabled text, placeholders)
  gray-400:  #9CA3AF    (secondary text, icons)
  gray-500:  #6B7280    (body text - secondary)
  gray-600:  #4B5563    (body text - primary)
  gray-700:  #374151    (headings)
  gray-800:  #1F2937    (dark headings)
  gray-900:  #111827    (darkest text)

SUCCESS (Green)
  success-50:  #F0FDF4
  success-100: #DCFCE7
  success-500: #22C55E   (base)
  success-600: #16A34A   (hover)
  success-700: #15803D   (active)

WARNING (Yellow/Amber)
  warning-50:  #FFFBEB
  warning-100: #FEF3C7
  warning-500: #F59E0B   (base)
  warning-600: #D97706   (hover)
  warning-700: #B45309   (active)

ERROR (Red)
  error-50:  #FEF2F2
  error-100: #FEE2E2
  error-500: #EF4444   (base)
  error-600: #DC2626   (hover)
  error-700: #B91C1C   (active)
```

## 3.3 How to PICK the Right Color

**Rule of thumb:**
- **-50 to -100:** Background fills (alerts, badges, highlighted rows)
- **-200 to -300:** Borders, dividers, disabled elements
- **-400 to -500:** Icons, secondary text, the "base" of the color
- **-500 to -600:** Buttons, links, primary interactive elements
- **-600 to -700:** Hover and active states
- **-700 to -900:** Text on light backgrounds

**Contrast Rule:** Text must be readable. Dark text on light background, or
white text on dark background. The Web Content Accessibility Guidelines (WCAG)
say you need at least 4.5:1 contrast ratio for normal text.

Quick test: If you squint and can't read it, the contrast is too low.

---

# 4. TYPOGRAPHY SYSTEM

## 4.1 What You Need to Decide

1. **Which font(s)?** - Usually 1-2 fonts max
2. **What sizes?** - A scale from small to huge
3. **What weights?** - Thin, regular, medium, semibold, bold
4. **What line heights?** - The space between lines of text

## 4.2 Font Recommendations for EdTech

**Primary Font (for everything):** Inter
- Why: Free, professional, extremely readable on screens, works at all sizes
- Where to get it: Google Fonts (free) or rsms.me/inter
- Already built into Figma!

**Code/Mono Font (for code examples, data):** JetBrains Mono
- Why: Free, designed for code readability
- Where to get it: Google Fonts

## 4.3 The Type Scale

A "type scale" is a set of predefined sizes you use everywhere. Never make up
random sizes - always pick from your scale.

```
Name            Size    Weight      Line Height   Use For
─────────────────────────────────────────────────────────────────
Display XL      60px    Bold (700)    64px (1.07)  Hero headlines only
Display LG      48px    Bold (700)    52px (1.08)  Major section headers
Display MD      36px    SemiBold(600) 40px (1.11)  Page titles

Heading 1       30px    SemiBold(600) 36px (1.2)   Section headings
Heading 2       24px    SemiBold(600) 32px (1.33)  Sub-section headings
Heading 3       20px    Medium (500)  28px (1.4)   Card titles, feature names

Body LG         18px    Regular (400) 28px (1.56)  Lead paragraphs, important body
Body MD         16px    Regular (400) 24px (1.5)   Default body text (most text)
Body SM         14px    Regular (400) 20px (1.43)  Secondary text, captions, metadata

Label LG        14px    Medium (500)  20px (1.43)  Button text, form labels
Label MD        12px    Medium (500)  16px (1.33)  Badges, tags, small labels
Label SM        11px    Medium (500)  16px (1.45)  Tiny labels, legal text
```

## 4.4 Understanding Font Weight

Font weight = how thick/thin the letters are.

```
100 = Thin       (almost invisible, rarely used)
200 = ExtraLight  (very delicate)
300 = Light       (elegant but harder to read small)
400 = Regular     (your default body text)
500 = Medium      (slightly bolder, great for labels and UI)
600 = SemiBold    (headings, emphasis)
700 = Bold        (strong headings, important elements)
800 = ExtraBold   (display text, hero headlines)
900 = Black       (maximum impact, use sparingly)
```

**For your design system, you only need: 400, 500, 600, 700**

## 4.5 Understanding Line Height

Line height = the total vertical space a line of text occupies.

```
Text is 16px tall
Line height is 24px
That means there's 8px of space split above and below the text (4px + 4px)

Too tight (1.0):  Lines touch, hard to read paragraphs
Just right (1.5): Comfortable reading for body text
Too loose (2.0):  Text feels disconnected, wastes space
```

**Rules:**
- Body text: 1.4 to 1.6 line height ratio
- Headings: 1.1 to 1.3 (tighter because they're bigger)
- Single-line UI (buttons, labels): 1.0 to 1.2

---

# 5. SPACING & LAYOUT SYSTEM

## 5.1 The 4px/8px Grid

All spacing in your design system should be multiples of 4 or 8.
Why? It creates visual consistency. Everything aligns.

```
YOUR SPACING SCALE:
  --space-0:    0px     (no space)
  --space-1:    4px     (tiny - between icon and label)
  --space-2:    8px     (small - inside tight components)
  --space-3:    12px    (compact padding)
  --space-4:    16px    (default padding, gaps)
  --space-5:    20px    (comfortable padding)
  --space-6:    24px    (between related elements)
  --space-8:    32px    (between groups of content)
  --space-10:   40px    (section internal spacing)
  --space-12:   48px    (between sections)
  --space-16:   64px    (large section gaps)
  --space-20:   80px    (major page sections)
  --space-24:   96px    (hero/major spacing)
  --space-32:   128px   (page-level spacing)
```

## 5.2 When to Use Each Size

```
4px   - Gap between an icon and its label
        Space between avatar and username
8px   - Padding inside a badge/tag
        Gap between list items in a dropdown
12px  - Padding inside a small button
        Gap between form label and input
16px  - Default padding inside cards
        Gap between paragraphs
        Padding inside buttons
24px  - Space between card title and card content
        Space between unrelated form fields
32px  - Space between groups of content on a page
        Padding inside large cards
48px  - Space between page sections
        Top/bottom padding of a section
64px  - Vertical rhythm between major sections
80-128px - Hero section vertical padding
           Space between major page blocks
```

---

# 6. HOW PADDING & MARGIN WORK

This is one of the most important concepts. Let me explain it visually.

## 6.1 The Box Model

Every element on a screen is a rectangle (a "box"). That box has 4 layers:

```
┌─────────────────────────────────────────────┐
│                  MARGIN                      │
│   ┌─────────────────────────────────────┐   │
│   │              BORDER                  │   │
│   │   ┌─────────────────────────────┐   │   │
│   │   │          PADDING             │   │   │
│   │   │   ┌─────────────────────┐   │   │   │
│   │   │   │                     │   │   │   │
│   │   │   │      CONTENT        │   │   │   │
│   │   │   │   (your text,       │   │   │   │
│   │   │   │    image, etc.)     │   │   │   │
│   │   │   │                     │   │   │   │
│   │   │   └─────────────────────┘   │   │   │
│   │   │          PADDING             │   │   │
│   │   └─────────────────────────────┘   │   │
│   │              BORDER                  │   │
│   └─────────────────────────────────────┘   │
│                  MARGIN                      │
└─────────────────────────────────────────────┘
```

### CONTENT
The actual stuff - your text, image, icon, etc.

### PADDING (inner space)
Space INSIDE the box, between the content and the border.
- Think of it like the foam inside a shipping box
- Padding pushes content INWARD
- Background color fills the padding area

**Example - A button:**
```
┌──────────────────────┐
│                      │  <-- 12px padding top
│   Get Started        │  <-- content (text)
│                      │  <-- 12px padding bottom
└──────────────────────┘
^                      ^
24px padding left      24px padding right

Total button size = text + padding on all 4 sides
```

### BORDER
The visible edge/outline of the box.
- Has width (1px, 2px), style (solid, dashed), and color
- Sits between padding and margin

### MARGIN (outer space)
Space OUTSIDE the box, between this element and neighboring elements.
- Think of it like the space between shipping boxes on a shelf
- Margin pushes OTHER elements away
- Margin is always transparent (no background color)

## 6.2 Padding vs Margin - When to Use Which

```
PADDING = Space INSIDE a component
  Use for: Internal spacing within buttons, cards, containers, inputs
  Example: The space between a card's edge and its text content

MARGIN = Space BETWEEN components
  Use for: Gaps between separate elements
  Example: The space between two cards sitting next to each other
```

**Real-world analogy:**
- PADDING = The white space inside a picture frame (between frame and photo)
- MARGIN = The space between two picture frames hanging on a wall

## 6.3 Shorthand Notation

In CSS (and Figma Auto-Layout), padding/margin can be set per side:

```
All 4 sides the same:
  padding: 16px;                  (all sides = 16px)

Top/Bottom and Left/Right:
  padding: 12px 24px;            (top/bottom = 12px, left/right = 24px)

Each side individually:
  padding: 12px 24px 12px 24px;  (top, right, bottom, left - clockwise)

Or named individually:
  padding-top: 12px;
  padding-right: 24px;
  padding-bottom: 12px;
  padding-left: 24px;
```

---

# 7. BORDER RADIUS

Border radius = how rounded the corners are.

```
0px  = Sharp corners (□)  - Tables, full-width sections
4px  = Slightly rounded   - Small elements (badges, tags, chips)
6px  = Subtle rounding    - Inputs, small cards
8px  = Medium rounding    - Cards, buttons, dropdowns
12px = Noticeable round   - Large cards, modals
16px = Very round         - Feature cards, images
24px = Pill shape begins  - Tags, status badges
9999px = Full pill/circle - Round buttons, avatars, toggle tracks

YOUR SCALE:
  --radius-none: 0px
  --radius-sm:   4px
  --radius-md:   8px
  --radius-lg:   12px
  --radius-xl:   16px
  --radius-2xl:  24px
  --radius-full: 9999px
```

**Visual:**
```
radius-none     radius-sm       radius-md       radius-lg       radius-full
┌──────────┐   ╭──────────╮   ╭──────────╮   ╭──────────╮    ╭──────────╮
│          │   │          │   │          │   │          │    (          )
│          │   │          │   │          │   │          │    (          )
└──────────┘   ╰──────────╯   ╰──────────╯   ╰──────────╯    ╰──────────╯
  sharp         barely          notice it       clearly         pill shape
  corners       visible         rounded         rounded
```

---

# 8. SHADOWS & ELEVATION

Shadows create depth - they make elements look like they're floating above the
page. Higher elevation = bigger shadow = feels closer to you.

```
YOUR SHADOW SCALE:

--shadow-xs:
  0px 1px 2px rgba(0, 0, 0, 0.05)
  Use: Subtle depth for inputs, small cards

--shadow-sm:
  0px 1px 3px rgba(0, 0, 0, 0.1),
  0px 1px 2px rgba(0, 0, 0, 0.06)
  Use: Cards, dropdowns at rest

--shadow-md:
  0px 4px 6px rgba(0, 0, 0, 0.1),
  0px 2px 4px rgba(0, 0, 0, 0.06)
  Use: Cards on hover, active dropdowns

--shadow-lg:
  0px 10px 15px rgba(0, 0, 0, 0.1),
  0px 4px 6px rgba(0, 0, 0, 0.05)
  Use: Modals, popovers, floating elements

--shadow-xl:
  0px 20px 25px rgba(0, 0, 0, 0.1),
  0px 8px 10px rgba(0, 0, 0, 0.04)
  Use: Full-screen modals, toasts, major overlays
```

**Anatomy of a shadow value:**
```
0px  4px  6px  rgba(0, 0, 0, 0.1)
 │    │    │         │
 │    │    │         └── Color + opacity (black at 10% opacity)
 │    │    └──────────── Blur radius (how soft/spread the shadow is)
 │    └───────────────── Y offset (how far down the shadow goes)
 └────────────────────── X offset (how far right the shadow goes)
```

---

# 9. COMPONENTS (Building Blocks)

Here's every component you need for an EdTech website, organized from simple
to complex.

## 9.1 Atoms (Smallest pieces)

**Button**
- Primary (filled with brand color - main actions)
- Secondary (outlined - secondary actions)
- Ghost (no background - tertiary actions)
- Sizes: Small (32px height), Medium (40px), Large (48px)
- States: Default, Hover, Active/Pressed, Disabled, Loading

**Input Field**
- Default state
- Focused state (blue border)
- Error state (red border + error message)
- Disabled state
- With label, with helper text, with icon

**Badge/Tag**
- Status badges (green=active, yellow=pending, red=error)
- Category tags (subject tags, difficulty level)

**Avatar**
- Sizes: 24px, 32px, 40px, 48px, 64px
- With image, with initials, with icon
- With online status dot

**Icon**
- Use a consistent icon set (Lucide, Phosphor, or Heroicons)
- Sizes: 16px, 20px, 24px

**Link**
- Inline text link
- Navigation link
- With icon

**Toggle/Switch**
- On/Off states

**Checkbox & Radio**
- Checked, unchecked, indeterminate

## 9.2 Molecules (Combined atoms)

**Card**
- Content card (image + title + description + CTA)
- Course card (thumbnail + progress bar + title + meta)
- Pricing card (plan name + price + features + CTA)
- Testimonial card (quote + avatar + name + role)
- Feature card (icon + title + description)

**Form Field Group**
- Label + Input + Helper text + Error message

**Search Bar**
- Icon + Input + Clear button

**Navigation Item**
- Icon + Label + Badge (notification count)

**Stat/Metric**
- Number + Label + Trend indicator

**Breadcrumb**
- Series of links with separators

## 9.3 Organisms (Complex combinations)

**Navbar/Header**
- Logo + Navigation links + CTA button + Mobile hamburger

**Hero Section**
- Headline + Subheadline + CTA buttons + Hero image/illustration

**Feature Grid**
- Section title + Grid of feature cards

**Pricing Table**
- Toggle (monthly/yearly) + Pricing cards side by side

**Testimonial Section**
- Section title + Carousel/Grid of testimonial cards

**Footer**
- Logo + Link columns + Social icons + Legal links

**FAQ Section**
- Accordion items (question + expandable answer)

**CTA Section**
- Headline + Description + Button(s) + Optional background

**Course Listing**
- Filters + Grid/List of course cards + Pagination

**Sign-up/Login Form**
- Social login buttons + Divider + Form fields + Submit button

---

# 10. FIGMA SETUP STEP-BY-STEP

## 10.1 Create Your File Structure

In Figma, create a new file and organize it with these pages (tabs at the top):

```
Page 1: Cover
  - File name, version, date, team

Page 2: Foundations
  - Color palette display
  - Typography samples
  - Spacing scale visual
  - Shadow examples
  - Border radius examples
  - Icon set

Page 3: Components
  - All your reusable components
  - Organized in frames by type (Buttons, Inputs, Cards, etc.)

Page 4: Patterns
  - Common layouts and combinations
  - Header patterns, form patterns, section patterns

Page 5: Pages
  - Full page designs assembled from components
  - Homepage, About, Pricing, Course Page, etc.
```

## 10.2 Setting Up Your Canvas

1. Create a new Figma file
2. Rename the default "Page 1" to "Cover"
3. Click the + icon next to pages to add the other pages
4. On each page, create a large frame (F key, then drag)
   - Set frame width to 1440px (standard desktop)
   - Name each frame clearly

## 10.3 Installing Fonts

Inter is built into Figma, so you're good there.
For JetBrains Mono:
1. Go to Google Fonts, search "JetBrains Mono"
2. Download and install on your computer
3. Restart Figma desktop app (or refresh browser)
4. The font will now appear in Figma's font picker

---

# 11. FIGMA VARIABLES (Design Tokens in Figma)

## 11.1 What Are Variables?

Variables in Figma = Design Tokens. They're named values you create once and
reuse everywhere. When you change a variable, everything using it updates.

## 11.2 How to Create Variables

1. Open your Figma file
2. Click the "Local variables" icon in the right panel
   (it looks like a diamond/rhombus shape, near the top of the right panel)
   OR go to the menu: Window > Local Variables
3. A panel opens showing your variable collections

## 11.3 Creating Color Variables

**Step-by-step:**

1. In the Variables panel, click "Create collection"
2. Name it "Colors"
3. Click "+" to add a new variable
4. Set the type to "Color"
5. Name it following this pattern: `primary/500`
6. Click the color swatch and enter your hex code: `#3B82F6`
7. Repeat for every color in your palette

**Naming convention - use "/" to create groups:**
```
primary/50
primary/100
primary/200
...
primary/900

gray/0
gray/50
gray/100
...
gray/900

success/50
success/500
success/600

warning/50
warning/500
warning/600

error/50
error/500
error/600
```

**Then create SEMANTIC variables that REFERENCE the primitives:**
```
text/primary        -> references gray/900
text/secondary      -> references gray/600
text/tertiary       -> references gray/400
text/inverse        -> references gray/0 (white)
text/brand          -> references primary/600
text/error          -> references error/600
text/success        -> references success/600

bg/primary          -> references gray/0 (white)
bg/secondary        -> references gray/50
bg/tertiary         -> references gray/100
bg/brand            -> references primary/500
bg/brand-subtle     -> references primary/50
bg/error            -> references error/50
bg/success          -> references success/50

border/default      -> references gray/200
border/strong       -> references gray/300
border/brand        -> references primary/500
border/error        -> references error/500

icon/primary        -> references gray/700
icon/secondary      -> references gray/400
icon/brand          -> references primary/500
```

**Why semantic variables?** Instead of setting a text color to `gray/900` everywhere,
you set it to `text/primary`. Later, if you decide main text should be `gray/800`
instead, you change ONE variable instead of hundreds of elements.

## 11.4 Creating Spacing Variables

1. In Variables panel, create a new collection called "Spacing"
2. Set type to "Number"
3. Create variables:

```
space/0     = 0
space/1     = 4
space/2     = 8
space/3     = 12
space/4     = 16
space/5     = 20
space/6     = 24
space/8     = 32
space/10    = 40
space/12    = 48
space/16    = 64
space/20    = 80
space/24    = 96
```

## 11.5 Creating Border Radius Variables

1. Same collection or new one called "Radii"
2. Type: Number

```
radius/none   = 0
radius/sm     = 4
radius/md     = 8
radius/lg     = 12
radius/xl     = 16
radius/2xl    = 24
radius/full   = 9999
```

## 11.6 How to USE Variables

Once created, you apply them to elements:

**For colors:**
1. Select any element (rectangle, text, frame, etc.)
2. In the right panel, find the "Fill" property
3. Click the color swatch
4. In the color picker, click the small diamond icon (Apply variable)
5. Browse or search for your variable (e.g., `bg/brand`)
6. Click it - now the fill is bound to that variable!

**For spacing (in Auto-Layout):**
1. Select a frame with Auto-Layout applied
2. Find the padding or gap values in the right panel
3. Hover over the number field
4. Click the small diamond icon that appears
5. Select your spacing variable

**For border radius:**
1. Select any element
2. Find the corner radius field in the right panel
3. Hover and click the diamond icon
4. Select your radius variable

---

# 12. FIGMA AUTO-LAYOUT (How Padding Works in Figma)

## 12.1 What is Auto-Layout?

Auto-Layout is Figma's system for making frames behave like CSS flexbox.
It automatically arranges, spaces, and resizes child elements.

**Without Auto-Layout:** You manually position everything pixel by pixel.
If content changes, everything breaks.

**With Auto-Layout:** Elements flow automatically. Add content, and
everything adjusts.

## 12.2 Adding Auto-Layout

1. Select a frame (or multiple elements)
2. Press Shift+A (keyboard shortcut)
3. OR right-click > "Add auto layout"
4. The frame now has Auto-Layout controls in the right panel

## 12.3 Auto-Layout Settings Explained

When you select a frame with Auto-Layout, the right panel shows:

```
┌─────────────────────────────────────┐
│ Auto layout                         │
│                                     │
│ Direction: → (horizontal) or        │
│            ↓ (vertical)             │
│                                     │
│ Gap: [16]  (space BETWEEN items)    │
│                                     │
│ Padding:                            │
│   ┌─────────────────────────────┐   │
│   │  [16]  top                  │   │
│   │                             │   │
│   │[24]  left    right  [24]    │   │
│   │                             │   │
│   │  [16]  bottom               │   │
│   └─────────────────────────────┘   │
│                                     │
│ Alignment: ┌──┬──┬──┐              │
│            │TL│TC│TR│              │
│            ├──┼──┼──┤              │
│            │ML│MC│MR│              │
│            ├──┼──┼──┤              │
│            │BL│BC│BR│              │
│            └──┴──┴──┘              │
│                                     │
│ Sizing:                             │
│   Width:  Fixed / Hug / Fill        │
│   Height: Fixed / Hug / Fill        │
└─────────────────────────────────────┘
```

### Direction
- **Horizontal (→):** Items sit side by side (like buttons in a row)
- **Vertical (↓):** Items stack top to bottom (like a list)

### Gap
Space between each child item. Use your spacing variables here.

### Padding
Space between the frame's edge and its children. This is exactly like CSS padding.
You can set all 4 sides independently or all at once.

- Click the padding values and use your spacing variables
- The little icon between the padding numbers lets you toggle between
  "all sides same" and "individual sides"

### Alignment
Where children sit within the frame. The 3x3 grid represents:
```
TL = Top Left      TC = Top Center      TR = Top Right
ML = Middle Left   MC = Middle Center   MR = Middle Right
BL = Bottom Left   BC = Bottom Center   BR = Bottom Right
```

### Sizing (CRUCIAL CONCEPT)

**Fixed:** Element has a specific pixel size that doesn't change.
  Use when: You want exact dimensions (icons, avatars)

**Hug:** Frame shrinks to exactly fit its content.
  Use when: Buttons (shrink to fit text), tags, badges

**Fill:** Element stretches to fill available space in its parent.
  Use when: Cards in a row that should share space equally,
  text that should use available width

**Example - A button:**
```
Frame (Auto-Layout, Horizontal, Hug width, Hug height)
  ├── Padding: 12px top/bottom, 24px left/right
  ├── Gap: 8px
  ├── Icon (Fixed: 20x20)
  └── Text "Get Started" (Hug)
```
The button frame HUGS its content, so it's exactly as wide as
the icon + gap + text + padding.

## 12.4 Building a Button with Auto-Layout (Practice)

1. Press F to create a frame (or press T and type your button text first)
2. Type your button text: "Get Started"
3. Select the text, set font to Inter, 14px, Medium (500)
4. Select the text, press Shift+A to add auto-layout to wrap it in a frame
5. With the frame selected, set:
   - Direction: Horizontal
   - Padding: 12 top, 12 bottom, 24 left, 24 right
   - Fill color: primary/500 (use your variable!)
   - Corner radius: 8 (use radius/md variable)
   - Text color: white (use text/inverse variable)
6. Width: Hug, Height: Hug
7. Name the frame "Button / Primary / Medium"

## 12.5 Building a Card with Auto-Layout

```
Card Frame (Auto-Layout: Vertical, padding: 24, gap: 16)
│ Width: Fixed 360px, Height: Hug
│ Fill: bg/primary (white)
│ Corner radius: radius-lg (12px)
│ Shadow: shadow-sm
│
├── Image Frame (Fixed: 312x180, radius: radius-md)
│
├── Content Frame (Auto-Layout: Vertical, gap: 8)
│   │ Width: Fill, Height: Hug
│   │
│   ├── Category Badge
│   │   └── Text "Mathematics" (Label SM, primary/600)
│   │
│   ├── Title Text "Introduction to Algebra" (Heading 3)
│   │   Width: Fill (so text wraps at card width)
│   │
│   └── Description Text (Body SM, text/secondary)
│       Width: Fill
│
├── Divider Line (Fill width, 1px height, border/default color)
│
└── Footer Frame (Auto-Layout: Horizontal, gap: 8)
    │ Width: Fill, Height: Hug
    │ Alignment: Middle Left (vertically center items)
    │
    ├── Avatar (Fixed: 24x24, radius-full)
    ├── Author Name (Body SM, text/secondary, Fill width)
    └── Duration "45 min" (Body SM, text/tertiary)
```

---

# 13. FIGMA COMPONENTS & VARIANTS

## 13.1 What Are Components?

A Component is a reusable element. You create it once (the "main component"),
then use copies called "instances" throughout your designs. Change the main
component, and all instances update.

## 13.2 Creating a Component

1. Select the element(s) you want to make into a component
2. Press Ctrl+Alt+K (Cmd+Option+K on Mac)
3. OR right-click > "Create component"
4. The element now has a purple diamond icon - it's a main component!

## 13.3 Using Component Instances

1. Find your component in the Assets panel (left sidebar, book icon)
2. Drag it onto your canvas
3. It now has a hollow diamond icon - it's an instance!
4. You can override text, images, and swap nested components in instances

## 13.4 Variants (Multiple States of a Component)

Variants let one component have multiple states (like a button with
Primary, Secondary, and Ghost styles, each with Default, Hover, and Disabled).

**Creating Variants:**

1. Select your main component
2. In the right panel, click "Add variant" (or click the + icon in the
   purple dotted frame that appears)
3. Each variant becomes a different version of the component

**Naming Variants with Properties:**

Use this naming pattern: `Property=Value`

For a Button component:
```
Properties you might have:
  Type:  Primary, Secondary, Ghost
  Size:  Small, Medium, Large
  State: Default, Hover, Active, Disabled
  Icon:  None, Left, Right, Only

This creates variants like:
  Type=Primary, Size=Medium, State=Default
  Type=Primary, Size=Medium, State=Hover
  Type=Secondary, Size=Large, State=Default
  etc.
```

**Step-by-step to create Button variants:**

1. Build your Primary/Medium/Default button (from section 12.4)
2. Select it, create component (Cmd+Option+K)
3. In the right panel, add a property called "Type" with value "Primary"
4. Add property "Size" with value "Medium"
5. Add property "State" with value "Default"
6. Click "+" to add a variant
7. Change the new variant's "State" to "Hover"
8. Adjust its appearance (darken the fill to primary/600)
9. Add another variant, State = "Disabled"
10. Make it semi-transparent (opacity 50%)
11. Continue for all combinations you need

## 13.5 Component Organization

Name your components with slashes to create a hierarchy:

```
Button / Primary / Medium / Default
Button / Primary / Medium / Hover
Button / Secondary / Small / Default
Card / Course / Default
Card / Course / Hover
Card / Pricing / Monthly
Card / Pricing / Yearly
Input / Text / Default
Input / Text / Focused
Input / Text / Error
```

In the Assets panel, this creates a nice tree structure:
```
Button
  ├── Primary
  │   ├── Medium
  │   │   ├── Default
  │   │   └── Hover
  │   └── Small
  └── Secondary
      └── Medium
Card
  ├── Course
  └── Pricing
Input
  └── Text
```

---

# 14. CODE IMPLEMENTATION

Your Figma designs need to translate into real code. Here's how the tokens
and components translate to CSS.

(See the separate files created alongside this guide:)
- `tokens.css` - All design tokens as CSS custom properties
- `components.css` - Base component styles
- `index.html` - Example page using the system

---

# 15. WORKFLOW: FIGMA TO CODE

## The Process

```
1. DEFINE TOKENS (do once)
   Figma: Create Variables (colors, spacing, radius)
   Code: Create tokens.css with CSS custom properties
   These should MATCH exactly

2. BUILD COMPONENTS (do once per component)
   Figma: Design the component, create variants
   Code: Write the CSS class, match the Figma spec exactly
   Every padding, color, radius should reference a token

3. ASSEMBLE PAGES (do for each page)
   Figma: Drag component instances onto page frames
   Code: Use the HTML classes to build the page
   The page should look identical to Figma

4. ITERATE
   Change a token? Update both Figma variable AND CSS variable
   Everything using that token updates automatically
```

## Tips for Staying in Sync

1. **Name things the same way** - If Figma says `primary/500`, CSS says
   `--color-primary-500`. Keep the relationship obvious.

2. **Inspect in Figma** - Select any element, the right panel shows all its
   properties (color values, padding, font, etc.). Use these exact values in CSS.

3. **Use Figma Dev Mode** - Switch to Dev Mode (toggle at top of Figma).
   It shows CSS-like specs for selected elements.

4. **Figma plugins that help:**
   - "Design Tokens" - Export tokens to JSON/CSS
   - "Inspect" (built-in) - See CSS properties
   - "Contrast" - Check color accessibility

---

# 16. COMPONENT CHECKLIST FOR EDTECH WEBSITE

Check off each component as you build it in both Figma and Code:

## Foundation
- [ ] Color palette (all variables created)
- [ ] Typography styles (all text styles created)
- [ ] Spacing scale (all spacing variables)
- [ ] Border radius scale
- [ ] Shadow scale
- [ ] Icon set chosen and imported

## Atoms
- [ ] Button (Primary, Secondary, Ghost x Small, Medium, Large)
- [ ] Input (Text, Email, Password, Search, Textarea)
- [ ] Checkbox
- [ ] Radio button
- [ ] Toggle/Switch
- [ ] Badge/Tag
- [ ] Avatar
- [ ] Link
- [ ] Divider
- [ ] Progress bar
- [ ] Tooltip

## Molecules
- [ ] Form field (Label + Input + Helper/Error)
- [ ] Search bar
- [ ] Navigation item
- [ ] Stat/Metric display
- [ ] Breadcrumb
- [ ] Alert/Notification banner
- [ ] Rating (stars)
- [ ] Tab bar
- [ ] Accordion item

## Organisms
- [ ] Navbar (Desktop + Mobile)
- [ ] Hero section
- [ ] Feature card grid
- [ ] Course card grid
- [ ] Pricing table
- [ ] Testimonial section
- [ ] FAQ accordion
- [ ] CTA banner
- [ ] Footer
- [ ] Login/Signup form
- [ ] Course detail header
- [ ] Video player wrapper
- [ ] Instructor profile section
- [ ] Newsletter signup

## Page Templates
- [ ] Homepage
- [ ] About / Mission page
- [ ] Pricing page
- [ ] Course catalog / listing
- [ ] Individual course page
- [ ] Blog / Resources page
- [ ] Contact page
- [ ] Login / Sign up page
- [ ] Dashboard (logged-in student view)
- [ ] 404 Error page

---

# 17. PAGE TEMPLATES YOU'LL NEED

## Homepage Structure
```
├── Navbar
├── Hero Section
│   ├── Headline: "Transform Learning with [Product Name]"
│   ├── Subheadline: Value proposition (1-2 sentences)
│   ├── CTA Buttons: "Start Free Trial" + "Watch Demo"
│   └── Hero Image/Illustration
├── Social Proof Bar
│   └── "Trusted by 10,000+ educators" + Logo row
├── Features Section
│   ├── Section headline
│   └── 3-4 Feature cards with icons
├── How It Works
│   └── 3-step process with illustrations
├── Course Preview / Product Demo
│   └── Screenshot/video with feature callouts
├── Testimonials
│   └── 2-3 testimonial cards
├── Pricing Preview
│   └── 2-3 pricing cards or "See pricing" CTA
├── CTA Section
│   ├── "Ready to transform your classroom?"
│   └── CTA button
└── Footer
```

## Pricing Page Structure
```
├── Navbar
├── Header
│   ├── "Simple, transparent pricing"
│   └── Monthly/Yearly toggle
├── Pricing Cards (3 columns)
│   ├── Starter: Free tier
│   ├── Professional: Mid tier (highlighted/recommended)
│   └── Enterprise: Custom pricing
├── Feature Comparison Table
├── FAQ Section
├── CTA Section
└── Footer
```

---

# QUICK REFERENCE CHEAT SHEET

## Figma Shortcuts You'll Use Constantly
```
F         = Frame tool (create containers)
T         = Text tool
R         = Rectangle
Shift+A   = Add Auto-Layout
Cmd+D     = Duplicate
Cmd+G     = Group
Cmd+Opt+K = Create Component
Cmd+Opt+G = Frame selection
Cmd+R     = Rename layer
Hold Alt  = See distances between elements
Ctrl+C    = Copy (then Ctrl+Shift+V = paste properties)
```

## Common Padding Recipes
```
Button:      12px 24px (vertical horizontal)
Small Button: 8px 16px
Card:        24px all sides
Card compact: 16px all sides
Section:     80px 0px (vertical horizontal, on max-width wrapper)
Input:       10px 14px
Badge:       4px 10px
Modal:       32px
Navbar:      0px 32px (let items define vertical)
```

## Common Gap (Space Between) Recipes
```
Icon + Label:     8px
Form fields:      20px-24px
Card grid:        24px
Section spacing:  64px-96px
Paragraph gap:    16px
List items:       8px-12px
Nav items:        24px-32px
Button group:     12px
```

---

That's your complete design system guide. Now go build something amazing.
