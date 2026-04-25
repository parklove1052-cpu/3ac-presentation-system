# Typography Tokens

## Font stack

| Role | Family | Weight | Why |
|------|--------|--------|-----|
| Display (slide titles) | **Pretendard Variable** | 800 / 900 | Korean+Latin geometric sans, modern and confident |
| Body | **Pretendard** | 400 / 500 | Readable Korean body, pairs with Display |
| Stat callouts (numbers) | **JetBrains Mono** | 700 / 900 | Engineer feel, monospaced numbers align cleanly when animating |
| Eyebrow / labels | Pretendard | 600 uppercase | Tracking 0.15em, 14px |

> Pretendard supports full Korean + Latin glyphs. Available via npm `pretendard` or CDN.
> Fall back to system-ui if unavailable.

## Type scale (clamp-based, responsive)

```
Hero stat (animated)    clamp(80px,  12vw,  180px) / weight 900 / tracking -0.04em
Slide title             clamp(40px,   5vw,   64px) / weight 800 / tracking -0.02em
Section eyebrow         14px UPPERCASE / weight 600 / tracking 0.15em
Body lead               clamp(18px,   2vw,   24px) / weight 500 / line-height 1.5
Body                    16px / weight 400 / line-height 1.6
Caption / footer        12px / weight 400 / opacity 0.6
Stat label (under big number)  14px UPPERCASE / weight 600 / tracking 0.1em
```

## Korean-specific rules

- All Korean body text uses Pretendard 400. Never use system Malgun Gothic / Apple SD — looks dated.
- Headlines mixing Korean + Latin: use Pretendard 800/900 for both. Do NOT switch fonts mid-headline.
- Numbers in Korean sentences: wrap the number in `<span class="font-mono">` for the engineer-feel monospace.

## Bilingual layout pattern

When a slide has both Korean (primary) and English (subtitle):

```
[Korean Title — Pretendard 800, 56px]
[English Subtitle — Pretendard 500, 18px, opacity 0.6, italic optional]
```

Reverse for international audiences (English primary, Korean subtitle).
