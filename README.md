# 3AC × Hyundai·Kia Cabin Filter Proposal — Presentation System

> **Single source of truth for the 3AC cabin filter proposal targeting Hyundai Motor Company and Kia.** Content, design tokens, and motion direction live here. Claude Design reads this repo to generate slides; Claude Code consumes the same repo for downstream build & deploy.

## Audience & voice (read this first)

**Audience**: Hyundai/Kia procurement & R&D leadership.
- They already know the filter industry, the cabin filter market, EV trends, and their own pain points.
- Treat them as **peers**, not students.

**Voice rules** (binding on every slide):
- ✅ "저희가 보기에는 ~ 가 강점이라고 생각합니다"
- ✅ "~ 라고 판단하고 있습니다"
- ✅ "현대·기아 측에서도 이미 인지하고 계실 텐데"
- ✅ "~ 형태가 자연스럽지 않을까 보고 있습니다"
- ❌ Question headlines: "왜 X가 위험한가", "왜 X가 가능한가"
- ❌ Pressure phrases: "지금 움직여야 하는 이유", "선점 기회"
- ❌ Self-aggrandizing: "최고", "독보적", "압도적"
- ❌ Definitional teaching: "캐빈필터란 ~~"

This is a B2B proposal between two companies that already understand each other's domain. The deck shares facts and judgments — it does not lecture.

## Selling-point pillars

| # | Section | Headline | Slides |
|---|---------|----------|--------|
| 1 | Company | 한국 내 4단계 수직계열화 (저희가 알기로는 3AC뿐) | 4–9 |
| 2 | Cabin filter (current production) | KOTITI 공인 PM0.3 86%, 즉시 양산 가능 라인 | 10–15 |
| 3 | CO₂ filter (next-gen) | 한온시스템 공동개발 진행 중 | 16–22 |
| 4 | Set business | $10↓ 엔트리 ~ 암레스트 프리미엄 라인업 | 23–27 |

## Four numbers worth remembering

> If the audience walks away remembering only four things.

- **500%** — 7년 매출 성장 (USD 20M → 100M)
- **86%** — KOTITI 공인 PM0.3 포집률
- **+22%** — CO₂ 흡착 효율 격차 (vs 일반 경쟁사)
- **1M+** — 삼성·코웨이 양산 실적

## Repo layout

```
.
├── content/              # 슬라이드별 셀링포인트 (마크다운, peer-tone)
├── data/                 # 카운트업 대상 숫자 + trust anchors
├── design-tokens/        # 컬러·타이포·모션 토큰
├── src/                  # 컴포넌트 골격 (기술 스택 시그널)
├── tailwind.config.js    # 컬러 팔레트 코드
├── package.json          # R3F + Framer Motion + GSAP 시그널
└── visual-direction.md   # 디자인 헌법
```

## Claude Design 사용 지침

1. `content/*.md` = 발표 스크립트. 모든 헤드라인·본문 어투는 여기 따른다.
2. `design-tokens/`, `tailwind.config.js` = 시각 언어. 색상·타이포 임의 변경 금지.
3. `data/animated-numbers.json` = 모션 명세. 이 안에 등재된 숫자는 모두 카운트업.
4. `visual-direction.md` = 디자인 헌법. 충돌 시 visual-direction이 우선.
5. **위 "Voice rules" 섹션은 절대 위반 금지.**

## Claude Code 사용 지침

Claude Design handoff bundle 수신 후:
1. `data/animated-numbers.json` → `react-countup` / `framer-motion animate()` 바인딩
2. `tailwind.config.js` 그대로 사용
3. 슬라이드 엔진 = Next.js 라우트 (1라우트/슬라이드, 키보드 네비)
4. Vercel 배포 → URL 공유

---

3AC Co., Ltd. · Confidential · 2026
