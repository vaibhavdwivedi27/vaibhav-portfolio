# Vaibhav Dwivedi — personal site

A minimal, text-first personal site. Next.js 16 (App Router), TypeScript, Tailwind CSS v4, MDX. No database.

## Quick start
```bash
npm install
npm run dev                 # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (drafts are visible) |
| `npm run build && npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Playwright smoke + accessibility tests (run `npm run build` first) |

First time running tests: `npx playwright install chromium`.

> **Do not run `npm run build` while `npm run dev` is running.** They share the `.next` folder and corrupt each other. Stop dev first.

## Routes
`/` · `/about` · `/projects` · `/projects/[slug]` · `/projects/[slug]/demo` (placeholder "coming soon") · `/blogs` · `/blogs/[slug]` · `/blogs/rss.xml` · `/now` · `/contact` · `/api/contact` · `/sitemap.xml` · `/robots.txt` · generated Open Graph / Twitter images.

`/resume` has no page. It redirects to the PDF.

## Editing content
All copy lives in `content/`. No component changes are needed for normal edits.

| What | Where |
|---|---|
| Name, email, social URLs, nav, resume path, GitHub repos | `content/site.ts` |
| Home Experience block | `content/experience.ts` |
| About text, tech list, interests (shared by Home, About, `/now`) | `content/about/index.ts` |
| `/now` page and its home summary | `content/now/index.ts` (bump `nowUpdated`) |
| Projects | `content/projects/index.ts` |
| Blog posts | `content/blog/*.mdx` |
| Resume | `public/resume/vaibhav-dwivedi-resume.pdf` (replace the file) |
| Photo (hero, favicon, share cards) | `public/images/avatar.jpg` |

**Projects:** a section whose text is `"To be written."` is hidden on the detail page. `demo` can be an internal path or a full URL; the current one points at the "coming soon" page.

**Blog posts:** create `content/blog/<slug>.mdx`:
```mdx
---
title: My post
description: One line.
date: 2026-12-30
draft: false
---
## Heading
Body, `inline code`, tables, fenced code blocks.
```
- `draft: true` shows the post in dev only, never in production.
- With no published posts, `/blogs` shows "Coming soon" with the topics in `lib/mdx/posts.ts` (`plannedTopics`), is `noindex`, and stays out of the sitemap.
- The Blogs nav link, RSS link and sitemap entry follow the posts automatically. Search appears at 6 or more posts.
- The build fails on a post with a missing title or invalid date.

## Environment (see `.env.example`)
| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, RSS, share cards. Required in production (on Vercel it falls back to the project's production domain) |
| `RESEND_API_KEY`, `CONTACT_FROM` | Contact form delivery (`CONTACT_TO` optional; defaults to the email in `content/site.ts`) |
| `GITHUB_TOKEN` | Optional. Raises the GitHub API rate limit for repo cards |

Without the Resend variables the form still renders and shows "Form not configured. Please email directly." Never commit `.env.local`.

## Deploying (Vercel)
1. Import the repo, framework preset Next.js.
2. Add the environment variables above in Project Settings.
3. Deploy, then send yourself a test message through `/contact`.

## How it's built
- **Server components by default.** Client components only where needed: nav, theme toggle, blog search, contact form, copy-email.
- **Theme:** CSS variables in `app/globals.css`, switched with `data-theme` on `<html>`. A tiny inline script in `app/layout.tsx` applies the saved or system theme before paint.
- **Security headers** are set in `next.config.ts`. The Content-Security-Policy applies in production only.
- **GitHub repo cards** on `/projects` appear when `githubRepos` in `content/site.ts` is non-empty. Responses are cached for an hour, time out after 4 seconds, and never break the page.
- **Contact API** (`app/api/contact/route.ts`): validation, a honeypot field, and an in-memory rate limit. The rate limit resets per serverless instance; add a KV store or Turnstile if spam appears.

## Tests
`tests/smoke.spec.ts` runs against a production build on port 3100: every route at 375px and 1280px, no console errors, no horizontal scroll, axe accessibility (light and dark), security headers, the mobile menu, the `/resume` redirect and the hero Resume link.

## Notes
- Next.js 16 differs from older versions. Read `node_modules/next/dist/docs/` before upgrading or changing routing conventions.
- `/resume` is redirected in `next.config.ts` with a hardcoded path. Keep it in sync with `resumePdf` in `content/site.ts`.
- The resume PDF contains a personal phone number and is publicly downloadable.
