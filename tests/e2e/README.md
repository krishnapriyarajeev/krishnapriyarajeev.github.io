# End-to-end checks

These were run against the production build during development using Playwright
and axe-core. To re-run them, serve `out/` and point a Playwright script at it.

Covered, all passing as of the MVP build:

- click a dial digit → routes to that section
- typing a digit key → routes
- Tab to a digit + Enter → routes
- drag a digit to the finger stop → routes
- digits 6–9 are inert (no navigation)
- JavaScript disabled: h1, links and navigation all work
- reduced-motion: dial still navigates, zero running animations
- dial tap targets ≥ 44px at 320px and 390px viewports
- no horizontal overflow at 320px
- axe-core WCAG 2.1 A/AA: 0 violations across all 8 routes
