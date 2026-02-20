# Flint Homepage Redesign

A simplified redesign of the Flint K12 teacher homepage, built with **Next.js 15**, **Tailwind CSS**, and **shadcn/ui**-style components.

## Design changes

- **Fewer actions**: Reduced from 8 quick-action buttons to **3 primary actions**:
  - **Create content** — Worksheets, lesson plans, rubrics
  - **Grade & feedback** — Grade papers, report card comments
  - **Ask Sparky** — Anything else (email, ideas, help)
- **Single chat entry**: One persistent input bar at the bottom (no separate “Start a chat” vs “Create an activity” sections).
- **Recent chats**: Kept as a single card with “View all” link.
- **Component library**: Button, Card, Input, ScrollArea, Separator, Avatar built to match shadcn patterns (CVA, Radix primitives where used).
- **Flint styling**: Purple primary (`--primary`), light theme, rounded corners, clean typography (Inter).

## Figma reference

**Design file:** [Flint Marketing (node 182-67)](https://www.figma.com/design/vta9dBD5RbvVFgQd7TKc5U/Flint-Marketing?node-id=182-67&t=BUcjHoSghboBBrZm-1)

The app can’t open Figma from here (login required). To align the UI to the file:

1. **Export the key frame(s)** as PNG from Figma and put them in `design-reference/`.
2. Or **paste colors/type** into `design-reference/tokens.txt`.

See **[DESIGN-REFERENCE.md](./DESIGN-REFERENCE.md)** for step-by-step options (export images, share tokens, or use Figma API with a token).

## Run locally

```bash
cd flint-homepage-redesign
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add more shadcn components

From the project root:

```bash
npx shadcn@latest add <component-name>
```

Example: `npx shadcn@latest add dropdown-menu`

## Project structure

- `src/app/` — Next.js App Router (layout, page, globals.css)
- `src/components/ui/` — shadcn-style primitives (button, card, input, etc.)
- `src/components/app-sidebar.tsx` — App sidebar navigation
- `src/lib/utils.ts` — `cn()` for class merging
- `components.json` — shadcn CLI config
