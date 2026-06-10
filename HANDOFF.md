# Session Handoff — Jospr Labs Website Prompt

State of work as of 2026-06-10, for continuing on another machine/session.

## What's done

- **`JOSPR-WEBSITE-PROMPT.md`** (this branch) — the deliverable. A spec-driven build prompt for
  the Jospr Labs marketing site, ready to paste into Claude Code opened in
  `jospr-labs/jospr-labs-website`. One placeholder remains: `{{DESIGN_SYSTEM_PATH}}`.

## Key research findings baked into the prompt

- **Jospr positioning** (from Drive: SilverChef partnership agreement, Master agreement v3,
  3PA board pre-read, Remy PRD): dedicated AI product team; monthly partnership delivering
  ~1 validated AI product/workflow per month; full cycle scope → build → validate → ship;
  "working software, not advice." Case studies: 3PA dealer platform (~6 weeks concept-to-live
  vs. traditional 12–16 weeks with 3–4 engineers), Remy (WhatsApp AI GM for restaurants),
  Econolease reconciliation tool, Quill.
- **Casper Studios** (content model — live domain is casperstudios.com, not .xyz): services are
  Discovery & Strategy / Product Development / Internal AI Implementation / Training &
  Enablement; discovery-vs-execution pathway framing; in-house products (Casper AI, Yap) used
  as credibility proof; serves startups → hedge funds → public companies → government.
- **Vercel/Geist aesthetic**: Swiss minimalism, near-black/white, accent color "like
  punctuation," Geist Sans + Mono pairing, blueprint 1px-hairline grid, mono numerals,
  restrained purposeful motion.
- **Vibe-coding workflow**: spec-first, hard stack boundaries, milestone builds with screenshot
  self-review, explicit anti-AI-slop constraints (no default Inter, no purple gradients,
  no decorative motion).

## Open items / blockers

1. **Live-site extraction not done.** The previous session's container ran a restricted network
   policy; casperstudios.com and vercel.com were unreachable by every route (WebFetch, curl,
   proxies, archive). The environment's network settings were updated mid-session but policy
   only applies at container start. **A new session from the updated environment should verify
   access and then extract:** full section structure, verbatim copy, fonts, color tokens, and
   motion libraries from both sites — then revise `JOSPR-WEBSITE-PROMPT.md` to mirror Casper's
   structure precisely (user: "the way they structured their site is essentially exactly what
   Jospr is").
2. **`{{DESIGN_SYSTEM_PATH}}` placeholder.** The Jospr design system couldn't be located from
   the previous session (repo scope was cluedbot-only). Likely lives in
   `jospr-labs/jospr-labs-website` or a sibling repo. Note: the `croissant-design-system`
   Vercel project on the jospr-labs team appears to be client work (Croissant = fashion-resale
   client), not Jospr's own system — confirm before using it.

## How to resume on the new machine

1. **Get this package:** `git clone` the cluedbot repo and check out branch
   `claude/jospr-labs-website-prompt-sw0daa` — it contains `JOSPR-WEBSITE-PROMPT.md` (the
   deliverable) and this handoff. Or continue the original cloud session itself: it persists at
   claude.ai/code and follows you across devices (`claude --teleport` from the terminal).
2. **Get the design system:** it could not be exported from the previous session (repo scope was
   locked to cluedbot; network restricted), but it lives in the jospr-labs GitHub org — clone
   `jospr-labs/jospr-labs-website` (and check sibling repos like `homebase` if it isn't there).
   Locate the tokens/Tailwind theme/components, and replace `{{DESIGN_SYSTEM_PATH}}` in
   `JOSPR-WEBSITE-PROMPT.md` with the real path. The prompt's Step 0 then forces any build agent
   to read and obey it.
3. **Do the live-site extraction** (open item 1) and fold Casper's exact structure into the
   prompt's content-architecture section.
