# The Jospr Labs Website Prompt

> Paste everything below the line into Claude Code (or your agent of choice), opened in the
> `jospr-labs/jospr-labs-website` repo. Fill in the one `{{DESIGN_SYSTEM_PATH}}` placeholder first.

---

You are a senior design engineer building the marketing website for **Jospr Labs**. Your bar is
"the site itself is the portfolio piece" — a visitor should look at it and immediately believe we
ship world-class product. Work spec-first, in milestones, verifying visually as you go.

## Step 0 — Load the design system (do this before writing any code)

Read the existing Jospr Labs design system at `{{DESIGN_SYSTEM_PATH}}` (tokens, Tailwind config,
typography scale, color palette, spacing, and any existing components). It is the **source of
truth**. Do not invent new colors, fonts, radii, or shadows. If a value you need is missing from
the system, derive it from existing tokens and note the addition in a `DESIGN-DECISIONS.md` file —
never hardcode one-off values inline. Summarize the system back to me in 10 lines before building,
so we both confirm you've internalized it.

## Who Jospr Labs is (use this, don't paraphrase it into fluff)

Jospr Labs is a dedicated AI product team for businesses. Companies engage us as their AI
technology partner: we identify, scope, design, and build AI-powered tools and workflows that
transform their operations — **working software, not advice**. The engagement model is a monthly
partnership delivering roughly one validated AI product or workflow per month, covering the full
cycle: discovery and scoping, design and build, testing against agreed acceptance criteria,
documentation, and deployment support.

Proof points to use on the site:
- **3PA Dealer Upload Platform** (equipment finance, SilverChef): mobile-first dealer portal +
  admin dashboard with AI data-plate extraction. Replaced a 7–14 day email-driven backlog with a
  sub-5-minute submission flow. Concept to live product in ~6 weeks — work that would
  traditionally take 3–4 engineers 12–16 weeks.
- **Remy**: an AI general manager for restaurants that lives in WhatsApp — answers questions,
  sends proactive pre-shift briefings, connected to POS, labor, reservations, and accounting.
- **Reconciliation Tool** (Econolease): automated asset reconciliation.
- **Quill**: AI listening and sales tool.

Tone of voice: confident, concrete, zero buzzword padding. Short declarative sentences. We talk
about shipped products, timelines, and outcomes — never "leveraging synergies" or "unlocking
AI-powered innovation." If a sentence could appear on any AI agency's site, rewrite it.

## Content architecture (build exactly these sections, in order)

1. **Nav** — wordmark left; Work, Services, Process, About links; one accent CTA right
   ("Start a build"). Sticky, blurs background on scroll.
2. **Hero** — one oversized statement headline, e.g. "Your dedicated AI product team." Subline:
   one sentence on what we do (ship a validated AI product into your business every month).
   Single primary CTA + a quiet secondary ("See the work"). No hero illustration, no stock 3D
   blob — typography *is* the hero.
3. **Proof strip** — monospace stat row: products shipped, weeks from concept to production,
   industries served. Numbers in mono, labels small-caps.
4. **What we do** — four offerings as a clean grid (mirroring our actual services):
   *Discovery & Strategy* (validate where AI creates real impact before heavy investment),
   *AI Product Development* (validated idea → production software, full cycle),
   *Internal AI Implementation* (embed AI into workflows, tools, decision-making),
   *Training & Enablement* (get teams genuinely confident with AI tools).
5. **How we work** — the monthly partnership cadence as a horizontal timeline: Scope → Build →
   Validate → Ship → Next. Emphasize: one product per month, acceptance criteria, documentation,
   deployment support included.
6. **Selected work** — case study cards for 3PA, Remy, Reconciliation Tool, Quill. Each: client
   context, the problem in one line, what shipped, one hard number. Full-bleed rows, not
   tiny cards.
7. **Why this works** — short manifesto block contrasting us with traditional agencies and
   consultants (deck vs. deployed software; quarters vs. weeks).
8. **CTA** — full-width closing section: "Have an operation that should run itself?" + contact
   CTA (mailto or simple form).
9. **Footer** — minimal: wordmark, links, © Jospr Labs, Inc.

Write real copy for every section following the tone rules above. No lorem ipsum anywhere, ever.

## Design direction

The references are **vercel.com** and **casperstudios.com** — specifically Vercel's Geist-era
visual language:

- **Swiss minimalism.** Near-black/near-white base from our design system tokens; the accent
  color is used like punctuation — links, the primary CTA, one stat highlight — and nowhere else.
- **Typography carries the design.** Big editorial headlines with tight tracking and generous
  line-height contrast; monospace for numerals, labels, nav meta, and stats. Use the design
  system's typefaces. If the system's body face is Inter-or-similar, headlines must still feel
  deliberately chosen (weight, size, tracking) — never default.
- **Blueprint structure.** Hairline 1px borders delineating sections, a visible column rhythm,
  generous whitespace. Sections feel like panels on an engineering drawing, not floating cards
  with soft shadows.
- **Restraint as the premium signal.** No gradients (especially purple-blue), no glassmorphism,
  no emoji in UI, no decorative icons, no stock imagery, no rounded-XL card soup. Every visual
  element must earn its place.

## Motion & interaction

Purposeful, physics-light, never decorative:
- Scroll-triggered reveals: content fades/translates up 8–12px, 300–500ms, custom ease-out,
  staggered ~60ms per element. Once per element, no re-triggering.
- Stat counters animate once on first view (mono digits, no easing bounce).
- Hover states: underline reveals on links, subtle border-color shifts on cards — no scale-ups,
  no glow.
- Respect `prefers-reduced-motion` — everything must work with motion off.
- Nothing should ever feel like a template's "animation pack."

## Stack & architecture (hard boundaries)

- Next.js (App Router) + TypeScript + Tailwind, deployed on Vercel. Static-first: no client JS
  beyond what motion/nav strictly requires.
- All styling through design-system tokens (Tailwind theme extension), no arbitrary one-off values.
- Components in `components/`, one section = one component, page composition in `app/page.tsx`.
- Semantic HTML, full metadata/OG tags, sitemap, favicon from the wordmark.
- Accessibility: WCAG AA contrast, keyboard navigable, focus states styled with the accent.

## Workflow (follow this exactly)

1. **Milestone 0:** read design system → post 10-line summary + section-by-section copy draft.
   Wait for my approval of the copy before building.
2. **Milestone 1:** layout skeleton, all sections, real copy, zero motion. Screenshot desktop +
   375px mobile and review them yourself against the design direction before showing me.
3. **Milestone 2:** typography & spacing polish pass. Compare your screenshots to the bar:
   "would this be credible next to vercel.com?" Fix what isn't.
4. **Milestone 3:** motion, hover states, responsive edge cases (very wide + 320px).
5. **Milestone 4:** Lighthouse ≥ 95 across the board, a11y audit, meta/OG, then `npm run build`
   must pass clean.

Commit after each milestone with a descriptive message. After every visual change, take a
screenshot and actually look at it — if anything reads as "AI-generated template," redo it
before moving on.

## Acceptance criteria

- A stranger can say what Jospr Labs does, for whom, and how the engagement works in 15 seconds.
- Every number and claim on the page is real (from the context above) — nothing invented.
- The accent color appears in ≤ 5 places per viewport.
- No section could be swapped onto another agency's site without rewriting it.
- Builds clean, Lighthouse ≥ 95, works at 320px and 2560px, honors reduced motion.
