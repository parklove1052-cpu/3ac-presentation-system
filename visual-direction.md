# Visual Direction — The Aesthetic Constitution

> Read this BEFORE generating any slide. If a design choice contradicts what's written here, the doc wins.

## The one-line brief

**Premium B2B automotive proposal that feels like an OEM tier-1 supplier briefing a Hyundai/Kia executive — not like a startup pitch.**

## Mood references (compose mentally before designing)

- A modern EV dashboard at night — deep navy with cyan instrumentation glow
- A semiconductor fab walkthrough video — clinical, precise, technical
- A scientific paper visualization — but moving
- Apple's WWDC keynote slides — restrained, generous whitespace, one strong idea per slide
- Bloomberg Terminal — dense data, every pixel earns its place

## The aesthetic rules

### 1. Dark-first, always
- Background base: `--bg-deep` (#04070D) — never white
- Section dividers may use a slightly lifted gradient to `--bg-elev` (#0B1426)
- White slides are forbidden. We are talking about cabin interior at night, filtered air, EV battery telemetry — not a SaaS landing page.

### 2. One idea per slide
- Every slide has ONE thing the audience must remember.
- That ONE thing gets 60% of the visual weight.
- Supporting content gets 40% — and always smaller, dimmer.

### 3. Numbers are the heroes
- The four hero stats (500% / 86% / +22% / 1M+) deserve their own slides at hero scale.
- Numbers should feel **engineered**, not decorative — JetBrains Mono weight 900, with subtle cyan glow halo (`0 0 40px rgba(0,212,255,0.4)`).
- Always animate. A static number is a wasted opportunity.

### 4. 3D — used surgically, not as wallpaper
- 3D scenes appear ONLY on:
  1. Cover slide (filter particle field)
  2. Section dividers ×4 (one per pillar)
  3. CO₂ molecule slide (slide 18)
  4. Closing slide
- Total: 7 slides max
- All other slides use 2D motion graphics. 3D everywhere = looks cheap, runs slow.

### 5. Glass morphism — for grouping ONLY
- Use `backdrop-blur` + low-opacity background (rgba(255,255,255,0.04)) ONLY when grouping 2-4 KPIs together.
- Never use glass on full-slide backgrounds. Never on text containers.

### 6. Typography hierarchy is sacred
- Hero stat: `clamp(80px, 12vw, 180px)` JetBrains Mono 900
- Slide title: `clamp(40px, 5vw, 64px)` Pretendard 800
- Body: 16px Pretendard 400
- The size jump from title (64px) to body (16px) is INTENTIONAL — 4x ratio reads as confident.

### 7. Korean and English — same family
- Pretendard handles both scripts in one font. No mixing fonts within a headline.
- Default: Korean primary, English subtitle below in 0.6 opacity italic.

## Color usage protocol (REPEAT — this is the most-violated rule)

Each slide picks **ONE** primary accent. Never mix.

| Color | Token | Reserved for |
|-------|-------|--------------|
| **Cyan** | `--air-cyan` #00D4FF | Filtration, performance, data, "air" theme |
| **Lime** | `--lime-energy` #B5FF3A | ESG, energy savings, patents, "green" theme |
| **Coral** | `--alert-coral` #FF6B6B | Danger stats only (30,000 deaths, before-state in comparisons) |
| **Steel** | `--trust-steel` #A0AEC0 | All body copy, secondary data, neutral context |

The ONLY exception: comparison charts may use cyan (3AC) + steel (competitor) on the same slide.

## Motion graphics palette (the actual moving things)

### Background ambient (subtle, behind content)
- Slow particle drift (Three.js, < 200 particles, opacity 0.15)
- Subtle radial gradient pulse (8s loop) — cyan glow from off-screen
- DO NOT animate gradients across the screen — looks like a screensaver

### Foreground reveals (the actual narrative)
- Numbers count up
- Bars/lines draw on
- Cards stagger in
- Connector arrows draw left-to-right
- Section titles word-by-word reveal

### Forbidden visual clichés (reject these on sight)
- ❌ Floating decorative orbs
- ❌ Animated gradient backgrounds (looks AI-generated)
- ❌ Bouncy spring animations
- ❌ Spinning logos
- ❌ Bullet points with checkmark icons (1995 PowerPoint vibe)
- ❌ Stock photos of "diverse business team"
- ❌ Decorative lines under titles ("AI-generated slide" tell)
- ❌ Looping text typing effect
- ❌ Pie charts (use bar or donut max)
- ❌ Comic Sans (obviously, but stating for completeness)

## Slide-type templates

### Type A — Hero stat slide
```
[Eyebrow label, 14px UPPERCASE, opacity 0.6]
[Animated number, 180px, JetBrains Mono 900, cyan with glow]
[Description, 24px Pretendard 500, opacity 0.8]
[Tiny caption, 12px Pretendard 400, opacity 0.4]
```

### Type B — Comparison slide (3AC vs competitor)
```
Two columns, equal weight.
LEFT: Competitor (steel color, dimmer)
RIGHT: 3AC (cyan, glowing)
Bars draw simultaneously, numbers count up.
DELTA callout (e.g., "+22%") appears at end in lime.
```

### Type C — Section divider
```
Full-bleed 3D scene (R3F)
Tiny "PART 0X" eyebrow
Massive section title
Single sentence description
Page progress dot in corner
```

### Type D — Data card grid (4 KPIs)
```
2x2 grid of glass cards
Each card: icon (small, cyan circle) + animated number + label
Stagger reveal 0.12s between cards
```

### Type E — Process flow
```
Left-to-right node sequence
Connector lines DRAW (GSAP timeline)
Each node scales in on its line's arrival
```

## What "good" looks like (final check)

When the user runs through the deck, they should:
- Lean forward at slides 3, 12, 17, 18 (the hero stat moments)
- Whisper "wow" at slides 4, 16 (the section dividers)
- Trust the data on slides 6, 8, 19 (logos + certifications + Hanon)
- Walk away saying ONE thing: "These guys are the only ones doing all of this in Korea."

If any slide doesn't push toward that final sentence, cut it.
