# Flint Design — Project Rules

## Git Workflow

- **Use `main` as the sole branch.** All work happens on `main` — do not create or use other branches.
- **Remote:** https://github.com/FlintK12/flint-design (FlintK12 org, not personal accounts)

## Monorepo Structure

This repo contains two projects:

- **`flint-component-library/`** — Design system & component library built with Next.js, Tailwind CSS v4, and shadcn/ui. Deployed to GitHub Pages at https://flintk12.github.io/flint-design/
- **`flint-redesign-vercel/`** — Flint app redesign prototype built with Next.js and shadcn/ui. Will be deployed to Vercel.

## Key Conventions

- **Fonts:** GT Super Display (display), Inter (body), JetBrains Mono (mono)
- **Design tokens:** 3-layer system — Global (`:root` CSS vars), Semantic (`.dark` overrides), Tailwind mappings (`@theme inline`)
- **Static export:** Component library uses `output: "export"` — no server-side features (no `redirect()`, no API routes)
- **Client-side redirects:** Legacy routes use `"use client"` + `useEffect` + `router.replace()` since static export can't do server redirects
