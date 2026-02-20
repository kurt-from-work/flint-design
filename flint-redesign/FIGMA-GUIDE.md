# Flint K12 Redesign — Figma Build Guide
## Click-by-click. Every value. Every step.

This guide walks you through building the complete Flint K12 redesign
design system in Figma, matching the HTML prototype exactly.

---

# TOKEN AUDIT: Your Figma File vs. What's Needed

**Figma file:** Flint Design System (`dGfcF4JGoOPSmml7LKIDQF`)

## What ALREADY EXISTS in your Figma file

### Colors (5 variables — all generic, NOT Flint brand)
```
EXISTING VARIABLE       VALUE       STATUS
──────────────────────────────────────────────
slate/100               #F1F5F9     ❌ Not a Flint color — generic gray
slate/200               #E2E8F0     ❌ Not a Flint color
slate/500               #64748B     ❌ Not a Flint color
slate/600               #475569     ❌ Not a Flint color
slate/900               #0F172A     ❌ Not a Flint color
```
**These are shadcn/Tailwind defaults.** They need to be replaced or supplemented
with Flint's actual warm palette.

### Typography (partially correct)
```
EXISTING STYLE    FONT                  SIZE    WEIGHT   STATUS
─────────────────────────────────────────────────────────────────
h1                GT Super Display      48px    Bold     ✅ Right font, ⚠️ size is for marketing (prototype uses 28px for app)
h2                Inter                 30px    SemiBold ✅ Close (prototype section headings are 22px)
h3                Inter                 24px    SemiBold ✅ Close
h4                Inter                 20px    SemiBold ✅ Good
p                 Inter                 16px    Regular  ✅ Good
lead              Inter                 20px    Regular  ✅ Good
large             Inter                 18px    SemiBold ✅ Good
small             Inter                 14px    Medium   ✅ Good
blockquote        Inter                 16px    Italic   ✅ Good
inline code       Menlo                 14px    Bold     ✅ Good
```

### Components (generic shadcn — need Flint versions)
```
EXISTING COMPONENT      STATUS
─────────────────────────────────
button                  ⚠️ Exists but uses slate colors, not Flint orange
switch                  ⚠️ Exists but generic styling
radio group             ⚠️ Exists but generic
popover                 ⚠️ Exists but generic
hover card              ⚠️ Exists but generic
tabs                    ⚠️ Exists but generic
dropdown menu           ⚠️ Exists but generic
```

### Spacing Variables: ❌ NONE
### Radius Variables: ❌ NONE
### Dark Mode: ❌ NONE

---

## What's MISSING — Complete List of Tokens to Add

### PRIORITY 1: Color Variables (add to "Colors" collection)

Open the Variables panel (diamond icon in right panel), select the
existing "Colors" collection (or whatever it's named), and add each of these.
For each: click **+** → rename → set type Color → enter hex.

**Core Brand Colors (9 variables):**
```
NAME                    HEX         WHAT IT'S FOR
────────────────────────────────────────────────────────
core/desk               #FAF5F0     Sidebar bg, warm cream
core/light-desk         #FFF6EC     Sidebar bg (original warm)
core/paper              #FFFFFF     Cards, content areas
core/chalkboard         #17090E     Dark bg, active nav state
core/primary            #FD5512     THE Flint orange — buttons, links
core/primary-hover      #E84A0E     Orange hover state
core/pencil             #F2C94C     Yellow accent
core/soap               #FF8A80     Coral accent
core/fruitsnack         #F8BBD9     Pink accent
```

**Text Colors (5 variables):**
```
text/primary            #201515     Main headings, body text
text/secondary          #6B5E5E     Nav items, descriptions
text/muted              #9B8F8F     Timestamps, placeholders, meta
text/inverse            #FFF6EC     Text on dark backgrounds (chalkboard)
text/on-primary         #FFFFFF     White text on orange buttons
```

**Border Colors (3 variables):**
```
border/light            #F0EBE4     Subtle dividers, card borders
border/medium           #E0D8CF     Stronger borders, chip outlines
border/sidebar          #E4D1BC     Sidebar right border specifically
```

**Background Utility Colors (2 variables):**
```
bg/hover                #F5F0EB     Hover state background (~4% dark overlay)
bg/primary-light        #FEF0EB     Light orange tint (8% of primary)
```

**Pale Tint Colors (6 variables) — used for card accents, tag bgs:**
```
pale/yellow             #FFF9C4
pale/peach              #FFE0B2
pale/blue               #B3E5FC
pale/green              #C8E6C9
pale/mauve              #E1BEE7
pale/orange             #FDDCCC
```

**Subject Category Colors (8 variables) — for library category icons:**
```
category/math           #7C4DFF     Purple
category/english        #FF5252     Red
category/social-studies #FFAB40     Orange
category/science        #69F0AE     Green
category/comp-sci       #40C4FF     Light blue
category/world-lang     #7E57C2     Deep purple
category/arts           #FF4081     Pink
category/phys-ed        #00E5FF     Cyan
```

**Activity Card Colors (10 variables) — bg + text pairs:**
```
activity/blue-bg        #E3F2FD
activity/blue-text      #1565C0
activity/green-bg       #E8F5E9
activity/green-text     #2E7D32
activity/purple-bg      #F3E5F5
activity/purple-text    #7B1FA2
activity/orange-bg      #FFF3E0
activity/orange-text    #E65100
activity/pink-bg        #FCE4EC
activity/pink-text      #C2185B
```

**Shadow Colors (3 variables) — for effect styles or reference:**
These can't be Figma variables (shadows aren't variable-supported yet),
but note them for manual effect styles:
```
shadow-sm:  0 1px 2px rgba(0,0,0,0.05)
shadow-md:  0 4px 6px rgba(0,0,0,0.07)
shadow-lg:  0 10px 15px rgba(0,0,0,0.1)
```
To create these as **Effect Styles** in Figma:
1. Select any rectangle
2. In right panel, click **+** next to "Effects"
3. Choose "Drop shadow"
4. Set the X, Y, Blur, and opacity values
5. Click the 4-dot grid icon → click **+** → name it "Shadow / SM"
6. Repeat for MD and LG

**TOTAL: 43 color variables to add**

---

### PRIORITY 2: Spacing Variables (new collection)

Create a new collection called **Spacing**. Type: **Number**.

```
NAME            VALUE       WHAT IT'S FOR
──────────────────────────────────────────────
space/1         4           Tiny (badge padding, icon gaps)
space/2         8           Small (icon-to-text, nav padding vertical)
space/3         12          Nav item padding, sidebar internal
space/4         16          Default padding, paragraph gaps
space/5         20          Card content padding
space/6         24          Card padding, section internal spacing
space/8         32          Between groups of content
space/10        40          Section spacing
space/12        48          Between major page sections
```

**9 variables to add**

---

### PRIORITY 3: Radius Variables (new collection)

Create a new collection called **Radius**. Type: **Number**.

```
NAME            VALUE       WHAT IT'S FOR
──────────────────────────────────────────────
radius/sm       4           Logo icon corners
radius/md       8           Buttons, nav items, inputs, small cards
radius/lg       12          Cards, modals, chat input
radius/xl       16          Large cards, hero elements
radius/full     9999        Circles (avatars, pills, notification dots)
```

**5 variables to add**

---

### PRIORITY 4: Layout Variables (new collection, optional)

Create collection **Layout**. Type: **Number**.

```
NAME                        VALUE       WHAT IT'S FOR
──────────────────────────────────────────────────────
layout/sidebar-expanded     231         Sidebar width (expanded)
layout/sidebar-collapsed    56          Sidebar width (collapsed)
layout/content-max          1200        Content area max-width
layout/content-narrow       760         Narrow content (chat, forms)
layout/nav-height           56          Sidebar header height
```

**5 variables to add**

---

### PRIORITY 5: Missing Text Styles

These are Flint-specific UI styles not covered by the existing h1-h4 + body styles.
Add them following the same process (type text → set properties → create style).

```
STYLE NAME              FONT                SIZE    WEIGHT      LINE-HT
────────────────────────────────────────────────────────────────────────
Display / Hero          GT Super Display    28      Bold        34
Display / Section       GT Super Display    22      Bold        28
Nav / Item              Inter               13      Medium(500) 18
Nav / Badge             Inter               11      SemiBold    14
Label / Overline        Inter               11      SemiBold    14
                        (+ ALL CAPS, letter-spacing: 0.5px)
Label / Tiny            Inter               11      Medium      14
Button / Default        Inter               14      Medium      20
Button / Small          Inter               13      Medium      18
```

**8 text styles to add**

---

### PRIORITY 6: Dark Mode Variable Modes

Once all light mode colors are in, you can add dark mode:

1. In the Variables panel, click on the **Colors** collection
2. At the top of the collection, you'll see a column header (probably "Mode 1")
3. Click the **+** icon next to it to add a **second mode**
4. Rename "Mode 1" to **Light**, rename "Mode 2" to **Dark**
5. For each variable, enter the dark mode value in the Dark column:

```
VARIABLE            LIGHT           DARK
─────────────────────────────────────────────
core/desk           #FAF5F0         #382B2D
core/light-desk     #FFF6EC         rgba(56,43,45,0.5)
core/paper          #FFFFFF         #252120
core/chalkboard     #17090E         #FAF5F0
core/primary        #FD5512         #FF6B2C
core/primary-hover  #E84A0E         #FF7D42

text/primary        #201515         #F0EBE6
text/secondary      #6B5E5E         #A89F9F
text/muted          #9B8F8F         #9A9090

border/light        #F0EBE4         #3A3230
border/medium       #E0D8CF         #4A4240
```

(Only critical ones listed — see prototype lines 106-139 for the full dark set.)

---

## SUMMARY SCORECARD

```
CATEGORY                EXISTING    NEEDED      TO ADD
────────────────────────────────────────────────────────
Color variables         5           48          43
Spacing variables       0           9           9
Radius variables        0           5           5
Layout variables        0           5           5
Text styles             10          18          8
Effect styles (shadow)  0           3           3
Dark mode               0           full set    full set
────────────────────────────────────────────────────────
TOTAL ITEMS TO ADD:                             ~73
```

Start with **Priority 1 (colors)** — that's the biggest impact.
Then spacing, then radius. Text styles and dark mode can come after
you start building components.

---

# PART 1: FOUNDATIONS (What Things Are)

Before we touch Figma, you need to understand 5 concepts.

## Concept 1: The Box Model (How Padding Works)

Every element on screen is a box. That box has layers:

```
┌──────────────────────────────────────┐
│              MARGIN                   │  ← space OUTSIDE (pushes other things away)
│   ┌──────────────────────────────┐   │
│   │           BORDER              │   │  ← the visible edge
│   │   ┌──────────────────────┐   │   │
│   │   │       PADDING         │   │   │  ← space INSIDE (between edge and content)
│   │   │   ┌──────────────┐   │   │   │
│   │   │   │   CONTENT    │   │   │   │  ← your text, image, icon
│   │   │   └──────────────┘   │   │   │
│   │   │       PADDING         │   │   │
│   │   └──────────────────────┘   │   │
│   │           BORDER              │   │
│   └──────────────────────────────┘   │
│              MARGIN                   │
└──────────────────────────────────────┘
```

**PADDING** = space between the edge of a box and the stuff inside it.
Think: the foam inside a shipping box that protects the product.

**MARGIN** = space between two separate boxes.
Think: the gap between two shipping boxes on a shelf.

**Example — your Flint nav item:**
```
┌─────────────────────────┐
│  8px padding top         │
│  12px │ 🏠  Home  │ 12px │  ← 12px padding left/right
│  8px padding bottom      │
└─────────────────────────┘
```
The nav item is 8px padding on top/bottom, 12px on left/right.
The icon and text sit inside that padded area.

## Concept 2: Variables (Design Tokens)

A variable is a **named value** you create once and reuse everywhere.

Instead of typing `#FD5512` every time you need Flint orange, you create
a variable called `primary` with the value `#FD5512`. Then you assign
`primary` to every element that needs that orange.

**Why?** If you decide the orange should be `#FF6B2C` instead, you change
the variable ONCE. Every button, link, and icon using it updates automatically.

In Figma, variables are created in the **"Local variables"** panel.

## Concept 3: Auto-Layout

Auto-Layout makes frames (containers) automatically arrange their children.
It's how you make things line up without manually positioning everything.

**Without Auto-Layout:** You drag a button to x:200, y:300. If you add text
above it, the button doesn't move. You have to manually reposition everything.

**With Auto-Layout:** Elements flow. Add something above the button, and the
button shifts down automatically. Change the text, the container resizes.

Auto-Layout has these settings:
- **Direction:** Horizontal (→ side by side) or Vertical (↓ stacked)
- **Gap:** Space between items (like 8px between icon and label)
- **Padding:** Space inside the frame's edges
- **Alignment:** Where items sit (left, center, right, top, middle, bottom)

## Concept 4: Components

A component is a reusable element. You design it once (the "main component"),
then place copies ("instances") throughout your file. Edit the main component,
and every instance updates.

**Example:** You build one Nav Item component. You place 8 instances in
the sidebar. If you change the font size on the main component, all 8 update.

## Concept 5: Variants

Variants are different states of the same component.

**Example:** Your nav item has 3 states:
- Default (gray text, no background)
- Hover (slightly darker, subtle background)
- Active (dark background, light text)

Instead of 3 separate components, you make one component with 3 variants.
When using an instance, you pick which variant you want from a dropdown.

---

# PART 2: CREATE YOUR FIGMA FILE

## Step 1: Create the File

1. Go to **figma.com**, log in
2. Click **"+ New"** → **"Design file"**
3. Double-click the tab name at top → rename to: **Flint K12 — App Redesign**
4. Press Enter

## Step 2: Create Pages

On the left panel, you'll see "Page 1".

1. Double-click "Page 1" → rename to **Cover**
2. Click the **+** next to the page list → rename to **Foundations**
3. **+** again → **Components**
4. **+** again → **Pages — Light**
5. **+** again → **Pages — Dark**

You now have:
```
Cover
Foundations
Components
Pages — Light
Pages — Dark
```

## Step 3: Set Up the Cover Page

1. Click on the **Cover** page
2. Press **F** (Frame tool) → drag a rectangle on canvas
3. In the right panel, set Width: **1920**, Height: **1080**
4. Fill color: type `#FD5512` in the fill hex field
5. Press **T** (Text tool) → type: **Flint K12 — App Redesign**
6. Set font: Inter, 48px, Bold, color: white (#FFFFFF)
7. Center it on the frame

---

# PART 3: CREATE ALL VARIABLES

This is the most important step. Every color, spacing value, and radius
in your entire design will be stored as a variable.

## Step 1: Open Variables Panel

1. Click on the **Foundations** page
2. In the right panel header area, click the **diamond icon** (⬥) labeled "Local variables"
   - If you can't find it: click the Figma menu (top-left logo) → look under the right panel
   - Or right-click anywhere → "Local variables"

## Step 2: Create the "Colors" Collection

1. Click **"Create collection"**
2. Name it: **Colors**

### Core Colors

Add each variable below. For each one:
1. Click **+** to add a variable
2. Rename it (use `/` to create groups — e.g. typing `core/desk` creates a "core" folder with "desk" inside)
3. Set type to **Color**
4. Click the color swatch → type the hex value → Enter

```
NAME                        HEX          WHAT IT'S FOR
────────────────────────────────────────────────────────────────
core/desk                   #FAF5F0      Sidebar background, warm cream
core/light-desk             #FFF6EC      Sidebar background (original)
core/paper                  #FFFFFF      Card backgrounds, content areas
core/chalkboard             #17090E      Dark elements, active nav bg

core/primary                #FD5512      Orange — buttons, links, accents
core/primary-hover          #E84A0E      Orange hover state

core/pencil                 #F2C94C      Yellow accent
core/soap                   #FF8A80      Coral accent
core/fruitsnack             #F8BBD9      Pink accent
```

### Text Colors

```
text/primary                #201515      Main headings, body text
text/secondary              #6B5E5E      Nav items, descriptions
text/muted                  #9B8F8F      Timestamps, meta, placeholders
text/inverse                #FFF6EC      Text on dark backgrounds
text/on-primary             #FFFFFF      Text on orange buttons
```

### Border Colors

```
border/light                #F0EBE4      Subtle dividers
border/medium               #E0D8CF      Stronger borders
border/sidebar              #E4D1BC      Sidebar right border
```

### Background Colors

```
bg/hover                    #F5F0EB      Hover state (approx 4% dark)
bg/primary-light            #FEF0EB      Light orange tint (8% primary)
```

### Pale Tint Colors (for cards, tags)

```
pale/yellow                 #FFF9C4
pale/peach                  #FFE0B2
pale/blue                   #B3E5FC
pale/green                  #C8E6C9
pale/mauve                  #E1BEE7
pale/orange                 #FDDCCC
```

### Subject Category Colors

```
category/math               #7C4DFF      Purple
category/english            #FF5252      Red
category/social-studies     #FFAB40      Orange
category/science            #69F0AE      Green
category/comp-sci           #40C4FF      Light blue
category/world-lang         #7E57C2      Deep purple
category/arts               #FF4081      Pink
category/phys-ed            #00E5FF      Cyan
```

### Activity Card Colors

```
activity/blue-bg            #E3F2FD
activity/blue-text          #1565C0
activity/green-bg           #E8F5E9
activity/green-text         #2E7D32
activity/purple-bg          #F3E5F5
activity/purple-text        #7B1FA2
activity/orange-bg          #FFF3E0
activity/orange-text        #E65100
activity/pink-bg            #FCE4EC
activity/pink-text          #C2185B
```

## Step 3: Create "Spacing" Collection

1. Click **+** next to Collections to create a new one
2. Name: **Spacing**
3. Type: **Number** (not Color)

```
NAME            VALUE       WHEN TO USE
──────────────────────────────────────────────────
space/1         4           Tiny gaps (badge padding vertical)
space/2         8           Small gaps (icon-to-text, list items)
space/3         12          Nav item padding, sidebar padding
space/4         16          Default padding, paragraph gaps
space/5         20          Comfortable padding
space/6         24          Card padding, section internal
space/8         32          Between groups of content
space/10        40          Section spacing
space/12        48          Between page sections
```

## Step 4: Create "Radius" Collection

1. New collection → **Radius**
2. Type: **Number**

```
NAME            VALUE       WHEN TO USE
──────────────────────────────────────────────────
radius/sm       4           Logo icon corners
radius/md       8           Nav items, buttons, inputs, cards
radius/lg       12          Large cards, modals
radius/xl       16          Hero cards, feature sections
radius/full     9999        Circles (avatars, pills, badges)
```

**Close the Variables panel.** You're done with tokens.

---

# PART 4: CREATE TEXT STYLES

Text styles save typography presets so you don't re-enter font settings every time.

## How to Create a Text Style

1. Press **T** → click canvas → type sample text
2. Select the text
3. Set the font properties in the right panel
4. Click the **four-dot grid icon** (⊞) next to "Text" in the right panel
5. Click **+** to create a new style
6. Name it → click "Create style"

## Create Each Style

Do this for every row below:

```
STYLE NAME              FONT                SIZE    WEIGHT      LINE-HT
────────────────────────────────────────────────────────────────────────
Display / Hero          GT Super Display    28      Bold        34
Display / Section       GT Super Display    22      Bold        28

Heading / Page          Inter               22      700 (Bold)  28
Heading / Section       Inter               18      700         24
Heading / Card          Inter               16      600         22
Heading / Small         Inter               15      600         20

Body / Default          Inter               14      400         20
Body / Large            Inter               16      400         24
Body / Small            Inter               13      400         18

Label / Default         Inter               13      500         18
Label / Small           Inter               12      500         16
Label / Tiny            Inter               11      500         14
Label / Overline        Inter               11      600         14
  (also set: ALL CAPS + letter-spacing 0.5px)

Nav / Item              Inter               13      500         18
Nav / Badge             Inter               11      600         14

Button / Default        Inter               14      500         20
Button / Small          Inter               13      500         18
```

**For GT Super Display:**
- If it's not installed on your system, you need to install it
- You have the font files at `/Users/kurtjeske/Projects/flint-redesign/fonts/GT Super/`
- Install the .woff2 files on your Mac (double-click → Install)
- Restart Figma after installing
- If GT Super doesn't appear, use the Figma desktop app (not browser) since custom fonts require the desktop app or the "Figma Font Installer"

**After creating all styles, you can delete the sample text from the canvas.**

---

# PART 5: BUILD COMPONENTS

Go to the **Components** page.

## Component 1: Nav Item

This is the most used component in the app — every sidebar item uses it.

### Build It

1. Press **T** → type: **Home**
2. Apply text style: **Nav / Item**
3. Set text color: click swatch → diamond icon → **text/secondary**
4. With text selected, press **Shift+A** (adds auto-layout frame around it)
5. The frame now has auto-layout controls in the right panel

### Configure Auto-Layout

6. Direction: **Horizontal** (→)
7. Gap: **10**
8. Padding — click the "independent padding" icon (four separate numbers):
   - Top: **8**
   - Bottom: **8**
   - Left: **12**
   - Right: **12**
9. Width: **Fixed 215** (this is sidebar width minus padding)
10. Height: **Hug** (shrinks to fit content)

### Add the Icon

11. Before the text, you need an icon placeholder
12. Press **R** → create a small rectangle: **18 x 18**
13. Fill: **text/secondary** (as placeholder — you'll swap for real icons later)
14. Radius: **2**
15. Drag this rectangle INTO the frame, ABOVE the text in the layers panel
    (In the layers panel on the left, drag the rectangle layer above the "Home" text layer.
    Since the frame is horizontal, this puts the icon to the LEFT of the text.)

### Style the Frame

16. Fill: **none** (remove fill — click the minus icon next to Fill)
17. Corner radius: **8** (use radius/md variable if you want)
18. Name the frame: **Nav Item**

### Make It a Component

19. Select the frame → press **Cmd+Option+K** (Mac) or **Ctrl+Alt+K** (Windows)
20. Purple diamond icon appears — it's now a main component

### Add Variants

21. With the component selected, find **"Add variant"** in the right panel (or click the + in the purple dashed border)
22. A copy appears — this is variant 2

**Set up properties:**
23. In the right panel, you'll see "Property 1" → rename it to **State**
24. First variant's State: **Default**
25. Second variant's State: **Hover**
26. Add a third variant → State: **Active**

**Style each variant:**

| Variant | Fill | Text Color | Icon Color |
|---------|------|-----------|------------|
| Default | none | text/secondary | text/secondary |
| Hover | bg/hover | text/primary | text/primary |
| Active | core/chalkboard | text/inverse | text/inverse |

For the **Hover** variant:
- Select the frame → add Fill → set to `#F5F0EB` (or use bg/hover variable)
- Select the text → change color to text/primary
- Select the icon rectangle → change fill to text/primary

For the **Active** variant:
- Frame fill → core/chalkboard (the dark color #17090E)
- Text color → text/inverse (#FFF6EC)
- Icon fill → text/inverse

---

## Component 2: Notification Badge

1. Press **T** → type: **6**
2. Style: Inter, 11px, SemiBold (600), color: white (#FFFFFF)
3. **Shift+A** to wrap in auto-layout frame
4. Padding: **1px** top/bottom, **6px** left/right
5. Fill: **core/chalkboard**
6. Radius: **10** (pill shape)
7. Width: Hug, Height: Hug
8. Name: **Badge / Count**
9. **Cmd+Option+K** to make component

### Notification Badge (Orange dot)
1. Create a circle: Press **O** → hold Shift → drag 8x8
2. Fill: **core/primary** (#FD5512)
3. Name: **Badge / Dot**
4. Make component

---

## Component 3: Button (Primary)

1. Press **T** → type: **Start Free Trial**
2. Style: **Button / Default** (Inter, 14px, Medium)
3. Color: **text/on-primary** (white)
4. **Shift+A** → auto-layout frame
5. Direction: Horizontal
6. Padding: **8px** top/bottom, **16px** left/right
7. Gap: **8** (for icon + text combos)
8. Fill: **core/primary** (#FD5512)
9. Radius: **8** (radius/md)
10. Height: **36px** fixed
11. Name: **Button / Primary**
12. Make component

### Variants:

Add a **State** property:
- **Default:** fill core/primary
- **Hover:** fill core/primary-hover (#E84A0E)
- **Disabled:** fill core/primary at 40% opacity

Add a **Size** property:
- **MD:** height 36, padding 8/16, text 14px
- **SM:** height 32, padding 6/12, text 13px
- **LG:** height 40, padding 10/20, text 14px

### Button / Secondary (Outlined)

Same structure but:
- Fill: none (transparent)
- Border (Stroke): 1px, border/medium
- Text color: text/primary

### Button / Ghost

- Fill: none
- No border
- Text color: core/primary (orange)

---

## Component 4: Chat Input

This is the main input on the Home page.

```
Outer Frame (Vertical auto-layout, padding: 0, gap: 0)
Width: Fixed 660, Height: Hug
Border: 1px solid border/light (#F0EBE4)
Radius: 12 (radius/lg)
Fill: core/paper (white)

├── Text Area (auto-layout frame)
│   Padding: 16px
│   Width: Fill
│   └── Placeholder text: "Let's chat!"
│       Style: Body/Default, color: text/muted
│
└── Toolbar (Horizontal auto-layout)
    Padding: 8px 12px
    Width: Fill
    Border-top: 1px solid border/light
    Gap: 4

    ├── Icon button: + (16x16 icon in 32x32 frame)
    ├── Icon button: 📎 paperclip
    ├── Icon button: 📷 camera
    ├── Icon button: 🎤 microphone
    ├── Spacer (Width: Fill, Height: 1, no fill)
    └── Send button (32x32 circle)
        Fill: border/light (#F0EBE4) when empty
        Fill: core/primary (#FD5512) when has content
        Radius: full (9999)
        Icon: ↑ arrow, color white
```

Name: **Chat Input** → Make component

---

## Component 5: Quick Action Chip

These are the "Lesson plan", "Rubric", "Worksheet" pills below the chat input.

1. Press **T** → type: **Lesson plan**
2. Style: Body/Default (Inter, 14px, Regular)
3. Color: text/primary
4. **Shift+A** → auto-layout
5. Add an icon placeholder (16x16) before the text (gap: 8)
6. Padding: **8px** top/bottom, **16px** left/right
7. Fill: **none**
8. Border: 1px solid border/medium (#E0D8CF)
9. Radius: **9999** (full pill)
10. Name: **Chip / Action**
11. Make component

### Variants:
- **Default:** border border/medium, no fill
- **Hover:** border core/primary, text core/primary, scale 1.05 (in Figma, just change the visual — you can't animate in Figma)
- **Selected:** border core/primary (2px), text core/primary

---

## Component 6: Tab Item

The "Chats, Activities, Courses, Events, Analytics" tabs.

1. Press **T** → type: **Chats**
2. Style: Body/Default (14px, Regular)
3. Color: text/muted
4. **Shift+A** → auto-layout
5. Padding: **8px** top/bottom, **4px** left/right
6. No fill, no border
7. Name: **Tab / Item**
8. Make component

### Variants:
- **Default:** text color text/muted, no underline
- **Active:** text color core/primary, add a 2px line below
  (For the underline: add a rectangle inside the frame, width: Fill, height: 2px, fill: core/primary, position it at the bottom. Use auto-layout spacing to push it below the text.)

---

## Component 7: Recent Item Row

The "Grading Rubric — Activity · 4 days ago" rows on the home page.

```
Row Frame (Horizontal auto-layout, gap: 12, padding: 12)
Width: Fill, Height: Hug
Radius: 8

├── Icon Circle (32x32)
│   Radius: full
│   Fill: one of pale/ colors (pale/orange, pale/green, etc.)
│   Contains emoji or icon centered
│
├── Text Block (Vertical auto-layout, gap: 2)
│   Width: Fill
│   ├── Title: "Grading Rubric" (Body/Default, 14px, 500 weight, text/primary)
│   └── Meta: "Activity · 4 days ago" (Label/Small, text/muted)
│
└── (optional) "View all" link (text, core/primary)
```

Name: **List Item / Recent** → Make component

---

## Component 8: Activity Card

These are the main cards on the Activities page.

```
Card Frame (Vertical auto-layout, padding: 20, gap: 12)
Width: Fixed 320, Height: Hug
Fill: core/paper (white)
Border: 1px solid border/light
Radius: 12
Shadow: shadow-sm (0 1px 2px rgba(0,0,0,0.05))

├── Header Row (Horizontal auto-layout, gap: 8)
│   ├── Emoji: "🌍" (20px)
│   └── Title: "Discovering São Paulo" (Heading/Card, 16px, 600)
│       Width: Fill
│
├── Description: "Hello, young explorers!..." (Body/Small, text/secondary)
│   Width: Fill
│   Max 3 lines
│
├── Divider (Width: Fill, Height: 1px, fill: border/light)
│
└── Footer Row (Horizontal auto-layout, gap: 8, align: center)
    ├── Avatar (20x20 circle, with image or initials)
    ├── Author: "Kurt Jeske" (Label/Small, text/muted)
    ├── "·" separator
    ├── Visibility: "Unlisted" (Label/Small, text/muted)
    ├── Spacer (Fill)
    └── Sessions: "📊 1 session created" (Label/Small, text/muted)
```

Name: **Card / Activity** → Make component

### Variants:
- **Default:** as above
- **Hover:** shadow-md, translateY -2px (in Figma, just increase shadow)
- **CTA:** the "Create an activity" card with panda illustration and dashed border

---

## Component 9: Sidebar (Full)

Now assemble your nav items into the full sidebar.

```
Sidebar Frame (Vertical auto-layout, padding: 0, gap: 0)
Width: Fixed 231
Height: Fill (stretches to screen height)
Fill: #FFF6EC (the warm sidebar color)
Border-right: 1px solid #E4D1BC

├── Header (Horizontal auto-layout, padding: 12, gap: 10, height: 56)
│   Width: Fill
│   ├── Logo (24x24 — use the Flint spark icon from the Marketing file)
│   ├── Org Name: "Orchard Academy" (14px, 600, chalkboard color)
│   ├── Caret: "▾" (14px, text/muted)
│   ├── Spacer (Fill)
│   └── Toggle icon (22px, text/secondary)
│
├── Nav Section (Vertical auto-layout, padding: 8, gap: 2)
│   Width: Fill
│   ├── Nav Item instance → State: Active, text: "Home", icon: 🏠
│   ├── Nav Item instance → State: Default, text: "Search", icon: 🔍
│   ├── Nav Item instance → State: Default, text: "Notifications", icon: 🔔
│   │   └── Badge / Count instance → "6" (positioned with auto-layout)
│   ├── Nav Item instance → text: "Chats", icon: 💬
│   ├── Nav Item instance → text: "Activities", icon: ⊞
│   ├── Nav Item instance → text: "Libraries", icon: 📚
│   ├── Nav Item instance → text: "Courses", icon: 🎓 (coming soon badge?)
│   ├── Nav Item instance → text: "Events", icon: 📅
│   └── Nav Item instance → text: "Analytics", icon: 📊
│
├── Divider (Width: Fill - 16px margin, Height: 1, border/light)
│
├── Groups Section (Vertical auto-layout, padding: 8 12, gap: 4)
│   ├── "GROUPS" label (Label/Overline, 11px, 600, ALL CAPS, text/muted)
│   ├── Group item: "🧪 3rd Period Science"
│   ├── Group item: "📐 AP Calculus"
│   ├── Group item: "🎭 Drama Club"
│   ├── "See all" link (Label/Small, core/primary)
│   └── "+ Add group" (Label/Small, text/muted)
│
├── Spacer (Width: Fill, Height: Fill — pushes footer down)
│
└── Footer (Vertical auto-layout, padding: 8, gap: 2)
    ├── Nav Item instance → text: "Settings", icon: ⚙️
    └── User Row (Horizontal auto-layout, gap: 8, padding: 8 12)
        ├── Avatar (28x28, initials "KJ", fill: core/primary, text: white)
        └── (hidden when collapsed)
```

Name: **Sidebar / Expanded** → Make component

Make a second variant: **Sidebar / Collapsed**
- Width: 56px
- Only icons visible, text hidden
- Nav items have padding 10px 11px (centered icons)

---

## Component 10: Top Bar

The thin bar above content with breadcrumbs and toggle.

```
Top Bar (Horizontal auto-layout, padding: 12 16, gap: 8)
Width: Fill, Height: 44
Fill: none
Border-bottom: 1px solid border/light
Align: center vertically

├── Sidebar toggle icon (22px, in 32x32 hit area)
├── Breadcrumb: "My activities" (Label/Default, text/muted)
├── "›" separator (text/muted)
├── Current: "Discovering São Paulo" (Label/Default, text/primary)
├── Spacer (Fill)
└── Action buttons (instances of Button components)
```

---

# PART 6: ASSEMBLE PAGES

Go to **Pages — Light**.

## Page 1: Home

1. Press **F** → create frame: **1440 x 900** (or **1440 x Auto** with auto-layout vertical)
2. Name: **Home**
3. Fill: white with `rgba(250, 245, 240, 0.5)` overlay (the light-desk tint)
   - Or just use `#FDFAF7` as an approximation

4. Apply auto-layout: **Shift+A** → Direction: Horizontal → Gap: 0 → Padding: 0

5. **Drag Sidebar** instance from Assets panel (left sidebar, book icon) into this frame
   - It should sit on the left

6. Create a **Content Area** frame next to it:
   - Width: **Fill** (takes remaining space)
   - Height: **Fill**
   - Auto-layout: Vertical, padding: 0, gap: 0

7. Inside Content Area, build:
```
Content Area (Vertical, Fill width)
├── Greeting: "Good morning, Kurt"
│   Style: Display/Hero (GT Super Display, 28px, Bold)
│   Padding: 48px top, 0 bottom
│   Max-width: 660, centered
│
├── Tab Bar (Horizontal auto-layout, gap: 24)
│   Centered, width: 660
│   ├── Tab / Active → "Chats" (with icon)
│   ├── Tab / Default → "Activities"
│   ├── Tab / Default → "Courses"
│   ├── Tab / Default → "Events"
│   └── Tab / Default → "Analytics"
│
├── Chat Input instance (centered, width: 660)
│
├── Chip Row (Horizontal auto-layout, gap: 8, centered)
│   ├── Chip "Lesson plan"
│   ├── Chip "Rubric"
│   ├── Chip "Worksheet"
│   └── Chip "Simplify text"
│
├── Recent Section (Vertical, gap: 4, max-width: 660, centered)
│   ├── Header row: "RECENT" label + "View all" link
│   ├── List Item / Recent → "Grading Rubric"
│   ├── List Item / Recent → "French Independence Lesson"
│   └── List Item / Recent → "Physics curriculum questions"
```

## Page 2: My Chats

```
Frame: 1440 x 900, auto-layout: Horizontal

├── Sidebar instance (collapsed — 56px variant)
│
├── Chat List Panel (Vertical, width: 300, fill: paper)
│   Border-right: 1px solid border/light
│   ├── Header: "My chats" (Heading/Section) + "+ Start a chat" button
│   ├── Chat item (active — highlighted)
│   ├── Chat item
│   ├── Chat item
│   └── ...
│
└── Chat View (Vertical, Fill width, fill: light-desk tint)
    ├── Header: "Create Grading Rubric" + action icons
    ├── Messages area (scrollable)
    │   ├── Sparky message bubble
    │   ├── Suggested prompts (cards)
    │   └── ...
    └── Message input (bottom)
```

## Pages 3-7

Follow the same pattern using the screenshots as reference:
- **Activities:** Grid of Activity Card instances
- **Activity Detail:** Top bar with breadcrumbs, detail header, sessions table
- **Activity Builder:** Split view — form left, preview right
- **Analytics:** Split view — Sparky chat left, dashboard right
- **Libraries:** Tab toggle, category icons row, activity card grid

---

# PART 7: HOW TO APPLY VARIABLES TO ANYTHING

This is what you'll do hundreds of times. Memorize it.

## Apply a Color Variable

1. Select any element (frame, text, rectangle, anything)
2. In the right panel, find **Fill** (for backgrounds) or click the text to find text color
3. Click the **colored square** (the swatch)
4. The color picker opens
5. Look for the tiny **diamond icon** (⬥) — it's near the hex input field
6. Click the diamond → your variable list appears
7. Browse to the right group (e.g., core/ → primary)
8. Click the variable name
9. The color is now **bound** to that variable

**For text color:** Select the text → look for the "A" with a colored underline in the text section → click the colored square → same diamond process.

**For border/stroke:** Find "Stroke" in the right panel → click the color swatch → diamond → variable.

## Apply a Spacing Variable

1. Select a frame with auto-layout
2. In the auto-layout section, hover over any padding or gap number
3. A tiny **diamond icon** appears when you hover
4. Click it → variable list appears
5. Select your spacing variable (e.g., space/3 = 12)

## Apply a Radius Variable

1. Select any element
2. Find the corner radius field (looks like a rounded corner icon with a number)
3. Hover → diamond appears → click → select variable

## Apply a Text Style

1. Select any text
2. In the right panel's text section, find the **style icon** (⊞ four dots)
3. Click it → list of your saved styles appears
4. Click the style name (e.g., "Body / Default")

---

# PART 8: KEYBOARD SHORTCUTS

```
F           Frame tool (create containers)
R           Rectangle
O           Ellipse (circles)
T           Text
V           Move tool (default)
Shift+A     Add Auto-Layout to selection
Cmd+D       Duplicate
Cmd+G       Group
Cmd+Opt+K   Create Component
Cmd+R       Rename selected layer
Hold Alt    Show distances between elements
Cmd+C       Copy
Cmd+Shift+V Paste properties (copies style from one element to another)
Cmd+Z       Undo
Cmd+Shift+Z Redo
Space+drag  Pan around canvas
Cmd + / -   Zoom in/out
Cmd+0       Zoom to fit
Cmd+1       Zoom to 100%
```

---

# PART 9: AFTER YOU BUILD IT

Once you have the file set up with variables and at least a few components:

1. Click **"Share"** (top-right blue button)
2. Change access to **"Anyone with the link"** → **"Can view"**
3. Click **"Copy link"**
4. **Paste the link here**

I can then:
- Take screenshots of your Figma file
- Inspect your components
- Compare them to the HTML prototype
- Tell you exactly what to fix

---

# WHAT YOU'RE BUILDING (Checklist)

```
VARIABLES
  [ ] Colors — Core (9 colors)
  [ ] Colors — Text (5 colors)
  [ ] Colors — Border (3 colors)
  [ ] Colors — Background (2 colors)
  [ ] Colors — Pale tints (6 colors)
  [ ] Colors — Categories (8 colors)
  [ ] Colors — Activity cards (10 colors)
  [ ] Spacing (10 values)
  [ ] Radius (5 values)

TEXT STYLES
  [ ] Display / Hero (GT Super 28)
  [ ] Display / Section (GT Super 22)
  [ ] Heading / Page (Inter 22 Bold)
  [ ] Heading / Section (Inter 18 Bold)
  [ ] Heading / Card (Inter 16 SemiBold)
  [ ] Body / Default (Inter 14)
  [ ] Body / Large (Inter 16)
  [ ] Body / Small (Inter 13)
  [ ] Label / Default (Inter 13 Medium)
  [ ] Label / Small (Inter 12 Medium)
  [ ] Label / Tiny (Inter 11 Medium)
  [ ] Nav / Item (Inter 13 Medium)
  [ ] Button / Default (Inter 14 Medium)

COMPONENTS
  [ ] Nav Item (Default, Hover, Active)
  [ ] Badge / Count
  [ ] Badge / Dot
  [ ] Button / Primary (SM, MD, LG × Default, Hover, Disabled)
  [ ] Button / Secondary
  [ ] Button / Ghost
  [ ] Chat Input (with toolbar)
  [ ] Chip / Action (Default, Hover, Selected)
  [ ] Tab / Item (Default, Active)
  [ ] List Item / Recent
  [ ] Activity Card (Default, Hover, CTA)
  [ ] Sidebar / Expanded
  [ ] Sidebar / Collapsed
  [ ] Top Bar
  [ ] Avatar (sizes: XS, SM, MD, LG)
  [ ] Chat Message Bubble (User, Sparky)
  [ ] Session Table Row
  [ ] Subject Category Icon
  [ ] Search Modal

PAGES
  [ ] Home
  [ ] My Chats
  [ ] My Activities
  [ ] Activity Detail
  [ ] Activity Builder
  [ ] Analytics
  [ ] Libraries
```
