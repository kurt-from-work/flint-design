# Design reference – Figma

**Figma file (Flint Marketing):**  
https://www.figma.com/design/vta9dBD5RbvVFgQd7TKc5U/Flint-Marketing?node-id=182-67&t=BUcjHoSghboBBrZm-1

The app can’t access this file from here (login required). Use one of the options below so the implementation can match the file.

---

## Option A: Export frames as images (fastest)

1. In Figma, open the file and go to the frame you want to match (e.g. node **182-67**).
2. Select the frame (or the whole page).
3. In the right panel, open the **Export** section.
4. Add export setting **PNG** (1x or 2x) and click **Export**.
5. Put the exported file(s) in this project:
   - `design-reference/` (create this folder if needed)
   - e.g. `design-reference/homepage-frame.png`
6. Tell me the path(s). I’ll use them to align layout, hierarchy, colors, and typography in the app.

---

## Option B: Share design tokens

If the file uses **variables** or you’re happy to copy from Inspect:

1. **Colors**  
   In Figma: select a fill → right panel → copy the hex (or note HSL).  
   List them in a file, e.g. `design-reference/tokens.txt`:
   - Primary (buttons, links)
   - Background (page, cards)
   - Text (heading, body, muted)
   - Any accent or semantic colors

2. **Typography**  
   Note font family and sizes for:
   - Page/section title
   - Card title
   - Body / secondary text

3. **Spacing**  
   Optional: note key spacing (e.g. section padding, card padding, gaps).

Paste that into `design-reference/tokens.txt` (or similar) and I’ll map it into `src/app/globals.css` and the Tailwind theme.

---

## Option C: Figma API (if you use tokens)

If you have a **Figma personal access token**:

1. In Figma: **Settings** → **Account** → **Personal access tokens** → Create token (with at least file content read).
2. In this project, create a file `.env.local` (and add it to `.gitignore` if it isn’t already):
   ```
   FIGMA_ACCESS_TOKEN=your-token-here
   ```
3. The file key from your link is: `vta9dBD5RbvVFgQd7TKc5U`  
   The node id is: `182-67`.

With that, we could add a small script that fetches the file (and optionally node 182-67) and extracts colors/typography into a JSON or CSS variables file for the app.

---

## What to export from node 182-67

For the **homepage** (or the frame that represents it), the most useful things to align are:

- **Hero / top section**: layout, headline style, primary CTA.
- **Action cards** (or equivalent): count, labels, hierarchy (primary vs secondary).
- **Colors**: background, card, primary, accent, text, muted.
- **Type**: font and sizes for headline, subhead, body, labels.
- **Spacing**: section padding, card padding, gaps between sections.

Once you’ve added exports or tokens under `design-reference/`, tell me what you added and I’ll update the app to match the Figma file.
