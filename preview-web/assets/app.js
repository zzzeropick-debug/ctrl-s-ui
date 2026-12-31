(function () {
  'use strict';

  /* ============================================================
     i18n dictionary (ko / en)
     ============================================================ */
  var I18N = {
    ko: {
      'skip': '본문으로 건너뛰기',
      'brand.sub': '듀얼 테마 UI 키트 · 컴포넌트 10종',
      'view.label': '보기',
      'view.components': '컴포넌트',
      'view.guide': '사용법',
      'theme.label': '테마',
      'theme.product': '프로덕트',
      'theme.editorial': '에디토리얼',
      'mode.light': '라이트',
      'mode.dark': '다크',
      'hero.kicker': 'CTRL+S UI · 무료 5종 컴포넌트 · 무료 MCP 포함',
      'hero.title': '깔끔한 UI,\n바로 사용하기',
      'hero.lead': '클린 프로덕트 UI와 에디토리얼 모노톤. 같은 10개 컴포넌트가 토큰만 바꾸면 전혀 다른 표정이 됩니다. 복사해서 바로 쓸 수 있게 다듬었어요.',
      'hero.palette': '커맨드 팔레트 열기',
      'hero.browse': '10종 훑어보기',
      'hero.fact.components': '컴포넌트',
      'hero.fact.modes': '테마 × 모드',
      'hero.fact.tiers': 'Free / Pro',
      'hero.fact.tokens': '토큰 / 테마',
      'spec.paper': '바탕',
      'spec.surface': '표면',
      'spec.accent': '액센트',
      'spec.cta': 'CTA 배경',
      'spec.radius': '모서리',
      'spec.elevation': '그림자',
      'spec.motion': '모션',
      'grid.title': '컴포넌트 10종',
      'grid.sub': '카드는 전부 실제로 동작해요. Free 5종은 지금 테마·모드로 토큰을 채운 스니펫을 복사할 수 있고, Pro 5종은 미리보기만 열려 있어요.',
      'tier.free': 'Free',
      'tier.pro': 'Pro',
      'copy.label': '코드 복사',
      'copy.copied': '복사됨 ✓',
      'copy.failed': '복사 실패',
      'copy.inlineTokens': '색·글꼴 포함',
      'copy.tokensOff': '토큰 제외',
      'copy.fallback.eyebrow': '직접 복사',
      'copy.fallback.title': '이 환경에서는 자동 복사가 막혀 있어요',
      'copy.fallback.label': '복사할 텍스트',
      'copy.fallback.hint': '텍스트를 전체 선택해 두었어요. ⌘C / Ctrl+C를 누르거나, 길게 눌러 복사해 주세요.',
      'copy.fallback.retry': '다시 시도',
      'copy.fallback.close': '닫기',
      'copy.fallback.live': '자동 복사가 막혀 있어 직접 복사 창을 열었어요',
      'copy.fallback.stillBlocked': '아직 막혀 있어요 — 아래 텍스트를 직접 선택해 복사해 주세요.',
      'toast.copied': '복사했어요',
      'lock.note': 'Pro 전용 컴포넌트 · 라이브 미리보기만 열려 있어요. 스니펫은 Pro 패키지에 포함됩니다.',
      'footer.note': 'Ctrl+S UI · 무료 티어 — 무료 컴포넌트 5종 + 무료 MCP 서버. Pro 5종은 미리보기만 열려 있어요.',
      'footer.rule': '규칙: 보라색 그라디언트 · 네온 글로우 · 카드 속 카드 · 가짜 배지 · 각진 꼬리 없이.',

      /* 01 */
      'c01.title': '커맨드 팔레트',
      'c01.sub': '⌘K · 실시간 검색 · ↑↓ Enter Esc',
      'c01.desc': '⌘K 또는 버튼으로 모달처럼 열리고, 입력하는 즉시 필터링돼요. ↑↓로 이동하고 Enter로 실행, Esc로 닫습니다. 열지 않을 땐 카드 안에서 그대로 쓸 수 있어요.',
      'c01.open': '커맨드 팔레트 열기',
      'c01.placeholder': '명령 검색…',
      'c01.empty': '일치하는 명령이 없어요',
      'c01.ran': '실행됨',
      'c01.hintMove': '이동',
      'c01.hintSelect': '선택',
      'c01.hintClose': '닫기',
      'grp.work': '작업',
      'grp.view': '보기',
      'grp.help': '도움말',
      'pal.new': '새 프로젝트 만들기',
      'pal.invite': '초대 링크 복사',
      'pal.theme': '테마 바꾸기',
      'pal.jump': '컴포넌트로 이동',
      'pal.docs': '사용법 열기',

      /* 02 */
      'c02.title': '슬라이딩 인디케이터 탭',
      'c02.sub': '실측 인디케이터 · ←/→ 키보드 · 패널 크로스페이드',
      'c02.desc': '활성 탭의 실제 위치와 너비를 읽어 인디케이터가 미끄러집니다. 에디토리얼은 2px 액센트 밑줄, 프로덕트는 라벨 뒤로 흰 알약이 움직여요.',
      'c02.tab.overview': '개요',
      'c02.tab.tokens': '토큰',
      'c02.tab.motion': '모션',
      'c02.p1.swiss': '1px 헤어라인, 그림자 0개. 위계는 여백과 활자 리듬으로 만듭니다. 탭은 라벨 폭이 언어마다 달라도 인디케이터가 정확히 맞춰져요.',
      'c02.p1.product': '부드러운 표면, 헤어라인 1px, 옅은 그림자. 위계는 여백과 활자 리듬으로 만듭니다. 탭은 라벨 폭이 언어마다 달라도 인디케이터가 정확히 맞춰져요.',
      'c02.kv.radius': '모서리',
      'c02.kv.border': '테두리',
      'c02.kv.shadow': '그림자',
      'c02.kv.dur': '모션 길이',
      'c02.kv.curve': '모션 커브',
      'c02.p3.swiss': '빠르고 단호하게, 오버슈트 없이. 180ms 안에 끝납니다.',
      'c02.p3.product': '스프링처럼 감속해요. 260ms 동안 부드럽게 멈춥니다.',

      /* 03 */
      'c03.title': '요금제 · 결제 주기 토글',
      'c03.sub': '월 ↔ 연 전환 · 숫자 rAF 이징 · tabular-nums',
      'c03.desc': '썸은 미끄러지고 가격 숫자는 19,000원과 15,000원 사이를 이징합니다. 숫자 폭이 고정돼 있어 전환 중에도 줄이 흔들리지 않아요.',
      'c03.monthly': '월 결제',
      'c03.yearly': '연 결제',
      'c03.save': '2개월 무료',
      'c03.per': ' / 월',
      'c03.note.monthly': '매월 19,000원 결제 · 언제든 해지',
      'c03.note.yearly': '연 180,000원 결제 · 월 환산 15,000원',
      'c03.f1': '컴포넌트 10종 + 토큰 2종',
      'c03.f2': 'MCP 서버 · 무제한 호출',
      'c03.f3': '구독 중 모든 기능 · v1.x 업데이트',

      /* 04 */
      'c04.title': '토스트 + 실행 취소 스택',
      'c04.sub': '여러 번 눌러 스택 · Undo가 실제로 되돌려요',
      'c04.desc': '오른쪽 아래에서 토스트가 쌓이고 최대 3개까지만 남아요. 실행 취소를 누르면 메시지가 복원 상태로 바뀌고, 6초 뒤 조용히 사라집니다.',
      'c04.delete': '초안 삭제',
      'c04.sync': '동기화',
      'c04.hint': '여러 번 눌러 보세요 — 오른쪽 아래에 최대 3개까지 쌓여요',
      'c04.sample': '초안 v3 삭제됨',
      'c04.sample.restored': '초안 v3 복원됨',
      'c04.replay': '샘플 다시 보기',
      'c04.deleted': '초안 v{n} 삭제됨',
      'c04.restored': '초안 v{n} 복원됨',
      'c04.synced': '모두 최신 상태예요',
      'c04.undo': '실행 취소',
      'c04.dismiss': '닫기',

      /* 05 */
      'c05.title': '파이프라인 칸반 미니 카드',
      'c05.sub': '카드를 눌러 디테일 드로어 펼치기 · 체크리스트 동작',
      'c05.desc': '드로어는 grid-template-rows 0fr → 1fr로 실제로 펼쳐지고 화살표도 함께 돌아갑니다. 카드 안에 둥근 카드를 또 넣지 않고, 헤어라인과 단계 면으로만 나눠요.',
      'c05.col': '진행 중',
      'c05.hint': '눌러서 펼치기',
      'c05.c1.title': '온보딩 이메일 3단계 검수',
      'c05.c1.tag': '카피',
      'c05.c1.body': '첫 메일의 첫 문장을 줄이고, 두 번째 CTA를 하나로 합칩니다.',
      'c05.c1.k1': '제목 2안 비교',
      'c05.c1.k2': 'CTA 문구 확정',
      'c05.c1.k3': '모바일 미리보기',
      'c05.c2.title': '요금제 토글 카피 점검',
      'c05.c2.tag': 'UI',
      'c05.c2.body': '월·연 전환 때 숫자 폭이 흔들리지 않는지 확인합니다.',
      'c05.c2.k1': '연 결제 문구 검수',
      'c05.owner': '담당',
      'c05.ownerVal': '서진 · 하람',
      'c05.due': '마감',
      'c05.dueVal': '12월 27일',

      /* 06 */
      'c06.title': '실제 같은 채팅 · 답장 버블',
      'c06.sub': '곡선 SVG 꼬리 · 각진 삼각형 없음 · 입력해서 답장',
      'c06.desc': '꼬리는 버블 모서리의 곡률을 이어받는 SVG 패스예요. 보낸 쪽은 오른쪽 아래, 받은 쪽은 왼쪽 아래(미러)에 붙고, 연속 메시지는 마지막에만 꼬리를 답니다. 아래에 입력하고 Enter를 누르면 말풍선이 붙어요.',
      'c06.log': '대화',
      'c06.m1': '오늘 4시에 리뷰 콜 가능하세요?',
      'c06.m2': '링크는 제가 보내드릴게요.',
      'c06.m3': '네, 4시 좋아요.',
      'c06.m4': '캘린더에 초대 보냈어요.',
      'c06.t1': '오후 3:41',
      'c06.t2': '오후 3:42 · 읽음',
      'c06.now': '지금 · 전송됨',
      'c06.placeholder': '메시지 보내기…',
      'c06.send': '보내기',

      /* 07 */
      'c07.title': '메트릭 스트립 + 미니 바 스파크라인',
      'c07.sub': '막대에 호버·포커스하면 판독값이 바뀌어요',
      'c07.desc': '세 가지 지표 위에 14일 막대가 놓입니다. 막대는 실제 버튼이라 키보드 포커스로도 판독값이 바뀌고, 선택된 막대 하나만 액센트를 받아요.',
      'c07.m1': '활성 사용자',
      'c07.m2': '전환율',
      'c07.m3': '평균 응답',
      'c07.chart': '최근 14일 · 일별 활성 사용자',
      'c07.unit': '명',

      /* 08 */
      'c08.title': '확인 시트 (사이드 / 바텀)',
      'c08.sub': '데스크톱 오른쪽 시트 · 모바일 바텀 시트 · Esc 닫기',
      'c08.desc': '네이티브 alert 대신 쓰는 커스텀 확인 시트. 640px 아래에선 바텀 시트로 올라오고, 확인을 누르면 실제로 초대 링크를 복사해 결과 줄을 남깁니다.',
      'c08.trigger': '초대 링크 만들기',
      'c08.stage.note': '초대 링크 · 보기 전용 · 7일',
      'c08.result': '초대 링크가 복사됐어요 · 7일간 유효',
      'c08.eyebrow': '초대 링크',
      'c08.sheet.title': '초대 링크를 만들까요?',
      'c08.sheet.body': '이 링크를 받은 사람은 아래 채널을 보기 전용으로 열 수 있어요.',
      'c08.row.channel': '채널',
      'c08.channelName': '#제품-리뷰',
      'c08.row.access': '권한',
      'c08.row.accessVal': '보기 전용',
      'c08.row.expiry': '만료',
      'c08.row.expiryVal': '7일 후 자동 만료',
      'c08.sheet.note': '링크가 있는 사람은 누구나 열 수 있으니 공개된 곳에는 붙여넣지 마세요.',
      'c08.cancel': '취소',
      'c08.confirm': '링크 만들기',

      /* 09 */
      'c09.title': '인라인 검증 스마트 인풋',
      'c09.sub': '실시간 검증 · 얇은 테두리만 · 빨간 박스 없음',
      'c09.desc': '이메일을 치는 동안 조용히 검증해서 헬퍼 문장과 1px 테두리 색, 작은 체크로만 답해요. 형식이 맞아야 버튼이 열리고, 보내면 인라인 완료 상태로 바뀝니다.',
      'c09.label': '이메일 주소',
      'c09.help.neutral': '초대 링크를 받을 주소예요',
      'c09.help.invalid': '이메일 형식이 조금 달라요 · name@studio.com 처럼',
      'c09.help.valid': '좋아요, 초대 링크를 보낼 수 있어요',
      'c09.submit': '초대 보내기',
      'c09.sending': '보내는 중…',
      'c09.sent': '초대 메일을 보냈어요 ✓',
      'c09.again': '다른 주소로 보내기',

      /* 10 */
      'c10.title': '스켈레톤 → 리빌 카드',
      'c10.sub': '다시 불러오기로 셔머 → 콘텐츠 리빌 재생',
      'c10.desc': '중립 톤 셔머가 약 1.1초 흐른 뒤 콘텐츠가 머리글·제목·본문·태그 순으로 짧게 떠오릅니다. 스켈레톤 블록은 최종 콘텐츠와 같은 크기·모서리예요.',
      'c10.reload': '다시 불러오기',
      'c10.loading': '불러오는 중…',
      'c10.done': '방금 업데이트됨',
      'c10.name': '윤서진',
      'c10.initial': '윤',
      'c10.time': '2일 전',
      'c10.postTitle': '주말에 만든 온보딩 카드 정리',
      'c10.body': '첫 화면에서 설명을 세 줄로 줄이고, 다음 행동 버튼을 하나만 남겼더니 이탈이 눈에 띄게 줄었어요. 스켈레톤은 콘텐츠와 같은 크기로 맞춰 두는 게 핵심이었습니다.',
      'c10.tag1': '온보딩',
      'c10.tag2': '카드 UI',
      'c10.tag3': '3분 읽기',

      /* guide */
      'guide.kicker': '사용법 · 네 단계면 충분해요',
      'guide.title': 'Ctrl+S UI 사용법',
      'guide.lead': '부품 고르기 → 코드 복사 → 색 한 줄 바꾸기 → AI 도구 연결. 네 단계면 다 돼요.',
      'guide.back': '컴포넌트 보러 가기',
      'guide.step': '단계',
      'guide.copy': '복사',
      'guide.s1.title': '마음에 드는 부품 골라 미리 눌러 보기',
      'guide.s1.body': '컴포넌트 탭에서 버튼·탭·입력창을 직접 눌러 보세요. 모두 실제로 움직여요. 위쪽에서 에디토리얼과 프로덕트를 눌러 분위기도 바로 바꿔 볼 수 있어요.',
      'guide.s1.pickLabel': '부품 10종 · 무료 5종 포함',
      'guide.s2.title': 'Copy code 눌러 내 프로젝트에 붙이기',
      'guide.s2.body.a': '카드 아래에서 ',
      'guide.s2.body.b': '이나 ',
      'guide.s2.body.c': '를 고르고 ',
      'guide.s2.body.d': '를 누르면 지금 보고 있는 색과 글꼴 그대로 코드가 복사돼요. 내 프로젝트 파일에 그대로 붙여 넣으면 끝!',
      'guide.s2.codeLabel': '코드 예시',
      'guide.s3.title': '색상·글꼴 한 번에 바꾸기',
      'guide.s3.body.a': ' 한 줄만 바꾸면 버튼·링크·체크 표시가 한 번에 바뀌어요. 글꼴은 ',
      'guide.s3.body.b': ' 한 줄이면 돼요. 아래 색을 눌러 직접 확인해 보세요.',
      'guide.demo.label': '직접 눌러 보기',
      'guide.demo.swatches': '강조색 고르기',
      'guide.demo.eyebrow': '새 메시지',
      'guide.demo.title': '한 줄만 바꾸면 전체가 바뀌어요',
      'guide.demo.btn': '알림 보내기',
      'guide.demo.btnDone': '보냈어요 ✓',
      'guide.demo.meta': '방금 전 · 기본값',
      'guide.demo.metaDone': '방금 보냄 · 잘 도착했어요',
      'guide.demo.copy': '한 줄 복사',
      'guide.demo.copied': '복사됨 ✓',
      'guide.s3.tokensLabel': 'tokens.css · 테마 2 × 모드 2 = 4블록',
      'guide.s3.copyTokens': 'tokens.css 복사',
      'guide.s3.tokensNote': '프로젝트에 이 파일을 한 번만 넣어 두고, React 코드는 카드에서 “색·글꼴 포함”을 끄거나(또는 MCP includeTokens: false) 받으면 이 파일을 그대로 씁니다.',

      /* industry presets (design system intelligence) */
      'presets.kicker': '디자인 시스템 인텔리전스 · 업종별 프리셋 6종',
      'presets.title': '업종에 맞는 시작점 고르기',
      'presets.lead': '업종마다 추천 테마·색·타이포·핵심 컴포넌트, 그리고 피해야 할 안티패턴을 Ctrl+S UI 기준으로 정리했어요.',
      'presets.palette': '추천 팔레트',
      'presets.typography': '타이포 조합',
      'presets.components': '핵심 컴포넌트',
      'presets.avoid': '피해야 할 것',
      'presets.apply': '이 테마로 보기',
      'presets.applied': '적용됨 ✓',
      'presets.theme.product': '프로덕트 추천',
      'presets.theme.swiss': '에디토리얼 추천',
      'toast.presetApplied': '{name} · {theme} 테마로 전환했어요',
      'presets.resetAccent': '기본 액센트로 되돌리기',
      'presets.jump': '컴포넌트 카드로 이동',
      'presets.jumped': '{name} 컴포넌트로 이동했어요',
      'toast.presetReset': '테마 기본 액센트로 되돌렸어요',
      'guide.s4.title': '웹 채팅 AI든 코딩 툴이든 AI에게 연결하기',
      'guide.s4.body': 'ChatGPT·Claude 같은 웹 채팅 AI라면 아래 한 문장을 코드와 함께 붙여 넣으면 돼요. Cursor·Claude Code 같은 코딩 툴이라면 MCP로 연결해 부품 목록과 코드를 알아서 불러 쓰게 할 수 있어요.',
      'guide.s4.tabsLabel': 'AI 연결 방법',
      'guide.s4.tab.chat': '웹 채팅 AI',
      'guide.s4.tab.mcp': 'MCP 코딩 툴',
      'guide.s4.chatLabel': 'ChatGPT · Claude 채팅창에 붙여넣기',
      'guide.s4.prompt': '이 스타일로 내 페이지에 맞는 버튼을 만들어 줘',
      'guide.s4.copyPrompt': '문장 복사',
      'guide.s4.chatNote': 'Copy code로 복사한 코드를 이 문장과 함께 붙여 넣으면 돼요. 채팅 AI가 같은 색·글꼴로 내 페이지에 맞는 부품을 만들어 줘요.',
      'guide.s4.note': 'Claude Code라면 명령창에 claude mcp add ctrl-s-ui -- node /path/to/ctrl-s-ui/mcp-server/server.mjs 한 줄이면 끝이에요. Node 18 이상만 있으면 되고, 따로 설치할 건 없어요.',

      /* palette action toasts */
      'toast.newProject': '새 프로젝트가 만들어졌어요',
      'toast.newProjectUndo': '새 프로젝트를 취소했어요',
      'toast.inviteCopied': '초대 링크를 복사했어요',
      'toast.themeChanged': '테마: {t}',
      'live.viewComponents': '컴포넌트 화면',
      'live.viewGuide': '사용법 화면',

      /* new project mini-dialog */
      'np.eyebrow': '새 프로젝트',
      'np.title': '새 프로젝트 만들기',
      'np.label': '프로젝트 이름',
      'np.placeholder': '예: 온보딩 리디자인',
      'np.create': '만들기',
      'np.cancel': '취소',
      'np.created': '{name} 프로젝트를 만들었어요',
      'np.recent': '최근 프로젝트'
    },
    en: {
      'skip': 'Skip to content',
      'brand.sub': 'Dual-Theme UI Kit · 10 Components',
      'view.label': 'View',
      'view.components': 'Components',
      'view.guide': 'Guide',
      'theme.label': 'Theme',
      'theme.product': 'Product',
      'theme.editorial': 'Editorial',
      'mode.light': 'Light',
      'mode.dark': 'Dark',
      'hero.kicker': 'CTRL+S UI · 5 FREE COMPONENTS · FREE MCP INCLUDED',
      'hero.title': 'Clean UI,\nready to use.',
      'hero.lead': 'Editorial Monotone meets Clean Product UI. The same ten components change their whole voice when a handful of tokens flip. Copy, paste, and ship.',
      'hero.palette': 'Open command palette',
      'hero.browse': 'Browse all 10',
      'hero.fact.components': 'components',
      'hero.fact.modes': 'themes × modes',
      'hero.fact.tiers': 'Free / Pro',
      'hero.fact.tokens': 'tokens / theme',
      'spec.paper': 'Paper',
      'spec.surface': 'Surface',
      'spec.accent': 'Accent',
      'spec.cta': 'CTA fill',
      'spec.radius': 'Radius',
      'spec.elevation': 'Elevation',
      'spec.motion': 'Motion',
      'grid.title': 'Ten components',
      'grid.sub': 'Every card is live. The 5 Free components copy code with tokens resolved for the current theme and mode; Pro cards are preview-only.',
      'tier.free': 'Free',
      'tier.pro': 'Pro',
      'copy.label': 'Copy code',
      'copy.copied': 'Copied ✓',
      'copy.failed': 'Copy failed',
      'copy.inlineTokens': 'Inline tokens',
      'copy.tokensOff': 'Tokens excluded',
      'copy.fallback.eyebrow': 'MANUAL COPY',
      'copy.fallback.title': 'Automatic copy is blocked here',
      'copy.fallback.label': 'Text to copy',
      'copy.fallback.hint': 'The full text is selected. Press ⌘C / Ctrl+C, or long-press to copy.',
      'copy.fallback.retry': 'Try again',
      'copy.fallback.close': 'Close',
      'copy.fallback.live': 'Automatic copy is blocked — the manual copy dialog is open',
      'copy.fallback.stillBlocked': 'Still blocked — select the text below and copy it manually.',
      'toast.copied': 'Copied',
      'lock.note': 'Pro component · live preview only. Snippets ship in the Pro pack.',
      'footer.note': 'Ctrl+S UI · free tier — 5 Free components + free MCP server. Pro components are preview-only.',
      'footer.rule': 'House rule: no purple gradients · neon glow · nested cards · fake SaaS badges · triangle tails',

      /* 01 */
      'c01.title': 'Command Palette',
      'c01.sub': '⌘K · live filter · ↑↓ Enter Esc',
      'c01.desc': 'Opens as a modal from ⌘K or the button and filters as you type. ↑↓ moves, Enter runs, Esc closes — and it still works inline when it is not floating.',
      'c01.open': 'Open command palette',
      'c01.placeholder': 'Search commands…',
      'c01.empty': 'No matching commands',
      'c01.ran': 'Ran',
      'c01.hintMove': 'move',
      'c01.hintSelect': 'select',
      'c01.hintClose': 'close',
      'grp.work': 'Actions',
      'grp.view': 'View',
      'grp.help': 'Help',
      'pal.new': 'New project',
      'pal.invite': 'Copy invite link',
      'pal.theme': 'Switch theme',
      'pal.jump': 'Jump to components',
      'pal.docs': 'Open docs',

      /* 02 */
      'c02.title': 'Sliding-Indicator Tabs',
      'c02.sub': 'Measured indicator · ←/→ keys · panel crossfade',
      'c02.desc': "The indicator reads the active tab's real offset and width, then glides with the theme's curve. Editorial draws a 2px accent underline; Product slides a soft pill behind the label.",
      'c02.tab.overview': 'Overview',
      'c02.tab.tokens': 'Tokens',
      'c02.tab.motion': 'Motion',
      'c02.p1.swiss': '1px hairlines, zero shadows — hierarchy comes from spacing and type rhythm. The indicator fits each label even when languages change its width.',
      'c02.p1.product': 'Soft surface, 1px hairline, light shadow — hierarchy comes from spacing and type rhythm. The indicator fits each label even when languages change its width.',
      'c02.kv.radius': 'Radius',
      'c02.kv.border': 'Border',
      'c02.kv.shadow': 'Shadow',
      'c02.kv.dur': 'Duration',
      'c02.kv.curve': 'Curve',
      'c02.p3.swiss': 'Quick and decisive, no overshoot. Done in 180ms.',
      'c02.p3.product': 'Spring-like ease-out. It settles softly over 260ms.',

      /* 03 */
      'c03.title': 'Pricing · Billing Toggle',
      'c03.sub': 'Monthly ↔ yearly · rAF number tween · tabular-nums',
      'c03.desc': 'The thumb glides and the price tweens between $19 / mo and $15 / mo. Tabular figures keep the line from shifting mid-count.',
      'c03.monthly': 'Monthly',
      'c03.yearly': 'Yearly',
      'c03.save': '2 months free',
      'c03.per': ' / mo',
      'c03.note.monthly': 'Billed $19 monthly · cancel anytime',
      'c03.note.yearly': 'Billed $180 yearly · $15 / mo',
      'c03.f1': '10 components, 2 themes',
      'c03.f2': 'MCP server, unlimited calls',
      'c03.f3': 'Full access while subscribed · v1.x updates',

      /* 04 */
      'c04.title': 'Toast + Undo Stack',
      'c04.sub': 'Press to stack · Undo really restores',
      'c04.desc': 'Toasts stack from the bottom-right, capped at three. Undo rewrites the message to its restored state, then it leaves quietly after six seconds.',
      'c04.delete': 'Delete draft',
      'c04.sync': 'Sync',
      'c04.hint': 'Press a few times — toasts stack bottom-right, capped at three',
      'c04.sample': 'Draft v3 deleted',
      'c04.sample.restored': 'Draft v3 restored',
      'c04.replay': 'Show sample again',
      'c04.deleted': 'Draft v{n} deleted',
      'c04.restored': 'Draft v{n} restored',
      'c04.synced': 'Everything is up to date',
      'c04.undo': 'Undo',
      'c04.dismiss': 'Dismiss',

      /* 05 */
      'c05.title': 'Pipeline Kanban Mini Card',
      'c05.sub': 'Tap a card to open its detail drawer · live checklist',
      'c05.desc': 'The drawer expands with a real 0fr → 1fr grid transition and the chevron turns in step. No rounded card nested inside a card — only a hairline and a layered surface.',
      'c05.col': 'In progress',
      'c05.hint': 'Tap to expand',
      'c05.c1.title': 'Onboarding email step 3 review',
      'c05.c1.tag': 'Copy',
      'c05.c1.body': 'Trim the first line of the welcome mail and merge two CTAs into one.',
      'c05.c1.k1': 'Compare two subject lines',
      'c05.c1.k2': 'Lock the CTA copy',
      'c05.c1.k3': 'Mobile preview',
      'c05.c2.title': 'Billing toggle copy pass',
      'c05.c2.tag': 'UI',
      'c05.c2.body': 'Check the digits hold their width when toggling monthly and yearly.',
      'c05.c2.k1': 'Review the yearly copy',
      'c05.owner': 'Owner',
      'c05.ownerVal': 'Seojin · Haram',
      'c05.due': 'Due',
      'c05.dueVal': 'Dec 27',

      /* 06 */
      'c06.title': 'Authentic Chat / Reply Bubbles',
      'c06.sub': 'Curved SVG tails · zero triangles · type to reply',
      'c06.desc': "Each tail is an SVG path that continues the bubble's corner radius — bottom-right for outgoing, mirrored bottom-left for incoming, and only the last bubble in a run carries one. Type below and press Enter to append a reply.",
      'c06.log': 'Conversation',
      'c06.m1': 'Free for a review call at 4 today?',
      'c06.m2': "I'll send the link over.",
      'c06.m3': 'Yes, 4 works.',
      'c06.m4': 'Calendar invite sent.',
      'c06.t1': '3:41 PM',
      'c06.t2': '3:42 PM · Read',
      'c06.now': 'Now · Sent',
      'c06.placeholder': 'Message…',
      'c06.send': 'Send',

      /* 07 */
      'c07.title': 'Metric Strip + Minimal Bar Sparkline',
      'c07.sub': 'Hover or focus a bar to scrub the readout',
      'c07.desc': 'Three plain metrics over a 14-day bar strip. Each bar is a real button, so keyboard focus scrubs the readout too — and only the active bar takes the single accent.',
      'c07.m1': 'Active users',
      'c07.m2': 'Conversion',
      'c07.m3': 'Avg. response',
      'c07.chart': 'Last 14 days · daily active users',
      'c07.unit': '',

      /* 08 */
      'c08.title': 'Confirm Sheet (Side / Bottom)',
      'c08.sub': 'Right sheet on desktop · bottom sheet on mobile · Esc closes',
      'c08.desc': 'A custom confirmation sheet instead of a native alert. Under 640px it rises from the bottom; confirming copies a real invite link and leaves an inline result.',
      'c08.trigger': 'Create invite link',
      'c08.stage.note': 'Invite link · view only · 7 days',
      'c08.result': 'Invite link copied · valid for 7 days',
      'c08.eyebrow': 'Invite link',
      'c08.sheet.title': 'Create an invite link?',
      'c08.sheet.body': 'Anyone with this link gets view-only access to the channel below.',
      'c08.row.channel': 'Channel',
      'c08.channelName': '#product-review',
      'c08.row.access': 'Access',
      'c08.row.accessVal': 'View only',
      'c08.row.expiry': 'Expiry',
      'c08.row.expiryVal': 'Auto-expires in 7 days',
      'c08.sheet.note': "Anyone with the link can open it, so don't paste it in public places.",
      'c08.cancel': 'Cancel',
      'c08.confirm': 'Create link',

      /* 09 */
      'c09.title': 'Smart Input with Inline Validation',
      'c09.sub': 'Live validation · border tint only · no red boxes',
      'c09.desc': 'Validates the email as you type and answers only with a helper line, a 1px border tint and a small check. The button unlocks when valid and resolves to an inline sent state.',
      'c09.label': 'Email address',
      'c09.help.neutral': "We'll send the invite link here",
      'c09.help.invalid': 'That email looks off — try name@studio.com',
      'c09.help.valid': 'Looks good — ready to send the invite',
      'c09.submit': 'Send invite',
      'c09.sending': 'Sending…',
      'c09.sent': 'Invite sent ✓',
      'c09.again': 'Send to another address',

      /* 10 */
      'c10.title': 'Skeleton → Reveal Card',
      'c10.sub': 'Reload replays shimmer → content reveal',
      'c10.desc': "Neutral shimmer runs for about 1.1s, then header, title, body and tags rise in a short stagger. Skeleton blocks match the final content's size and radius.",
      'c10.reload': 'Reload',
      'c10.loading': 'Loading…',
      'c10.done': 'Updated just now',
      'c10.name': 'Seojin Yoon',
      'c10.initial': 'S',
      'c10.time': '2 days ago',
      'c10.postTitle': 'Tidying the onboarding cards I built this weekend',
      'c10.body': 'Cutting the intro to three lines and leaving a single next-step button visibly reduced drop-off. The key was matching skeleton dimensions to the final content.',
      'c10.tag1': 'Onboarding',
      'c10.tag2': 'Card UI',
      'c10.tag3': '3 min read',

      /* guide */
      'guide.kicker': 'GUIDE · FOUR SHORT STEPS',
      'guide.title': 'How to use Ctrl+S UI',
      'guide.lead': 'Pick a part → copy the code → change one color line → connect your AI tool. Four short steps and you are done.',
      'guide.back': 'Browse components',
      'guide.step': 'STEP',
      'guide.copy': 'Copy',
      'guide.s1.title': 'Pick a part and try it',
      'guide.s1.body': 'Open Components and press the buttons, tabs and inputs — everything really works. Switch Editorial and Product in the top bar to change the whole mood.',
      'guide.s1.pickLabel': '10 parts · 5 free',
      'guide.s2.title': 'Press Copy code and paste it in',
      'guide.s2.body.a': 'On the card you like, choose ',
      'guide.s2.body.b': ' or ',
      'guide.s2.body.c': ', then press ',
      'guide.s2.body.d': '. The code copies with the exact colors and font on screen — paste it straight into your project.',
      'guide.s2.codeLabel': 'sample snippet',
      'guide.s3.title': 'Change colors and fonts in one line',
      'guide.s3.body.a': ' updates every button, link and check mark at once, and ',
      'guide.s3.body.b': ' does the same for type. Tap a color below to try it live.',
      'guide.demo.label': 'Try it live',
      'guide.demo.swatches': 'Accent color',
      'guide.demo.eyebrow': 'New message',
      'guide.demo.title': 'One line changes all of it',
      'guide.demo.btn': 'Send notice',
      'guide.demo.btnDone': 'Sent ✓',
      'guide.demo.meta': 'Just now · default',
      'guide.demo.metaDone': 'Sent just now · delivered',
      'guide.demo.copy': 'Copy line',
      'guide.demo.copied': 'Copied ✓',
      'guide.s3.tokensLabel': 'tokens.css · 2 themes × 2 modes = 4 blocks',
      'guide.s3.copyTokens': 'Copy tokens.css',
      'guide.s3.tokensNote': 'Load it once in your project, then copy React with “Inline tokens” off (or MCP includeTokens: false).',

      /* industry presets (design system intelligence) */
      'presets.kicker': 'DESIGN SYSTEM INTELLIGENCE · 6 INDUSTRY PRESETS',
      'presets.title': 'Start from an industry preset',
      'presets.lead': 'Each preset maps an industry to a recommended theme, palette, type pair and key components — plus the anti-patterns Ctrl+S UI refuses to ship.',
      'presets.palette': 'Palette',
      'presets.typography': 'Typography',
      'presets.components': 'Key components',
      'presets.avoid': 'Avoid',
      'presets.apply': 'Preview this theme',
      'presets.applied': 'Applied ✓',
      'presets.theme.product': 'Product pick',
      'presets.theme.swiss': 'Editorial pick',
      'toast.presetApplied': '{name} · switched to the {theme} theme',
      'presets.resetAccent': 'Reset accent',
      'presets.jump': 'Jump to component',
      'presets.jumped': 'Jumped to {name}',
      'toast.presetReset': 'Accent reset to the theme default',
      'guide.s4.title': 'Connect your AI — chat or coding tool',
      'guide.s4.body': 'With a web chat AI like ChatGPT or Claude, paste the line below together with the code you copied. With a coding tool like Cursor or Claude Code, connect MCP and it can pull the component list and code for you.',
      'guide.s4.tabsLabel': 'How to connect your AI',
      'guide.s4.tab.chat': 'Web Chat AI',
      'guide.s4.tab.mcp': 'MCP Coding Tools',
      'guide.s4.chatLabel': 'Paste into ChatGPT · Claude',
      'guide.s4.prompt': 'Make a button for my page in this style.',
      'guide.s4.copyPrompt': 'Copy prompt',
      'guide.s4.chatNote': 'Paste the code from Copy code together with this line — your chat AI builds a part that fits your page in the same colors and font.',
      'guide.s4.note': 'On Claude Code, one line does it: claude mcp add ctrl-s-ui -- node /path/to/ctrl-s-ui/mcp-server/server.mjs. You only need Node 18+ — nothing to install.',

      /* palette action toasts */
      'toast.newProject': 'New project created',
      'toast.newProjectUndo': 'New project removed',
      'toast.inviteCopied': 'Invite link copied',
      'toast.themeChanged': 'Theme: {t}',
      'live.viewComponents': 'Components view',
      'live.viewGuide': 'Guide view',

      /* new project mini-dialog */
      'np.eyebrow': 'NEW PROJECT',
      'np.title': 'New project',
      'np.label': 'Project name',
      'np.placeholder': 'e.g. Onboarding redesign',
      'np.create': 'Create',
      'np.cancel': 'Cancel',
      'np.created': 'Created project {name}',
      'np.recent': 'Recent projects'
    }
  };

  /* ============================================================
     Core — registry handle, DOM helpers, state persistence
     (URL → localStorage → OS), copy helpers, toasts, theme/mode/lang
     ============================================================ */
  var REG = window.__CS_REGISTRY__;
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var PREFS_KEY = 'cs-ui-prefs';
  var INVITE_URL = 'https://ctrl-s.ui/i/7k2m-9xq4';

  /* Initial state priority: URL query → localStorage('cs-ui-prefs') → OS (mode only) → defaults.
     The inline boot script in <head> already puts these on document.documentElement before
     CSS paints (zero FOUC); here we read the same resolved values back. */
  var QUERY = (function () {
    var out = {};
    try {
      var q = String(location.search || '').replace(/^\?/, '');
      if (q) q.split('&').forEach(function (pair) {
        if (!pair) return;
        var i = pair.indexOf('=');
        var k = i < 0 ? pair : pair.slice(0, i);
        var v = i < 0 ? '' : pair.slice(i + 1);
        out[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' '));
      });
    } catch (e) {}
    return out;
  })();

  function readPrefs() {
    try {
      var raw = window.localStorage.getItem(PREFS_KEY);
      var p = raw ? JSON.parse(raw) : null;
      return (p && typeof p === 'object') ? p : {};
    } catch (e) {
      return {};
    }
  }

  var prefs = readPrefs();
  var lang = root.dataset.lang === 'ko' ? 'ko' : 'en';
  var theme = root.dataset.theme === 'swiss' ? 'swiss' : 'product';
  var mode = root.dataset.mode === 'dark' ? 'dark' : 'light';
  var view = root.dataset.view === 'guide' ? 'guide' : 'components';
  // 'url' | 'stored' | 'os' — while 'os', the page keeps following prefers-color-scheme changes.
  var modeSource = (QUERY.mode === 'light' || QUERY.mode === 'dark')
    ? 'url'
    : ((prefs.mode === 'light' || prefs.mode === 'dark') ? 'stored' : 'os');

  function savePrefs() {
    prefs = { theme: theme, mode: mode, lang: lang, view: view };
    try { window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  /* Silent URL sync — keeps the address bar shareable without adding history entries. */
  function syncUrl() {
    try {
      if (!window.history || typeof window.history.replaceState !== 'function') return;
      var params = new URLSearchParams(location.search);
      params.set('theme', theme);
      params.set('mode', mode);
      params.set('lang', lang);
      if (view === 'guide') params.set('view', 'guide');
      else params.delete('view');
      var qs = params.toString();
      window.history.replaceState(window.history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch (e) {}
  }

  function t(key) {
    if (I18N[lang] && Object.prototype.hasOwnProperty.call(I18N[lang], key)) return I18N[lang][key];
    if (I18N.en && Object.prototype.hasOwnProperty.call(I18N.en, key)) return I18N.en[key];
    return key;
  }

  function live(message) {
    var el = $('#liveRegion');
    if (!el) return;
    el.textContent = '';
    window.setTimeout(function () { el.textContent = message; }, 30);
  }

  /* ============================================================
     copy helper — TRUE verification only
     ------------------------------------------------------------
     copyText() resolves true ONLY when
       (a) navigator.clipboard.writeText() resolved, OR
       (b) writeText rejected / is unavailable AND
           document.execCommand('copy') returned strictly true.
     Anything else resolves false so callers can open the
     selectable fallback dialog instead of faking a "Copied" state.
     ============================================================ */
  function copyViaTextarea(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      if (ta.setSelectionRange) ta.setSelectionRange(0, text.length);
      var ok = false;
      try {
        ok = document.execCommand('copy') === true;
      } catch (e2) {
        ok = false;
      }
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    var value = String(text == null ? '' : text);
    return new Promise(function (resolve) {
      var fallback = function () { resolve(copyViaTextarea(value)); };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
        try {
          navigator.clipboard.writeText(value).then(function () { resolve(true); }, fallback);
        } catch (err) {
          fallback();
        }
      } else {
        fallback();
      }
    });
  }

  function previewOf(text) {
    var s = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
    if (s.length > 68) s = s.slice(0, 66) + '…';
    return s;
  }

  function flashCopyLabel(btn, label, defaultKey, doneKey) {
    label.textContent = t(doneKey);
    btn.classList.add('is-copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      btn.classList.remove('is-copied');
      label.dataset.i18n = defaultKey;
      label.textContent = t(defaultKey);
    }, 1600);
  }

  /* ============================================================
     Toasts (bottom-right stack, capped at 3, optional action)
     ============================================================ */
  function makeToast(opts) {
    var container = $('#toasts');
    while (container.children.length >= 3) container.firstElementChild.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    var msg = document.createElement('span');
    msg.className = 'toast__msg';
    msg.textContent = opts.message;
    if (opts.preview) {
      msg.appendChild(document.createTextNode(' · '));
      var pv = document.createElement('span');
      pv.className = 'toast__preview';
      pv.textContent = opts.preview;
      msg.appendChild(pv);
    }
    el.appendChild(msg);
    var timerId = null;
    var dismiss = function () {
      if (el.dataset.leaving) return;
      el.dataset.leaving = '1';
      clearTimeout(timerId);
      el.classList.add('is-leaving');
      setTimeout(function () { el.remove(); }, 220);
    };
    var schedule = function (ms) {
      clearTimeout(timerId);
      timerId = setTimeout(dismiss, ms);
    };
    if (opts.actionLabel) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast__action';
      btn.textContent = opts.actionLabel;
      btn.addEventListener('click', function () {
        if (opts.onAction) opts.onAction({ msg: msg, btn: btn, schedule: schedule, dismiss: dismiss });
      });
      el.appendChild(btn);
    }
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'toast__close';
    close.setAttribute('aria-label', t('c04.dismiss'));
    close.textContent = '×';
    close.addEventListener('click', dismiss);
    el.appendChild(close);
    container.appendChild(el);
    schedule(opts.autoMs || 6000);
    return el;
  }

  /* ============================================================
     theme / mode / language / view
     ============================================================ */
  var themingTimer = null;

  function pulseTheming() {
    root.classList.add('is-theming');
    clearTimeout(themingTimer);
    themingTimer = setTimeout(function () { root.classList.remove('is-theming'); }, 230);
  }

  function positionSegThumbs() {
    $$('.seg').forEach(function (seg) {
      var active = seg.querySelector('.seg__btn.is-active');
      var thumb = seg.querySelector('.seg__thumb');
      if (!active || !thumb) return;
      thumb.style.width = active.offsetWidth + 'px';
      thumb.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    });
  }

  function themeName(id) {
    var th = REG.themes[id];
    if (!th) return id;
    return lang === 'ko' && th.nameKo ? th.nameKo : th.name;
  }

  function updateSpec() {
    var cs = getComputedStyle(root);
    var v = function (name) { return cs.getPropertyValue(name).trim(); };
    $('#specTheme').textContent = themeName(theme);
    $('#spPaper').textContent = v('--cs-paper'); $('#swPaper').style.background = v('--cs-paper');
    $('#spSurface').textContent = v('--cs-surface'); $('#swSurface').style.background = v('--cs-surface');
    $('#spAccent').textContent = v('--cs-accent'); $('#swAccent').style.background = v('--cs-accent');
    if ($('#spCta')) { $('#spCta').textContent = v('--cs-cta-bg'); $('#swCta').style.background = v('--cs-cta-bg'); }
    $('#spRadius').textContent = v('--cs-radius') + ' / ' + v('--cs-radius-lg');
    var shadow = v('--cs-shadow');
    $('#spShadow').textContent = theme === 'swiss' ? 'none · hairline 1px' : shadow;
    $('#spShadow').title = shadow;
    $('#spMotion').textContent = v('--cs-dur') + ' · ' + v('--cs-ease');
    $('#spMotion').title = v('--cs-dur') + ' · ' + v('--cs-ease');
  }

  function updateTabsTokens() {
    var cs = getComputedStyle(root);
    var v = function (name) { return cs.getPropertyValue(name).trim(); };
    $('#tabRadius').textContent = v('--cs-radius') + ' / ' + v('--cs-radius-lg');
    $('#tabBorder').textContent = v('--cs-border') + ' solid';
    $('#tabShadow').textContent = v('--cs-shadow');
    $('#tabDur').textContent = v('--cs-dur');
    $('#tabEase').textContent = v('--cs-ease');
  }

  /* c02.p1 — the Overview panel copy follows the active theme voice (Editorial vs Product). */
  function updateTabsPanelOverview() {
    var el = $('#tabPanelOverviewText');
    if (!el) return;
    el.dataset.i18n = theme === 'swiss' ? 'c02.p1.swiss' : 'c02.p1.product';
    el.textContent = t(el.dataset.i18n);
  }

  function updateTabsPanelMotion() {
    var el = $('#tabMotionNote');
    if (!el) return;
    el.dataset.i18n = theme === 'swiss' ? 'c02.p3.swiss' : 'c02.p3.product';
    el.textContent = t(el.dataset.i18n);
  }

  function afterThemeChange() {
    positionSegThumbs();
    positionTabsIndicator();
    positionBillingThumb();
    updateSpec();
    updateTabsTokens();
    updateTabsPanelOverview();
    updateTabsPanelMotion();
    renderPresets();
  }

  function reflectTheme() {
    root.dataset.theme = theme;
    $$('#themeSeg .seg__btn').forEach(function (b) {
      var on = b.dataset.themeSet === theme;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function setTheme(next) {
    if (next === theme || (next !== 'swiss' && next !== 'product')) return;
    theme = next;
    reflectTheme();
    pulseTheming();
    afterThemeChange();
    savePrefs();
    syncUrl();
    live((lang === 'ko' ? '테마' : 'Theme') + ' · ' + themeName(theme));
  }

  var SUN = '<circle cx="8" cy="8" r="3.1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.6v1.7M8 12.7v1.7M1.6 8h1.7M12.7 8h1.7M3.5 3.5l1.2 1.2M11.3 11.3l1.2 1.2M12.5 3.5l-1.2 1.2M4.7 11.3l-1.2 1.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
  var MOON = '<path d="M13.4 9.8A5.6 5.6 0 0 1 6.2 2.6 5.6 5.6 0 1 0 13.4 9.8Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>';

  function reflectMode() {
    root.dataset.mode = mode;
    var btn = $('#modeBtn');
    btn.setAttribute('aria-pressed', String(mode === 'dark'));
    var label = btn.querySelector('[data-i18n]');
    label.dataset.i18n = mode === 'dark' ? 'mode.dark' : 'mode.light';
    label.textContent = t(label.dataset.i18n);
    $('#modeIcon').innerHTML = mode === 'dark' ? MOON : SUN;
  }

  function setMode(next, opts) {
    opts = opts || {};
    if (next !== 'light' && next !== 'dark') return;
    var changed = next !== mode;
    mode = next;
    reflectMode();
    if (changed) {
      pulseTheming();
      afterThemeChange();
      // A preset accent preview follows the light/dark switch (accent → accentDark).
      reapplyPresetAccent();
    }
    if (!opts.fromOs) {
      // An explicit choice by the person wins over the OS preference from now on.
      modeSource = 'stored';
      savePrefs();
      syncUrl();
    }
  }

  function reflectLang() {
    root.lang = lang;
    root.dataset.lang = lang;
    $$('#langSeg .seg__btn').forEach(function (b) {
      var on = b.dataset.langSet === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function setLang(next) {
    if (next !== 'ko' && next !== 'en') return;
    lang = next;
    reflectLang();
    applyI18n();
    savePrefs();
    syncUrl();
  }

  function applyI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    root.lang = lang;
    root.dataset.lang = lang;
    renderPalette();
    renderChat();
    refreshPriceForLang();
    updatePricingNote();
    renderMetrics();
    updateSmartHelp();
    updateRevealStatus();
    updateTabsPanelOverview();
    updateTabsPanelMotion();
    updateSpec();
    renderPresets();
    requestAnimationFrame(function () {
      positionSegThumbs();
      positionTabsIndicator();
      positionBillingThumb();
    });
  }

  // Follow the OS colour scheme only while nothing more specific was chosen.
  if (window.matchMedia) {
    var osDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var onOsScheme = function (ev) {
      if (modeSource !== 'os') return;
      setMode(ev.matches ? 'dark' : 'light', { fromOs: true });
    };
    if (typeof osDarkQuery.addEventListener === 'function') osDarkQuery.addEventListener('change', onOsScheme);
    else if (typeof osDarkQuery.addListener === 'function') osDarkQuery.addListener(onOsScheme);
  }

  /* ============================================================
     Snippets — {{TOKENS}} / {{THEME}} / {{MODE}} resolution
     + includeTokens:false for React (tokens come from tokens.css)
     ============================================================ */
  function tokenCss(themeId, modeId) {
    var block = REG.tokens[themeId][modeId];
    return Object.keys(block).map(function (k) { return '  ' + k + ': ' + block[k] + ';'; }).join('\n');
  }

  function stripReactTokens(raw) {
    var out = String(raw);
    // 1) drop the `const TOKENS = ` ... `;` block
    out = out.replace(/\n?const TOKENS = `[\s\S]*?`;\n+/, '\n');
    // 2) drop every <style>{TOKENS}</style> line
    out = out.replace(/[ \t]*<style>\{TOKENS\}<\/style>\r?\n?/g, '');
    // 3) tell the reader where the tokens come from now
    var note = '// Tokens omitted (includeTokens: false). Load tokens.css once globally — MCP get_tokens({ format: "css" }) or Copy tokens.css in the preview Guide.\n';
    var lines = out.split('\n');
    var head = 0;
    while (head < lines.length && /^\/\//.test(lines[head])) head++;
    lines.splice(head, 0, note.trimEnd());
    return lines.join('\n');
  }

  function resolveSnippet(comp, fmt, includeTokens) {
    var base = fmt === 'react' ? 'reactTailwind' : 'html';
    var set = comp && comp.snippets;
    var raw = '';
    if (set) raw = (lang === 'ko' && set[base + 'Ko']) ? set[base + 'Ko'] : (set[base] || '');
    if (!raw) return '';
    if (fmt === 'react' && includeTokens === false) raw = stripReactTokens(raw);
    return raw.replace(/\{\{TOKENS\}\}/g, tokenCss(theme, mode)).replace(/\{\{THEME_LABEL\}\}/g, theme + ' · ' + mode).replace(/\{\{THEME\}\}/g, theme).replace(/\{\{MODE\}\}/g, mode);
  }

  function scrollBehavior() {
    // prefers-reduced-motion: reduce → jump instantly instead of animating the scroll.
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'instant' : 'smooth';
  }

  /* ============================================================
     Overlay manager — ONE stack for every modal
     (01 palette · 08 sheet · new project · copy fallback)
     ------------------------------------------------------------
     Every overlay registers as { id, el, opener, onClose }.
     · scroll lock : body overflow is hidden iff the stack is non-empty, cleared the moment it empties
     · Escape      : one global listener closes the TOP of the stack
     · focus       : one trapFocus(el, e) cycles Tab / Shift+Tab inside the top overlay
     · restore     : closing pops the stack and focuses the opener automatically
     ============================================================ */
  var overlayStack = [];

  function overlayEntry(id) {
    for (var i = overlayStack.length - 1; i >= 0; i--) {
      if (overlayStack[i].id === id) return overlayStack[i];
    }
    return null;
  }

  function isOverlayOpen(id) {
    return !!overlayEntry(id);
  }

  function topOverlay() {
    return overlayStack.length ? overlayStack[overlayStack.length - 1] : null;
  }

  function syncScrollLock() {
    document.body.style.overflow = overlayStack.length > 0 ? 'hidden' : '';
  }

  function pushOverlay(entry) {
    if (overlayEntry(entry.id)) return overlayEntry(entry.id);
    overlayStack.push(entry);
    syncScrollLock();
    return entry;
  }

  function popOverlay(id, returnFocus) {
    var idx = -1;
    for (var i = overlayStack.length - 1; i >= 0; i--) {
      if (overlayStack[i].id === id) { idx = i; break; }
    }
    if (idx < 0) return null;
    var entry = overlayStack.splice(idx, 1)[0];
    syncScrollLock();
    if (returnFocus !== false && entry.opener && typeof entry.opener.focus === 'function') {
      try { entry.opener.focus({ preventScroll: true }); } catch (e) {}
    }
    return entry;
  }

  function overlayFocusables(el) {
    if (!el) return [];
    var sel = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return $$(sel, el).filter(function (n) {
      if (n.closest('[hidden]')) return false;
      var cs = window.getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      return n.getClientRects().length > 0;
    });
  }

  /* Single focus-trap utility shared by every overlay. Returns true when it handled the key. */
  function trapFocus(el, e) {
    if (!el || e.key !== 'Tab') return false;
    var f = overlayFocusables(el);
    if (!f.length) {
      e.preventDefault();
      if (typeof el.focus === 'function') el.focus({ preventScroll: true });
      return true;
    }
    var first = f[0];
    var last = f[f.length - 1];
    var active = document.activeElement;
    var inside = el.contains(active);
    if (e.shiftKey) {
      if (!inside || active === first || active === el) { e.preventDefault(); last.focus(); return true; }
    } else if (!inside || active === last) {
      e.preventDefault();
      first.focus();
      return true;
    }
    return false;
  }

  // One global Escape / Tab listener for the whole overlay stack.
  document.addEventListener('keydown', function (e) {
    var top = topOverlay();
    if (!top) return;
    if (e.key === 'Escape') {
      if (e.defaultPrevented) return;
      e.preventDefault();
      if (typeof top.onClose === 'function') top.onClose();
      return;
    }
    if (e.key === 'Tab') trapFocus(top.el, e);
  });

  /* ============================================================
     Overlays (all four register on the overlay stack)
     ============================================================ */

  /* ---------- copy fallback dialog (selectable textarea) ---------- */
  var copyFallbackValue = '';
  var copyFallbackRetryCb = null;

  function openCopyFallback(text, opener, onRetrySuccess) {
    var dlg = $('#copyFallback');
    var ta = $('#copyFallbackText');
    if (!dlg || !ta) return;
    copyFallbackValue = String(text == null ? '' : text);
    copyFallbackRetryCb = onRetrySuccess || null;
    ta.value = copyFallbackValue;
    var hint = $('#copyFallbackHint');
    if (hint) hint.textContent = t('copy.fallback.hint');
    $('#copyFallbackBackdrop').hidden = false;
    dlg.hidden = false;
    if (!isOverlayOpen('copyFallback')) {
      pushOverlay({
        id: 'copyFallback',
        el: dlg,
        opener: opener || document.activeElement,
        onClose: function () { closeCopyFallback(true); }
      });
    }
    var selectAll = function () {
      if (!isOverlayOpen('copyFallback')) return;
      ta.focus({ preventScroll: true });
      ta.select();
      try { ta.setSelectionRange(0, copyFallbackValue.length); } catch (e) {}
    };
    selectAll();
    setTimeout(selectAll, 40);
    live(t('copy.fallback.live'));
  }

  function closeCopyFallback(returnFocus) {
    if (!isOverlayOpen('copyFallback')) return;
    $('#copyFallbackBackdrop').hidden = true;
    $('#copyFallback').hidden = true;
    copyFallbackRetryCb = null;
    popOverlay('copyFallback', returnFocus);
  }

  /* ---------- new project mini-dialog ---------- */
  var projects = [];

  function openNewProject(opener) {
    if (isOverlayOpen('newProj')) return;
    var dlg = $('#newProj');
    var input = $('#newProjName');
    var create = $('#newProjCreate');
    if (!dlg || !input) return;
    input.value = '';
    if (create) create.disabled = true;
    $('#newProjBackdrop').hidden = false;
    dlg.hidden = false;
    pushOverlay({
      id: 'newProj',
      el: dlg,
      opener: opener || document.activeElement,
      onClose: function () { closeNewProj(true); }
    });
    setTimeout(function () {
      if (isOverlayOpen('newProj')) input.focus({ preventScroll: true });
    }, 30);
    live(t('np.title'));
  }

  function closeNewProj(returnFocus) {
    if (!isOverlayOpen('newProj')) return;
    $('#newProjBackdrop').hidden = true;
    $('#newProj').hidden = true;
    popOverlay('newProj', returnFocus);
  }

  function renderProjects() {
    var list = $('#projectChipList');
    var wrap = $('#projectChips');
    if (!list || !wrap) return;
    list.innerHTML = '';
    projects.forEach(function (p) {
      var chip = document.createElement('span');
      chip.className = 'pchip';
      chip.title = p.name;
      var dot = document.createElement('span');
      dot.className = 'pchip__dot';
      dot.setAttribute('aria-hidden', 'true');
      chip.appendChild(dot);
      chip.appendChild(document.createTextNode(p.name));
      list.appendChild(chip);
    });
    wrap.hidden = projects.length === 0;
  }

  function submitNewProject() {
    var input = $('#newProjName');
    if (!input) return;
    var name = input.value.trim();
    if (!name) return;
    projects.push({ name: name });
    renderProjects();
    var msg = t('np.created').replace('{name}', name);
    var res = $('#c01Result');
    if (res) res.textContent = '✓ ' + msg;
    closeNewProj(true);
    makeToast({ message: msg, autoMs: 4200 });
    live(msg);
  }

  /* ============================================================
     01 · Command palette
     ============================================================ */
  var PALETTE_ITEMS = [
    { group: 'grp.work', key: 'pal.new', keys: '⌘N', kw: 'new project create 새 프로젝트 만들기', run: function () {
      var opener = document.activeElement && document.activeElement !== document.body ? document.activeElement : $('#heroPaletteBtn');
      openNewProject(opener);
    } },
    { group: 'grp.work', key: 'pal.invite', keys: '⌘L', kw: 'invite link copy 초대 링크 복사', run: function () {
      var succeed = function () {
        makeToast({ message: t('toast.inviteCopied'), preview: INVITE_URL, autoMs: 4600 });
        live(t('toast.inviteCopied') + ' · ' + INVITE_URL);
      };
      copyText(INVITE_URL).then(function (ok) {
        if (ok) { succeed(); return; }
        var opener = document.activeElement && document.activeElement !== document.body ? document.activeElement : $('#heroPaletteBtn');
        openCopyFallback(INVITE_URL, opener, succeed);
      });
    } },
    { group: 'grp.view', key: 'pal.theme', keys: '⌘J', kw: 'switch theme 테마 바꾸기 editorial product', run: function () {
      resetPresetAccent({ clearApplied: true });
      setTheme(theme === 'swiss' ? 'product' : 'swiss');
      var msg = t('toast.themeChanged').replace('{t}', themeName(theme));
      makeToast({ message: msg, autoMs: 3800 });
      live(msg);
    } },
    { group: 'grp.view', key: 'pal.jump', keys: 'G C', kw: 'jump to components 컴포넌트로 이동 jump components', run: function () {
      var go = function () { var el = $('#components'); if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); };
      if (view !== 'components') {
        setView('components', { keepScroll: true });
        requestAnimationFrame(function () { requestAnimationFrame(go); });
      } else {
        go();
      }
    } },
    { group: 'grp.help', key: 'pal.docs', keys: '⌘/', kw: 'open docs guide 사용법 열기 문서 guide', run: function () {
      setView('guide', { focus: true });
    } }
  ];
  var palQuery = '';
  var palActive = 0;
  var palFiltered = [];
  var paletteSlot = null;

  function filteredPalette() {
    var q = palQuery.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS.slice();
    return PALETTE_ITEMS.filter(function (it) {
      return (t(it.key) + ' ' + it.kw + ' ' + it.keys).toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderPalette() {
    var list = $('#paletteList');
    if (!list) return;
    palFiltered = filteredPalette();
    if (palActive >= palFiltered.length) palActive = Math.max(0, palFiltered.length - 1);
    list.innerHTML = '';
    if (!palFiltered.length) {
      var empty = document.createElement('div');
      empty.className = 'palette__empty';
      empty.textContent = t('c01.empty');
      list.appendChild(empty);
      $('#paletteInput').removeAttribute('aria-activedescendant');
      return;
    }
    var lastGroup = null;
    palFiltered.forEach(function (it, idx) {
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        var g = document.createElement('div');
        g.className = 'palette__group';
        g.setAttribute('role', 'presentation');
        g.textContent = t(it.group);
        list.appendChild(g);
      }
      var row = document.createElement('div');
      row.className = 'palette__item';
      row.id = 'pal-opt-' + idx;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', String(idx === palActive));
      var label = document.createElement('span');
      label.textContent = t(it.key);
      var key = document.createElement('span');
      key.className = 'palette__key';
      key.textContent = it.keys;
      row.appendChild(label);
      row.appendChild(key);
      row.addEventListener('mousemove', function () {
        if (palActive !== idx) { palActive = idx; syncPaletteActive(); }
      });
      row.addEventListener('click', function () { runPalette(idx); });
      list.appendChild(row);
    });
    syncPaletteActive();
  }

  function syncPaletteActive() {
    $$('#paletteList .palette__item').forEach(function (row, idx) {
      row.setAttribute('aria-selected', String(idx === palActive));
    });
    var activeRow = $('#pal-opt-' + palActive);
    if (activeRow) {
      $('#paletteInput').setAttribute('aria-activedescendant', activeRow.id);
      var sc = $('#paletteScroll');
      if (sc) {
        var r = activeRow.getBoundingClientRect();
        var sr = sc.getBoundingClientRect();
        if (r.bottom > sr.bottom) sc.scrollTop += (r.bottom - sr.bottom) + 6;
        else if (r.top < sr.top) sc.scrollTop -= (sr.top - r.top) + 6;
      }
    }
  }

  function runPalette(idx) {
    var it = palFiltered[idx];
    if (!it) return;
    var res = $('#c01Result');
    res.textContent = t('c01.ran') + ' · ' + t(it.key);
    if (isOverlayOpen('palette')) closePaletteModal(true);
    if (it.run) it.run(res);
  }

  function openPaletteModal(opener) {
    if (isOverlayOpen('palette')) return;
    palActive = 0;
    var p = $('#palette');
    if (paletteSlot && p.parentElement !== document.body) {
      p.style.width = p.getBoundingClientRect().width + 'px';
      document.body.appendChild(p);
    }
    p.classList.add('is-modal');
    p.style.width = '';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    $('#paletteBackdrop').hidden = false;
    pushOverlay({
      id: 'palette',
      el: p,
      opener: opener || document.activeElement,
      onClose: function () { closePaletteModal(true); }
    });
    renderPalette();
    var input = $('#paletteInput');
    input.focus({ preventScroll: true });
    input.setSelectionRange(input.value.length, input.value.length);
  }

  function closePaletteModal(returnFocus) {
    if (!isOverlayOpen('palette')) return;
    var p = $('#palette');
    p.classList.remove('is-modal');
    p.setAttribute('role', 'group');
    p.removeAttribute('aria-modal');
    $('#paletteBackdrop').hidden = true;
    if (paletteSlot && p.parentElement !== paletteSlot) paletteSlot.appendChild(p);
    popOverlay('palette', returnFocus);
  }

  function movePalette(delta) {
    if (!palFiltered.length) return;
    palActive = (palActive + delta + palFiltered.length) % palFiltered.length;
    syncPaletteActive();
  }

  /* ============================================================
     02 · Tabs
     ============================================================ */
  var activeTab = 0;

  function positionTabsIndicator() {
    var list = $('#tabsList');
    var ind = $('#tabsIndicator');
    if (!list || !ind) return;
    var active = list.querySelector('.tabs__tab[aria-selected="true"]');
    if (!active) return;
    ind.style.width = active.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function selectTab(i, doFocus) {
    activeTab = ((i % 3) + 3) % 3;
    var tabs = $$('#tabsList .tabs__tab');
    tabs.forEach(function (tab, idx) {
      var on = idx === activeTab;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    $$('#tabs .tabs__panel').forEach(function (p, idx) {
      p.classList.toggle('is-active', idx === activeTab);
    });
    positionTabsIndicator();
    if (doFocus && tabs[activeTab]) tabs[activeTab].focus({ preventScroll: true });
  }

  /* ============================================================
     03 · Billing toggle
     ============================================================ */
  var billingCycle = 'monthly';
  var PRICES = {
    ko: { monthly: 19000, yearly: 15000 },
    en: { monthly: 19, yearly: 15 }
  };
  var priceShown = 19000;
  var priceRaf = null;

  function priceCurrency() {
    if (lang === 'ko') return { prefix: '', suffix: '원', per: ' / 월' };
    return { prefix: '$', suffix: '', per: ' / mo' };
  }

  function formatPriceNumber(n) {
    return Math.round(n).toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US');
  }

  function renderPrice(n) {
    var cur = priceCurrency();
    var pre = $('#priceCurPrefix'); if (pre) pre.textContent = cur.prefix;
    var suf = $('#priceCurSuffix'); if (suf) suf.textContent = cur.suffix;
    var per = $('#pricePer'); if (per) per.textContent = cur.per;
    var num = $('#priceNum'); if (num) num.textContent = formatPriceNumber(n);
    var line = $('#priceLine');
    if (line) line.setAttribute('data-price', cur.prefix + formatPriceNumber(n) + cur.suffix + cur.per);
  }

  function refreshPriceForLang() {
    if (priceRaf) { cancelAnimationFrame(priceRaf); priceRaf = null; }
    priceShown = PRICES[lang][billingCycle];
    renderPrice(priceShown);
  }

  function positionBillingThumb() {
    var wrap = $('#billingSwitch');
    var thumb = $('#billingThumb');
    if (!wrap || !thumb) return;
    var active = wrap.querySelector('.switch__btn.is-active');
    if (!active) return;
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  function tweenPrice(to) {
    if (priceRaf) cancelAnimationFrame(priceRaf);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderPrice(priceShown);
    if (reduce) {
      priceShown = to;
      renderPrice(to);
      return;
    }
    var from = priceShown;
    var t0 = performance.now();
    var dur = 380;
    var tick = function (now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      priceShown = Math.round(from + (to - from) * e);
      renderPrice(priceShown);
      if (p < 1) priceRaf = requestAnimationFrame(tick);
      else { priceShown = to; renderPrice(to); priceRaf = null; }
    };
    priceRaf = requestAnimationFrame(tick);
  }

  function updatePricingNote() {
    var el = $('#priceNote');
    if (!el) return;
    el.textContent = t(billingCycle === 'monthly' ? 'c03.note.monthly' : 'c03.note.yearly');
  }

  function setBilling(cycle) {
    if (cycle === billingCycle) return;
    billingCycle = cycle;
    $$('#billingSwitch .switch__btn').forEach(function (b) {
      var on = b.dataset.billing === cycle;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    positionBillingThumb();
    tweenPrice(PRICES[lang][cycle]);
    updatePricingNote();
  }

  /* ============================================================
     04 · Toast stack counter (toast DOM lives in core.js)
     ============================================================ */
  var draftCount = 3;

  /* ============================================================
     06 · Chat
     ============================================================ */
  var chatSeq = 100;
  var chatMessages = [
    { id: 1, from: 'in', key: 'c06.m1' },
    { id: 2, from: 'in', key: 'c06.m2', metaKey: 'c06.t1' },
    { id: 3, from: 'out', key: 'c06.m3' },
    { id: 4, from: 'out', key: 'c06.m4', metaKey: 'c06.t2' }
  ];
  var chatAnimateId = null;
  var TAIL_SVG = '<svg class="bubble__tail" viewBox="0 0 20 24" aria-hidden="true"><path d="M14 0L14 10.5C14 16.8 15.6 21.5 19.6 23.5C19.88 23.64 19.8 24 19.48 24L0 24L0 14C7.7 14 14 7.7 14 0Z"/></svg>';

  function renderChat() {
    var log = $('#chatLog');
    if (!log) return;
    log.innerHTML = '';
    chatMessages.forEach(function (m, i) {
      var next = chatMessages[i + 1];
      var prev = chatMessages[i - 1];
      var groupedWithPrev = !!(prev && prev.from === m.from);
      var hasNextSame = !!(next && next.from === m.from);
      var wrap = document.createElement('div');
      wrap.className = 'msg msg--' + m.from + (groupedWithPrev ? ' msg--grouped' : '') + (!hasNextSame ? ' msg--tail' : '') + (m.id === chatAnimateId ? ' msg--enter' : '');
      var bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = m.key ? t(m.key) : m.text;
      if (!hasNextSame) bubble.insertAdjacentHTML('beforeend', TAIL_SVG);
      wrap.appendChild(bubble);
      if (!hasNextSame && (m.metaKey || m.metaText)) {
        var meta = document.createElement('span');
        meta.className = 'msg__meta';
        meta.textContent = m.metaKey ? t(m.metaKey) : m.metaText;
        wrap.appendChild(meta);
      }
      log.appendChild(wrap);
    });
    requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; });
    chatAnimateId = null;
  }

  /* ============================================================
     07 · Metrics
     ============================================================ */
  var METRIC_DAYS = [
    { d: 12, v: 820 }, { d: 13, v: 940 }, { d: 14, v: 1010 }, { d: 15, v: 990 },
    { d: 16, v: 1120 }, { d: 17, v: 1280 }, { d: 18, v: 1210 }, { d: 19, v: 1340 },
    { d: 20, v: 1290 }, { d: 21, v: 1420 }, { d: 22, v: 1510 }, { d: 23, v: 1480 },
    { d: 24, v: 1620 }, { d: 25, v: 1710 }
  ];
  var activeBar = METRIC_DAYS.length - 1;
  var pinnedBar = METRIC_DAYS.length - 1;

  function dayLabel(d) {
    return lang === 'ko' ? '12월 ' + d + '일' : 'Dec ' + d;
  }

  function metricsValueLabel(v) {
    var num = v.toLocaleString(lang === 'ko' ? 'ko-KR' : 'en-US');
    return lang === 'ko' ? num + '명' : num;
  }

  function updateMetricsReadout() {
    $$('#chartBars .spark').forEach(function (b, i) { b.dataset.active = String(i === activeBar); });
    var item = METRIC_DAYS[activeBar];
    var readout = $('#chartReadout');
    if (readout && item) readout.textContent = dayLabel(item.d) + ' · ' + metricsValueLabel(item.v);
  }

  function renderMetrics() {
    var bars = $('#chartBars');
    if (!bars) return;
    $$('.spark', bars).forEach(function (n) { n.remove(); });
    var max = Math.max.apply(null, METRIC_DAYS.map(function (x) { return x.v; }));
    var sum = METRIC_DAYS.reduce(function (s, x) { return s + x.v; }, 0);
    var avg = sum / METRIC_DAYS.length;
    var avgEl = $('.chart__avg', bars);
    if (avgEl) avgEl.style.bottom = (avg / max * 100).toFixed(1) + '%';
    METRIC_DAYS.forEach(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'spark';
      b.style.setProperty('--h', Math.round(item.v / max * 100) + '%');
      b.dataset.active = String(i === activeBar);
      b.setAttribute('aria-label', dayLabel(item.d) + ', ' + metricsValueLabel(item.v));
      var fill = document.createElement('span');
      fill.className = 'spark__fill';
      b.appendChild(fill);
      var activate = function () {
        if (activeBar !== i) { activeBar = i; updateMetricsReadout(); }
      };
      var reset = function () {
        if (activeBar !== pinnedBar) { activeBar = pinnedBar; updateMetricsReadout(); }
      };
      b.addEventListener('pointerenter', activate);
      b.addEventListener('focus', activate);
      b.addEventListener('click', function () { pinnedBar = i; activate(); });
      b.addEventListener('pointerleave', reset);
      b.addEventListener('blur', reset);
      bars.appendChild(b);
    });
    updateMetricsReadout();
  }

  /* ============================================================
     08 · Confirm sheet
     ============================================================ */
  function openSheet(opener) {
    if (isOverlayOpen('sheet')) return;
    $('#sheetBackdrop').hidden = false;
    var sheet = $('#sheet');
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    pushOverlay({
      id: 'sheet',
      el: sheet,
      opener: opener || document.activeElement,
      onClose: function () { closeSheet(true); }
    });
    setTimeout(function () {
      var cancel = $('#sheetCancel');
      if (cancel && isOverlayOpen('sheet')) cancel.focus({ preventScroll: true });
    }, 80);
  }

  function closeSheet(returnFocus) {
    if (!isOverlayOpen('sheet')) return;
    $('#sheetBackdrop').hidden = true;
    var sheet = $('#sheet');
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    popOverlay('sheet', returnFocus);
  }

  /* ============================================================
     09 · Smart input
     ============================================================ */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var smartState = 'neutral';
  var smartSending = false;

  function updateSmartHelp() {
    var help = $('#smartHelp');
    if (!help) return;
    if (smartSending) { help.textContent = ''; return; }
    help.textContent = t('c09.help.' + smartState);
    var submit = $('#smartSubmit');
    if (submit) submit.textContent = t('c09.submit');
  }

  function setSmartState(next) {
    smartState = next;
    var field = $('#smartField');
    var smart = $('#smart');
    if (!field || !smart) return;
    field.dataset.state = next;
    smart.dataset.state = next;
    var input = $('#smartEmail');
    input.setAttribute('aria-invalid', String(next === 'invalid'));
    var submit = $('#smartSubmit');
    submit.disabled = next !== 'valid';
    updateSmartHelp();
  }

  /* ============================================================
     10 · Skeleton → reveal
     ============================================================ */
  var revealState = 'loading';
  var revealTimer = null;

  function updateRevealStatus() {
    var el = $('#revealStatus');
    if (!el) return;
    el.textContent = t(revealState === 'loading' ? 'c10.loading' : 'c10.done');
  }

  function setReveal(state) {
    revealState = state;
    var card = $('#revealCard');
    var btn = $('#revealBtn');
    if (!card || !btn) return;
    if (state === 'loading') {
      card.dataset.state = 'skeleton';
      card.setAttribute('aria-busy', 'true');
      btn.disabled = true;
    } else {
      card.dataset.state = 'content';
      card.setAttribute('aria-busy', 'false');
      btn.disabled = false;
    }
    updateRevealStatus();
  }

  function replayReveal() {
    clearTimeout(revealTimer);
    setReveal('loading');
    revealTimer = setTimeout(function () { setReveal('content'); }, 1150);
  }

  /* ============================================================
     Views · Components ↔ Guide
     ============================================================ */
  function setView(next, opts) {
    opts = opts || {};
    if (next !== 'components' && next !== 'guide') return;
    var changed = view !== next;
    view = next;
    var comp = $('#viewComponents');
    var guide = $('#viewGuide');
    if (comp) comp.hidden = view !== 'components';
    if (guide) guide.hidden = view !== 'guide';
    root.dataset.view = view;
    $$('#viewSeg .seg__btn').forEach(function (b) {
      var on = b.dataset.viewSet === view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    positionSegThumbs();
    // View switches happen in place — jump to the top regardless of the page's smooth-scroll CSS.
    if (!opts.keepScroll && changed) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (view === 'components') {
      requestAnimationFrame(function () {
        positionTabsIndicator();
        positionBillingThumb();
      });
    }
    if (opts.focus && view === 'guide') {
      var title = $('#guideTitle');
      if (title) title.focus({ preventScroll: true });
    }
    if (changed) {
      savePrefs();
      syncUrl();
      live(t(view === 'guide' ? 'live.viewGuide' : 'live.viewComponents'));
    }
  }

  function goToComponents() {
    setView('components', { keepScroll: true });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var el = $('#components');
        if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      });
    });
  }

  /* ============================================================
     Guide · live mini preview + copy helpers + industry presets
     ============================================================ */
  var miniAccent = '#3182F6';
  var miniUserPicked = false;
  var miniBtnTimer = null;

  function miniCtaBg(hex) {
    // CTA fill: the brand accent #3182F6 stays on the swatch, but small white text
    // needs AA 4.5:1, so the mini demo's primary button uses the #2563EB CTA tone.
    return hex.toLowerCase() === '#3182f6' ? '#2563EB' : hex;
  }

  function setMiniAccent(hex, userPicked) {
    if (!hex) return;
    miniAccent = hex;
    if (userPicked) miniUserPicked = true;
    var demo = $('#miniDemo');
    if (demo) {
      demo.style.setProperty('--cs-accent', hex);
      demo.style.setProperty('--cs-cta-bg', miniCtaBg(hex));
      demo.style.setProperty('--cs-accent-ink', '#FFFFFF');
    }
    var code = $('#miniCode');
    if (code) code.textContent = '--cs-accent: ' + hex + ';';
    $$('#miniSwatches .swatchbtn').forEach(function (b) {
      var on = (b.dataset.accent || '').toLowerCase() === hex.toLowerCase();
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function syncMiniAccentFromTheme() {
    if (miniUserPicked) return;
    var cs = getComputedStyle(root);
    var accent = (cs.getPropertyValue('--cs-accent') || '').trim();
    var known = $$('#miniSwatches .swatchbtn').some(function (b) {
      return (b.dataset.accent || '').toLowerCase() === accent.toLowerCase();
    });
    setMiniAccent(known ? accent : '#3182F6', false);
  }

  function miniSend() {
    var btn = $('#miniBtn');
    var meta = $('#miniMeta');
    if (!btn || !meta) return;
    btn.textContent = t('guide.demo.btnDone');
    meta.textContent = t('guide.demo.metaDone');
    btn.classList.add('is-done');
    clearTimeout(miniBtnTimer);
    miniBtnTimer = setTimeout(function () {
      btn.textContent = t('guide.demo.btn');
      meta.textContent = t('guide.demo.meta');
      btn.classList.remove('is-done');
    }, 1700);
    live(t('guide.demo.btnDone'));
  }

  /* guide step 4 · Web Chat AI ↔ MCP coding tools */
  var guideTab = 'chat';

  function setGuideTab(next) {
    if (next !== 'chat' && next !== 'mcp') return;
    guideTab = next;
    $$('#guideTabSeg .seg__btn').forEach(function (b) {
      var on = b.dataset.guideTab === guideTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    var chatPanel = $('#g4PanelChat');
    var mcpPanel = $('#g4PanelMcp');
    if (chatPanel) chatPanel.hidden = guideTab !== 'chat';
    if (mcpPanel) mcpPanel.hidden = guideTab !== 'mcp';
    positionSegThumbs();
  }

  function copyWithLabel(btnId, labelId, textOrFn, defaultKey, doneKey) {
    var btn = document.getElementById(btnId);
    var label = document.getElementById(labelId);
    if (!btn || !label) return;
    btn.addEventListener('click', function () {
      var text = typeof textOrFn === 'function' ? textOrFn() : textOrFn;
      var succeed = function () {
        flashCopyLabel(btn, label, defaultKey, doneKey);
        makeToast({ message: t('toast.copied'), preview: previewOf(text), autoMs: 3600 });
        live(t('toast.copied') + ' · ' + previewOf(text));
      };
      copyText(text).then(function (ok) {
        if (ok) { succeed(); return; }
        // never fake a Copied state — open the pre-selected fallback dialog
        label.textContent = t('copy.failed');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function () {
          label.dataset.i18n = defaultKey;
          label.textContent = t(defaultKey);
        }, 1600);
        openCopyFallback(text, btn, succeed);
      });
    });
  }

  /* ============================================================
     Design System Intelligence · Industry presets
     (rendered from registry.industryPresets — original Ctrl+S UI data)
     ============================================================ */
  var appliedPresetId = null;
  var PALETTE_KEYS = [
    ['accent', 'Accent'],
    ['cta', 'CTA'],
    ['paper', 'Paper'],
    ['ink', 'Ink'],
    ['positive', 'Positive'],
    ['danger', 'Danger']
  ];

  function presetById(id) {
    return (REG.industryPresets || []).filter(function (p) { return p.id === id; })[0] || null;
  }

  function presetComponentLabel(id) {
    var comps = REG.components || [];
    for (var i = 0; i < comps.length; i++) {
      if (comps[i].id === id) {
        var n = comps[i].index || (i + 1);
        var name = (lang === 'ko' && comps[i].nameKo) ? comps[i].nameKo : comps[i].name;
        return ('0' + n).slice(-2) + ' ' + name;
      }
    }
    return id;
  }

  /* Component chips are real buttons: they jump to the matching card (#c01 … #c10). */
  function presetChip(id) {
    var cardEl = document.querySelector('.comp[data-comp="' + id + '"]');
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'preset__chip';
    chip.textContent = presetComponentLabel(id);
    if (cardEl && cardEl.id) {
      chip.dataset.presetJump = cardEl.id;
      chip.title = t('presets.jump');
    } else {
      chip.disabled = true;
    }
    return chip;
  }

  function jumpToPresetComponent(cardId) {
    var card = document.getElementById(cardId);
    if (!card) return;
    var go = function () {
      card.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      card.setAttribute('tabindex', '-1');
      try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
      var title = card.querySelector('.comp__title');
      var name = title ? (title.textContent || '').trim() : '';
      live(name ? t('presets.jumped').replace('{name}', name) : '');
    };
    if (view !== 'components') {
      setView('components', { keepScroll: true });
      requestAnimationFrame(function () { requestAnimationFrame(go); });
    } else {
      go();
    }
  }

  /* ============================================================
     Preset live accent preview
     ------------------------------------------------------------
     "Preview this theme" also shows the preset's own palette colour:
     --cs-accent plus a contrast-safe --cs-cta-bg / --cs-accent-ink and
     derived soft/text tones are set inline on <html> for the current
     light/dark mode. They stay until the person resets the accent or
     picks a theme by hand (the theme buttons call resetPresetAccent).
     ============================================================ */
  var PRESET_VARS = ['--cs-accent', '--cs-cta-bg', '--cs-accent-ink', '--cs-accent-soft', '--cs-accent-text'];
  var presetAccentOn = false;

  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function rgbToHex(rgb) {
    return '#' + rgb.map(function (v) {
      var s = Math.max(0, Math.min(255, Math.round(v))).toString(16).toUpperCase();
      return s.length < 2 ? '0' + s : s;
    }).join('');
  }

  function mixRgb(a, b, weightB) {
    return [0, 1, 2].map(function (i) { return a[i] * (1 - weightB) + b[i] * weightB; });
  }

  function relLum(rgb) {
    var c = rgb.map(function (v) {
      var s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function contrastRatio(a, b) {
    var la = relLum(a), lb = relLum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  function inkFor(bg) {
    // White or deep navy ink — whichever reads with more contrast on this fill (≥ 4.58:1 for any fill).
    return contrastRatio(bg, [255, 255, 255]) >= contrastRatio(bg, [5, 16, 31]) ? [255, 255, 255] : [5, 16, 31];
  }

  function ensureContrast(bg, against, min) {
    var away = relLum(against) > 0.5 ? [0, 0, 0] : [255, 255, 255];
    var cur = bg;
    for (var i = 0; i < 24 && contrastRatio(cur, against) < min; i++) cur = mixRgb(cur, away, 0.06);
    return cur;
  }

  function applyPresetAccent(p) {
    if (!p || !p.palette) return;
    var dark = mode === 'dark';
    var accentHex = dark ? (p.palette.accentDark || p.palette.accent) : p.palette.accent;
    var accent = hexToRgb(accentHex);
    if (!accent) return;
    var cs = getComputedStyle(root);
    var surface = hexToRgb((cs.getPropertyValue('--cs-surface') || '').trim()) || (dark ? [20, 23, 28] : [255, 255, 255]);
    var surface2 = hexToRgb((cs.getPropertyValue('--cs-surface-2') || '').trim()) || surface;
    var ctaCand = hexToRgb(dark ? accentHex : (p.palette.cta || accentHex)) || accent;
    var ink = inkFor(ctaCand);
    var cta = contrastRatio(ctaCand, ink) >= 4.5 ? ctaCand : ensureContrast(ctaCand, ink, 4.5);
    ink = inkFor(cta);
    var soft = mixRgb(surface, accent, dark ? 0.18 : 0.11);
    var text = accent;
    var toward = dark ? [255, 255, 255] : [0, 0, 0];
    for (var i = 0; i < 24; i++) {
      if (contrastRatio(text, soft) >= 4.5 && contrastRatio(text, surface2) >= 4.5 && contrastRatio(text, surface) >= 4.5) break;
      text = mixRgb(text, toward, 0.07);
    }
    root.style.setProperty('--cs-accent', String(accentHex).toUpperCase());
    root.style.setProperty('--cs-cta-bg', rgbToHex(cta));
    root.style.setProperty('--cs-accent-ink', rgbToHex(ink));
    root.style.setProperty('--cs-accent-soft', rgbToHex(soft));
    root.style.setProperty('--cs-accent-text', rgbToHex(text));
    presetAccentOn = true;
  }

  function resetPresetAccent(opts) {
    opts = opts || {};
    var had = presetAccentOn;
    presetAccentOn = false;
    PRESET_VARS.forEach(function (name) { root.style.removeProperty(name); });
    if (opts.clearApplied) appliedPresetId = null;
    if (had) updateSpec();
    if (!opts.silent && (had || opts.clearApplied)) renderPresets();
  }

  function reapplyPresetAccent() {
    if (!presetAccentOn || !appliedPresetId) return;
    var p = presetById(appliedPresetId);
    if (!p) return;
    applyPresetAccent(p);
    updateSpec();
  }

  function resetPresetFromUser() {
    resetPresetAccent({ clearApplied: true });
    var msg = t('toast.presetReset');
    makeToast({ message: msg, autoMs: 2800 });
    live(msg);
  }

  function renderPresets() {
    var grid = $('#presetsGrid');
    if (!grid) return;
    var presets = REG.industryPresets || [];
    if (appliedPresetId) {
      var cur = presetById(appliedPresetId);
      if (!cur || cur.theme !== theme) {
        appliedPresetId = null;
        if (presetAccentOn) resetPresetAccent({ silent: true });
      }
    }
    grid.innerHTML = '';
    presets.forEach(function (p) {
      var ko = lang === 'ko';
      var art = document.createElement('article');
      art.className = 'preset';
      art.dataset.preset = p.id;

      var head = document.createElement('header');
      head.className = 'preset__head';
      var name = document.createElement('h4');
      name.className = 'preset__name';
      name.textContent = ko ? p.nameKo : p.name;
      var badge = document.createElement('span');
      badge.className = 'preset__theme';
      badge.textContent = t('presets.theme.' + p.theme);
      head.appendChild(name);
      head.appendChild(badge);
      art.appendChild(head);

      var reason = document.createElement('p');
      reason.className = 'preset__reason';
      reason.textContent = ko ? p.themeReasonKo : p.themeReason;
      art.appendChild(reason);

      var palLabel = document.createElement('p');
      palLabel.className = 'preset__label';
      palLabel.textContent = t('presets.palette') + ' · ' + (ko ? p.accentNameKo : p.accentName);
      art.appendChild(palLabel);
      var pal = document.createElement('div');
      pal.className = 'preset__palette';
      PALETTE_KEYS.forEach(function (pair) {
        var hex = p.palette[pair[0]];
        if (!hex) return;
        var item = document.createElement('span');
        item.className = 'preset__swatch';
        var dot = document.createElement('span');
        dot.className = 'preset__dot';
        dot.setAttribute('aria-hidden', 'true');
        dot.style.background = hex;
        var code = document.createElement('code');
        code.textContent = hex;
        item.appendChild(dot);
        item.appendChild(code);
        pal.appendChild(item);
      });
      art.appendChild(pal);

      var typoLabel = document.createElement('p');
      typoLabel.className = 'preset__label';
      typoLabel.textContent = t('presets.typography');
      art.appendChild(typoLabel);
      var typo = document.createElement('ul');
      typo.className = 'preset__typo';
      (ko ? p.typographyKo : p.typography).forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        typo.appendChild(li);
      });
      art.appendChild(typo);

      var compLabel = document.createElement('p');
      compLabel.className = 'preset__label';
      compLabel.textContent = t('presets.components');
      art.appendChild(compLabel);
      var chips = document.createElement('div');
      chips.className = 'preset__chips';
      p.components.forEach(function (cid) {
        chips.appendChild(presetChip(cid));
      });
      art.appendChild(chips);

      var avoidLabel = document.createElement('p');
      avoidLabel.className = 'preset__label preset__label--avoid';
      avoidLabel.textContent = t('presets.avoid');
      art.appendChild(avoidLabel);
      var anti = document.createElement('ul');
      anti.className = 'preset__anti';
      (ko ? p.antiPatternsKo : p.antiPatterns).forEach(function (line) {
        var li = document.createElement('li');
        li.textContent = line;
        anti.appendChild(li);
      });
      art.appendChild(anti);

      var actions = document.createElement('div');
      actions.className = 'preset__actions';
      var apply = document.createElement('button');
      apply.type = 'button';
      apply.className = 'btn btn--sm preset__apply' + (appliedPresetId === p.id ? ' is-active' : '');
      apply.dataset.presetApply = p.id;
      apply.setAttribute('aria-pressed', String(appliedPresetId === p.id));
      apply.textContent = t(appliedPresetId === p.id ? 'presets.applied' : 'presets.apply');
      actions.appendChild(apply);
      if (appliedPresetId === p.id) {
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'btn btn--sm btn--ghost preset__reset';
        reset.dataset.presetReset = '1';
        reset.textContent = t('presets.resetAccent');
        actions.appendChild(reset);
      }
      art.appendChild(actions);

      grid.appendChild(art);
    });
  }

  function applyPreset(id) {
    var p = presetById(id);
    if (!p) return;
    appliedPresetId = id;
    if (p.theme !== theme) setTheme(p.theme);
    applyPresetAccent(p);
    updateSpec();
    renderPresets();
    var msg = t('toast.presetApplied')
      .replace('{name}', lang === 'ko' ? p.nameKo : p.name)
      .replace('{theme}', themeName(theme));
    makeToast({ message: msg, autoMs: 3600 });
    live(msg);
  }

  /* ============================================================
     Wiring + init
     ============================================================ */
  // topbar
  $$('#viewSeg .seg__btn').forEach(function (b) {
    b.addEventListener('click', function () { setView(b.dataset.viewSet); });
  });
  $$('#themeSeg .seg__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      // Picking a theme by hand drops any preset accent preview → back to the theme's own colours.
      resetPresetAccent({ clearApplied: true });
      setTheme(b.dataset.themeSet);
    });
  });
  $$('#langSeg .seg__btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.langSet); });
  });
  $('#modeBtn').addEventListener('click', function () { setMode(mode === 'light' ? 'dark' : 'light'); });
  if ($('#heroBrowse')) $('#heroBrowse').addEventListener('click', function () { if (view !== 'components') setView('components'); });

  // guide · step 3 mini demo + tokens.css copy
  $$('#miniSwatches .swatchbtn').forEach(function (b) {
    b.addEventListener('click', function () { setMiniAccent(b.dataset.accent || '#3182F6', true); });
  });
  if ($('#miniBtn')) $('#miniBtn').addEventListener('click', miniSend);
  copyWithLabel('guideSampleCopy', 'guideSampleCopyLabel', function () {
    var el = document.getElementById('guideSampleCode');
    return el ? el.textContent.trim() + '\n' : '';
  }, 'copy.label', 'copy.copied');
  copyWithLabel('mcpCopy', 'mcpCopyLabel', function () {
    var el = document.getElementById('mcpCode');
    return el ? el.textContent.trim() + '\n' : '';
  }, 'guide.copy', 'copy.copied');
  copyWithLabel('miniCopy', 'miniCopyLabel', function () { return '--cs-accent: ' + miniAccent + ';'; }, 'guide.demo.copy', 'guide.demo.copied');
  copyWithLabel('promptCopy', 'promptCopyLabel', function () {
    var el = document.getElementById('promptCode');
    return el ? el.textContent.trim() : '';
  }, 'guide.s4.copyPrompt', 'copy.copied');
  copyWithLabel('tokensCssCopy', 'tokensCssCopyLabel', function () { return REG.tokensCss || ''; }, 'guide.s3.copyTokens', 'copy.copied');
  $$('#guideTabSeg .seg__btn').forEach(function (b) {
    b.addEventListener('click', function () { setGuideTab(b.dataset.guideTab); });
  });
  if ($('#guideTabSeg')) $('#guideTabSeg').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    var btns = $$('#guideTabSeg .seg__btn');
    var idx = btns.indexOf(document.activeElement);
    if (idx < 0) idx = btns.indexOf($('#guideTabSeg .seg__btn.is-active'));
    if (e.key === 'ArrowRight') idx = (idx + 1) % btns.length;
    else if (e.key === 'ArrowLeft') idx = (idx - 1 + btns.length) % btns.length;
    else if (e.key === 'Home') idx = 0;
    else idx = btns.length - 1;
    setGuideTab(btns[idx].dataset.guideTab);
    btns[idx].focus();
  });
  $$('#guideBackBtn, #guideBrowseBtn').forEach(function (b) {
    b.addEventListener('click', goToComponents);
  });
  // guide · industry presets (delegated — the grid is re-rendered per language / theme / mode)
  if ($('#presetsGrid')) $('#presetsGrid').addEventListener('click', function (e) {
    var tgt = e.target && e.target.closest ? e.target : null;
    if (!tgt) return;
    var chip = tgt.closest('[data-preset-jump]');
    if (chip) { jumpToPresetComponent(chip.dataset.presetJump); return; }
    var reset = tgt.closest('[data-preset-reset]');
    if (reset) { resetPresetFromUser(); return; }
    var btn = tgt.closest('[data-preset-apply]');
    if (btn) applyPreset(btn.dataset.presetApply);
  });

  // 01 palette
  $('#heroPaletteBtn').addEventListener('click', function (e) { openPaletteModal(e.currentTarget); });
  $('#c01Open').addEventListener('click', function (e) { openPaletteModal(e.currentTarget); });
  $('#paletteBackdrop').addEventListener('click', function () { closePaletteModal(true); });
  $('#paletteInput').addEventListener('input', function (e) {
    palQuery = e.target.value;
    palActive = 0;
    renderPalette();
  });
  $('#palette').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePalette(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePalette(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); runPalette(palActive); }
    else if (e.key === 'Escape' && !isOverlayOpen('palette')) {
      // inline palette (not a modal): Esc clears the query, then blurs.
      e.preventDefault();
      if (palQuery) { palQuery = ''; $('#paletteInput').value = ''; palActive = 0; renderPalette(); }
      else $('#paletteInput').blur();
    }
    // When the palette IS the open modal, the overlay manager closes the top overlay on Escape.
  });

  // 02 tabs
  $$('#tabsList .tabs__tab').forEach(function (tab, idx) {
    tab.addEventListener('click', function () { selectTab(idx, false); });
  });
  $('#tabsList').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(activeTab + 1, true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(activeTab - 1, true); }
    else if (e.key === 'Home') { e.preventDefault(); selectTab(0, true); }
    else if (e.key === 'End') { e.preventDefault(); selectTab(2, true); }
  });

  // 03 billing
  $$('#billingSwitch .switch__btn').forEach(function (b) {
    b.addEventListener('click', function () { setBilling(b.dataset.billing); });
  });

  // 04 toasts
  $('#c04Delete').addEventListener('click', function () {
    var n = draftCount++;
    makeToast({
      message: t('c04.deleted').replace('{n}', n),
      actionLabel: t('c04.undo'),
      autoMs: 6000,
      onAction: function (ctx) {
        ctx.btn.remove();
        ctx.msg.textContent = t('c04.restored').replace('{n}', n);
        ctx.schedule(2200);
      }
    });
  });
  $('#c04Sync').addEventListener('click', function () {
    makeToast({ message: t('c04.synced'), autoMs: 3500 });
  });
  // inline sample toast inside card 04 is clickable too (no dead controls)
  (function () {
    var sample = $('#c04Sample');
    var msg = $('#c04SampleMsg');
    var undo = $('#c04SampleUndo');
    var close = $('#c04SampleClose');
    var replay = $('#c04SampleReplay');
    var restoreTimer = null;
    if (undo && msg) undo.addEventListener('click', function () {
      msg.dataset.i18n = 'c04.sample.restored';
      msg.textContent = t('c04.sample.restored');
      undo.disabled = true;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(function () {
        msg.dataset.i18n = 'c04.sample';
        msg.textContent = t('c04.sample');
        undo.disabled = false;
      }, 2200);
    });
    if (close && sample) close.addEventListener('click', function () {
      sample.classList.add('is-hidden');
      if (replay) replay.classList.add('is-on');
    });
    if (replay && sample) replay.addEventListener('click', function () {
      sample.classList.remove('is-hidden');
      replay.classList.remove('is-on');
    });
  })();

  // 05 kanban
  $$('.kcard__summary').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  // 06 chat
  $('#chatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#chatInput');
    var text = input.value.trim();
    if (!text) return;
    var id = ++chatSeq;
    chatMessages.push({ id: id, from: 'out', text: text, metaKey: 'c06.now' });
    chatAnimateId = id;
    input.value = '';
    renderChat();
    input.focus({ preventScroll: true });
  });

  // 08 sheet
  $('#sheetOpen').addEventListener('click', function (e) { openSheet(e.currentTarget); });
  $('#sheetBackdrop').addEventListener('click', function () { closeSheet(true); });
  $('#sheetCancel').addEventListener('click', function () { closeSheet(true); });
  $('#sheetConfirm').addEventListener('click', function () {
    var entry = overlayEntry('sheet');
    var opener = entry ? entry.opener : document.activeElement;
    var markResult = function () {
      $('#sheetResult').classList.add('is-on');
      live(t('c08.result'));
    };
    copyText(INVITE_URL).then(function (ok) {
      if (ok) {
        markResult();
        closeSheet(true);
        return;
      }
      // real failure → no fake "copied" result line; show the selectable text instead
      closeSheet(false);
      openCopyFallback(INVITE_URL, opener, markResult);
    });
  });

  // 09 smart input
  $('#smartEmail').addEventListener('input', function (e) {
    var v = e.target.value.trim();
    if (!v) { setSmartState('neutral'); return; }
    setSmartState(EMAIL_RE.test(v) ? 'valid' : 'invalid');
  });
  $('#smartForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (smartState !== 'valid' || smartSending) return;
    smartSending = true;
    var btn = $('#smartSubmit');
    btn.disabled = true;
    btn.textContent = t('c09.sending');
    $('#smartHelp').textContent = '';
    setTimeout(function () {
      smartSending = false;
      $('#smart').classList.add('is-done');
      btn.textContent = t('c09.submit');
      live(t('c09.sent'));
    }, 720);
  });
  $('#smartAgain').addEventListener('click', function () {
    $('#smart').classList.remove('is-done');
    $('#smartEmail').value = '';
    setSmartState('neutral');
    $('#smartEmail').focus({ preventScroll: true });
  });

  // 10 reveal
  $('#revealBtn').addEventListener('click', replayReveal);

  // copy code + format toggle + includeTokens toggle
  $$('.fmt__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var compEl = btn.closest('.comp');
      $$('.fmt__btn', compEl).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var tok = $('[data-tok-toggle]', compEl);
      if (tok && tok.parentElement) tok.parentElement.hidden = btn.dataset.fmt !== 'react';
    });
  });
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var compEl = btn.closest('.comp');
      var id = btn.dataset.copy;
      var comp = REG.components.filter(function (c) { return c.id === id; })[0];
      var fmtBtn = $('.fmt__btn.is-active', compEl);
      var fmt = fmtBtn ? fmtBtn.dataset.fmt : 'html';
      var label = $('.btn__label', btn);
      if (!comp || !comp.snippets) {
        label.textContent = t('lock.note');
        return;
      }
      var tokBox = $('[data-tok-toggle]', compEl);
      var includeTokens = !(fmt === 'react' && tokBox && tokBox.checked === false);
      var snippet = resolveSnippet(comp, fmt, includeTokens);
      var reset = function () {
        btn.classList.remove('is-copied');
        label.dataset.i18n = 'copy.label';
        label.textContent = t('copy.label');
      };
      var succeed = function () {
        btn.classList.add('is-copied');
        label.dataset.i18n = 'copy.copied';
        label.textContent = t('copy.copied');
        makeToast({ message: t('toast.copied'), preview: previewOf(snippet), autoMs: 3600 });
        live(t('copy.copied') + ' — ' + (lang === 'ko' ? comp.nameKo : comp.name));
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(reset, 1700);
      };
      copyText(snippet).then(function (ok) {
        if (ok) { succeed(); return; }
        // neither writeText nor execCommand('copy') === true worked:
        // never show "복사됨" — open the pre-selected fallback dialog instead
        label.dataset.i18n = 'copy.failed';
        label.textContent = t('copy.failed');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(reset, 1700);
        openCopyFallback(snippet, btn, succeed);
      });
    });
  });

  // copy fallback dialog (Escape + Tab are handled by the overlay manager)
  $('#copyFallbackBackdrop').addEventListener('click', function () { closeCopyFallback(true); });
  $('#copyFallbackClose').addEventListener('click', function () { closeCopyFallback(true); });
  $('#copyFallbackRetry').addEventListener('click', function () {
    var text = copyFallbackValue;
    var cb = copyFallbackRetryCb;
    copyText(text).then(function (ok) {
      if (!ok) {
        var hint = $('#copyFallbackHint');
        if (hint) hint.textContent = t('copy.fallback.stillBlocked');
        live(t('copy.fallback.stillBlocked'));
        return;
      }
      closeCopyFallback(true);
      if (cb) cb();
    });
  });

  // new project dialog
  $('#newProjBackdrop').addEventListener('click', function () { closeNewProj(true); });
  $('#newProjCancel').addEventListener('click', function () { closeNewProj(true); });
  $('#newProjName').addEventListener('input', function (e) {
    var create = $('#newProjCreate');
    if (create) create.disabled = e.target.value.trim().length === 0;
  });
  $('#newProjForm').addEventListener('submit', function (e) {
    e.preventDefault();
    submitNewProject();
  });

  // global keys — ⌘K / Ctrl+K toggles the palette; Escape belongs to the overlay manager
  document.addEventListener('keydown', function (e) {
    var key = e.key ? e.key.toLowerCase() : '';
    if ((e.metaKey || e.ctrlKey) && key === 'k') {
      if (overlayStack.length > 0 && !isOverlayOpen('palette')) return;
      e.preventDefault();
      if (isOverlayOpen('palette')) closePaletteModal(true);
      else openPaletteModal(view === 'guide' ? $('#guideBackBtn') : $('#heroPaletteBtn'));
    }
  });

  var topbarEl = document.querySelector('.topbar');
  function syncTopbarHeight() {
    if (topbarEl) document.documentElement.style.setProperty('--cs-topbar-h', topbarEl.offsetHeight + 'px');
  }
  syncTopbarHeight();

  window.addEventListener('resize', function () {
    positionSegThumbs();
    positionTabsIndicator();
    positionBillingThumb();
    syncTopbarHeight();
  });

  /* ============================================================
     init — runs once the registry is available
     (inline window.__CS_REGISTRY__ in the standalone build; fetched
      from assets/registry.json in the --target web build)
     ============================================================ */
  function initApp() {
  paletteSlot = $('.palette-slot');
  // Reflect the state the boot script resolved (URL → prefs → OS) on the controls,
  // then apply copy + layout.
  reflectTheme();
  reflectMode();
  reflectLang();
  root.dataset.view = view;
  $$('#viewSeg .seg__btn').forEach(function (b) {
    var on = b.dataset.viewSet === view;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  var compView = $('#viewComponents');
  var guideView = $('#viewGuide');
  if (compView) compView.hidden = view !== 'components';
  if (guideView) guideView.hidden = view !== 'guide';

  applyI18n();
  syncMiniAccentFromTheme();
  setSmartState('neutral');
  setReveal('loading');
  updateSpec();
  updateTabsTokens();
  updateTabsPanelMotion();
  updateTabsPanelOverview();
  positionSegThumbs();
  positionTabsIndicator();
  positionBillingThumb();
  live('');

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      positionSegThumbs();
      positionTabsIndicator();
      positionBillingThumb();
      syncTopbarHeight();
    });
  }

  revealTimer = setTimeout(function () { setReveal('content'); }, 1000);

  // debugging / verification hooks (read-only)
  window.__CS_UI__ = {
    getState: function () {
      var line = $('#priceLine');
      return {
        theme: theme, mode: mode, lang: lang, view: view,
        paletteOpen: isOverlayOpen('palette'), sheetOpen: isOverlayOpen('sheet'),
        newProjOpen: isOverlayOpen('newProj'), copyFallbackOpen: isOverlayOpen('copyFallback'),
        overlayStack: overlayStack.map(function (o) { return o.id; }),
        modeSource: modeSource,
        billingCycle: billingCycle, smartState: smartState, reveal: revealState,
        pinnedBar: pinnedBar, miniAccent: miniAccent, guideTab: guideTab,
        projects: projects.map(function (p) { return p.name; }),
        price: line ? line.getAttribute('data-price') : '',
        appliedPreset: appliedPresetId,
        presetAccent: presetAccentOn ? (root.style.getPropertyValue('--cs-accent') || '').trim() : ''
      };
    },
    getPrefs: function () { return readPrefs(); },
    resolveSnippet: function (id, fmt, includeTokens) {
      var comp = REG.components.filter(function (c) { return c.id === id; })[0];
      return comp ? resolveSnippet(comp, fmt || 'html', includeTokens !== false) : '';
    }
  };
  }

  function startApp(reg) {
    REG = reg;
    initApp();
  }

  if (REG) {
    startApp(REG);
  } else if (window.__CS_REGISTRY_URL__) {
    fetch(window.__CS_REGISTRY_URL__)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (reg) {
        startApp(reg);
      })
      .catch(function (err) {
        console.error('[Ctrl+S UI] failed to load registry:', err);
        var host = document.querySelector('#top') || document.body;
        if (host) {
          var notice = document.createElement('p');
          notice.setAttribute('role', 'alert');
          notice.style.cssText = 'padding:24px;text-align:center;font-size:14px;';
          notice.textContent = (lang === 'ko')
            ? '컴포넌트 데이터를 불러오지 못했어요. 새로고침해 주세요.'
            : 'Could not load component registry. Please refresh the page.';
          host.prepend(notice);
        }
      });
  }
})();