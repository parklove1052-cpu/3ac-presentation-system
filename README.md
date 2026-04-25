# 3AC × Hyundai·Kia Cabin Filter Proposal — Presentation System

> **Purpose**: Single source of truth for the 3AC cabin filter proposal deck targeting Hyundai Motor Company and Kia. Content, design tokens, and motion direction live here. Claude Design reads this repo to generate slides; Claude Code consumes the same repo for downstream build & deploy.

## What this proposal is

- **Target audience**: Hyundai Motor / Kia Motors purchasing & R&D teams
- **Format**: 25–30 slide interactive deck, motion-graphics-heavy, 3D-first visual style
- **Tone**: Premium B2B automotive. Confident, data-driven, never decorative.
- **Deliverable goal**: Position 3AC as the only Korean filter company capable of supplying cabin + CO₂ + set products to Hyundai·Kia, with vertical integration, KOTITI-validated performance, and Hanon Systems co-development credibility.

## The 4 selling-point pillars

| # | Section | Headline pillar | Slides |
|---|---------|-----------------|--------|
| 1 | Company | Korea's only vertically-integrated filter company | 5–9 |
| 2 | Cabin filter (current production) | KOTITI-certified PM0.3 86%, 15M/yr CAPA | 10–15 |
| 3 | CO₂ filter (next-gen) | Korea's only own-production, Hanon Systems co-dev | 16–22 |
| 4 | Set business | $10↓ entry to armrest premium, 1M+ track record | 23–27 |

## The 4 numbers to memorize

> If the audience walks away remembering only four things, it should be these.

- **500%** — 7-year revenue growth (USD 20M → USD 100M, 2017→2024)
- **86%** — KOTITI-certified PM0.3 capture rate (industry-leading)
- **+22%** — CO₂ adsorption efficiency vs competitors (56.4 mg/g vs 46.1 mg/g)
- **1M+** — Samsung & Coway air purifier production track record

## Repo layout

```
.
├── content/              # Slide-by-slide selling points (markdown)
├── data/                 # Numbers that should animate (JSON)
├── design-tokens/        # Color, typography, motion tokens
├── src/                  # Skeleton components signaling tech stack
├── tailwind.config.js    # Color palette as code
├── package.json          # Tech stack: R3F, framer-motion, gsap
└── visual-direction.md   # 3D graphics direction & motion philosophy
```

## How Claude Design should use this repo

1. Treat `content/*.md` as **the script** — every slide's headline & body comes from here
2. Treat `design-tokens/` and `tailwind.config.js` as **the visual language** — never deviate from these colors/typography
3. Treat `data/animated-numbers.json` as **the choreography spec** — every number listed there should animate (count-up, draw-on, reveal)
4. Treat `visual-direction.md` as **the aesthetic constitution** — 3D graphics, glass morphism, subtle shaders. NOT decorative gradients, NOT generic stock illustration.

## How Claude Code should use this repo

After Claude Design hands off the bundle:
1. Read `data/animated-numbers.json` and bind every number to `react-countup` or `framer-motion animate()`
2. Use `tailwind.config.js` as-is
3. Build slide engine as Next.js routes (one route per slide), keyboard-driven
4. Deploy to Vercel; share URL with Hyundai·Kia stakeholders

---

3AC Co., Ltd. · Confidential · 2026
