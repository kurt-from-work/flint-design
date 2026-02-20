# Figma Design System Build — Click-by-Click

Everything below is what you do inside Figma. Every click, every value, every name.

---

## STEP 1: CREATE YOUR FIGMA FILE

1. Go to figma.com and log in (or create a free account)
2. On your home screen, click the **"+ New"** button (top-right area)
3. Click **"Design file"**
4. A blank canvas opens. Double-click the tab at the top that says "Untitled"
5. Rename it: **Redesign LMS EdTech Startup Website**
6. Press Enter

### Create Your Pages

Look at the left panel. You'll see "Page 1" listed.

1. Double-click "Page 1" → rename it to **Cover**
2. Click the **+** icon next to the page name → creates "Page 2"
3. Rename it to **Foundations**
4. Click **+** again → rename to **Components**
5. Click **+** again → rename to **Pages**

You now have 4 pages:
```
Cover
Foundations
Components
Pages
```

---

## STEP 2: SET UP VARIABLES (Design Tokens)

This is the most important step. Variables are reusable values — when you change one, everything using it updates.

### Open the Variables Panel

1. Click on the **Foundations** page (left panel)
2. Look at the top menu bar
3. Click **"Local variables"** (it's a small icon that looks like a diamond/rhombus in the right panel header area)
   - If you can't find it: go to the **menu bar** at the very top → click on the Figma logo (top-left) → **Plugins and widgets** → search for "Variables" — but it should be built in
   - Alternative: right-click anywhere on canvas → **"Local variables"**

### Create Color Collection

1. In the Variables panel, click **"Create collection"** (or the + icon)
2. Name the collection: **Colors**
3. You'll see one empty variable row

### Add Primary Colors

For each color below, do this:
1. Click the **+** button to add a new variable
2. Click on the variable name to rename it
3. Set the type to **Color** (click the type dropdown if needed)
4. Click the color swatch → enter the hex value
5. Press Enter

Create these variables (use **/** in the name to create groups):

```
NAME                    HEX VALUE
──────────────────────────────────
primary/50              #EFF6FF
primary/100             #DBEAFE
primary/200             #BFDBFE
primary/300             #93C5FD
primary/400             #60A5FA
primary/500             #3B82F6
primary/600             #2563EB
primary/700             #1D4ED8
primary/800             #1E40AF
primary/900             #1E3A8A
```

### Add Gray Colors

Same process. Keep adding to the **Colors** collection:

```
NAME                    HEX VALUE
──────────────────────────────────
gray/0                  #FFFFFF
gray/50                 #F9FAFB
gray/100                #F3F4F6
gray/200                #E5E7EB
gray/300                #D1D5DB
gray/400                #9CA3AF
gray/500                #6B7280
gray/600                #4B5563
gray/700                #374151
gray/800                #1F2937
gray/900                #111827
```

### Add Semantic Colors

```
NAME                    HEX VALUE
──────────────────────────────────
success/50              #F0FDF4
success/100             #DCFCE7
success/500             #22C55E
success/600             #16A34A
success/700             #15803D

warning/50              #FFFBEB
warning/100             #FEF3C7
warning/500             #F59E0B
warning/600             #D97706
warning/700             #B45309

error/50                #FEF2F2
error/100               #FEE2E2
error/500               #EF4444
error/600               #DC2626
error/700               #B91C1C
```

### Create Semantic Aliases

These reference your primitive colors. Instead of a hex value, they point to another variable.

1. Add a new variable in the Colors collection
2. Name it `text/primary`
3. Instead of entering a hex code, click the **small diamond icon** in the value field
4. Select **gray/900** from the list
5. Now `text/primary` always equals whatever `gray/900` is

Create these aliases:

```
ALIAS NAME              REFERENCES
──────────────────────────────────
text/primary            → gray/900
text/secondary          → gray/600
text/tertiary           → gray/400
text/inverse            → gray/0
text/brand              → primary/600
text/error              → error/600
text/success            → success/600

bg/primary              → gray/0
bg/secondary            → gray/50
bg/tertiary             → gray/100
bg/brand                → primary/500
bg/brand-subtle         → primary/50
bg/brand-hover          → primary/600
bg/error                → error/50
bg/success              → success/50
bg/warning              → warning/50

border/default          → gray/200
border/strong           → gray/300
border/brand            → primary/500
border/error            → error/500

icon/primary            → gray/700
icon/secondary          → gray/400
icon/brand              → primary/500
```

### Create Spacing Collection

1. In the Variables panel, click **+** next to "Collections" to create a new collection
2. Name it **Spacing**
3. Add variables with type **Number** (not Color):

```
NAME                    VALUE
──────────────────────────────────
space/0                 0
space/1                 4
space/2                 8
space/3                 12
space/4                 16
space/5                 20
space/6                 24
space/8                 32
space/10                40
space/12                48
space/16                64
space/20                80
space/24                96
```

### Create Radius Collection

1. Create another collection called **Radius**
2. Type: **Number**

```
NAME                    VALUE
──────────────────────────────────
radius/none             0
radius/sm               4
radius/md               8
radius/lg               12
radius/xl               16
radius/2xl              24
radius/full             9999
```

**You're done with variables.** Close the Variables panel.

---

## STEP 3: CREATE TEXT STYLES

Text styles save your typography settings so you can reuse them everywhere.

### How to Create a Text Style

1. Press **T** on your keyboard (activates the Text tool)
2. Click anywhere on the canvas and type: **Display XL**
3. Select the text you just typed
4. In the right panel, set these properties:
   - **Font:** Inter
   - **Size:** 60
   - **Weight:** Bold
   - **Line height:** 64 (click the line height field — it might show "Auto", change it to 64)
   - **Letter spacing:** -0.025em (or -1.5 — click the letter spacing field)
5. With the text still selected, look at the right panel for **"Text"** section
6. Click the **4-dot grid icon** (Style icon) next to the text properties
7. Click the **+** button to create a new style
8. Name it: **Display / XL**
9. Click **"Create style"**

Now repeat for each style below. For each one:
- Type some sample text
- Set the properties exactly as listed
- Create a text style with the given name

```
STYLE NAME          FONT    SIZE   WEIGHT      LINE-HT   LETTER-SP
─────────────────────────────────────────────────────────────────────
Display / XL        Inter   60     Bold(700)   64         -1.5
Display / LG        Inter   48     Bold(700)   52         -1.2
Display / MD        Inter   36     SemiBold    40         -0.9

Heading / H1        Inter   30     SemiBold    36         -0.75
Heading / H2        Inter   24     SemiBold    32         0
Heading / H3        Inter   20     Medium      28         0

Body / LG           Inter   18     Regular     28         0
Body / MD           Inter   16     Regular     24         0
Body / SM           Inter   14     Regular     20         0

Label / LG          Inter   14     Medium      20         0
Label / MD          Inter   12     Medium      16         0
Label / SM          Inter   11     Medium      16         0
```

**Tip:** After creating each style, you can delete the sample text from the canvas. The style is saved and available from the style picker anytime.

---

## STEP 4: BUILD YOUR FIRST COMPONENT — BUTTON

This teaches you Auto-Layout, Variables, and Components all at once.

### 4A: Build the Button Shape

1. Click on the **Components** page (left panel)
2. Press **T** → click on the canvas → type: **Get Started**
3. Select the text. In the right panel, set:
   - Font: Inter
   - Size: 14
   - Weight: Medium (500)
   - Line height: 20
4. With the text selected, look at the fill color in the right panel
5. Click the color swatch → click the **diamond icon** (Apply variable)
6. Select **text/inverse** (this is white)

### 4B: Add Auto-Layout

1. With the text still selected, press **Shift+A**
   - This wraps your text in a frame with Auto-Layout
   - The frame appears around the text with a blue outline
2. The right panel now shows **"Auto layout"** settings

### 4C: Set Padding

Look at the Auto-Layout section in the right panel:

1. Find the padding values (they might show as numbers around a small rectangle icon)
2. Click the **"Independent padding"** icon (looks like a small square with individual numbers on each side) to set each side separately
3. Set:
   - Top: **10** (hover over the top padding field, click the diamond icon, but for now just type 10)
   - Bottom: **10**
   - Left: **20**
   - Right: **20**

   Or if you see the compact view:
   - Vertical padding: **10**
   - Horizontal padding: **20**

### 4D: Style the Frame

With the Auto-Layout frame selected (not the text — click the frame border or use the layers panel):

1. **Fill:** Click the fill color swatch → click diamond icon → select **bg/brand** (this is your primary blue)
2. **Corner radius:** In the right panel, find the corner radius field → type **8** (or click diamond → select radius/md)
3. **Name the frame:** Double-click the layer name in the left panel → rename to **Button / Primary / MD**

### 4E: Make It a Component

1. With the frame selected, press **Cmd+Option+K** (Mac) or **Ctrl+Alt+K** (Windows)
2. The layer icon changes to a purple diamond — it's now a Main Component
3. You'll see a purple dashed border around it

### 4F: Create Button Variants

1. With the component selected, look at the right panel
2. Find the **"+"** button next to "Variants" or in the purple dashed area
3. Click **"Add variant"**
4. A copy appears below — this is your second variant
5. Select the new variant
6. In the right panel, you'll see **"Property 1"** — rename it to **Type**
7. Set the first variant's Type to **Primary**
8. Set the second variant's Type to **Secondary**
9. Change the second variant's appearance:
   - Fill: change to **bg/primary** (white)
   - Add a 1px border: Click **"+"** next to "Stroke" → set color to **border/default** → width 1px
   - Text color: change to **text/primary** (dark gray/black)

10. Add a third variant (click + again):
    - Type: **Ghost**
    - Fill: remove fill entirely (click the eye icon next to fill, or the minus icon)
    - No border
    - Text color: **text/brand** (blue)

### 4G: Add Size Variants

For each Type variant, you'll add size variations:

1. Select any variant
2. Add a new property: click **"Add property"** → choose **"Variant"**
3. Name it **Size**
4. Values: **SM**, **MD**, **LG**

For SM (Small):
- Padding: 6px vertical, 12px horizontal
- Text size: 14px
- Frame height: 32px

For MD (Medium) — what you already have:
- Padding: 10px vertical, 20px horizontal
- Text size: 14px
- Frame height: 40px

For LG (Large):
- Padding: 12px vertical, 24px horizontal
- Text size: 16px
- Frame height: 48px

**You now have a complete Button component with variants!**

---

## STEP 5: BUILD INPUT FIELD

### 5A: Build the Input

1. Press **R** to create a rectangle
2. Set size: Width **320**, Height **40**
3. Fill: **bg/primary** (white)
4. Border: Click **+** next to Stroke → color: **border/default** → width: 1px
5. Corner radius: **8** (radius/md)
6. Press **T** → type placeholder text: **Enter your email**
7. Set text to: Inter, 16px, Regular, color: **text/tertiary**
8. Position the text inside the rectangle

### 5B: Use Auto-Layout Instead

Actually, let's do this the right way:

1. **Delete** that rectangle and text
2. Press **T** → type: **Enter your email**
3. Set text: Inter, 16px, Regular, color: **text/tertiary**
4. Select text → press **Shift+A** (auto-layout)
5. Set the frame:
   - Width: Fixed **320px** (in the right panel, click the width dropdown → "Fixed" → type 320)
   - Height: Fixed **40px**
   - Padding: 10px top/bottom, 14px left/right
   - Fill: **bg/primary** (white)
   - Border: 1px, **border/default** color
   - Radius: 8

### 5C: Build the Complete Form Field

Now wrap the input with a label and helper text:

1. Press **T** → type: **Email address**
2. Set: Inter, 14px, Medium, color: **text/primary**
3. Select BOTH the label text and the input frame (hold Shift and click both)
4. Press **Shift+A** to wrap them in an auto-layout frame
5. Set direction: **Vertical** (↓ arrow in auto-layout settings)
6. Set gap: **6** (space between label and input)
7. The input should have its width set to **"Fill"** (click the width dropdown on the input layer → select "Fill container")
8. Press **T** below → type: **We'll never share your email**
9. Set: Inter, 14px, Regular, color: **text/tertiary**
10. Drag this text INTO the outer frame (in the layers panel, drag it below the input)
11. Set this helper text width to **"Fill"** too
12. Name the outer frame: **Form Field / Default**
13. Make it a component: **Cmd+Option+K**

### 5D: Error Variant

1. Add a variant
2. Add property **State** = **Default** for first, **Error** for second
3. In the Error variant:
   - Change input border color to **border/error** (red)
   - Change helper text to: **This field is required**
   - Change helper text color to **text/error**

---

## STEP 6: BUILD A BADGE

1. Press **T** → type: **Active**
2. Set: Inter, 12px, Medium, color: **primary/700**
3. Select → **Shift+A** (auto-layout)
4. Padding: 2px top/bottom, 8px left/right
5. Fill: **bg/brand-subtle** (light blue)
6. Radius: 9999 (radius/full → makes it a pill shape)
7. Width: Hug, Height: Hug
8. Name: **Badge / Primary**
9. Make component: **Cmd+Option+K**
10. Add variants for Success, Warning, Error, Neutral:

```
VARIANT         FILL              TEXT COLOR
─────────────────────────────────────────────
Primary         bg/brand-subtle   primary/700
Success         bg/success        success/700
Warning         bg/warning        warning/700
Error           bg/error          error/700
Neutral         bg/tertiary       text/secondary
```

---

## STEP 7: BUILD AN AVATAR

1. Press **O** (Ellipse tool) → hold **Shift** and drag to create a circle
2. Set size: 40x40
3. Fill: **bg/brand-subtle**
4. Press **T** → type: **KJ**
5. Set: Inter, 14px, SemiBold, color: **text/brand**
6. Center the text in the circle:
   - Select BOTH the circle and text
   - Press **Shift+A**
   - Alignment: Center Center (the middle cell in the 3x3 grid)
   - Width: Fixed 40, Height: Fixed 40
7. Clip content: Check the **"Clip content"** checkbox (right panel)
8. Radius: 9999 (makes frame round)
9. Name: **Avatar / MD**
10. Make component
11. Add size variants: XS(24), SM(32), MD(40), LG(48), XL(64)

---

## STEP 8: BUILD A CARD

### Feature Card

1. Create a frame: Press **F** and drag (or press Shift+A on nothing)
2. Set frame: Width **360**, Height: Hug contents
3. Apply Auto-Layout: **Shift+A**
4. Direction: **Vertical**
5. Padding: **32px** all sides
6. Gap between items: **16px**
7. Fill: **bg/primary** (white)
8. Border: 1px, **border/default**
9. Radius: **16** (radius/xl)

Now add contents (each is a separate element INSIDE this frame):

**Icon Container:**
1. Press **F** → create a 48x48 frame
2. Fill: **bg/brand-subtle**
3. Radius: 12 (radius/lg)
4. Put an icon inside (or use a rectangle as placeholder)
5. Center it: Auto-layout, center alignment

**Title:**
1. Press **T** → type: **AI Course Builder**
2. Apply text style: **Heading / H3**
3. Width: **Fill** (stretches to card width)

**Description:**
1. Press **T** → type description paragraph
2. Apply text style: **Body / MD**
3. Color: **text/secondary**
4. Width: **Fill**

Select the whole card frame → **Cmd+Option+K** → name: **Card / Feature**

### Course Card

Same process but with this structure:

```
Course Card (Vertical auto-layout, no padding on outer frame)
├── Thumbnail (Fixed height: 180px, Fill width, radius: 0 top corners only)
│   Fill with a gradient or placeholder color
│
└── Content Area (Vertical auto-layout, padding: 20px, gap: 8px)
    ├── Category Label: "MATHEMATICS" (Label/MD, text/brand, uppercase)
    ├── Title: "Introduction to Algebra" (Body/LG, SemiBold, text/primary)
    ├── Meta Row (Horizontal auto-layout, gap: 16px)
    │   ├── "12 hours" (Body/SM, text/tertiary)
    │   └── "2,340 students" (Body/SM, text/tertiary)
    └── Progress Bar
        ├── Track (Fill width, height: 4px, bg/tertiary, radius: full)
        └── Fill (width: 65%, height: 4px, bg/brand, radius: full)
```

Width: Fixed 360, Height: Hug
Border: 1px, border/default
Radius: 12 (radius/lg)
Clip content: ON

Name: **Card / Course** → Make component

### Pricing Card

```
Pricing Card (Vertical auto-layout, padding: 32px, gap: 24px)
Width: Fixed 360, Height: Hug
Fill: bg/primary (white)
Border: 1px, border/default
Radius: 16 (radius/xl)

├── Plan Name: "Professional" (Heading/H3)
├── Description (Body/SM, text/secondary)
├── Price Row (Horizontal auto-layout, gap: 4px, baseline alignment)
│   ├── "$29" (Display/MD, Bold)
│   └── "/month per educator" (Body/MD, text/tertiary)
├── Feature List (Vertical auto-layout, gap: 12px)
│   ├── "✓ Unlimited students" (Body/SM)
│   ├── "✓ Unlimited courses" (Body/SM)
│   ├── "✓ Advanced analytics" (Body/SM)
│   └── etc.
└── CTA Button (your Button / Primary / LG component - drag from Assets)
    Width: Fill (stretches to full card width)
```

**Featured variant:** Add a 2px border in primary/500 color, add a shadow (shadow-lg), and add a "Most Popular" badge positioned above the card.

---

## STEP 9: BUILD THE NAVBAR

```
Navbar (Horizontal auto-layout, padding: 0 24px, gap: 0)
Width: Fill (or Fixed 1440 for desktop)
Height: Fixed 64
Fill: bg/primary (white) at 95% opacity
Border-bottom: 1px, border/default

├── Logo: "LM EdTech" (Heading/H3, Bold, text/primary)
│
├── Spacer (a simple frame, Width: Fill, Height: 1px)
│   This pushes nav links and actions apart
│
├── Nav Links (Horizontal auto-layout, gap: 32px)
│   ├── "Features" (Body/SM, Medium, text/secondary)
│   ├── "Courses" (Body/SM, Medium, text/secondary)
│   ├── "Pricing" (Body/SM, Medium, text/secondary)
│   └── "Testimonials" (Body/SM, Medium, text/secondary)
│
├── Spacer (same as above)
│
└── Actions (Horizontal auto-layout, gap: 12px)
    ├── Button / Ghost / SM instance → text "Log in"
    └── Button / Primary / SM instance → text "Start Free Trial"
```

To use button instances:
1. Open the **Assets** panel (left sidebar, the book/components icon)
2. Find your Button component
3. Drag it onto the canvas inside the Actions frame
4. In the right panel, you'll see the variant properties — set Type and Size

Name: **Navbar** → Make component

---

## STEP 10: BUILD THE HERO SECTION

```
Hero Section (Vertical auto-layout, padding: 96px 0, gap: 24px)
Width: Fill
Alignment: Center

├── Badge Row (instance of Badge / Primary → text: "New: AI-Powered Learning")
│
├── Headline (Display/XL, text/primary, text-align: center)
│   "Transform How Your Students Learn"
│   Width: Fixed 768 (so it doesn't stretch full width)
│
├── Subtitle (Body/LG, text/secondary, text-align: center)
│   "The all-in-one platform..."
│   Width: Fixed 600
│
└── Button Row (Horizontal auto-layout, gap: 16px)
    ├── Button / Primary / LG → "Start Free Trial"
    └── Button / Secondary / LG → "Watch Demo"
```

Name: **Section / Hero** → Make component

---

## STEP 11: BUILD THE FOOTER

```
Footer (Vertical auto-layout, padding: 64px 0 32px 0, gap: 48px)
Width: Fill
Border-top: 1px, border/default

├── Footer Grid (Horizontal auto-layout, gap: 48px)
│   Width: max 1280, centered
│
│   ├── Brand Column (Vertical auto-layout, gap: 16px, Width: Fill, max 280)
│   │   ├── "LM EdTech" (Heading/H3, Bold)
│   │   └── Description (Body/SM, text/secondary)
│   │
│   ├── Product Column (Vertical auto-layout, gap: 16px)
│   │   ├── "PRODUCT" (Label/MD, SemiBold, uppercase, text/primary)
│   │   ├── "Features" (Body/SM, text/secondary)
│   │   ├── "Pricing" (Body/SM, text/secondary)
│   │   ├── "Integrations" (Body/SM, text/secondary)
│   │   └── "Changelog" (Body/SM, text/secondary)
│   │
│   ├── Resources Column (same structure)
│   │
│   └── Company Column (same structure)
│
├── Divider (Width: Fill, Height: 1px, border/default)
│
└── Bottom Row (Horizontal auto-layout, justify: space-between)
    └── "© 2026 LM EdTech. All rights reserved." (Body/SM, text/tertiary)
```

Name: **Footer** → Make component

---

## STEP 12: ASSEMBLE THE HOMEPAGE

1. Go to the **Pages** page (left panel)
2. Press **F** → create a frame → set width: **1440**, height: **Hug**
3. Apply auto-layout: **Shift+A** → Direction: Vertical → Gap: 0 → Padding: 0
4. Name it: **Homepage - Desktop**

Now drag components from the Assets panel in this order:

```
Homepage Frame (Vertical, Width: 1440, Hug height)
├── Navbar instance
├── Hero Section instance
├── Logo Bar (build inline or make a component)
├── Features Section (with 3x2 grid of Feature Cards)
├── Course Section (with 1x3 grid of Course Cards)
├── Testimonials Section
├── Pricing Section (with 3 Pricing Cards)
├── FAQ Section
├── CTA Section
└── Footer instance
```

For sections between components, create wrapper frames with:
- Vertical auto-layout
- Padding: 80px top/bottom, 0 left/right
- A nested container frame with max-width 1280px, centered

---

## STEP 13: USING YOUR VARIABLES ON ANY ELEMENT

This is the skill you'll use constantly:

### Apply a Color Variable
1. Select any element
2. In right panel, find **Fill** (or Stroke, or text color)
3. Click the colored square/swatch
4. In the color picker, find the **diamond icon** (⬥) — it's small, near the hex input
5. Click it → your variable list appears
6. Browse or search → click the variable name
7. Done — the color is now bound to that variable

### Apply a Spacing Variable
1. Select a frame with auto-layout
2. In the auto-layout section, hover over a padding or gap value
3. A small **diamond icon** appears
4. Click it → select your spacing variable
5. The spacing is now bound to that variable

### Apply a Radius Variable
1. Select any element
2. Find corner radius in the right panel
3. Hover → click diamond → select variable

### Apply a Text Style
1. Select any text
2. In the right panel, find the text properties area
3. Click the **4-dot grid icon** (≡≡ or ⊞)
4. Select from your saved styles (Display/XL, Body/MD, etc.)

---

## WHAT YOU HAVE WHEN DONE

```
Figma File: "Redesign LMS EdTech Startup Website"

Variables:
  Colors (40+ variables with semantic aliases)
  Spacing (13 values)
  Radius (7 values)

Text Styles:
  12 styles (Display, Heading, Body, Label)

Components:
  Button (Primary, Secondary, Ghost × SM, MD, LG)
  Form Field (Default, Error)
  Badge (Primary, Success, Warning, Error, Neutral)
  Avatar (XS, SM, MD, LG, XL)
  Card / Feature
  Card / Course
  Card / Pricing
  Navbar
  Section / Hero
  Footer

Pages:
  Homepage (assembled from components)
```

---

## NEXT: SHARE YOUR FIGMA URL WITH ME

Once you've created the file and started building, share the Figma URL with me.

1. Click **"Share"** (top-right of Figma)
2. Change access to **"Anyone with the link"** → **"Can view"**
3. Click **"Copy link"**
4. Paste it here

I can then inspect your file, take screenshots, and give you specific feedback on what to fix.
