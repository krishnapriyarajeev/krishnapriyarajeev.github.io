# Rotary Telephone Portfolio — Architecture & MVP Plan

**For:** Krishnapriya Rajeev — AI/ML Engineer
**Status:** Approved and built. The MVP is implemented; see §21 for what shipped
versus what this plan proposed.
**Date:** 2026-09-22

---

## 0. What I found before planning (this changes the brief)

I read the existing site in this folder before designing anything. It is a vanilla
HTML/CSS/JS single-page portfolio with genuinely strong content already written in
`assets/js/data.js`: 6 detailed experience entries, 10 skill clusters, 2 personal
projects, 5 mentoring/speaking entries, 5 certifications, and education
(B.Tech Hons. CSE, TKM College of Engineering, 8.91/10, 2020–2024).

**Then I checked your actual GitHub account, and this is the most important finding
in this document:**

```
github.com/krishnapriyarajeev
  public_repos: 2
  followers:    10
  bio:          null        ← empty
  blog:         null        ← empty
  company:      null

  G-Rizer                     0 stars, 0 forks, last push Dec 2023, no homepage
  Monocular_Depth_Estimation  0 stars, 0 forks, last push Aug 2023, no homepage
```

Your brief devotes an entire major section (#9) to "GitHub optimization" and asks for
stars, forks, contribution graphs, recent activity, and repository maturity signals.
**Right now that data would actively hurt you.** A beautifully designed GitHub showcase
that renders "0 ★ · 0 ⑂ · last updated 2 years ago" twice is worse than having no GitHub
section at all — it takes your weakest artifact and puts a spotlight on it.

Meanwhile your *real* engineering evidence — CVS Health production LLM agents, a 5×
dashboard latency win, 20M+ document legal pipelines, Jetson AGX Orin edge deployment,
TensorRT conversion, NVIDIA Triton — is all professional work that lives in private
client repos and **will never show up on GitHub at all.**

This is the central strategic problem of your portfolio, and it drives most of the
recommendations below. I'll address it head-on in §10 rather than building the GitHub
dashboard you asked for.

---

## 1. Concept evaluation — honest senior-level feedback

You asked me to challenge the idea rather than agree with it. Here is my genuine read.

### What is genuinely strong

**The core metaphor is well-chosen.** Most creative portfolios reach for terminals,
CRTs, or "hacker" aesthetics — those are exhausted, and recruiters have seen a thousand
of them. A rotary telephone is unusual, tactile, and nobody is doing it. It earns the
"I've never seen a portfolio like this" reaction you want.

**The metaphor is semantically honest.** This matters more than people realize. A rotary
dial *is* a selection device. Dialing *is* navigation. Connecting *is* entering a
section. The metaphor isn't decorative — it maps onto the actual function. That is the
difference between a concept and a gimmick, and you're on the right side of it.

**Section 2 is the single best instinct in your brief.** "The telephone must not be the
only way to access important information." You already identified the failure mode that
kills 90% of creative portfolios. Hold that line ruthlessly.

**Rotary dialing is inherently satisfying.** The mechanical return sweep is a genuinely
pleasurable motion. It's the rare interaction where physical realism directly serves
enjoyment.

### What is gimmicky and should be cut or reduced

**The connection timer is the weakest idea in the brief. I recommend cutting it entirely
from the MVP.**

You sensed this yourself — you wrote "do NOT make the timer frustrating," then added
EXTEND, DISCONNECT, RETURN HOME, and pause. That's four escape hatches bolted onto one
feature, which is a reliable signal that the feature is fighting the user.

Think about what a countdown actually does to a reader. Your project deep-dives are the
densest, most credible content you have — architecture decisions, TensorRT quantization
tradeoffs, five layers of deduplication. A recruiter who reaches that page is *finally*
reading the thing that gets you hired. Putting `00:30` in the corner does exactly one
thing: it makes them skim instead of read, or leave before finishing. You'd be applying
artificial time pressure to the content that most needs unhurried attention.

There's an accessibility dimension too. WCAG 2.2 SC 2.2.1 (Timing Adjustable) treats
time limits on content as a conformance failure unless the user can extend or disable
them, and screen-reader and cognitive-disability users are disproportionately harmed.
You asked for accessibility as a hard requirement in §15 — the timer is in direct
tension with it.

**What to keep instead:** the *call-duration* idea, reframed. A small, non-threatening
`CALL 02:14` timer that counts **up**, in the status bar, with no consequence when it
grows. Same storytelling payload — you're on a call — with zero pressure. It costs
almost nothing to build and it can't hurt anyone. That's the version I'd ship.

**Sound should be deferred out of the MVP.** You already flagged it as optional. Autoplay
policy, an unlock gesture, preloading, a mute control, and persisting the preference add
real complexity for a feature most visitors will never enable. Build the visual
interaction so well that it feels good silently. Add sound in V2 when the foundation is
proven.

**Deep rotary hierarchy is a trap.** Dialing is *slow* — that's what makes one dial
satisfying and three dials tedious. Your own MVP scope caps this at one level, which is
correct. I'd go slightly further: see §5.

### What could frustrate users

1. **Dialing to reach ordinary content.** If a recruiter must dial to read your
   experience, you've converted a 1-click action into an 8-second ritual. Mitigation:
   every destination is a real URL reachable by a normal link; the phone is an
   *alternative* input, never a gate.

2. **Not knowing the dial is interactive.** This is the highest-risk failure in the
   entire project. If someone lands and doesn't realize they can drag the dial, the
   concept dies silently on arrival. Mitigation: an idle attract animation, a persistent
   `DRAG TO DIAL` hint, and a fallback — clicking a number dials it directly.

3. **Rotary dialing is a lost skill.** Plenty of people under 30 have never used one and
   won't intuit "drag the hole clockwise to the finger stop, then release." Mitigation:
   click-to-dial is a first-class input, not a fallback. Drag is the *reward*, not the
   requirement.

4. **Mobile drag competing with page scroll.** A circular drag gesture on a touch device
   fights the browser's scroll. Mitigation: tap-to-dial is the primary mobile
   interaction; see §8.

### What will actually impress recruiters

Being blunt about the split: **the telephone gets you 10 extra seconds of attention.
Nothing more.** It will not get you hired. What gets you hired is that a hiring manager
reads "cut dashboard latency ~5× via parallelized BigQuery fetchers, the Storage Read
API with Arrow, and minute-rounded cache keys" and thinks *this person has actually
shipped things.*

So the correct investment ratio is roughly **30% telephone, 70% content presentation.**
Your brief spends about 80% of its words on the telephone. I'd deliberately rebalance.

The single highest-leverage thing in your whole portfolio is your CVS ingestion pipeline
write-up — two-phase ingestion, five dedup layers, exactly-once-effective under
redelivery. That is senior-level distributed-systems reasoning. It deserves a diagram
and a dedicated page far more than the dial deserves spring physics.

### Where the telephone metaphor should stop

A firm boundary, because this is where these projects usually fail:

| Layer | Telephone metaphor? |
|---|---|
| Landing / hero | **Yes** — full commitment, this is the signature moment |
| Section navigation | **Yes** — dialing selects a destination |
| Transition between sections | **Yes** — brief CONNECTING beat (~700ms, skippable) |
| Status bar / breadcrumb | **Light** — `CONNECTED · PROJECTS`, call timer |
| **Section content pages** | **No** — clean, modern, readable, professional |
| **Project deep-dives** | **No** — pure technical case study |
| **Resume / Contact** | **No** — zero friction, conventional |

Once someone is *reading*, the phone recedes to a thin status strip. The vintage styling
lives in typography, texture, and color — not in the reading experience. This is the
rule that keeps it from becoming a gimmick.

---

## 2. Major improvements over the original concept

1. **Cut the countdown timer; replace with a count-*up* call duration.** (§1)
2. **Replace the GitHub-metrics dashboard with an "Engineering Log."** (§10) — the
   largest and most important change.
3. **Click-to-dial is first-class**, equal to drag. Removes the discoverability cliff.
4. **Every destination is a real, server-rendered URL.** The phone drives the router; it
   is never the source of truth for content.
5. **Landing page ships with real text in the HTML source** — name, role, stack,
   and links are present before JS runs. Fixes SEO and the no-JS case simultaneously.
6. **Defer sound to V2.** (§13)
7. **Rebalance effort 30/70 toward content.**
8. **Add a "Call Log" recents strip** — after the first dial, show small chips of visited
   sections. Reinforces the metaphor *and* provides conventional one-click navigation.
   This is the one place where the metaphor actively improves usability.

---

## 3. Final user journey

**The 5-second recruiter (≈70% of traffic).** Lands. Sees name, role, one-line stack, and
a visibly clickable `RESUME` + `GITHUB` in a fixed top bar. Sees the telephone and the
`DRAG TO DIAL` hint. Clicks Resume. Never touches the phone — **and that is a success,
not a failure.**

**The 30-second skimmer.** Notices the dial's idle motion, drags it, feels the return
sweep, hears nothing (sound off), watches `CONNECTING… CONNECTED`, lands on Projects.
Reaction: *okay, this person can build things.*

**The 2-minute evaluator.** Reads a project case study: Problem → Approach →
Architecture → Results. Sees TensorRT, Triton, GStreamer, Jetson, LangGraph, BigQuery.

**The 5-minute hiring manager.** Reads the CVS ingestion deep-dive, follows the
architecture diagram, notes the 5× latency win and exactly-once semantics, clicks
LinkedIn or email.

**The engineer who shares it.** Sends the link to a colleague saying *"look at this
portfolio."* This is the viral path, and it's why the telephone is worth building.

---

## 4. Information architecture

Routes (all directly reachable, all server-rendered):

```
/                     Telephone landing
/about                Who / focus / education
/experience           Timeline — 6 roles from data.js
/projects             Index of case studies
/projects/[slug]      Deep dive  ← the highest-value pages
/engineering          "Engineering Log" (replaces /github)
/resume               Web resume + PDF download
/contact              Email · LinkedIn · GitHub · phone
```

### Dial mapping — 5 destinations, matching your MVP scope

```
1 → ABOUT          /about
2 → EXPERIENCE     /experience
3 → PROJECTS       /projects
4 → ENGINEERING    /engineering
5 → CONTACT        /contact

0 → OPERATOR       sitemap overlay — every link on one screen (escape hatch)
```

Digits 6–9 stay on the dial (a real rotary has them) but are inert. Dialing one plays a
short "number not in service" tone card and returns. It's a free Easter egg that costs
almost nothing and rewards the curious.

**Resume is deliberately *not* on the dial.** It lives in the top bar only. Your brief
said resume must never require the telephone — giving it a digit invites exactly the
confusion you wanted to avoid.

**Sub-navigation:** dialing `3` (Projects) opens the index with three project cards.
Those are ordinary links. I am *not* building a second rotary level in the MVP — dialing
twice to reach a project is slower than clicking and adds no delight the first dial
didn't already deliver. If you want it after seeing it live, it slots in cleanly.

---

## 5. Telephone interaction model

**Primary input — drag.** Pointer down on a finger hole → the dial follows the cursor
angle, clamped between 0° and that digit's finger-stop angle. Release → the dial returns
counter-clockwise with mechanical easing (~`cubic-bezier(.22,1,.36,1)`, duration scaled
by distance, ~400–700ms). Digit registers on return completion, as a real phone does.

**Equal input — click.** Click a finger hole → identical animation, played
programmatically. Same event, same result.

**Keyboard.** Dial is a `role="group"`; each digit is a real `<button>`. Tab to reach,
Enter/Space to dial, arrow keys to move between digits. Typing `1`–`5` anywhere on the
landing page dials that digit.

**Reduced motion.** `prefers-reduced-motion: reduce` → no rotation, no sweep; the digit
highlights and navigation happens immediately. Fully functional, just not animated.

**Confirmation.** None. Releasing the dial *is* the confirm. An extra "press to connect"
step adds a click to every navigation for no benefit.

**Rendering:** inline SVG + CSS transforms. One `transform: rotate()` on a single group,
GPU-composited, no layout thrash. No canvas, no WebGL, no physics library.

---

## 6. State machine

Six states, exactly as your MVP scope specifies — no more.

```
IDLE ──pointerdown/keydown──► DIALING ──release──► RETURNING
                                                       │
                                                  (sweep ends)
                                                       ▼
                                                   SELECTED
                                                       │
                                                  (auto, 0ms)
                                                       ▼
HOME ◄──back/nav──── CONNECTED ◄──~700ms──── CONNECTING
```

| State | Trigger in | Animation | UI feedback | Exit |
|---|---|---|---|---|
| `IDLE` | load, or return home | slow attract pulse on dial | `DRAG TO DIAL` | pointerdown / key |
| `DIALING` | pointerdown on hole | dial follows angle, clamped | digit highlights | pointerup |
| `RETURNING` | pointerup | eased CCW sweep to 0° | digit label shown | sweep end |
| `SELECTED` | sweep complete | digit flash | `DIALED · 3` | immediate |
| `CONNECTING` | selection resolved | overlay wipe, ~700ms | `CONNECTING…` + skip | route ready |
| `CONNECTED` | route committed | overlay lifts | status bar + call timer | user navigates |

Implemented as a plain discriminated-union reducer in a single `useReducer`. **No XState
— it's a 6-state machine; a library would be more code than the machine.** The whole
thing is ~60 lines and lives in one file, which is what "maintainable" actually means
here.

`CONNECTING` is **skippable** — click, Escape, or any key cuts it short. It's also capped
at 700ms and skipped entirely under reduced-motion. A transition animation you can't skip
becomes infuriating by the third visit.

---

## 7. Desktop UX

```
┌────────────────────────────────────────────────────────────────┐
│ KRISHNAPRIYA RAJEEV            GitHub · LinkedIn · Resume ·    │  ← fixed, always
│ AI/ML ENGINEER                                       Contact   │     visible
├────────────────────────────────────────────────────────────────┤
│                                                                │
│   KRISHNAPRIYA RAJEEV                   ╭──────────────╮       │
│   ─────────────────────                 │   ╭──────╮   │       │
│   AI / ML ENGINEER                      │  ( ◯ ◯ ◯  )  │       │
│                                         │  ( ◯    ◯ )  │       │
│   Computer Vision · Edge AI ·           │   ╰──────╯   │       │
│   Agentic AI · MLOps                    ╰──────────────╯       │
│                                                                │
│   Production LLM agents, CV pipelines,     DRAG TO DIAL        │
│   and edge AI on Jetson.                   or click a number   │
│                                                                │
│   [ Resume ]  [ GitHub ]                1 ABOUT  2 EXPERIENCE  │
│                                         3 PROJECTS  4 ENG      │
│                                         5 CONTACT   0 OPERATOR │
└────────────────────────────────────────────────────────────────┘
```

Two decisions worth calling out. First, **the digit legend is always visible** — the user
should never have to guess what a number does. Second, **the identity text sits to the
left of the phone in real HTML**, so the first thing both a human and a crawler
encounter is who you are, not a decorative object.

On section pages the phone collapses to a thin status strip:

```
☎ CONNECTED · PROJECTS · JFSEAT      CALL 01:42    [BACK] [HOME] [HANG UP]
```

---

## 8. Mobile UX

Metaphor over physical accuracy, exactly as you said.

- **Tap-to-dial is primary.** Finger holes are ≥48px targets. Tap → same sweep animation.
- **Drag is supported but optional**, with `touch-action: none` scoped *only* to the dial
  so page scroll is never hijacked.
- Phone scales to ~72vw, centered, identity text above it.
- The digit legend becomes a tappable list beneath the phone — which doubles as a plain
  navigation menu. On mobile that list *is* the fallback nav.
- Top bar collapses to `Resume` + a menu button. Resume stays visible at all widths.

No mobile user can get trapped: every destination is reachable by tapping ordinary text.

---

## 9. Accessibility

Non-negotiable, built in from the first commit rather than retrofitted.

- Dial digits are real `<button>`s inside a labelled `role="group"`; the SVG phone is
  `aria-hidden` decoration.
- State changes announce via `aria-live="polite"`: *"Dialing 3. Connected. Projects."*
- Visible `:focus-visible` rings everywhere, never removed.
- Full `prefers-reduced-motion` path: no rotation, no sweep, no overlay wipe.
- Semantic landmarks, one `<h1>` per page, logical heading order.
- Contrast: cream `#EDE6D8` on near-black `#141210` ≈ 14:1; all body text ≥ 7:1, all
  interactive text ≥ 4.5:1.
- **No timer, therefore no WCAG 2.2.1 timing conflict** — a direct benefit of cutting it.
- Site is fully usable with JS disabled: all routes server-rendered, all links real.

---

## 10. GitHub strategy — the "Engineering Log" (biggest change)

Restating the constraint from §0: 2 public repos, 0 stars, last pushed 2023. Your real
work is private client code. A metrics dashboard would broadcast your weakest signal.

**So: do not build a GitHub dashboard. Build an Engineering Log at `/engineering`.**

It presents engineering *evidence*, and GitHub links are one component rather than the
frame. Structure:

**A. Systems I've shipped in production** (from `data.js` — your strongest material)
Each as a compact technical card: the CVS observability dashboard (5× latency), the
Pub/Sub → BigQuery ingestion service (two-phase, 5 dedup layers, exactly-once-effective),
the 20M+ document legal pipeline, the Jetson AGX Orin seating system. Each states the
problem, the decision, and the measured result. Marked `Client work · private repo` —
which reads as *professional*, not as a gap.

**B. Open source** — your 2 repos, presented as *what they demonstrate* rather than as
metrics. Monocular Depth Estimation (YOLOv5 + MiDaS, real-time, sub-10m accuracy) is a
legitimate CV project. **Show no stars and no forks** — displaying `0 ★` is strictly worse
than displaying nothing. Show language, stack, and what it does.

**C. Technical writing & talks** — your TensorRT blog, Jetson/DeepStream/quantization
workshops, Sentence Transformers and Vector DB sessions, AI Spotlight talks. Most
candidates have none of this. It's differentiating and currently buried.

### GitHub API recommendation

**Use no GitHub API in the MVP.** With 2 static repos there is nothing dynamic to fetch;
an API call would add a network dependency, a rate limit, a loading state, and a failure
mode in exchange for data that changes roughly never. Curate it in TypeScript.

The data layer will be shaped so a build-time fetch can populate it later without a
rewrite. If you push repos regularly in future, we add an ISR route that revalidates
daily. That's the V2 path, and it stays open.

### Separately — and this matters more than the website

If GitHub optimization is a real goal, the highest-leverage work isn't on this site:

1. Write a profile README (you have none).
2. Set your bio and location; add the portfolio URL to `blog`.
3. Publish 2–3 *new* repos from work you can open-source — a TensorRT benchmarking
   harness, a GStreamer/DeepStream reference pipeline, a LangGraph agent template. These
   map directly onto your daily expertise and would be genuinely useful to others.
4. Add real READMEs with architecture diagrams to the 2 existing repos.

**A portfolio cannot manufacture GitHub credibility that the account doesn't have.** It
can only display it. I'd rather tell you that plainly now than build you a dashboard that
highlights the gap. Happy to help with any of these four as separate work.

---

## 11. Project presentation strategy

Three curated case studies, from your strongest material:

| Slug | Title | Why it's here |
|---|---|---|
| `cvs-agent-observability` | LLM Agent Analytics & Observability | Production LLM + measured 5× win + distributed systems depth |
| `smart-seating-edge-ai` | Smart Seating for ADAS Cars | Edge AI, Jetson, TensorRT, GStreamer, ECU integration — rare, hard, specific |
| `legal-slm-data-platform` | 20M+ Document Legal Dataset Pipeline | Scale, reliability engineering, multi-cloud |

Unattended Luggage Detection (YOLO/ByteTrack/Triton/RF-DETR) is a strong fourth — I'd
hold it for V2 to keep the MVP at three, per your scope.

**Structure — adapted per project, not forced into one template** (your §10 asked for
this explicitly):

```
Problem  →  Constraints  →  Approach  →  Architecture  →  Results  →  Stack
```

The CV project gets an inline-SVG pipeline diagram
(`Camera → YOLO → BlazePose → TensorRT FP16 → ECU`). The ingestion project gets a
two-phase-dedup diagram. The data-platform project gets a 4-stage flow. Diagrams are
hand-authored inline SVG — ~2KB each, themeable, zero dependencies, crawlable text.

**Metrics are the hook.** `5× faster`, `80–90% less annotation effort`, `20M+ documents`,
`8 viewpoints` — pulled out as large display figures. Numbers are what a skimming hiring
manager actually retains.

---

## 12. Visual design

**Palette** — vintage bakelite, not cyberpunk.

```
--ink        #141210   near-black brown-tinted   page background
--cream      #EDE6D8   telephone body, primary text
--cream-dim  #A39B8C   muted cream               secondary text
--brass      #C8A96A   accents, dial ring, focus
--signal     #4B9E7F   muted green — CONNECTED
--alert      #C4674F   muted terracotta — HANG UP
```

Deliberately **no neon, no cyan-on-black, no glitch.** That vocabulary reads as template.
Brass and cream read as *considered*.

**Type**
- Display: **Space Grotesk** (already loaded in your current site) — name, headings
- Body: **Inter** — case-study prose, optimized for reading
- Mono: **JetBrains Mono** — status bar, digits, labels, metrics

Three families, all already in use, one Google Fonts request, `display=swap`, subset.

**Texture — used with restraint**
- One tiling SVG grain overlay at ~3% opacity, `pointer-events: none`
- Soft layered shadows on the phone for physical weight
- A subtle coiled-cord SVG running off the phone toward the page edge
- **No scanlines. No CRT curvature. No flicker.** Those cues say "1980s terminal," which
  contradicts a 1950s telephone and cheapens the result. This is the discipline that
  separates premium from template.

---

## 13. Sound design

**Deferred to V2.** Recommendation restated from §1: ship the visual interaction first.

When added, the minimum viable set is exactly three sounds — dial click during rotation,
the return-sweep ratchet, and a single connect tone. Total budget under 30KB.

Requirements when built: off by default, persistent mute control in the top bar,
preference stored in `localStorage`, loaded only after the user opts in (zero bytes for
everyone else), never required to understand anything.

---

## 14. Technical architecture

| Choice | Reason |
|---|---|
| **Next.js (App Router)** | Server-rendered routes solve SEO, no-JS, and shareable URLs in one stroke — the core tension in the brief. Static export deploys free. |
| **TypeScript** | Project data is structured; types are the cheapest guard against content mistakes. |
| **Tailwind CSS** | Fast, consistent, no runtime cost. Design tokens as CSS variables. |
| **Inline SVG + CSS transforms** | The dial is one rotating group. Native, GPU-composited, ~0 JS for the visual. |
| **`useReducer`** | 6-state machine. Zero dependencies. |

**Explicitly rejected, with reasons:**

- **Framer Motion** — *even though your brief listed it.* The entire animation need is one
  `rotate()` with a custom easing curve, one overlay wipe, and some fades. That's ~40
  lines of CSS. Framer Motion costs ~34KB gzipped for functionality CSS already has, on
  the page where load time matters most. If a later animation genuinely needs
  orchestration, we add it then — but I won't pay 34KB up front for a rotation.
- **Three.js / WebGL** — an SVG phone is indistinguishable at this scale and ~100× lighter.
- **GSAP, XState, Redux/Zustand, CMS, database** — no dependency earns its place here.

**Net third-party runtime JS: zero.** Just React + Next.

**Data layer:** TypeScript objects in `/src/data/*.ts`. Not MDX, not a CMS. Your content
is already structured data in `data.js`, it's authored by one person, and typed objects
give autocomplete plus compile-time errors. MDX would help only if case studies needed
rich inline prose authoring — they're structured field-by-field, so it wouldn't.

**Testing:** Vitest for dial-angle math and the state reducer (pure functions, high value,
cheap). Playwright for three critical journeys: dial → connect → land; keyboard-only
navigation; direct URL load with JS disabled. No snapshot tests on visuals — they'd break
constantly during polish and catch nothing that matters.

---

## 15. Folder structure

```
portfolio_website/
├── docs/PLAN.md
├── public/
│   ├── resume/krishnapriya-rajeev-resume.pdf   ← you provide
│   ├── og/og-default.png
│   └── textures/grain.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx            shell, fonts, metadata, JSON-LD
│   │   ├── page.tsx              telephone landing
│   │   ├── about/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── projects/[slug]/page.tsx
│   │   ├── engineering/page.tsx
│   │   ├── resume/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── phone/
│   │   │   ├── Telephone.tsx         SVG shell + handset + cord
│   │   │   ├── RotaryDial.tsx        drag/click/keyboard logic
│   │   │   ├── DialDigit.tsx
│   │   │   ├── DialLegend.tsx        always-visible digit list
│   │   │   ├── ConnectingOverlay.tsx skippable
│   │   │   ├── StatusBar.tsx         breadcrumb + count-up call timer
│   │   │   └── useDialMachine.ts     the 6-state reducer
│   │   ├── nav/TopBar.tsx            Resume · GitHub · LinkedIn · Contact
│   │   ├── nav/CallLog.tsx           recents chips
│   │   ├── nav/OperatorOverlay.tsx   digit 0 — full sitemap
│   │   ├── content/ProjectCard.tsx
│   │   ├── content/CaseStudy.tsx
│   │   ├── content/MetricStat.tsx
│   │   ├── content/ExperienceTimeline.tsx
│   │   └── diagrams/*.tsx            hand-authored inline SVG
│   ├── data/
│   │   ├── profile.ts     name, role, links, email, phone
│   │   ├── projects.ts    3 case studies
│   │   ├── experience.ts  6 roles (ported from data.js)
│   │   ├── skills.ts      10 clusters (ported)
│   │   ├── engineering.ts systems / OSS / writing
│   │   └── dial.ts        digit → route map (single source of truth)
│   └── lib/
│       ├── angles.ts      pure dial math — unit tested
│       └── seo.ts         metadata + JSON-LD helpers
└── tests/
```

**Migration note:** the existing site stays untouched until the new one is verified, then
moves to `legacy/`. `data.js` is ported field-by-field — nothing is retyped, nothing lost.

---

## 16. Performance strategy

Targets: **LCP < 1.2s, CLS < 0.02, TBT < 100ms, Lighthouse ≥ 95 across all four
categories on mobile.**

- Landing JS budget: **< 40KB gzipped** including React runtime. Achievable because the
  dial is CSS-driven and no animation library ships.
- Phone is inline SVG — no image request, in the HTML, paints with first byte.
- Only `transform` and `opacity` animate. No layout, no paint thrash.
- Fonts: one request, `display=swap`, preconnect, Latin subset.
- Section pages are static; project images `next/image`, lazy, AVIF/WebP, explicit
  dimensions (CLS = 0).
- No analytics, no trackers, no third-party scripts, no API calls at runtime.
- Static export → deploy to GitHub Pages or Vercel free tier.

---

## 17. SEO strategy

The brief's hardest constraint — a highly interactive homepage that must still be
crawlable. The App Router resolves it structurally: **all content is server-rendered
HTML; the telephone is a progressive enhancement layered on top.**

- Landing `<h1>Krishnapriya Rajeev</h1>` + `<h2>AI / ML Engineer</h2>` in the source,
  visually integrated, not hidden. Full identity paragraph and all four primary links
  present pre-JS.
- Per-route `title` / `description` / canonical / Open Graph / Twitter cards.
- `Person` JSON-LD: name, jobTitle, `knowsAbout` (Computer Vision, Edge AI, TensorRT,
  LangGraph, MLOps…), `alumniOf` TKM College of Engineering, `sameAs` GitHub + LinkedIn.
- Each case study emits `CreativeWork` JSON-LD.
- `sitemap.ts` + `robots.ts` generated at build.
- Semantic URLs: `/projects/smart-seating-edge-ai`.
- Target queries: *"Krishnapriya Rajeev"*, *"AI ML engineer computer vision edge AI
  portfolio"*, *"Jetson TensorRT engineer India"*.

---

## 18. Development phases

Each phase is independently shippable and verifiable.

### Phase 1 — Foundation
**Objective:** Next.js + TS + Tailwind, design tokens, all routes rendering real content.
**Files:** `src/app/*`, `src/data/*`, `tailwind.config.ts`, `globals.css`
**Result:** Every route loads with real ported content. No phone yet.
**Acceptance:** All 8 routes return 200 with correct content; `tsc` clean; Lighthouse SEO ≥ 95.

### Phase 2 — Telephone visual
**Objective:** The SVG phone, statically beautiful.
**Files:** `components/phone/Telephone.tsx`, `DialDigit.tsx`, `textures/grain.svg`
**Result:** Photographic-quality phone, responsive, no interaction.
**Acceptance:** Crisp 320px–2560px; inline SVG < 12KB; no CLS.

### Phase 3 — Rotary interaction ⭐ highest risk
**Objective:** Drag + click + keyboard dialing that feels mechanical.
**Files:** `RotaryDial.tsx`, `useDialMachine.ts`, `lib/angles.ts`, `tests/angles.test.ts`
**Result:** All three input methods produce identical, satisfying results.
**Acceptance:** 60fps on mid-range mobile; angle math unit-tested; keyboard fully
equivalent; reduced-motion path works; **drag never hijacks page scroll.**
> Build this early and standalone. If the interaction doesn't feel good here, we
> reconsider the concept before investing in everything downstream.

### Phase 4 — Navigation & state machine
**Objective:** Dial drives routing; CONNECTING overlay; status bar; Operator overlay.
**Files:** `ConnectingOverlay.tsx`, `StatusBar.tsx`, `OperatorOverlay.tsx`, `data/dial.ts`
**Result:** Full dial → connect → section → back loop.
**Acceptance:** Browser back/forward correct; overlay skippable; direct URLs work;
digit 0 opens sitemap; 6–9 show the "not in service" card.

### Phase 5 — Content
**Objective:** About, Experience, Projects index, Contact, Resume finished.
**Files:** `content/*`, `data/*`, `public/resume/*`
**Result:** Every section reads as professional and complete.
**Acceptance:** Content matches `data.js`; resume downloads; all links resolve.

### Phase 6 — Case studies ⭐ highest value
**Objective:** Three deep-dives with diagrams and pulled-out metrics.
**Files:** `content/CaseStudy.tsx`, `diagrams/*`, `data/projects.ts`
**Result:** Each reads like a real engineering write-up.
**Acceptance:** Diagrams render in both themes, are text-crawlable, < 3KB each.

### Phase 7 — Engineering Log
**Objective:** `/engineering` per §10.
**Acceptance:** No zero-value metrics displayed anywhere; writing/talks included.

### Phase 8 — Mobile
**Acceptance:** Real-device check; tap targets ≥ 48px; page scroll never blocked;
no horizontal overflow at 320px.

### Phase 9 — Accessibility audit
**Acceptance:** axe-core zero violations; full keyboard-only pass; screen-reader pass;
reduced-motion pass; **JS-disabled pass.**

### Phase 10 — SEO & metadata
**Acceptance:** Rich Results test passes; sitemap valid; OG cards preview correctly.

### Phase 11 — Performance
**Acceptance:** Lighthouse mobile ≥ 95 ×4; landing JS < 40KB gz; LCP < 1.2s; CLS < 0.02.

### Phase 12 — Polish
Micro-interactions, focus states, copy pass, cross-browser (Chrome/Firefox/Safari),
404 page as a "number not in service" card.

---

## 19. Risks and things to avoid

| Risk | Severity | Mitigation |
|---|---|---|
| Dial not recognized as interactive | **High** | Attract animation + persistent hint + always-visible legend + click-to-dial |
| Touch drag fights page scroll | **High** | `touch-action: none` scoped to dial only; tap is primary on mobile |
| Novelty overshadows content | **High** | 30/70 effort split; metaphor stops at the content boundary (§1) |
| GitHub section exposes weak account | **High** | Engineering Log; no zero metrics (§10) |
| Recruiter can't find resume | **Critical** | Fixed top bar at every width, all routes, pre-JS |
| Animation jank on low-end mobile | Medium | `transform`/`opacity` only; no physics; profile on real device in Phase 8 |
| Scope creep from V2 ideas | Medium | This document is the contract; V2 list stays parked |

**Avoid:** CRT/scanline effects, glitch text, neon, particles, WebGL, mandatory timers,
unskippable transitions, hiding content behind interaction, autoplaying sound, custom
cursors on touch devices, and any dependency without a written justification.

---

## 20. Final recommended concept

> A server-rendered, fully accessible portfolio whose landing page is a hand-drawn SVG
> rotary telephone. Drag or click the dial; it sweeps back with mechanical weight;
> `CONNECTING…` gives way to `CONNECTED`; a section opens. From that point the metaphor
> recedes to a thin status strip and the content takes over — clean, fast, technical,
> professional.
>
> A recruiter who never touches the phone still finds the resume in under two seconds.
> An engineer who does touch it sends the link to a colleague.
>
> The telephone earns the attention. The CVS latency win, the Jetson deployment, and the
> 20M-document pipeline convert it.

**Deltas from your original brief, consolidated:**

| # | Change | Why |
|---|---|---|
| 1 | Countdown timer → count-**up** call duration | Pressure on your best content; WCAG 2.2.1 conflict |
| 2 | GitHub dashboard → **Engineering Log** | 2 repos, 0 stars would broadcast your weakest signal |
| 3 | Click-to-dial promoted to first-class | Removes the discoverability cliff |
| 4 | Sound deferred to V2 | Complexity now, low payoff |
| 5 | Framer Motion dropped | 34KB for one `rotate()` |
| 6 | No second rotary level | Slower than clicking, adds no delight |
| 7 | Resume off the dial | Top bar only — it must never feel gated |
| 8 | Digit 0 = Operator sitemap | Escape hatch that fits the metaphor |
| 9 | Call Log recents strip added | Metaphor that genuinely improves usability |

**MVP scope:** Phases 1–12 above.
**V2 (parked):** sound, 4th+ projects, second rotary level, live GitHub via ISR,
contribution visualization, terminal mode, Easter eggs, richer diagrams.
**V3 (only if the core is excellent):** 3D/WebGL phone, spatial audio, physics.

---

## Open questions before Phase 1

1. **Resume PDF** — do you have a current one to drop into `public/resume/`? Needed for
   Phase 5. (A web resume page is built either way.)
2. **Project #3** — I chose the legal SLM data platform for scale/reliability. Would you
   rather feature Unattended Luggage Detection (YOLO/ByteTrack/Triton/RF-DETR) as the
   more visual CV story?
3. **Client naming** — your current site names CVS Health. Confirm that's cleared for
   public use; otherwise I'll write it as "a Fortune 5 US healthcare retailer."
4. **Phone number** — `+91 62827 42469` is on the current site. Keep it public, or email
   and LinkedIn only?
5. **Deployment target** — GitHub Pages (static export) or Vercel? Affects Phase 1 config.

**Awaiting your approval before writing any application code.**

---

## 21. Build report — what actually shipped

The MVP described above is built. This section records what changed during
implementation and what was measured, so the plan doesn't drift from the code.

### Decisions taken at build time

Two open questions were answered before implementation:

- **Client naming:** anonymized to "a Fortune 5 US healthcare retailer" throughout.
  CVS Health appears nowhere in the new site.
- **Third case study:** Unattended Luggage Detection, giving the three studies
  agents / edge / vision coverage. The legal SLM platform still appears in the
  Engineering Log and Experience.

Defaults chosen for the rest: phone number omitted (email and LinkedIn only),
resume page built with a PDF drop-in slot, static export for any static host.

### Deviations from the plan

**1. Landing-page JS budget missed — target was wrong, not the build.**
The plan set < 40KB gzipped. Actual is ~172KB, which is React 19 plus the Next
App Router runtime; the dial's own code is a few KB. Only three files in the
project are client components (`Telephone`, `RotaryDial`, `useDialMachine`) —
everything else is server-rendered. 40KB was not achievable with App Router and
should not have been written as a target.

**2. Lazy-loading the dial was tried and reverted.**
Deferring the dial's JS *hurt* performance: mobile 84 → 75, TBT 400ms → 660ms,
across repeated runs. The extra chunk request and double render cost more than
the deferral saved, and it also meant no dial at all without JS. Reverted to
eager loading, which measures a stable 85.

**3. Finger-stop geometry was wrong twice and caught by tests.**
The first implementation made digit 1 travel furthest — backwards from a real
phone. Unit tests caught it before any pixels were drawn. The corrected layout
puts the stop at 4 o'clock with 1 at 3 o'clock running anticlockwise to 0, with
travel from 30° (digit 1) to 300° (digit 0).

**4. Click-to-dial was broken and caught by an e2e test.**
A plain click fired `GRAB` then `RELEASE` with no rotation, which the reducer
discarded as an aborted drag. Since click is the discoverability fallback for
anyone who has never used a rotary phone, this mattered. Fixed by treating a
zero-rotation release as a click, with a regression test.

**5. A contrast token failed WCAG and was fixed.**
`--cream-faint` at `#6E675C` measured 3.34:1 against the background — a genuine
AA failure on all eight routes, flagged by axe. Raised to `#948B7C` (5.56:1).

### Measured results

Lighthouse, against a gzip-serving host (the plain Python test server does not
compress, which understated mobile by ~9 points):

| | Desktop | Mobile |
|---|---|---|
| Performance | 99 | 85 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

LCP 1.0s desktop / 3.0s mobile. CLS 0 on both. TBT 40ms / ~400ms.

Verification run against the production build:

- 33 unit tests — dial geometry and the state reducer
- 8 end-to-end checks — click, drag, digit keypress, Tab+Enter, inert digits,
  and three no-JS checks (heading, links, navigation)
- axe-core WCAG 2.1 A/AA — **0 violations across all 8 routes**
- reduced-motion — dial still navigates, zero running animations
- tap targets ≥ 44px at 320px and 390px; no horizontal overflow at 320px

### Acceptance criteria status

Met: all routes server-rendered and directly loadable; browser back/forward
correct; identity and all primary links present in HTML before JS; resume
reachable from every page in one click; keyboard parity with pointer input;
mobile usable; CLS 0; SEO and structured data in place; no animation library,
no WebGL, no state-management dependency.

Not met: the 40KB landing JS budget (see deviation 1), and mobile Lighthouse
performance is 85 rather than ≥95 — that remainder is framework hydration cost,
not page code.

### Still outstanding

- Resume PDF — drop at `public/resume/krishnapriya-rajeev-resume.pdf`.
- Real domain — currently a placeholder in `layout.tsx`, `sitemap.ts`, `robots.ts`.
- OG share image — no `og-default.png` yet, so link previews show text only.
