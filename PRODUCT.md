# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite 6 + React 18 + TypeScript (strict) + Tailwind CSS v4 (CSS-first) + shadcn/ui
(base: radix) + framer-motion + react-router v7. Package manager: npm.

## Users

1. **Academic recruiters, hiring committees, grad-school reviewers.** Situation:
   scanning many candidate sites quickly. Job: decide within seconds whether the
   research and the engineering are both real.
2. **Fellow researchers and potential collaborators.** Situation: evaluating
   methods before reaching out. Job: find the pipelines, data scale, and honest
   project status.
3. **Educators and students.** Situation: looking for usable teaching artefacts.
   Job: play with the simulations and understand the misconception they target.

## Product Purpose

A single-owner personal portfolio for **Muhamad Farrel Dava Fauzan** — Physics
Education Researcher, EdTech Developer, AI-for-Education practitioner (Universitas
Negeri Jakarta). It exists to make verifiable research-and-engineering capability
legible at a glance. Success: the visitor is convinced the work is real and
reachable, and contacts him.

## Positioning

The portfolio is built as a demonstration, not a description: its hero is a
Predict–Observe–Explain stage (`PredictStage`) where visitors sketch a
trajectory and test misconceptions against a live RK4 physics engine
(`src/lib/physics.ts`), its laboratory runs projectile and double-pendulum
simulations, its research view hosts a force-directed knowledge graph, and
it publishes a citation generator (APA/BibTeX/IEEE) plus a print-ready `/cv`
route. A neighbouring portfolio could copy the layout but not the working physics
engine or the domain-native citation affordance — those come from the person's
own research subject.

## Operating Context

- Evaluated in a browser, often in short sessions, on both desktop and mobile.
- Deployed to GitHub Pages (static, no server runtime; each route gets its own pre-rendered HTML shell, meta tags, and canonical URL from `src/data/seo.ts`, plus generated `404.html` and `sitemap.xml`).
- Content is authored in `src/data/portfolio.ts`; there is no CMS.
- Recruiters arrive with a CV/position in hand and expect the site to corroborate it.

## Capabilities and Constraints

- Content language is **Indonesian for all copy, including role titles, labels and page
  titles**. English stays only for technical terms, product names and official titles.
- No fabricated publications, DOIs, or venues. Pre-peer-review status is disclosed
  rather than implied away. Designed-but-unbuilt projects carry an explicit `note`.
- Metrics are specific and checkable (e.g. 1,002 misconception variants across
  17,755 articles; IndoBERT Macro F1 97,40% on 202,429 comments).
- The contact form is `mailto:`-only; there is no backend endpoint.
- All routes are lazy-loaded under a shared `Layout` shell and statically emitted
  with per-route metadata via `src/data/seo.ts`.

## Brand Commitments

Name "Muhamad Farrel Dava Fauzan" (short form "Farrel Dava"). Visual world: clean
futurism × scientific editorial — navy/indigo structure, one electric-teal accent,
restrained motion, editorial serif for pull-quotes.

## Evidence on Hand

- Pure, unit-tested RK4 physics engine (`src/lib/physics.ts` + `src/lib/physics.test.ts`)
  powering the POE hero (`PredictStage`), projectile lab (`PhysicsPlayground`), and
  double-pendulum lab (`ChaosLab`).
- Force-directed research knowledge graph (`ResearchKnowledgeGraph`).
- Citation generator (`CiteModal`): APA, BibTeX, IEEE.
- Print-ready CV page (`/cv`, `CvPage`).
- Real repository links per project (`githubUrl`); Conceptra/PHYSION/Kok Bisa? metrics.
- Absent, must not be fabricated: peer-reviewed publication list, DOIs, venue names.

## Product Principles

1. **Demonstrate, don't claim** — the artefact is the argument.
2. **Verifiable truth over polish** — every metric traceable, every absence admitted.
3. **The subject's world supplies the texture** — physics diagrams and plotted data,
   not generic gradient decoration.
4. **Respect the visitor's time** — a recruiter should reach the evidence in one scroll.

## Accessibility & Inclusion

WCAG AA for text contrast (the `accent-text` token exists precisely because the
brand teal fails AA as small text). Keyboard focus visible everywhere; primary
touch targets ≥44px; `prefers-reduced-motion` honoured in CSS and in JS.
