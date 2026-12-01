# Krishnapriya Rajeev — Portfolio

A portfolio whose landing page is an interactive SVG rotary telephone. The dial is a
shortcut into the site; it is never a gate. Every destination is also an ordinary link,
every route is server-rendered, and the whole site works with JavaScript disabled.

Architecture rationale and the full MVP plan: [`docs/PLAN.md`](docs/PLAN.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # static export → out/
```

`out/` is a plain static site — deploy it to GitHub Pages, Netlify, Vercel, or any
static host. No server, no database, no runtime API calls.

## Verify

```bash
npm test         # unit tests: dial geometry, state machine, architecture diagrams
npm run typecheck
```

## Editing content

All content is typed data in `src/data/` — no components need touching.

| File | Holds |
|---|---|
| `profile.ts` | Name, role, links, email, education |
| `projects.ts` | The eleven case studies |
| `diagrams.ts` | One architecture diagram per case study, keyed by slug |
| `resumes.ts` | The two resume tracks shown on `/resume/` and `/resume/cv-ml/` |
| `experience.ts` | Role timeline |
| `engineering.ts` | Shipped systems, repos, talks |
| `skills.ts` | Skill groups |
| `dial.ts` | Which digit maps to which route |

## Structure

```
src/
├── app/                  routes (one folder per URL)
├── components/
│   ├── phone/            RotaryDial, Telephone, useDialMachine
│   ├── nav/              TopBar, PageHeader, SiteFooter
│   ├── diagrams/         inline-SVG architecture diagrams
│   └── resume/           the shared resume view
├── data/                 all content
└── lib/                 pure dial and diagram geometry (unit tested)
```

The dial is ~200 lines of SVG plus a 6-state reducer. There is no animation library,
no WebGL, and no state-management dependency — the only runtime dependencies are React
and Next.

## To do

- Regenerate the resume PDFs after you change `resumes.ts` (see below).
- Set the real domain in `src/app/layout.tsx` (`SITE`), `sitemap.ts`, and `robots.ts`.

## Resume PDFs

The two PDFs in `public/resume/` are printed from the resume pages, so they always
match the site. The print styles in `globals.css` fit each one on 1 A4 page.

```bash
npm run build
python3 -m http.server 4173 -d out --bind 127.0.0.1
```

Then, in a second terminal:

```bash
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/resume/krishnapriya-rajeev-resume-agentic-backend.pdf http://127.0.0.1:4173/resume/
```

```bash
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/resume/krishnapriya-rajeev-resume-cv-ml.pdf http://127.0.0.1:4173/resume/cv-ml/
```

## Measured

Lighthouse against a gzip-serving host:

| | Desktop | Mobile |
|---|---|---|
| Performance | 99 | 85 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

CLS is 0. axe-core reports zero WCAG 2.1 A/AA violations across all eight routes.

The previous vanilla-JS site is preserved untouched in `legacy/`.
