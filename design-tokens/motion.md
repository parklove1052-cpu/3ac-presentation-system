# Motion Tokens

> **The animation philosophy of this deck**: every motion must communicate something. No motion for motion's sake. If a number doesn't pay off the animation, don't animate it.

## Easing curves

```js
// Use these — never default Framer Motion easings
export const ease = {
  // Default — for most reveals
  smooth:   [0.65, 0, 0.35, 1],
  // Numbers counting up — feels like real instrumentation
  precise:  [0.25, 0.46, 0.45, 0.94],
  // Bold reveals (hero stats)
  impact:   [0.16, 1, 0.3, 1],
  // Page transitions
  page:     [0.4, 0, 0.2, 1],
};
```

## Duration scale

| Token | Value | Use for |
|-------|-------|---------|
| `quick` | 0.3s | Hover states, micro-feedback |
| `medium` | 0.6s | Element fade-ins, stagger items |
| `count` | 1.5s | Number count-up animations |
| `draw` | 1.8s | Chart line draw-on, SVG path |
| `cinematic` | 2.5s | Hero slide entrances, big reveals |

## Stagger delays

```
- Card grid (4 KPIs):           0.12s between items
- List items (3-5 bullets):     0.08s between items
- Chart series:                 0.3s between data points
- Multi-headline reveal:        0.5s between lines
```

## Required motion patterns by slide type

### 1. Title / divider slides
- Background: subtle Three.js shader (slow particle field, cyan tint)
- Title: word-by-word reveal, stagger 0.15s, slight Y-translate
- Subtitle: fade after title completes

### 2. Hero stat slides (e.g., "500%", "86%", "+22%")
- Number COUNTS UP from 0 to target over 1.5s with `precise` easing
- Glow halo (radial gradient) fades in synchronously
- Label below fades in 0.4s after count completes
- Optional: subtle 3D extrusion on the number (R3F + Drei `<Text3D>`)

### 3. Comparison slides (3AC vs competitor)
- Both bars draw simultaneously
- 3AC bar in cyan, competitor in trust-mid
- Numerical values count up alongside bar growth
- Delta callout (e.g., "+22%") fades in after bars complete

### 4. Process flow / timeline
- Connector lines DRAW from left to right
- Each node scales from 0.7 → 1 with `impact` easing on draw arrival
- Use GSAP timeline — Framer Motion stagger isn't precise enough for this

### 5. Data visualization
- Recharts: `animationBegin={0} animationDuration={1500} animationEasing="ease-out"`
- D3 needed only for: morphing transitions between datasets, custom radial gauges
- ALL charts must have a "rest state" — looping animation is forbidden after initial reveal

### 6. Slide transitions (between routes)
- Page exit: fade to bg-deep over 0.4s + slight scale 1 → 0.98
- Page enter: scale 1.02 → 1 over 0.6s + fade-in
- Use `<AnimatePresence mode="wait">` in Next.js layout

## 3D usage rules

- 3D appears on: title slide, section dividers (4×), CO₂ molecule slide, closing slide
- That's 7 slides MAX. Anywhere else, use 2D motion graphics.
- 3D scenes must be < 100KB GLTF or procedural (preferred).
- Camera moves should be < 30° rotation — no spinning logos.
- Lighting: 1 directional (key) + 1 hemisphere (ambient cyan tint). No more.

## Forbidden

- ❌ Bouncy spring animations (looks toy-like, wrong for B2B premium)
- ❌ Looping decorative animations after slide reveal completes
- ❌ Particle systems with > 200 particles
- ❌ Gradient backgrounds that animate
- ❌ Scroll-triggered animations (this is a slide deck, keyboard navigated)
