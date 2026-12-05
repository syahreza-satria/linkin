# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # next dev (http://localhost:3000)
npm run build   # production build (also type-checks)
npm start       # serve the production build
npm run lint    # eslint (flat config in eslint.config.mjs)
```

There is no test suite configured.

## Architecture

A single-page "link-in-bio" site (Linktree-style) built with Next.js 16 App Router, React 19, TypeScript (strict), and Tailwind CSS v4 (via `@tailwindcss/postcss`, no tailwind config file). Deployed on Vercel (`@vercel/analytics` is mounted in the layout). The path alias `@/*` maps to the repo root.

### Content lives in one file
All profile info, social icons, and link cards are data in [app/src/data.ts](app/src/data.ts) (`profile`, `social`, `links`). To add/reorder/remove a link, edit that file only. Each entry takes a `react-icons`/`lucide-react` component as `icon`; `links` entries accept `isHighlighted` for the featured Open Graph preview card style (resolved via `/api/og`) and an optional `previewImage` path/URL to override it. Link order in the array is render order.

### Page composition
- [app/page.tsx](app/page.tsx) is a client component (`"use client"`) that owns the shared `motion` variants (`cardVariants`, `listVariants`, `itemVariants`) and passes them as props into `ProfileCard` and `LinksList`, which pass them down to `LinkCard`. Animation staggering is coordinated across these files, so change variants in `page.tsx`.
- All UI components live under `app/components/` (ProfileCard, LinksList, LinkCard, ShareButton, Social, Footer).

### SEO / metadata (hardcoded, separate from data.ts)
[app/layout.tsx](app/layout.tsx) hardcodes the site URL (`https://link.syahreza-satria.ai.id`), OpenGraph/Twitter metadata, and the JSON-LD `ProfilePage`/`Person` schema, including its own `sameAs` social URL list. [app/sitemap.ts](app/sitemap.ts) and [app/robots.ts](app/robots.ts) also hardcode the base URL. These do **not** derive from `data.ts`, so when changing name, role, avatar, or social URLs, update `layout.tsx` too. The avatar is referenced as `/avatar.webp?v=1` (bump the `v` query to bust caches after replacing `public/avatar.webp`; it appears in `data.ts` and `layout.tsx`).

## Notes
- README.md is in English and describes features and setup; the site language is Indonesian (`<html lang="id">`).
