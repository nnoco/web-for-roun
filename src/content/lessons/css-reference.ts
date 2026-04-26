import { createReferenceGroup, cssPractice } from './builders'

export const cssReferenceLessons = [
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'css',
      groupId: 'ref-css-foundations',
      groupLabel: '문법, cascade, 선택자',
    },
    [
      {
        id: 'ref-css-syntax',
        title: 'CSS 문법과 규칙셋',
        durationMinutes: 12,
        summary: '선택자, 선언 블록, 속성, 값, 주석으로 이루어진 CSS 규칙의 최소 문법을 정리합니다.',
        learningGoals: ['CSS 규칙셋의 구조를 읽는다.', '속성과 값을 구분한다.'],
        scope: 'CSS 문법의 가장 작은 단위와 규칙 작성 형태를 다룹니다.',
        pitfalls: '중괄호와 세미콜론 오류 하나로 규칙 전체가 무시될 수 있습니다.',
        practice: {
          instructions: ['속성 한 줄을 추가하고 어떤 요소가 바뀌는지 확인해 보세요.', '주석을 추가해 코드 메모를 남겨 보세요.'],
          expectedOutcome: 'CSS 규칙 한 블록을 스스로 읽고 수정할 수 있습니다.',
          starterCode: cssPractice(
            `<main class="card">
  <h1>CSS 문법</h1>
  <p>규칙셋의 구조를 읽는 연습입니다.</p>
</main>`,
            `.card {
  padding: 24px;
  border-radius: 20px;
  background: white;
}`,
          ),
        },
      },
      {
        id: 'ref-css-cascade',
        title: 'Cascade, Inheritance, Specificity, Layers',
        durationMinutes: 15,
        summary: '어떤 스타일이 최종적으로 적용되는지 결정하는 핵심 규칙을 묶어서 설명합니다.',
        learningGoals: ['충돌하는 CSS 우선순위를 이해한다.', '상속과 비상속 속성을 구분한다.'],
        scope: '출처, 순서, specificity, inheritance, @layer를 포함한 CSS 적용 우선순위를 다룹니다.',
        whenToUse: '스타일 충돌을 디버깅하거나 큰 스타일 구조를 정리할 때 사용합니다.',
        practice: {
          instructions: ['같은 요소에 두 규칙을 걸고 어떤 값이 이기는지 확인해 보세요.', '@layer를 추가해 규칙 그룹 순서를 바꿔 보세요.'],
          expectedOutcome: '왜 어떤 값이 적용되는지 추적할 수 있습니다.',
          starterCode: cssPractice(
            `<button class="cta">레이어 확인</button>`,
            `@layer base, overrides;

@layer base {
  .cta {
    color: #1f2937;
    background: #e5e7eb;
  }
}

@layer overrides {
  .cta {
    background: #2563eb;
    color: white;
  }
}`,
          ),
        },
      },
      {
        id: 'ref-css-selectors',
        title: '핵심 선택자와 상태 선택자',
        durationMinutes: 15,
        summary: 'type, class, id, attribute, combinator, pseudo-class, pseudo-element를 실전 문맥으로 정리합니다.',
        learningGoals: ['선택자 계열을 목적별로 구분한다.', '상태 기반 선택자를 이해한다.'],
        scope: '요소를 고르는 거의 모든 기본 수단과 상태/생성형 선택자를 다룹니다.',
        whenToUse: '컴포넌트 내부 특정 요소, 입력 상태, hover/focus 상태를 스타일링할 때 사용합니다.',
        practice: {
          instructions: ['입력 type 속성으로 요소를 선택해 보세요.', ':hover와 :focus-visible을 각각 적용해 보세요.'],
          expectedOutcome: '문맥과 상태를 기준으로 적절한 선택자를 고를 수 있습니다.',
          starterCode: cssPractice(
            `<form class="card">
  <label>이메일 <input type="email" /></label>
  <button type="submit">보내기</button>
</form>`,
            `.card {
  display: grid;
  gap: 12px;
  max-width: 420px;
  padding: 24px;
  border-radius: 20px;
  background: white;
}
`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'css',
      groupId: 'ref-css-values-paint',
      groupLabel: '값, 색, 타이포그래피, 박스',
    },
    [
      {
        id: 'ref-css-values',
        title: '값, 단위, 함수, 변수',
        durationMinutes: 15,
        summary: 'px, rem, %, vw, 색상 함수, calc(), var()를 포함한 값 체계를 정리합니다.',
        learningGoals: ['고정 단위와 유연한 단위를 구분한다.', 'custom properties를 기본 수준에서 사용한다.'],
        scope: '길이 단위, 색 값, 함수형 값, CSS 변수와 fallback 개념을 다룹니다.',
        practice: {
          instructions: ['간격 값을 px에서 rem으로 바꿔 보세요.', '색상 값을 변수로 빼서 두 군데에서 재사용해 보세요.'],
          expectedOutcome: '값 표현을 더 유연하게 설계할 수 있습니다.',
          starterCode: cssPractice(
            `<main class="card">
  <h1>값과 단위</h1>
  <p>CSS 값은 속성만큼 중요합니다.</p>
</main>`,
            `:root {
  --surface: white;
  --accent: #2563eb;
}

.card {
  padding: 24px;
  background: var(--surface);
  color: var(--accent);
}`,
          ),
        },
      },
      {
        id: 'ref-css-color-background',
        title: '색, 배경, 이미지',
        durationMinutes: 13,
        summary: 'color와 background 계열 속성을 묶어 요소 표면을 설계하는 법을 다룹니다.',
        learningGoals: ['텍스트 대비를 고려한 색 구성을 만든다.', 'background shorthand와 세부 속성을 이해한다.'],
        scope: '텍스트 색, 배경색, 배경 이미지, 반복, 위치, 크기 등 배경 계열 속성을 다룹니다.',
        practice: {
          instructions: ['배경색과 글자색을 함께 조절해 대비를 점검해 보세요.', '배경 그라데이션을 추가해 보세요.'],
          expectedOutcome: '색과 배경이 함께 화면 분위기를 만든다는 점을 이해합니다.',
          starterCode: cssPractice(
            `<main class="hero">
  <h1>배경과 색</h1>
  <p>같은 문구도 배경에 따라 인상이 달라집니다.</p>
</main>`,
            `.hero {
  padding: 32px;
  border-radius: 24px;
  color: white;
  background: linear-gradient(135deg, #2563eb, #0f172a);
}`,
          ),
        },
      },
      {
        id: 'ref-css-typography',
        title: '타이포그래피와 텍스트',
        durationMinutes: 15,
        summary: 'font, line-height, text-align, text-decoration, white-space, text-overflow를 포함한 텍스트 계열을 정리합니다.',
        learningGoals: ['제목과 본문에 다른 타이포그래피를 적용한다.', '줄바꿈과 넘침을 제어한다.'],
        scope: '글꼴, 굵기, 줄간격, 정렬, 밑줄, 줄바꿈, 말줄임 등 텍스트 계열 속성을 다룹니다.',
        practice: {
          instructions: ['본문 줄간격을 조절해 읽기 쉬운 값을 찾아 보세요.', '길어진 한 줄 텍스트에 말줄임을 적용해 보세요.'],
          expectedOutcome: '텍스트의 가독성을 조절하는 주요 속성을 사용할 수 있습니다.',
          starterCode: cssPractice(
            `<article class="article-card">
  <h1>타이포그래피 점검</h1>
  <p class="copy">문단의 크기와 줄간격은 읽기 경험에 큰 영향을 줍니다.</p>
</article>`,
            `.article-card {
  max-width: 560px;
  padding: 24px;
  border-radius: 20px;
  background: white;
}

.copy {
  font-size: 1rem;
  line-height: 1.7;
}`,
          ),
        },
      },
      {
        id: 'ref-css-box-model',
        title: '박스 모델, 크기, 넘침',
        durationMinutes: 15,
        summary: 'width, min/max, margin, padding, border, box-sizing, overflow, aspect-ratio를 함께 설명합니다.',
        learningGoals: ['공간을 안쪽과 바깥쪽으로 구분한다.', '고정 폭과 유연한 크기를 구분한다.'],
        scope: '요소가 실제로 차지하는 공간과 넘침을 제어하는 속성군을 다룹니다.',
        practice: {
          instructions: ['padding과 margin을 각각 바꾸며 공간 차이를 관찰해 보세요.', 'box-sizing을 border-box로 바꿔 보세요.'],
          expectedOutcome: '박스 모델이 레이아웃에 어떤 영향을 주는지 설명할 수 있습니다.',
          starterCode: cssPractice(
            `<div class="box">안쪽과 바깥쪽 공간을 비교해 보세요.</div>`,
            `.box {
  width: 280px;
  padding: 20px;
  margin: 24px;
  border: 4px solid #2563eb;
  background: white;
}`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'css',
      groupId: 'ref-css-layout-motion',
      groupLabel: '배치, 모션, at-rule, 품질',
    },
    [
      {
        id: 'ref-css-layout-core',
        title: 'display, position, z-index, float',
        durationMinutes: 15,
        summary: '흐름, 위치, 겹침, 오래된 float 패턴까지 배치의 핵심 도구를 묶어 설명합니다.',
        learningGoals: ['display와 position의 차이를 안다.', 'absolute와 fixed의 기준을 구분한다.'],
        scope: '문서 흐름과 요소 위치를 제어하는 기본 배치 속성을 다룹니다.',
        practice: {
          instructions: ['카드 구석에 배지를 absolute로 배치해 보세요.', 'sticky나 fixed 위치를 한 번 시험해 보세요.'],
          expectedOutcome: '요소를 흐름 안팎에 배치하는 기본 방법을 이해합니다.',
          starterCode: cssPractice(
            `<div class="card">
  <span class="badge">NEW</span>
  <p>position 예시 카드</p>
</div>`,
            `.card {
  position: relative;
  width: 280px;
  padding: 24px;
  border-radius: 20px;
  background: white;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #2563eb;
  color: white;
}`,
          ),
        },
      },
      {
        id: 'ref-css-flex-grid',
        title: 'Flexbox, Grid, 정렬, gap',
        durationMinutes: 16,
        summary: 'Flexbox와 Grid, 그리고 align/justify/place/gap 체계를 한 맥락에서 정리합니다.',
        learningGoals: ['1차원과 2차원 배치를 구분한다.', '정렬 속성과 gap의 역할을 이해한다.'],
        scope: '현대적인 레이아웃의 중심인 Flexbox와 Grid를 비교하며 설명합니다.',
        practice: {
          instructions: ['카드 묶음을 flex와 grid 두 방식으로 각각 배치해 보세요.', 'gap 값을 바꾸며 간격 차이를 비교해 보세요.'],
          expectedOutcome: '어떤 배치 문제에 flex와 grid 중 무엇이 더 적절한지 판단할 수 있습니다.',
          starterCode: cssPractice(
            `<main class="layout">
  <section class="panel">1</section>
  <section class="panel">2</section>
  <section class="panel">3</section>
</main>`,
            `.layout {
  display: flex;
  gap: 16px;
}

.panel {
  flex: 1;
  padding: 24px;
  border-radius: 20px;
  background: white;
}`,
          ),
        },
      },
      {
        id: 'ref-css-ui-motion',
        title: '목록, 표, 폼 컨트롤, transform, transition, animation',
        durationMinutes: 15,
        summary: 'list-style, table-layout, appearance, accent-color와 transform/transition/animation 계열을 함께 정리합니다.',
        learningGoals: ['기본 UI 요소 스타일링 범위를 안다.', '작은 모션을 과하지 않게 추가한다.'],
        scope: '네이티브 UI 요소와 모션/효과 계열 속성을 한 묶음으로 다룹니다.',
        practice: {
          instructions: ['버튼 hover에 transform과 transition을 추가해 보세요.', '체크박스 accent-color를 바꿔 보세요.'],
          expectedOutcome: 'UI 요소와 모션에 필요한 CSS를 연결해서 사용할 수 있습니다.',
          starterCode: cssPractice(
            `<label class="check-row">
  <input type="checkbox" checked />
  <span>실습 완료</span>
</label>
<button class="lift-button">버튼</button>`,
            `.check-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

input {
  accent-color: #2563eb;
}

.lift-button {
  border: 0;
  border-radius: 999px;
  padding: 12px 18px;
  background: #2563eb;
  color: white;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.lift-button:hover {
  transform: translateY(-2px);
}`,
          ),
        },
      },
      {
        id: 'ref-css-at-rules-quality',
        title: '핵심 at-rule와 구조화, 접근성, 디버깅',
        durationMinutes: 18,
        summary: '@media, @supports, @font-face, @layer, @container, @scope, @property를 포함해 반응형과 운영 패턴을 정리합니다.',
        learningGoals: ['조건부 스타일 적용 방식을 이해한다.', 'CSS 구조화와 접근성 체크 포인트를 안다.'],
        scope: '조건부 규칙, 폰트 선언, 레이어, 컨테이너 쿼리, reduced motion, focus 스타일 등을 다룹니다.',
        practice: {
          instructions: ['@media 또는 @container 규칙을 하나 추가해 보세요.', 'focus-visible 또는 prefers-reduced-motion 규칙을 넣어 보세요.'],
          expectedOutcome: '스타일을 단순 나열하는 수준을 넘어 조건과 구조로 관리할 수 있습니다.',
          starterCode: cssPractice(
            `<main class="card-shell">
  <button class="focus-button">포커스 확인</button>
</main>`,
            `.card-shell {
  padding: 24px;
}

.focus-button {
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  padding: 12px 18px;
  background: white;
}

.focus-button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

@media (min-width: 720px) {
  .card-shell {
    padding: 40px;
  }
}`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'css',
      groupId: 'ref-css-deeper-details',
      groupLabel: '세부 선택자, 장식, 폼, 품질',
    },
    [
      {
        id: 'ref-css-pseudo-selectors',
        title: 'pseudo-class와 pseudo-element',
        durationMinutes: 13,
        summary: ':hover, :focus-visible, :first-child, ::before, ::after 같은 선택자를 따로 깊게 봅니다.',
        learningGoals: ['상태 선택자와 생성형 선택자를 구분한다.', '포커스 상태를 hover만큼 중요하게 다룬다.'],
        scope: '상태, 위치, 생성 콘텐츠를 다루는 선택자 계열을 설명합니다.',
        practice: {
          instructions: ['hover와 focus-visible 스타일을 각각 추가해 보세요.', 'before 또는 after로 작은 장식 기호를 넣어 보세요.'],
          expectedOutcome: '상태 변화와 생성 콘텐츠를 스타일링할 수 있습니다.',
          starterCode: cssPractice(
            `<button class="status-button">상태 확인</button>`,
            `.status-button {
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  padding: 12px 18px;
  background: white;
}`,
          ),
        },
      },
      {
        id: 'ref-css-decoration-effects',
        title: 'border, radius, shadow, opacity, filter',
        durationMinutes: 13,
        summary: '경계와 깊이, 투명도, 필터 효과를 만들어 내는 속성을 별도 레슨으로 정리합니다.',
        learningGoals: ['경계와 깊이를 만드는 속성을 이해한다.', '효과를 과하게 쓰지 않는 기준을 안다.'],
        scope: '요소 표면의 장식과 시각 효과를 다루는 속성군을 설명합니다.',
        practice: {
          instructions: ['카드에 border와 shadow를 조합해 보세요.', 'opacity 또는 filter 값을 조금씩 바꿔 보세요.'],
          expectedOutcome: '장식 속성이 UI 표정에 어떤 차이를 만드는지 이해합니다.',
          starterCode: cssPractice(
            `<div class="effect-card">효과 연습 카드</div>`,
            `.effect-card {
  width: 260px;
  padding: 24px;
  border: 1px solid #dbe3ee;
  border-radius: 24px;
  background: white;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
}`,
          ),
        },
      },
      {
        id: 'ref-css-list-table-form-controls',
        title: 'list, table, form control 스타일링',
        durationMinutes: 14,
        summary: 'list-style, table-layout, border-collapse, appearance, accent-color 같은 기본 UI 관련 CSS를 따로 봅니다.',
        learningGoals: ['기본 요소 모양을 필요한 만큼만 조절한다.', '네이티브 컨트롤을 지나치게 깨뜨리지 않는다.'],
        scope: '목록, 표, 폼 컨트롤의 기본 스타일 조정 속성을 다룹니다.',
        practice: {
          instructions: ['체크박스 accent-color를 바꿔 보세요.', '표의 border-collapse를 바꿔 차이를 확인해 보세요.'],
          expectedOutcome: '기본 요소와 네이티브 컨트롤의 스타일 조정 범위를 이해합니다.',
          starterCode: cssPractice(
            `<table class="data-table">
  <tr><th>항목</th><th>값</th></tr>
  <tr><td>상태</td><td><label><input type="checkbox" checked /> 완료</label></td></tr>
</table>`,
            `.data-table {
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  border: 1px solid #dbe3ee;
  padding: 12px;
}

input {
  accent-color: #2563eb;
}`,
          ),
        },
      },
      {
        id: 'ref-css-motion-only',
        title: 'transform, transition, animation',
        durationMinutes: 14,
        summary: '작은 움직임을 만들 때 핵심이 되는 transform, transition, animation을 모션만 기준으로 설명합니다.',
        learningGoals: ['레이아웃 이동과 시각 변형을 구분한다.', 'transition과 keyframes를 목적에 따라 고른다.'],
        scope: '호버 피드백, 진입 효과, 단순 반복 애니메이션 같은 모션 패턴을 다룹니다.',
        practice: {
          instructions: ['hover 시 살짝 떠오르는 버튼을 만들어 보세요.', '@keyframes를 추가해 단순한 깜박임을 시도해 보세요.'],
          expectedOutcome: '모션 속성을 목적에 따라 선택할 수 있습니다.',
          starterCode: cssPractice(
            `<button class="motion-button">움직임 확인</button>`,
            `.motion-button {
  border: 0;
  border-radius: 999px;
  padding: 12px 18px;
  background: #2563eb;
  color: white;
  transition: transform 160ms ease;
}

.motion-button:hover {
  transform: translateY(-2px);
}`,
          ),
        },
      },
      {
        id: 'ref-css-quality-patterns',
        title: 'focus, reduced motion, naming, DevTools',
        durationMinutes: 15,
        summary: '포커스 표시, 움직임 절제, 클래스 명명, 스타일 디버깅처럼 운영 품질에 가까운 CSS 패턴을 설명합니다.',
        learningGoals: ['접근성 관점의 CSS 기본값을 점검한다.', 'CSS를 디버깅하는 시선을 갖는다.'],
        scope: '기능 구현 후 CSS 품질을 점검하는 기준과 운영 패턴을 다룹니다.',
        practice: {
          instructions: ['focus-visible 스타일을 더 분명하게 바꿔 보세요.', 'prefers-reduced-motion 규칙을 하나 추가해 보세요.'],
          expectedOutcome: '보이는 완성도뿐 아니라 사용성과 유지보수성까지 고려하는 기준을 갖습니다.',
          starterCode: cssPractice(
            `<main class="shell">
  <button class="focus-demo">포커스 대상</button>
</main>`,
            `.focus-demo {
  border: 1px solid #cbd5e1;
  border-radius: 999px;
  padding: 12px 18px;
  background: white;
}

.focus-demo:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto;
  }
}`,
          ),
        },
      },
    ],
  ),
]
