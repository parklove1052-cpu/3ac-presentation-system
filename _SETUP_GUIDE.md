# 사용자님께 — 셋업 가이드

> 이 파일은 **사용자님이 직접 읽으실 가이드**입니다. Claude Design / Claude Code는 이 파일을 무시해도 됩니다.

이 repo를 GitHub에 올리고, Claude Design 디자인 시스템 칸에 어떻게 채워 넣는지 단계별로 정리했습니다.

---

## STEP 1 — 이 폴더를 GitHub에 올리기

### 옵션 A — GitHub Desktop (가장 쉬움)
1. GitHub Desktop 실행
2. File → Add Local Repository → 이 폴더 선택
   ```
   C:\Users\MYCOM\Documents\조현준편집파일 329부터\클로드코드\3ac-presentation-system
   ```
3. "create a repository" 링크 클릭 → 이름은 `3ac-presentation-system`, **Private** 체크
4. "Create repository" → "Publish repository" → 상단 메뉴

### 옵션 B — gh CLI (저(Claude Code)에게 명령 한 줄 시키면 됨)
사용자님이 GitHub CLI 로그인되어 있다면, 저에게 이렇게 말씀하세요:
> "이 repo를 내 GitHub에 private으로 올려줘"
→ 제가 `gh repo create ... --private --source=. --push` 실행해 드립니다.

### 옵션 C — Claude Design에 폴더 직접 드래그
GitHub에 안 올리고도 가능. Claude Design 화면의 **"컴퓨터에서 링크 코드를 가져오세요"** 칸에 이 폴더 자체를 드래그.

---

## STEP 2 — Claude Design 6개 칸 채우는 법

스크린샷에서 본 6개 입력란에 정확히 무엇을 넣을지:

### ① 회사명 및 회사 소개 (또는 디자인 시스템 이름)
```
3AC × 현대·기아 캐빈 필터 제안 디자인 시스템
(주)쓰리에이씨(3AC Co., Ltd.) — 한국 유일 수직계열화 필터 전문 기업.
원재료 활성탄부터 완제품 공기청정기까지 자체 생산.
이 디자인 시스템은 현대·기아자동차 대상 캐빈 필터 / CO₂ 필터 / 세트 사업 통합 제안 발표용입니다.
프리미엄 B2B 자동차 OEM 톤, 3D 모션그래픽, 다크 모드 기반.
```

### ② GitHub의 링크 코드
```
https://github.com/[your-username]/3ac-presentation-system
```
(STEP 1에서 만든 repo URL — Public이면 그대로, Private이면 Claude Design에 GitHub 권한 연결 필요)

### ③ 컴퓨터에서 링크 코드를 가져오세요
**STEP 1 옵션 C 선택 시에만**: 이 폴더(`3ac-presentation-system`)를 드래그.
GitHub 링크를 넣었다면 **이 칸은 비워두세요** (중복 방지).

### ④ .fig 파일을 업로드하세요
**스킵.** Figma 파일 없음. 비워두기.

### ⑤ 글꼴, 로고 및 기타 자산을 추가하세요 ★ 가장 중요
다음 자료들을 여기 업로드:

| 자료 | 위치 | 비고 |
|------|------|------|
| 3AC 로고 (PNG/SVG) | 회사 로고 파일 | 가로/세로 버전 모두 있으면 BEST |
| 캐빈 필터 실물 사진 | `3AC제작자동차필터사진.zip` 압축 해제 후 업로드 | 슬라이드 13에 사용 |
| 한온시스템 / 삼성 / 코웨이 / 암웨이 로고 | 각 회사 공식 로고 (구글 검색) | 슬라이드 6, 19에 사용 |
| KOTITI 인증 로고 | 인증서 PDF에서 추출 가능 | 슬라이드 12 |
| Pretendard 폰트 (.otf) | https://github.com/orioncactus/pretendard 다운로드 | 한글 가독성 위해 필수 |
| JetBrains Mono 폰트 | https://www.jetbrains.com/lp/mono/ | 숫자 카운트업용 |
| (선택) Lottie 애니메이션 | https://lottiefiles.com 검색: "filter", "molecule" | 무료 자산 활용 |

### ⑥ 다른 말씀하실 사항
**아래 텍스트를 그대로 복사해서 붙여넣기**:

```
[브랜드 톤]
- 무드: 프리미엄 B2B 자동차 OEM 제안. 차분하고 신뢰감, 데이터 중심. 절대 화려하거나 장식적이지 않음.
- 컬러 철학: 다크 모드 베이스 (#04070D ~ #0B1426). 액센트는 시안(#00D4FF, "공기/필터") + 라임(#B5FF3A, "ESG/에너지") + 코랄(#FF6B6B, "위험 강조"). 한 슬라이드에 액센트 1개만 사용.
- 모서리: 직각 또는 매우 미세한 라운드(2px). 둥근 모서리 사용 금지 (자동차 제조업 톤이 아님).
- 타이포: 한글 Pretendard, 영문 Pretendard, 숫자 JetBrains Mono. 헤드라인은 굵고 큼직(800-900), 본문은 얇음(400).
- 보이스: 전문적이되 딱딱하지 않은 자신감. 영어 부제는 한국어 헤드 아래 작게 0.6 opacity 이탤릭.

[발표 자료 특화 요구]
- 3D 그래픽 모션그래픽 강하게 사용 — Three.js, R3F, GSAP, Framer Motion 활용
- 핵심 숫자(500%, 86%, +22%, 1M+, 30,000명, 56.4mg/g 등)는 반드시 카운트업 애니메이션
- 차트는 드로잉 애니메이션 (선 그려짐, 막대 자라남)
- 셰이더 배경 — 표지 슬라이드와 4개 섹션 디바이더에만 사용
- 다크 모드 100%. 흰 배경 슬라이드 절대 금지.
- 청중: 현대자동차·기아자동차 구매·R&D 임원진 (한국어 발표)
- 분량: 25-30장 (이상적으로 27장)

[하지 말아야 할 것]
- 화려한 그라데이션 배경 애니메이션 (AI 티남)
- 통통 튀는 spring 애니메이션 (장난감 같음)
- 회전하는 로고
- 제목 아래 장식 라인 (AI 슬라이드의 전형적 단점)
- 스톡 일러스트 ("다양한 비즈니스 팀" 사진 등)
- 흰 배경
- 둥근 카드 모서리 8px+
- 파이 차트 (도넛이나 막대로 대체)

[강조하고 싶은 셀링포인트 3순위]
1. 한국 유일 수직계열화 — 소재→필터→완제품 자체 생산
2. 시장 지배력 — 삼성 100% / 코웨이 80% / 암웨이 한국 독점
3. CO₂ 필터 = 국내 유일 자체생산 + 한온시스템 공동개발

[참고 자료]
- 회사소개: Company introduction (Mar, 26).pptx
- 캐빈 필터: 3AC_현대기아_캐빈필터_제안서_2026.pptx, 시험성적서 PDF
- CO₂ 필터: CO2 Absorbent.pptx, CO2 filter proposal (20250311) with VOD.pptx
- 세트 사업: SEA IPC Proposals.pptx, Coway (ODM proposal - R2).pptx
- Motrex 레퍼런스 (경쟁사): https://www.motrex.co.kr/m26.php

[repo 안에서 반드시 읽어야 할 파일 우선순위]
1. README.md — 전체 의도
2. visual-direction.md — 디자인 헌법
3. content/00-deck-outline.md — 27장 구조
4. design-tokens/colors.css, motion.md, typography.md
5. data/animated-numbers.json — 모든 애니메이션 숫자
6. content/01-04-*.md — 슬라이드별 내용
```

---

## STEP 3 — 디자인 시스템 생성 후

1. "디자인 시스템 만들기" 버튼 → 생성 완료까지 대기 (몇 분)
2. 생성된 디자인 시스템 이름 확인 (예: "3AC × 현대·기아 캐빈 필터 제안 디자인 시스템")
3. 저(Claude Code)에게 알림: **"디자인 시스템 만들었어. 이제 슬라이드 데크 만들어줘"**
4. 그러면 제가:
   - 새 슬라이드 데크 프로젝트 생성
   - 방금 만든 디자인 시스템 선택
   - 27장 분량 프롬프트 자동 작성·전송
   - 결과 스크린샷으로 보여드리기
   - 인라인 코멘트로 다듬기 반복
   - 완성되면 Claude Code 핸드오프 받아 빌드·배포

---

## 자주 묻는 질문

**Q. GitHub repo를 꼭 만들어야 하나요?**
A. 아니요. 옵션 C (폴더 드래그)로 충분합니다. 단, 향후 수정 시 GitHub repo가 있으면 자동 동기화돼서 편합니다.

**Q. 자산(로고, 사진, 폰트)을 못 모았어요. 우선 진행 가능?**
A. 네. 디자인 시스템 일단 생성하고, 자산은 나중에 추가 업로드 가능합니다. 단 로고와 폰트는 처음부터 있어야 톤이 잘 잡힙니다.

**Q. ⑥번 텍스트를 그대로 붙여넣어도 되나요?**
A. 네. 사용자님 회사·업종 맞춤이라 그대로 사용 가능. 추가하실 게 있으면 [추가] 형태로 마지막에 넣어주세요.

**Q. 디자인 시스템 1개만 만들어도 되나요?**
A. 네. 이 발표 전용으로 1개면 충분합니다. 다른 청중용(투자 IR, 사내 보고)은 나중에 별도 시스템으로.

---

## repo 파일 인덱스 (참고)

```
3ac-presentation-system/
├── README.md                           (전체 개요)
├── package.json                        (기술 스택 시그널)
├── tailwind.config.js                  (컬러 토큰 코드)
├── _SETUP_GUIDE.md                     (← 이 파일, 사용자용)
├── visual-direction.md                 (디자인 헌법)
├── content/
│   ├── 00-deck-outline.md              (27장 구조)
│   ├── 01-company-intro.md             (Part 1 셀링포인트)
│   ├── 02-cabin-filter.md              (Part 2 셀링포인트)
│   ├── 03-co2-filter.md                (Part 3 셀링포인트)
│   └── 04-set-business.md              (Part 4 셀링포인트)
├── data/
│   ├── animated-numbers.json           (모든 카운트업 숫자)
│   └── proof-points.json               (고객·인증·특허 데이터)
├── design-tokens/
│   ├── colors.css                      (색상 토큰 + 사용 규칙)
│   ├── typography.md                   (폰트 규칙)
│   └── motion.md                       (애니메이션 규칙)
└── src/components/
    ├── HeroStat.tsx                    (예시: 카운트업 stat 컴포넌트)
    └── SlideShell.tsx                  (예시: 슬라이드 베이스 wrapper)
```
