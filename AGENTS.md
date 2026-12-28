# AGENTS.md

This file provides guidance to AI coding agents working in this repository. It is the single source: `CLAUDE.md` only imports it.

Single-page bilingual (English/Spanish) personal portfolio for Bryan De La Cruz Amar, deployed on Vercel at bryandelacruz.dev. Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4.

## Commands

```bash
npm run dev     # dev server on http://localhost:3000 (Spanish at /es)
npm run build   # production build; also the main type check
npm run lint    # ESLint 9 flat config (next core-web-vitals + typescript)
```

There is no test suite. Verify changes with `npm run build`, `npm run lint` and the dev server (`.claude/launch.json` defines the `portfolio` preview config). CI (`.github/workflows/ci.yml`) runs lint, `tsc --noEmit` and build on every PR and on pushes to `main`.

## Architecture

**Routing and locales.** The root layout lives in `app/[lang]/layout.tsx` (there is no `app/layout.tsx`); `generateStaticParams` prerenders `en` and `es`, and `page.tsx` sets `dynamicParams = false`. English is the default locale and is served from the root:
- `proxy.ts` (Next 16's replacement for `middleware.ts`) rewrites `/` → `/en` without changing the URL and 308-redirects `/en` → `/`. Its matcher is only `["/", "/en"]`.
- Always build locale links with `localePath()` / `localeUrl()` (`lib/i18n.ts`, `lib/site.ts`), never hardcode `/en`.
- Because the root layout is under `[lang]`, unmatched URLs are handled by `app/global-not-found.tsx` (enabled via `experimental.globalNotFound` in `next.config.ts`). It renders its own `<html>`, reads the locale from the first path segment, and redirects home after 5s (`components/not-found-redirect.tsx`, strings in `ui[lang].notFound`). Both root documents share fonts and the theme provider through `components/root-body.tsx`.

**Content vs. UI strings.**
- `lib/content.ts`: profile, experience, projects, skills, education. Every translatable field is `Localized` (`Record<Locale, string>`), so a missing translation is a type error. Edit content here, not in components.
- `lib/i18n.ts`: `ui` object with all interface strings per locale; `es` and `en` must keep the same shape.
- `app/[lang]/page.tsx` only composes `components/sections/*` (one file per section; the "01", "02"… index comes from their order in the `sections` array). Shared building blocks live in `components/ui/` (`Section`, `Tags`, `TextLink`, `Thumbnail`).
- The ProfilePage/Person JSON-LD is built in `lib/seo.ts` from `profile` and `experience` (current job = the one with `end: null`), so it updates with the content.

**Site URL / SEO.** `lib/site.ts` resolves `SITE_URL` once (`NEXT_PUBLIC_SITE_URL` → Vercel production domain → preview URL → localhost) and is the single source for `metadataBase`, canonical/hreflang alternates, Open Graph, `app/sitemap.ts` and `app/robots.ts`. `NEXT_PUBLIC_SITE_URL` is inlined at build time (see `.env.example`). `app/[lang]/opengraph-image.tsx` generates the OG image per locale using the hex palette in `lib/brand.ts`, a hand-kept mirror of the `.dark` tokens in `globals.css` (update both together).

**Projects and stack visuals.** Each project in `lib/content.ts` has an `image` (`/projects/<slug>.webp` in `public/`, 1200×750 screenshots of the live demo). `lib/tech.ts` is the tech registry keyed by the displayed label ("Next.js 16", "Tailwind CSS"…) → official Simple Icons SVG, or a lucide icon for tech without a brand. `stack`/`skills` are typed `TechName[]`, so a new tag must be added there first (type error otherwise). `components/tech-logo.tsx` renders it with the brand color per theme unless it would vanish on that background (then `currentColor`).

**Contact form.** `components/contact-form.tsx` (client, `useActionState`) → server action `app/[lang]/actions.ts` → Resend. Spam guard (`lib/contact-guard.ts`): honeypot, an HMAC-signed token fetched on mount (`getFormToken`) so the 3s minimum fill time is measured server-side, and an in-memory per-IP/global rate limit (per function instance, best effort), backed by a Vercel Firewall rule that rate-limits server-action POSTs (`next-action` header) to 10/min per IP. Note: fetching the token on page load is itself a server-action POST. Env: `RESEND_API_KEY` (without it the form shows an "unavailable" error and the mailto links remain), optional `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` / `CONTACT_FORM_SECRET` (defaults to the Resend key). Without a verified domain Resend only sends from `onboarding@resend.dev` to the account owner's address.

**CV request.** The CV PDFs live in `private/cv/` (one per locale), not in `public/`. `components/cv-request-modal.tsx` → `requestCv` in `app/[lang]/actions.ts` emails the PDF through Resend. It reuses the contact form's signed token and has its own honeypot and rate limits (per IP, per recipient, global). The sender is `CV_FROM_EMAIL`, then `CONTACT_FROM_EMAIL`, then `onboarding@resend.dev`; while it is a `@resend.dev` address, the request is only forwarded to the owner and no PDF is sent. `outputFileTracingIncludes` in `next.config.ts` bundles the PDFs with the function, so keep it in sync if the folder moves.

**Styling.** Tailwind v4 with tokens defined as CSS variables in `app/globals.css` ("navy consulting" palette: white/deep-navy light theme, navy dark theme, with a custom `--brand` electric-blue accent → `text-brand`/`bg-brand`). Light theme is the default via `next-themes` (`attribute="class"`, `enableSystem={false}`). Fonts: Geist and Geist Mono. Icons: `lucide-react`, plus brand icons in `components/icons.tsx`. Use `cn()` from `lib/utils.ts` for class merging.

## Conventions

- Code comments are written in Spanish; match that.
- Commits use Conventional Commits (`feat:`, `fix:`, `chore:`, `feat(seo):`), merged via PRs from `feat/*`, `fix/*`, `chore/*` branches.
- Portfolio copy should stay consistent with the user's CV, LinkedIn profile and banner messaging.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
