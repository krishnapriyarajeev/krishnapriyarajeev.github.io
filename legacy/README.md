# Krishnapriya Rajeev — Portfolio

A creative, single-page portfolio website for an AI Engineer. Built with plain
HTML, CSS, and vanilla JavaScript — **no build step, no framework, no backend.**

## Features

- Animated neural-network canvas in the hero (interactive, mouse-aware)
- Custom glowing cursor + scroll-progress bar
- Typewriter role rotator
- Scroll-reveal animations & animated stat counters
- Expandable experience timeline
- Fully responsive (mobile nav drawer included)
- Respects `prefers-reduced-motion`
- All content lives in one file: [`assets/js/data.js`](assets/js/data.js)

## Run locally

Any static file server works. The simplest options:

```bash
# Option 1 — npm (uses the `serve` package)
npm start            # then open http://localhost:5173

# Option 2 — Python (no install needed)
python3 -m http.server 5173    # then open http://localhost:5173
```

## Edit your content

Open [`assets/js/data.js`](assets/js/data.js) and edit the `skills`,
`experience`, `projects`, `mentoring`, and `certs` arrays. Everything on the page
is generated from that file — no HTML editing required for content changes.

The header text (name, links, email, phone) lives in `index.html`.

## Project structure

```
portfolio_website/
├── index.html              # markup + section shells
├── assets/
│   ├── css/styles.css      # design system + components
│   └── js/
│       ├── data.js         # ← all your content
│       └── main.js         # interactions & rendering
└── README.md
```

## Deploy

It's a static site, so it deploys anywhere:

- **GitHub Pages** — push to a repo, enable Pages on the `main` branch (root).
- **Netlify / Vercel** — drag the folder in, or connect the repo. No build command needed.
