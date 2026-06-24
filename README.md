# imper[ai]tive

Marketing website for imper[ai]tive — an AI readiness, transformation, and modernization advisory firm.

## Tech stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling, with brand design tokens in `tailwind.config.ts`
- **Framer Motion** for animation (shared tokens in `src/lib/motion.ts`)
- **Sanity** for content management (schemas in `src/sanity/schemaTypes`)
- Hosted on **Vercel**

## Getting started locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app` — pages (homepage, journal, team, contact), using the Next.js App Router
- `src/components` — UI building blocks, organized by area (`ui`, `layout`, `home`, `journal`, `team`)
- `src/lib` — shared utilities: motion tokens, font loading, placeholder data (`teamData.ts`, `journalData.ts`)
- `src/sanity` — Sanity schema definitions (not yet wired to a live Sanity project — see below)
- `public/fonts/Aileron` — self-hosted Aileron font files (free for commercial use)
- `public/video` — hero background video (converted to web-optimized MP4/WebM + poster image)

## Fonts

Lora and Inter load from Google Fonts automatically. Aileron is self-hosted from `public/fonts/Aileron` as `.otf` files. For better performance, convert these to `.woff2`:

```bash
cd public/fonts/Aileron
pip install fonttools brotli
bash ../../../scripts/convert-to-woff2.sh
```

Then update `src/lib/fonts.ts` to point at the `.woff2` files instead of `.otf`.

## Content (placeholder data)

Team members and journal posts currently live as hardcoded placeholder data in `src/lib/teamData.ts` and `src/lib/journalData.ts`. Once a Sanity project is connected, these should be replaced with live GROQ queries — see `src/sanity/schemaTypes` for the corresponding content models.

## Deployment

This project deploys to Vercel, connected to this GitHub repo. Pushing to `main` triggers a production deploy automatically.
