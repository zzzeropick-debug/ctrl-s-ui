# Ctrl+S UI — Design Rules

**Rulebook v0.1** · reading time ~8 min · agents: call `get_design_rules` over MCP, humans: read on screen.

> 이 문서는 Ctrl+S UI의 모든 컴포넌트, 그리고 이 컴포넌트를 Claude Code / Cursor 같은 AI 에이전트가 조합해 만들 UI에 적용되는 **강제 규칙**입니다.
> 목표는 단 하나 — **"사람이 공들여 만든 것처럼 보이는 UI"**. 어디서나 반복되는 상투적인 패턴은 이름을 붙여 금지하고, 남는 표현 수단은 토큰 표와 체크리스트로 고정합니다.

**Three laws / 세 가지 원칙**

1. **Two voices, one skeleton — 하나의 골격, 두 가지 목소리.** 모든 컴포넌트는 에디토리얼(`swiss`)과 프로덕트(`product`) 테마 토큰만 바꿔 끼우면 전혀 다른 표정이 됩니다. 컴포넌트 코드 안에 색·반지름·그림자를 하드코딩하지 않습니다.
2. **Hierarchy from rhythm, not decoration — 위계는 장식이 아니라 리듬에서.** 크기·굵기·여백·헤어라인으로 위계를 만들고, 색은 한 가지 액센트(`--cs-accent`와 그 CTA 채움 변형 `--cs-cta-bg`)로 제한합니다.
3. **If it looks like a template, it's wrong — 템플릿처럼 보이면 틀린 것.** 그라디언트 배지, 반짝이, 둥둥 떠 있는 카드, 이모지 꼬리는 전부 반복되면 상투가 되는 장식입니다.

---

<!-- SECTION: banned -->
## 1. Banned Patterns — 절대 금지 목록

아래 패턴이 **한 픽셀이라도** 보이면 그 UI는 반려입니다. 컴포넌트 스니펫과 미리보기도 같은 목록을 기준으로 검사합니다.

| # | Banned pattern (EN) | 금지 패턴 (KR) | 왜 금지인가 | 대신 쓸 것 |
|---|---|---|---|---|
| B01 | Purple / indigo gradients (`#8B5CF6`, `#6366F1`, `#A855F7`, `to-purple-500`, `bg-gradient-to-r from-indigo…`) | 보라·인디고 그라디언트, `from-purple` 류 Tailwind 그라디언트 | 2023~ AI 생성 UI의 가장 강한 지문. 브랜드 개성이 아니라 모델 기본값 | 단색 fill. 강조가 필요하면 `--cs-accent` 하나만 |
| B02 | Neon / glow / aurora blobs, `box-shadow: 0 0 40px rgba(99,102,241,.6)`, blur-3xl 컬러 오브 | 네온 글로우, 오로라 블롭, 컬러 blur 배경 | 빛으로 위계를 만들면 스크린샷이 전부 같아짐 | 1px 헤어라인 또는 `--cs-shadow`(0 1px 2px rgba(0,0,0,.04)) |
| B03 | Nested rounded cards inside cards (radius 안에 radius) | 카드 속 카드, 둥근 박스 안의 둥근 박스 | 시각적 소음 + "AI가 컴포넌트를 겹쳐 놓은" 전형 | 카드 안은 헤어라인 구분선과 `surface-2` 면으로 분리. 안쪽은 `radius-sm` 0~10px 또는 radius 제거 |
| B04 | Fake SaaS badges: `v2.1.1`, `NEW`, `⚡ AI-Powered`, `BETA`, `50% OFF` 리본, 무의미한 그라디언트 칩 | 가짜 SaaS 배지·버전 뱃지·리본·그라디언트 칩 | 신뢰를 만드는 척하는 장식. 실제 버전 정보가 아니면 노이즈 | 진짜 상태만, 텍스트로: `Free` / `Pro` 정도의 1px 태그 |
| B05 | Floating decorative sparkles, ✨ emoji icons, 별가루, 떠다니는 원·blob 도형 | 반짝이 장식, ✨ 남발, 떠다니는 도형 | 장식을 얹으면 "AI 슬롭" 냄새가 바로 남 | 아이콘이 꼭 필요하면 1.5px stroke 인라인 SVG 한 개. 없어도 되면 넣지 않기 |
| B06 | Sloppy symmetric layouts: 모든 걸 3열 카드 그리드 + 가운데 정렬 제목 + 이모지 아이콘 | 균등 3열 카드 + 중앙 정렬 제목 + 이모지 아이콘 반복 | 템플릿 냄새. 정보 밀도와 리듬이 사라짐 | 비대칭 에디토리얼 그리드, 좌측 정렬 제목, 여백으로 리듬 만들기 (에디토리얼 그리드 참고) |
| B07 | Clunky triangle chat tails: CSS border-triangle, `clip-path: polygon(0 0, 100% 100%, 0 100%)` 꼬리 | 각진 삼각형 말풍선 꼬리 | 모서리 곡률과 따로 놀아서 조잡해 보임 | 버블 모서리 곡률을 이어받는 **곡선 SVG 패스** 꼬리 (`chat-bubbles` 참고) |
| B08 | All-caps tiny letter-spaced eyebrow on every section + emoji headings | 모든 섹션에 대문자 자간 eyebrow + 이모지 제목 | 강조가 남발되면 아무것도 강조되지 않음 | eyebrow는 페이지당 1~2개. 제목은 emoji 없이 활자로 |
| B09 | Meaningless `blur` glassmorphism everywhere, `backdrop-blur` 카드 남발 | 유리효과(glassmorphism) 남발 | 가독성 저하 + 유행 지문 | 불투명 `--cs-surface`. blur는 sticky 헤더 정도만 허용 |
| B10 | Fake data chrome: 가짜 그래프 장식(축 없는 sparkline, 의미 없는 도넛), `Lorem ipsum`, `John Doe` | 가짜 데이터·가짜 차트 장식 | 디테일이 없는 척하는 장식 | 실제 값 + 판독 가능한 라벨. 예시 데이터는 도메인이 보이게 (예: `12월 18일 · 1,420명`) |
| B11 | Gradient text (`bg-clip-text`), rainbow borders, conic-gradient rings | 그라디언트 텍스트, 무지개 테두리 | AI 랜딩페이지 1번 지문 | 단색 텍스트. 강조는 굵기와 크기로 |
| B12 | Bouncy / looping / confetti animation, shake 에러, 1초 넘는 바운스 | 바운스 루프, 컨페티, 흔들리는 에러 | 산만하고 싸구려처럼 보임 | 테마의 모션 커브로 110~420ms, 한 번만. press는 `scale(.98)` 정도 |
| B13 | Hard red error boxes, 형광 success 배너, 경고 아이콘 남발 | 빨간 박스 에러, 형광 성공 배너 | 공격적이고 조잡 | 1px 테두리 색 전환 + 헬퍼 문장 + 작은 체크 (smart-input 참고) |
| B14 | Emoji as UI icons / flags / arrows in chrome | UI 아이콘 대신 이모지 | 플랫폼마다 다르게 렌더 + 싸구려 느낌 | 인라인 SVG (1.5px stroke, currentColor) 또는 텍스트 기호 `↑ ↓ ↵` |
| B15 | Hard-coded colors that ignore the active theme | 테마 토큰 무시한 하드코딩 색 | `swiss`/`product` 전환이 깨짐 | 모든 색·반지름·그림자·모션은 `--cs-*` 변수만 사용 |

**One-accent rule (단일 액센트 규칙):** 화면 하나에 액센트 색은 하나 — `--cs-accent`(포인트)와 그 채움 변형 `--cs-cta-bg`(작은 흰 글자가 올라가는 CTA·주요 버튼·말풍선 배경)뿐입니다. 상태 색(`--cs-ok`, `--cs-warn`, `--cs-danger`)은 상태 표시에만 쓰고 장식으로 쓰지 않습니다.
<!-- /SECTION: banned -->

---

<!-- SECTION: tokens -->
## 2. Token Tables — 정확한 값

모든 토큰은 CSS 변수 `--cs-*`로만 노출됩니다. 아래 값은 `mcp-server/registry.json → tokens`와 **글자 하나까지 같아야** 합니다 (빌드 스크립트가 같은 원본에서 생성).

### 2.1 `swiss` — Editorial Monotone (에디토리얼)

종이 같은 화이트/잉크 블랙, **1px 헤어라인**, **0–4px 모서리**, **그림자 0**, 로열 블루 하나.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--cs-paper` | `#F6F6F4` | `#0E0E0D` | 페이지 바탕 |
| `--cs-surface` | `#FFFFFF` | `#151514` | 카드·패널 면 |
| `--cs-surface-2` | `#EFEFEA` | `#1C1C1A` | 단계 면, 버블(in) |
| `--cs-surface-3` | `#E3E2DC` | `#282824` | 스켈레톤·비활성 막대 |
| `--cs-ink` | `#111111` | `#F1F0EA` | 본문·제목 |
| `--cs-ink-2` | `#4E4E49` | `#A7A69F` | 보조 텍스트 |
| `--cs-ink-3` | `#64645D` | `#86857D` | 캡션·메타 |
| `--cs-line` | `#D9D8D1` | `#2B2B27` | 헤어라인 (일반) |
| `--cs-line-strong` | `#111111` | `#F1F0EA` | 헤어라인 (강조·포커스되는 경계) |
| `--cs-field-border` | `#111111` | `#F1F0EA` | 입력 필드 테두리 (WCAG 1.4.11 3:1 이상) |
| `--cs-accent` | `#2563EB` | `#6A96FF` | 유일한 액센트 (로열 블루) — 인디케이터·포커스·선택. 작은 흰 글자가 올라가는 CTA 채움은 `--cs-cta-bg` (여기서는 같은 값 · 흰 글자 AA 5.17:1) |
| `--cs-accent-ink` | `#FFFFFF` | `#07101F` | 액센트/CTA 채움 위 텍스트 |
| `--cs-cta-bg` | `#2563EB` | `#6A96FF` | CTA·주요 버튼·말풍선 등 작은 accent-ink 글자가 올라가는 단색 채움 (accent-ink 대비 AA ≥ 4.5:1) |
| `--cs-accent-soft` | `#E8EEFC` | `#18243D` | 선택·호버 배경 |
| `--cs-accent-text` | `#1D4ED8` | `#6A96FF` | 작은 accent 텍스트·링크 (accent-soft·surface·surface-2·paper 위 AA ≥ 4.5:1) |
| `--cs-ok` / `--cs-ok-soft` | `#0E7A4B` / `#E2F1E9` | `#4FC08C` / `#12291F` | 성공 상태 |
| `--cs-warn` / `--cs-warn-soft` | `#94590A` / `#F7EEDC` | `#E0A44D` / `#2A2113` | 경고 상태 |
| `--cs-danger` / `--cs-danger-soft` | `#BF2E17` / `#FAE8E4` | `#F27C64` / `#301813` | 오류 상태 |
| `--cs-inverse` / `--cs-inverse-ink` | `#111111` / `#F6F6F4` | `#F1F0EA` / `#0E0E0D` | 토스트 등 반전 면 |
| `--cs-overlay` | `rgba(17,17,17,.34)` | `rgba(0,0,0,.62)` | 모달·시트 배경 |
| `--cs-radius-sm` / `--cs-radius` / `--cs-radius-lg` / `--cs-radius-pill` | `0px` / `2px` / `4px` / `2px` | `0px` / `2px` / `4px` / `2px` | 모서리 (에디토리얼은 알약도 2px) |
| `--cs-border` | `1px` | `1px` | 헤어라인 두께 |
| `--cs-shadow` / `--cs-shadow-lift` | `none` / `none` | `none` / `none` | **그림자 없음** |
| `--cs-dur-fast` / `--cs-dur` / `--cs-dur-slow` | `110ms` / `180ms` / `300ms` | 동일 | 모션 길이 |
| `--cs-ease` | `cubic-bezier(.2,.7,.2,1)` | 동일 | 모션 커브 (단호하게, 오버슈트 없음) |

### 2.2 `product` — Clean Product UI (Clean Product craft)

부드럽게 층을 이룬 뉴트럴, **10–16px 모서리**, **0 1px 2px rgba(0,0,0,.04)**, 스프링 감각의 전환.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--cs-paper` | `#F2F4F7` | `#0C0E12` | 페이지 바탕 |
| `--cs-surface` | `#FFFFFF` | `#14171C` | 카드·패널 면 |
| `--cs-surface-2` | `#F1F4F8` | `#1B1F25` | 단계 면, 버블(in) |
| `--cs-surface-3` | `#E6EAF0` | `#262B33` | 스켈레톤·비활성 막대 |
| `--cs-ink` | `#191F28` | `#F1F3F5` | 본문·제목 |
| `--cs-ink-2` | `#4E5968` | `#A7B0BC` | 보조 텍스트 |
| `--cs-ink-3` | `#646E7C` | `#808B99` | 캡션·메타 |
| `--cs-line` | `#E3E7EC` | `#232830` | 헤어라인 (일반) |
| `--cs-line-strong` | `#CBD2DB` | `#363D48` | 헤어라인 (강조) |
| `--cs-field-border` | `#7C8797` | `#606C7D` | 입력 필드 테두리 — 표면 위 3.64:1(라이트)·3.37:1(다크), surface-2 위 3.30:1·3.10:1 (WCAG 1.4.11 3:1 이상) |
| `--cs-accent` | `#3182F6` | `#4C91FF` | 브랜드 포인트 액센트 (프로덕트 블루 · 인디케이터·포커스·선택용). 흰 글자 대비 3.71:1 — 큰 글자·UI 요소 한정, 본문 AA 미충족 |
| `--cs-accent-ink` | `#FFFFFF` | `#05101F` | 액센트/CTA 채움 위 텍스트 |
| `--cs-cta-bg` | `#2563EB` | `#4C91FF` | CTA·주요 버튼·말풍선 등 작은 accent-ink 글자가 올라가는 단색 채움 — 라이트 `#FFFFFF` 대비 **5.17:1 (명암비 AA 기준 4.5:1 충족)**, 다크 6.18:1 |
| `--cs-accent-soft` | `#E7F1FF` | `#15263F` | 선택·호버 배경 |
| `--cs-accent-text` | `#1D4ED8` | `#4C91FF` | 작은 accent 텍스트·링크 — accent-soft 위 5.88:1(라이트)·4.93:1(다크), surface-2 위 6.07:1·5.36:1 (AA ≥ 4.5:1) |
| `--cs-ok` / `--cs-ok-soft` | `#087A4D` / `#E3F5ED` | `#37C08A` / `#10261E` | 성공 상태 |
| `--cs-warn` / `--cs-warn-soft` | `#A96504` / `#FAF0DF` | `#E2A54A` / `#2A2012` | 경고 상태 |
| `--cs-danger` / `--cs-danger-soft` | `#CE343A` / `#FDECEC` | `#F0636A` / `#2C1518` | 오류 상태 |
| `--cs-inverse` / `--cs-inverse-ink` | `#191F28` / `#FFFFFF` | `#2E3540` / `#F1F3F5` | 토스트 등 반전 면 |
| `--cs-overlay` | `rgba(16,24,40,.38)` | `rgba(4,6,10,.66)` | 모달·시트 배경 |
| `--cs-radius-sm` / `--cs-radius` / `--cs-radius-lg` / `--cs-radius-pill` | `10px` / `12px` / `16px` / `999px` | `10px` / `12px` / `16px` / `999px` | 모서리 |
| `--cs-border` | `1px` | `1px` | 헤어라인 두께 |
| `--cs-shadow` | `0 1px 2px rgba(0,0,0,.04)` | `0 1px 2px rgba(0,0,0,.35)` | 기본 elevation (속삭이듯) |
| `--cs-shadow-lift` | `0 8px 24px rgba(16,24,40,.10), 0 1px 2px rgba(0,0,0,.04)` | `0 12px 32px rgba(0,0,0,.5)` | 모달·시트·토스트 elevation |
| `--cs-dur-fast` / `--cs-dur` / `--cs-dur-slow` | `140ms` / `260ms` / `420ms` | 동일 | 모션 길이 |
| `--cs-ease` | `cubic-bezier(.22,1,.36,1)` | 동일 | 모션 커브 (스프링처럼 감속) |

> **액센트 / CTA 대비 메모:** `product` 라이트의 브랜드 포인트 색 `--cs-accent: #3182F6`는 그대로 유지합니다. 이 색 위의 흰 글자(`--cs-accent-ink: #FFFFFF`)는 **3.71:1**이라 큰 글자(24px 이상, 또는 18.66px 이상 굵게)와 UI 컴포넌트 경계·면(WCAG 1.4.11 비텍스트 3:1 이상)에는 적합하지만 **본문 크기 일반 텍스트의 WCAG AA(4.5:1)는 충족하지 않습니다.** 그래서 작은 흰 글자가 올라가는 CTA·주요 버튼·말풍선·배지의 단색 채움은 별도 토큰 `--cs-cta-bg`를 씁니다 — `product` 라이트 `#2563EB`(흰 글자 대비 **5.17:1 · AA 통과**), `swiss` 라이트 `#2563EB`(5.17:1), `swiss` 다크 `#6A96FF`(6.73:1), `product` 다크 `#4C91FF`(6.18:1). `--cs-accent`는 인디케이터·포커스 링·선택 배경 같은 비텍스트 포인트에 씁니다. **작은 accent 글자(링크·활성 토글·단계 번호)는 `--cs-accent-text`**를 씁니다 — 라이트 두 블록 `#1D4ED8`, 다크 두 블록은 accent와 같은 값(`#4C91FF` / `#6A96FF`). accent-soft 위 5.88:1 / 4.93:1 / 5.77:1 / 5.46:1, surface·surface-2·paper 위도 모두 5.36:1 이상으로 AA(4.5:1)를 넘습니다(`--cs-accent` 자체는 swiss 라이트에서 accent-soft 위 4.45:1이라 작은 텍스트에 쓰지 않습니다). **입력 필드 테두리는 `--cs-field-border`** — 라이트 `#7C8797`(표면 3.64:1 · surface-2 3.30:1), 다크 `#606C7D`(표면 3.37:1 · surface-2 3.10:1), swiss는 `#111111`/`#F1F0EA`(16:1 이상)로 WCAG 1.4.11(3:1)을 충족합니다. 본문 텍스트 pairing은 `ink` / `ink-2` / `ink-3`를 쓰세요. `preview/index.html`에 실제로 렌더되는 모든 텍스트를 4개 테마×모드에서 전수 실측한 최저값은 **4.60:1**(`--cs-ink-3` on `--cs-surface-2`, Editorial dark)이며, 모든 본문·캡션·상태 텍스트가 AA 4.5:1 이상입니다. 이는 토큰 쌍 전체가 아니라 실제 렌더 텍스트와 허용 페어링 기준입니다 — `--cs-warn` on paper/surface-2/warn-soft(product light 4.19/4.18/4.09), `--cs-danger` on danger-soft(4.40), `--cs-ink-3` on surface-3(swiss dark 3.99 · product light 4.28 · product dark 4.11)은 텍스트로 쓰지 마세요. 이 명암비 수치는 자동 명암비(contrast) 검사 결과이며, WCAG 전체 준수 인증은 아닙니다 — 키보드 동작·의미 구조·포커스 순서·스크린리더 동작은 별도 검사 범위입니다.

### 2.3 공통 활자·간격

| 항목 | 값 |
|---|---|
| `--cs-font` | `'Ctrl+S Sans','Ctrl+S Sans KR','Inter Variable','Pretendard Variable',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans CJK KR','Apple SD Gothic Neo',sans-serif` — 라틴은 Inter 서브셋(`Ctrl+S Sans`), 한글은 Pretendard 서브셋(`Ctrl+S Sans KR`)으로 자동 낙하. 서브셋은 OFL FAQ 2.6에 따라 이름을 바꾼 Modified Version이며 `preview/index.html`에만 내장됩니다 |
| `--cs-font-mono` | `ui-monospace,'SF Mono',Menlo,Consolas,monospace` — 숫자 판독·kbd·eyebrow만 |
| Display | `clamp(40px, 5.2vw, 74px)` / line-height `1.08` / letter-spacing `-0.022em` / weight `800` (프로덕트: `-0.02em` / `770`) |
| H2 | `clamp(24px, 2.6vw, 34px)` / `1.15` / `-0.035em` / `760` |
| H3 | `18.5px` / `1.25` / `-0.03em` / `720` |
| Body | `15px` / `1.55` / `-0.011em` / `450` |
| Small | `13px` / `1.62` / `-0.008em` / `450` |
| Caption / Micro | `12px` / `1.45` · `11px` / `1.3` / uppercase `0.1em` / `650` |
| Spacing | `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 px` (4px 베이스) |
| 숫자 | 항상 `font-variant-numeric: tabular-nums` (가격·통계·시간·판독값) |
| 한글 줄바꿈 | 긴 문장은 `word-break: keep-all` + `text-wrap: balance`(제목) |

**Switching themes — 테마 전환:** `<html data-theme="swiss|product" data-mode="light|dark">` 속성 하나만 바꾸면 10개 컴포넌트가 전부 바뀝니다(화면 라벨은 `Editorial` / `에디토리얼` ↔ `Product` / `프로덕트`). 컴포넌트 내부에서 `html[data-theme=…]`를 참조하는 예외는 **레이아웃 성격의 차이**(예: 그리드 간격) 두세 군데뿐이며, 색·반지름·그림자·모션은 전부 토큰으로 처리합니다.
<!-- /SECTION: tokens -->

---

<!-- SECTION: craft -->
## 3. Component Craft Checklist — 컴포넌트 제작 규칙

### 3.1 All components — 공통 규칙

1. **Tokens only.** 색·반지름·그림자·모션에 리터럴을 쓰지 않는다. `var(--cs-*)`만.
2. **One hairline, one accent.** 경계는 1px `--cs-line`(중요한 곳만 `--cs-line-strong`). 액센트는 활성/선택/주요 버튼 1곳.
3. **Interactive states.** `:hover`, `:active`(product는 `scale(.98)`), `:focus-visible`(2px `--cs-accent`, offset 2px)를 반드시 정의.
4. **Real motion, short.** 110–420ms, 한 번만. `prefers-reduced-motion: reduce`에서 전환·셔머를 끈다.
5. **Labels in both languages.** 모든 라벨은 `data-i18n`으로 KR/EN 전환 가능. 한글 라벨은 `word-break: keep-all`.
6. **No layout jump.** 상태 전환(탭·스켈레톤·검증·드로어)은 `min-height` 또는 동일 크기 그리드로 높이를 예약한다.
7. **Numbers stay put.** `tabular-nums` 없이 가격·카운트를 애니메이션하지 않는다.
8. **A11y wiring.** 실제 `<button>`/`<input>`/`role`, `aria-expanded`·`aria-selected`·`aria-live`·`aria-controls`를 상태와 동기화.

### 3.2 Per-component notes — 컴포넌트별 포인트

| # | Component | Tier | 반드시 지킬 것 |
|---|---|---|---|
| 01 | Command Palette | Free | ⌘K/Ctrl+K 토글, 입력 즉시 필터, ↑↓ 순환, Enter 실행, Esc 닫기, 결과 없음 상태. 활성 행은 에디토리얼=2px 액센트 바 + `accent-soft`, 프로덕트=`accent-soft` 알약. **아이콘 남발 금지** — 그룹 라벨 + 이름 + kbd면 충분 |
| 02 | Segmented Tabs | Free | 인디케이터는 **실측**(`offsetLeft`/`offsetWidth`)으로 이동. 1/3 고정 금지. 탭 라벨 너비가 언어마다 달라도 맞아야 함. 패널 `min-height` 고정. ←/→/Home/End |
| 03 | Pricing / Billing Toggle | Pro | 숫자만 rAF로 이징(KR `19,000원 / 월` ↔ `15,000원 / 월`, EN `$19 / mo` ↔ `$15 / mo`), `tabular-nums`, 카드 전체는 움직이지 않음. 결제 문구·절약 라벨 동시 교체 |
| 04 | Toast + Undo Stack | Free | `column-reverse` 스택 최대 3개. Undo는 **실제로 상태를 되돌림**(메시지가 "복원됨"으로 바뀜). 색 배너 금지 — 반전 스트립 + 액션 + 작은 닫기 |
| 05 | Kanban Mini-Card | Pro | 드로어는 `grid-template-rows: 0fr → 1fr`(+`overflow:hidden`), 체브론 동시 회전, `aria-expanded`/`aria-controls`. 카드 안에 또 둥근 카드 금지 — 헤어라인 + `surface-2` 면으로만 |
| 06 | Chat / Reply Bubbles | Pro | 꼬리는 **곡선 SVG 패스**(20×24, 버블과 같은 fill). 꼬리가 붙는 쪽 모서리는 14px(나머지 모서리 20px), 꼬리 텍스트는 오른쪽 아래, 받은 쪽 왼쪽 아래(mirror, scaleX(-1)). 채팅 컨테이너는 `--cs-surface` — 받은 버블 `--cs-surface-2`가 모든 테마×모드에서 보이도록 `--cs-paper`를 쓰지 않음. 연속 메시지는 마지막에만 꼬리. CSS 삼각형·clip-path 금지. 입력 후 Enter로 말풍선 추가 |
| 07 | Metric Strip + Sparkline | Free | 막대는 실제 `<button>`(hover=focus=readout 갱신), 액센트는 활성 막대 1개만. 그라디언트·글로우·둥근 소시지 막대 금지(에디토리얼 1px / 프로덕트 4px 반지름) |
| 08 | Confirm Sheet | Pro | 데스크톱 오른쪽 시트 / <640px 바텀 시트(핸들 36×4). Esc·배경 클릭 닫기 + 포커스 복귀. `role=dialog aria-modal=true`. 네이티브 `alert/confirm` 금지. 요약은 dt/dd 헤어라인 — 색 배지 금지 |
| 09 | Smart Input | Pro | 입력 중 실시간 검증. 필드는 항상 1px 헤어라인 — invalid=`--cs-danger` 테두리+헬퍼, valid=`--cs-ok`+16px 체크. 빨간 채움 박스·흔들기 금지. `aria-invalid`·`aria-describedby`·`aria-live` |
| 10 | Skeleton → Reveal Card | Free | 셔머는 `surface-2 → surface-3 → surface-2`만(화이트 플래시·컬러 금지). 스켈레톤 크기 = 최종 콘텐츠 크기. 리빌은 6px 상승 + 페이드, 바운스 없음. `aria-busy` |

### 3.3 Craft quick test — 30초 자가 점검
- [ ] 스크린샷을 흑백으로 만들어도 위계가 읽히는가?
- [ ] 액센트 색을 뺐을 때 깨지는 곳이 "활성/주요 버튼"뿐인가?
- [ ] 없어도 되는 장식(아이콘·배지·그림자)을 하나라도 뺐는가?
- [ ] 다른 테마로 바꿨을 때 10개 컴포넌트가 **전부** 바뀌는가?
- [ ] 한국어와 영어 라벨이 둘 다 레이아웃을 깨지 않는가?
<!-- /SECTION: craft -->

---

<!-- SECTION: motion -->
## 4. Motion & Interaction — 모션 규칙

| 원칙 | 내용 |
|---|---|
| Curve | `swiss`: `cubic-bezier(.2,.7,.2,1)` — 빠르고 단호하게, 오버슈트 없음 · `product`: `cubic-bezier(.22,1,.36,1)` — 스프링처럼 감속 |
| Durations | fast `110/140ms` · base `180/260ms` · slow `300/420ms` (에디토리얼/프로덕트) |
| Reveal / enter | `opacity 0→1` + `translateY(6~12px)` + (product만) `scale(.98→1)` — 한 번만, `animation-fill-mode: both` |
| Exit | 더 짧게: `opacity → 0`, `translateY(6px)`, 180ms |
| Press | product `transform: scale(.98)` on `:active` · swiss `translateY(1px)` 또는 무변화 |
| Drawer / sheet | `grid-template-rows 0fr↔1fr`(카드), `transform: translateX/Y(105%)→0`(시트) |
| Indicator | 반드시 `transform`/`width` 전이 (layout 속성 애니메이션 금지) |
| Number tween | `requestAnimationFrame` + easeOutCubic ~360ms, `tabular-nums` |
| Shimmer | `background-position` 1.4s linear infinite, neutral 톤만 |
| 금지 | 무한 반복 바운스, 컨페티, 1초 넘는 스프링, shake 에러, 레이아웃 재배치를 유발하는 height 애니메이션 |
| 접근성 | `@media (prefers-reduced-motion: reduce)`에서 전환·셔머·리빌 모션을 끄고 즉시 상태 전환 |

**Theme switch (테마 전환):** 전환 순간 180ms 동안 `background-color / color / border-color / box-shadow`만 크로스페이드(`html.is-theming`). 위치·크기는 즉시 바뀌어야 하므로 transform 전이는 이때 덮어쓰지 않는다.
<!-- /SECTION: motion -->

---

<!-- SECTION: copy -->
## 5. Copy & Tone — 카피 톤

| 항목 | KR (기본) | EN |
|---|---|---|
| 말투 | 해요체, 짧고 담백하게. 느낌표는 아껴서 | Plain, short, no exclamation spam |
| 버튼 | 동사로 끝내기: `초대 링크 만들기`, `다시 불러오기`, `초대 보내기` | Verb-first: `Create link`, `Reload`, `Send invite` |
| 상태 문장 | 결과를 사실만: `초안 v3 삭제됨`, `초대 링크가 복사됐어요 · 7일간 유효` | Fact only: `Draft v3 deleted` |
| 안내 문장 | 이유를 한 줄 덧붙임: `링크가 있는 사람은 누구나 열 수 있으니…` | One-line reason after the fact |
| 금지 | `혁신적인`, `완벽한`, `지금 바로!`, `🚀`, `✨`, 가짜 수치·가짜 후기 | `revolutionary`, `seamless`, `supercharge`, fake metrics |
| 숫자 표기 | `19,000원 / 월`, `12월 25일`, `1,420명`, `D-2` | `$19 / mo`, `Dec 25`, `1,420` (native currency) |
| 용어 | 컴포넌트, 테마, 토큰, 스켈레톤, 드로어, 시트, 판독값(readout) | component, theme, token, skeleton, drawer, sheet, readout |
<!-- /SECTION: copy -->

---

<!-- SECTION: checklist -->
## 6. Ship Checklist — 납품 전 10칸 게이트

AI 에이전트가 `get_component`로 스니펫을 붙여넣은 뒤, 아래 10개를 **모두** 통과시켜야 합니다. 하나라도 실패하면 반려.

- [ ] **01 · Tokens** — 색·반지름·그림자·모션에 하드코딩 값이 없고 `--cs-*` 변수만 쓰인다.
- [ ] **02 · Banned scan** — B01~B15 중 해당하는 패턴이 0개다 (보라 그라디언트·네온·중첩 카드·가짜 배지·반짝이·삼각형 꼬리 포함).
- [ ] **03 · Dual theme** — 에디토리얼(`data-theme="swiss"`) ↔ 프로덕트(`"product"`) 전환 시 이 컴포넌트의 모양이 눈에 띄게 바뀐다 (최소 모서리·그림자·테두리·모션).
- [ ] **04 · Dark mode** — `data-mode="dark"`에서 텍스트 대비가 유지되고 `--cs-inverse` 등 반전 면이 깨지지 않는다.
- [ ] **05 · Interaction** — hover / active / focus-visible / disabled 상태가 모두 정의돼 있다.
- [ ] **06 · Keyboard & Esc** — 오버레이류는 Esc로 닫히고, 트리거로 포커스가 돌아온다. 탭·리스트는 방향키가 동작한다.
- [ ] **07 · A11y wiring** — 실제 버튼/인풋, `aria-*`가 상태와 동기화, 라이브 리전이 적절히 붙어 있다.
- [ ] **08 · Motion restraint** — 110~420ms, 한 번만. `prefers-reduced-motion`에서 꺼진다. 숫자는 `tabular-nums`.
- [ ] **09 · Copy** — KR/EN 라벨 모두 자연스럽고, 금지 카피(혁신·완벽·이모지 남발)가 없다. 한글은 `keep-all`.
- [ ] **10 · Layout** — 390px 모바일에서 가로 스크롤이 없고, 상태 전환 시 레이아웃 점프가 없다. 콘솔 에러 0.

### 검수 방법
- 에이전트: `get_design_rules({ section: 'checklist' })`로 이 체크리스트를 그대로 불러와 10개 항목을 확인하세요.
- 사람: `preview/index.html`에서 Free 5종을 Copy code로 꺼내 쓰고, 아래 10개 항목을 확인하세요. Pro 5종의 스니펫은 Pro 패키지에 포함됩니다.
<!-- /SECTION: checklist -->

---

*Ctrl+S UI · Design Rules v0.1*
