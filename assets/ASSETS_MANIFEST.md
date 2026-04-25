# Assets Manifest

> Inventory of every visual asset in this repo. Claude Design and Claude Code reference these by path.

## Status overview

| Category | Status | Action needed |
|----------|--------|---------------|
| Company logos (Wikipedia Commons, CC-BY) | ✅ 6 collected | None |
| Korean fonts (Pretendard) | ✅ Full weight set + woff2 | None |
| Mono fonts (JetBrains Mono) | ✅ Key weights + woff2 | None |
| Cabin filter product photos | ✅ 5 photos extracted | None |
| KOTITI test report | ✅ PDF included | Optional: extract logo as PNG manually |
| **3AC own logo** | ❌ **Missing** | **User must add to `logos/3ac.svg` or `logos/3ac.png`** |
| Lottie animations | ❌ Skipped | User can add later (requires LottieFiles signup) |

---

## logos/

| File | Source | License | Used on slide |
|------|--------|---------|---------------|
| `samsung.svg` | [Wikimedia Commons – Samsung_wordmark.svg](https://commons.wikimedia.org/wiki/File:Samsung_wordmark.svg) | Public Domain (logo simple shapes) | 6 |
| `coway.svg` | [Wikimedia Commons – Coway_logo.svg](https://commons.wikimedia.org/wiki/File:Coway_logo.svg) | Public Domain | 6 |
| `amway.svg` | [Wikimedia Commons – Amway (logo).svg](https://commons.wikimedia.org/wiki/File:Amway_(logo).svg) | Public Domain | 6 |
| `hanon.png` | [Wikimedia Commons – Logo_hanon.svg](https://commons.wikimedia.org/wiki/File:Logo_hanon.svg) (640px PNG render) | Public Domain | 19 |
| `hyundai.svg` | Wikimedia Commons – Hyundai_Motor_Company_logo.svg | Public Domain | Cover, 1, 28 |
| `kia.svg` | [Wikimedia Commons – KIA_logo3.svg](https://commons.wikimedia.org/wiki/File:KIA_logo3.svg) (2021 logo) | Public Domain | Cover, 1, 28 |
| **`3ac.svg` or `3ac.png`** | ❌ **TO BE ADDED BY USER** | — | Every slide footer + cover |

> ⚠️ **Logo legal note**: While trademarks themselves are not free to use commercially, displaying a third-party logo within a B2B proposal directed AT that company (or referencing its existing customer relationship) is standard practice and falls under nominative fair use. Logos here are sourced from Wikimedia Commons where the underlying file is in the public domain due to lack of originality (simple shapes/text). For final commercial publication, request brand-asset files via each company's official channel.

## fonts/

### Pretendard (Korean + Latin) — `Pretendard/`
- License: SIL Open Font License 1.1 (free for commercial use)
- Source: https://github.com/orioncactus/pretendard (v1.3.9)
- Weights included: Regular, Medium, SemiBold, Bold, ExtraBold, Black (.otf)
- Web variants: `web-woff2/` (full weight set including Light/Thin)
- **Use for**: All Korean text, all Latin body text in this deck

### JetBrains Mono (numbers + code) — `JetBrainsMono/`
- License: Apache 2.0
- Source: https://www.jetbrains.com/lp/mono/ (v2.304)
- Weights included: Regular, Medium, Bold, ExtraBold (.ttf)
- Web variants: `web/` (full weight set as .woff2)
- **Use for**: Hero animated stats (500%, 86%, +22%, etc.), data labels, page numbers

### CSS @font-face quick-import (paste into your stylesheet)

```css
@font-face {
  font-family: 'Pretendard';
  font-weight: 400 900;
  src: url('/fonts/Pretendard/web-woff2/Pretendard-Variable.woff2') format('woff2-variations');
  font-display: swap;
}

@font-face {
  font-family: 'JetBrains Mono';
  font-weight: 400;
  src: url('/fonts/JetBrainsMono/web/JetBrainsMono-Regular.woff2') format('woff2');
  font-display: swap;
}

@font-face {
  font-family: 'JetBrains Mono';
  font-weight: 700;
  src: url('/fonts/JetBrainsMono/web/JetBrainsMono-Bold.woff2') format('woff2');
  font-display: swap;
}

@font-face {
  font-family: 'JetBrains Mono';
  font-weight: 800;
  src: url('/fonts/JetBrainsMono/web/JetBrainsMono-ExtraBold.woff2') format('woff2');
  font-display: swap;
}
```

## photos/

| File | Description |
|------|-------------|
| `KakaoTalk_20260306_073207895.jpg` | 3AC cabin filter, real production photo (2026.03.06) |
| `KakaoTalk_20260306_073207895_01.jpg` | (same series) |
| `KakaoTalk_20260306_073207895_02.jpg` | (same series) |
| `KakaoTalk_20260306_073207895_03.jpg` | (same series) |
| `KakaoTalk_20260306_073207895_04.jpg` | (same series) |

> Used on slide 13. Recommend selecting 1-2 best shots and color-grading to match dark theme (subtle cyan tone overlay).

## certifications/

| File | Description |
|------|-------------|
| `KOTITI_test_report.pdf` | Modified ANSI/ASHRAE 52.2-2025 test result. Filter efficiency 86% PM0.3. Test number 82264011100173 |

> Used on slide 12. Extract the KOTITI letterhead logo from page 1 of this PDF as a PNG (screenshot tool or any PDF reader → save as image).

## lottie/

Empty by default. To populate:
1. Sign up at https://lottiefiles.com (free tier)
2. Search for: `air filter`, `molecule`, `purification`, `data flow`
3. Download as Lottie JSON
4. Drop into this folder
5. Reference paths from `data/animated-numbers.json` slide field where motion supplements a stat

Recommended search terms (in priority order):
- `air filter clean` → for slide 13 (cabin filter showcase)
- `molecule reaction` → for slide 18 (CO₂ adsorption mechanism)
- `data growth chart` → for slide 7 (revenue growth)
- `shield protection` → for slide 14 (antibacterial)

## 3ac.svg — TO BE ADDED ★

Place your 3AC official logo at `logos/3ac.svg` (or `.png` if no SVG).
Recommended specs:
- Format: SVG preferred, PNG with transparent background acceptable
- Size: At least 800px wide for high-DPI rendering
- Variants: ideally include both color version and white-on-transparent version (`3ac-white.svg`)

If you can only get a low-res version, paste it as `logos/3ac-temp.png` and tell Claude Code to use it for now — final replacement can happen post-design.
