# Kinetix — B2B SaaS Landing Page

A production-grade, single-page marketing site for **Kinetix**, an AI finance-operations and
workflow-automation platform. Built with Vite, React 19, TypeScript, Tailwind CSS, Framer Motion
and `lucide-react`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck (tsc -b) + production bundle → dist/
npm run preview  # serve the production build
npm run lint     # eslint, zero warnings
```

## Design system

Warm editorial palette — deliberately no purple, no neon, no gradient-mesh clichés.

| Token | Value | Use |
| --- | --- | --- |
| Canvas | `#FAF8F5` | Page background |
| Surface | `#FFFFFF` | Cards and panels |
| Hairline | `#E6E2D8` | Every `1px` border |
| Ink | `#111111` | Headings, dark sections, primary buttons |
| Muted | `#57534E` | Body copy |
| Accent | `#D97706` | Active status dots and key metric highlights only |

- **Type:** Plus Jakarta Sans (geometric editorial sans) + JetBrains Mono for metrics, badges and
  pricing. Both self-hosted via `@fontsource-variable`, so the page renders identically offline.
- **Headlines:** `-0.03em` letter-spacing throughout (`tracking-tightest`).
- **Corners:** `rounded-2xl` on cards, full pills on buttons.

## Structure

```
src/
  components/
    Navbar.tsx            Sticky glass bar, scroll-spy, mobile drawer
    Hero.tsx              Word-reveal headline, rotating value prop, 3D scroll stage
    ProductDashboard.tsx  Interactive product mockup (charts, approvals, activity)
    LogoStrip.tsx         Social proof wordmarks
    BentoFeatures.tsx     Asymmetric feature grid with live spend-control toggles
    ProductSection.tsx    How-it-works stepper with three mini-app previews
    SecurityMetrics.tsx   Carbon-black section + scroll-triggered counters
    Pricing.tsx           Monthly/annual toggle, three tiers
    Faq.tsx               Accessible accordion
    FinalCta.tsx          Closing conversion band
    Footer.tsx            4-column sitemap + system status
    ActionDialog.tsx      Trial / demo / login dialog with validation
    ui/                   Button, CountUp, RotatingText, Reveal, SectionHeading
  hooks/                  useMediaQuery, useLockBodyScroll
  lib/                    cn, chart geometry
  data/site.ts            All copy and pricing in one place
```

## The animations

1. **Hero word reveal** — staggered upward mask reveal per word on mount.
2. **Rotating value prop** — vertical slot-machine cycler every 2.5s. The container reserves the
   widest string so the line never reflows while strings swap, and the interval pauses when the tab
   is hidden.
3. **Stat counters** — `99.98%`, `14.2 hrs`, `$2.4B+` count up once, on scroll into view.
4. **3D scroll stage** — the dashboard sits at `perspective(1200px)` with `rotateX(14deg)` at rest
   and flattens to `0deg` as it enters the fold. Transform and opacity only, so it stays on the
   compositor; pointer-tracked sheen is desktop-only.

Every animation is disabled under `prefers-reduced-motion`.

## Responsiveness

Verified at 1440, 834, 375 and 320px: `scrollWidth === clientWidth` at every width, so there is no
horizontal scrollbar. The 3D stage clips its own overflow and never scales above `1`. The product
mockup drops its sidebar below `lg` and reflows its chart and approval queue into a single column
rather than shrinking type below legibility.

## Interactivity

Every control is real: mobile drawer (Escape to close, scroll lock, focus return), pricing toggle
(updates all three cards), spend-control toggles, workflow stepper, exception actions, FAQ accordion,
dashboard chart periods (7D/30D/90D) and approve/decline on the approval queue, plus a validated
trial/demo/login dialog with a focus trap.

## Notes

- Analytics and form submission are mocked at the UI boundary — `DialogForm` simulates a request and
  shows the success state. Wire `setStatus('submitting')` to your API to ship it for real.
- Fonts, icons and the logo are all local assets; there are no external image URLs to 404.
