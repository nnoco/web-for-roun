import { createReferenceGroup, htmlPractice } from './builders'

const basicPage = htmlPractice(
  `<main class="demo-card">
  <h1>HTML 레퍼런스 예시</h1>
  <p>각 레퍼런스 항목은 직접 고쳐 보며 배우도록 구성합니다.</p>
</main>`,
)

export const htmlReferenceLessons = [
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-document',
      groupLabel: '문서 뼈대와 메타데이터',
    },
    [
      {
        id: 'ref-html-document-skeleton',
        title: '문서 뼈대와 메타데이터',
        durationMinutes: 12,
        summary: 'doctype, html, head, body와 title, meta, link, style, script의 역할을 묶어 설명합니다.',
        learningGoals: ['HTML 문서의 최상위 구조를 안다.', 'head 안의 주요 요소를 구분한다.'],
        scope: '`<!doctype html>`, `<html>`, `<head>`, `<body>`, `<title>`, `<meta>`, `<link>`, `<style>`, `<script>`, `<noscript>`, `<base>`를 다룹니다.',
        whenToUse: '새 문서를 시작할 때와 외부 CSS/JS를 연결할 때 가장 먼저 확인합니다.',
        whenNotToUse: '본문 콘텐츠를 head 안에 넣거나, 문서 구조 없이 조각 HTML만 무작정 늘려 쓰지 않습니다.',
        pitfalls: 'charset, viewport, title을 빼먹으면 작은 실수처럼 보여도 실제 사용성에 바로 영향을 줍니다.',
        practice: {
          instructions: ['title 문구를 바꾸고 탭 이름이 달라지는지 확인해 보세요.', 'meta viewport를 유지한 채 body 안 본문만 수정해 보세요.'],
          expectedOutcome: '문서 뼈대와 head 요소의 역할을 구분해 설명할 수 있습니다.',
          starterCode: basicPage,
        },
        exampleCode: {
          title: '기본 문서 뼈대',
          language: 'html',
          code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>문서 예시</title>
  </head>
  <body>
    <h1>안녕하세요</h1>
  </body>
</html>`,
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-structure',
      groupLabel: '구획과 본문 구조',
    },
    [
      {
        id: 'ref-html-landmarks',
        title: '구획과 랜드마크',
        durationMinutes: 14,
        summary: 'header, nav, main, section, article, aside, footer, address, search, h1~h6, hgroup를 한 묶음으로 정리합니다.',
        learningGoals: ['시맨틱 구조 태그의 역할을 안다.', '섹션 구조와 제목 계층을 연결한다.'],
        scope: '페이지 전체 구조와 큰 콘텐츠 구획을 의미 있게 나누는 태그를 다룹니다.',
        whenToUse: '페이지 골격, 콘텐츠 섹션, 내비게이션, 보조 정보 영역을 설계할 때 사용합니다.',
        pitfalls: '모양이 비슷하다고 모든 블록에 section을 붙이면 오히려 구조가 흐려집니다.',
        practice: {
          instructions: ['div로 된 레이아웃을 header, main, footer로 바꿔 보세요.', '제목 단계를 h1, h2, h3로 다시 정리해 보세요.'],
          expectedOutcome: '페이지 구역을 의미 중심으로 다시 나눌 수 있습니다.',
          starterCode: htmlPractice(
            `<header class="demo-card">
  <h1>디자인 스터디</h1>
</header>
<main class="demo-card">
  <section>
    <h2>이번 주 주제</h2>
    <p>구획 태그를 목적에 맞게 쓰는 법</p>
  </section>
</main>
<footer class="demo-card">
  <p>문의: hello@example.com</p>
</footer>`,
          ),
        },
      },
      {
        id: 'ref-html-block-content',
        title: '본문 블록 요소',
        durationMinutes: 12,
        summary: 'p, div, hr, pre, figure, figcaption, blockquote를 이용해 문단과 큰 블록을 정리합니다.',
        learningGoals: ['문단과 묶음 블록을 구분한다.', '인용과 캡션의 의미를 안다.'],
        scope: '본문에서 자주 쓰는 블록형 요소와 이미지/인용 관련 요소를 다룹니다.',
        whenToUse: '글 본문, 인용문, 코드 미리보기, 그림 설명을 넣을 때 사용합니다.',
        pitfalls: 'div를 만능 태그로만 쓰면 문서의 의미가 사라집니다.',
        practice: {
          instructions: ['문단 하나를 blockquote로 바꾸어 인용문으로 표시해 보세요.', '이미지와 설명을 figure/figcaption으로 묶어 보세요.'],
          expectedOutcome: '본문 블록이 서로 다른 역할을 가진다는 점을 코드로 표현할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p>문단은 읽기의 기본 단위입니다.</p>
  <blockquote>좋은 HTML은 모양보다 의미를 먼저 생각합니다.</blockquote>
  <figure>
    <img src="https://placehold.co/400x180" alt="작은 메모가 붙어 있는 노트북 화면" />
    <figcaption>실습 예시 이미지</figcaption>
  </figure>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-lists',
        title: '목록과 설명 목록',
        durationMinutes: 12,
        summary: 'ul, ol, li, menu와 dl, dt, dd를 사용해 나열과 용어 설명을 구조화합니다.',
        learningGoals: ['나열형 목록과 설명 목록을 구분한다.', '문단 대신 목록을 써야 하는 장면을 찾는다.'],
        scope: '순서 없는 목록, 순서 있는 목록, 메뉴형 목록, 설명 목록을 함께 다룹니다.',
        whenToUse: '단계, 특징, 용어 설명, 프로필 필드 목록을 만들 때 사용합니다.',
        pitfalls: '줄바꿈만으로 목록을 흉내 내면 구조와 접근성이 모두 약해집니다.',
        practice: {
          instructions: ['문단으로 나열된 정보를 ul/li로 바꿔 보세요.', '이름-설명 쌍을 dl/dt/dd 구조로 바꿔 보세요.'],
          expectedOutcome: '콘텐츠 성격에 맞는 목록 구조를 고를 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <h1>오늘 할 일</h1>
  <ul>
    <li>HTML 복습</li>
    <li>CSS 실습</li>
  </ul>
  <dl>
    <dt>학습 시간</dt>
    <dd>45분</dd>
  </dl>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-inline',
      groupLabel: '텍스트 의미와 인라인 요소',
    },
    [
      {
        id: 'ref-html-inline-basics',
        title: '링크와 인라인 기본',
        durationMinutes: 12,
        summary: 'a, span, br, wbr 같은 인라인 기본 태그를 정리합니다.',
        learningGoals: ['링크와 일반 인라인 묶음을 구분한다.', '줄바꿈 보조 태그를 적절히 사용한다.'],
        scope: '문장 중간에서 쓰는 가장 기본적인 인라인 요소를 다룹니다.',
        whenToUse: '링크, 짧은 강조 구역, 긴 단어의 줄바꿈 기회가 필요할 때 사용합니다.',
        pitfalls: 'br로 레이아웃 전체를 만들기 시작하면 구조가 금방 망가집니다.',
        practice: {
          instructions: ['링크 문구를 더 설명적으로 바꿔 보세요.', '긴 URL에 wbr를 넣어 줄바꿈 지점을 조절해 보세요.'],
          expectedOutcome: '인라인 요소가 문장 흐름 안에서 어떻게 작동하는지 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p>문장 안에서 <a href="https://developer.mozilla.org/" target="_blank" rel="noreferrer">학습 자료 보기</a> 같은 링크를 넣을 수 있습니다.</p>
  <p>긴단어예시<wbr />VeryLongWordExample</p>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-inline-semantics',
        title: '텍스트 의미 요소',
        durationMinutes: 14,
        summary: 'em, strong, small, mark, code, kbd, samp, var, abbr, cite, q, dfn, b, i, u, s를 목적별로 정리합니다.',
        learningGoals: ['시각 효과와 의미 태그를 구분한다.', '기술 문서에서 적절한 인라인 태그를 고른다.'],
        scope: '짧은 텍스트 조각의 의미를 드러내는 인라인 시맨틱 태그를 묶어서 다룹니다.',
        whenToUse: '강조, 중요, 코드, 키보드 입력, 약어, 인용, 정의를 표시할 때 사용합니다.',
        pitfalls: '굵게 보이게 하려고 strong을, 밑줄만 그으려고 u를 습관적으로 쓰지 않습니다.',
        practice: {
          instructions: ['강조 문장을 em과 strong으로 구분해 보세요.', '코드 조각과 키 입력 예시를 code, kbd로 감싸 보세요.'],
          expectedOutcome: '보기용 태그가 아니라 의미용 태그를 선택하는 감각을 익힙니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p><strong>중요:</strong> 저장하기 전에 코드를 한 줄씩 확인하세요.</p>
  <p><code>console.log()</code>를 사용해 값을 출력할 수 있습니다.</p>
  <p><kbd>Ctrl</kbd> + <kbd>S</kbd> 로 저장하세요.</p>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-inline-advanced',
        title: '데이터, 시간, 방향, 루비',
        durationMinutes: 13,
        summary: 'data, time, sub, sup, bdi, bdo, ruby, rt, rp를 이용해 기계 판독성과 다국어 문맥을 보강합니다.',
        learningGoals: ['time과 data의 차이를 이해한다.', '첨자와 양방향 텍스트, 루비 주석의 목적을 안다.'],
        scope: '기계가 읽기 좋은 정보, 글자 방향, 발음 주석처럼 조금 더 전문적인 인라인 요소를 다룹니다.',
        whenToUse: '날짜, 제품 코드, 수식, 다국어 이름, 발음 안내가 필요한 문서에 사용합니다.',
        pitfalls: '보기만 흉내 내려다 datetime 같은 핵심 값 입력을 빼먹기 쉽습니다.',
        practice: {
          instructions: ['time 요소에 datetime 값을 넣어 보세요.', '한자 단어에 ruby와 rt를 붙여 발음을 표시해 보세요.'],
          expectedOutcome: '사람이 읽는 텍스트에 기계용 정보와 발음 정보를 함께 실을 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p>다음 모임은 <time datetime="2026-05-02">2026년 5월 2일</time> 입니다.</p>
  <p>물의 분자는 H<sub>2</sub>O 입니다.</p>
  <p><ruby>學習<rp>(</rp><rt>학습</rt><rp>)</rp></ruby></p>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-media',
      groupLabel: '이미지, 미디어, 임베드',
    },
    [
      {
        id: 'ref-html-images',
        title: '이미지와 반응형 이미지',
        durationMinutes: 12,
        summary: 'img, picture, source를 이용해 이미지와 대체 소스를 다룹니다.',
        learningGoals: ['alt의 목적을 안다.', 'picture/source 구조를 읽는다.'],
        scope: '일반 이미지, 아트 디렉션, 반응형 이미지의 기본 구조를 다룹니다.',
        whenToUse: '사진, 썸네일, 배너처럼 기기별 다른 이미지를 보여 줄 때 사용합니다.',
        pitfalls: '대체 텍스트를 빼먹거나, picture 안 fallback img를 빼먹지 않도록 합니다.',
        practice: {
          instructions: ['alt 문구를 더 구체적으로 수정해 보세요.', 'picture 안 source media 조건을 바꿔 보세요.'],
          expectedOutcome: '이미지와 반응형 이미지 구조를 읽고 수정할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <picture>
    <source media="(min-width: 720px)" srcset="https://placehold.co/800x320" />
    <img src="https://placehold.co/480x280" alt="노트북 옆에 메모와 커피가 놓인 작업 공간" />
  </picture>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-audio-video',
        title: '오디오와 비디오',
        durationMinutes: 12,
        summary: 'audio, video, source, track로 재생 가능한 미디어와 자막 트랙을 구성합니다.',
        learningGoals: ['audio와 video 기본 구조를 읽는다.', 'track이 자막 역할을 한다는 점을 안다.'],
        scope: '브라우저 안에서 직접 재생되는 멀티미디어 요소를 다룹니다.',
        whenToUse: '강의 영상, 팟캐스트, 데모 음성처럼 재생 가능한 자산이 있을 때 사용합니다.',
        pitfalls: 'controls나 자막 트랙 없이 미디어만 올리면 접근성과 사용성이 함께 떨어집니다.',
        practice: {
          instructions: ['controls 속성을 유지한 채 poster나 source를 교체해 보세요.', '자막 트랙 설명 문구를 추가해 보세요.'],
          expectedOutcome: '미디어 요소의 기본 구조와 접근성 포인트를 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <video controls width="100%" poster="https://placehold.co/640x360">
    <source src="" type="video/mp4" />
    <track kind="subtitles" src="" srclang="ko" label="한국어 자막" />
  </video>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-embed-graphics',
        title: '임베드와 그래픽',
        durationMinutes: 14,
        summary: 'iframe, embed, object, svg, math, canvas와 제한적 지원인 fencedframe의 위치를 설명합니다.',
        learningGoals: ['다른 문서를 iframe으로 넣는 구조를 안다.', 'SVG, canvas, MathML의 역할을 구분한다.'],
        scope: '외부 문서, 벡터 그래픽, 스크립트 기반 그래픽, 수식 표현용 요소를 다룹니다.',
        whenToUse: '임베드 문서, 아이콘/벡터 그래픽, 그래프 캔버스가 필요할 때 사용합니다.',
        whenNotToUse: '일반 이미지 하나를 보여 주는 데 canvas나 object를 우선 선택하지 않습니다.',
        pitfalls: 'iframe에는 title이 필요하고, canvas에는 의미 대안을 함께 고민해야 합니다.',
        practice: {
          instructions: ['iframe title 문구를 더 구체적으로 바꿔 보세요.', '간단한 inline SVG 색을 수정해 보세요.'],
          expectedOutcome: '그래픽/임베드 요소의 용도 차이를 구분할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <iframe
    title="학습 사이트 미리보기"
    srcdoc="<p style='font-family:sans-serif;padding:16px'>iframe 안쪽 문서입니다.</p>"
    style="width:100%;height:220px;border:1px solid #dbe3ee;"
  ></iframe>
  <svg viewBox="0 0 120 120" width="120" aria-hidden="true">
    <circle cx="60" cy="60" r="40" fill="#2563eb"></circle>
  </svg>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-data-and-forms',
      groupLabel: '표, 폼, 인터랙티브, 전역 속성',
    },
    [
      {
        id: 'ref-html-tables',
        title: '표 구조 전체',
        durationMinutes: 13,
        summary: 'table, caption, colgroup, col, thead, tbody, tfoot, tr, th, td를 한 번에 정리합니다.',
        learningGoals: ['표의 머리/본문/요약 구조를 안다.', 'th와 td를 올바르게 구분한다.'],
        scope: '데이터 테이블의 전체 구조와 열/행 그룹화 요소를 다룹니다.',
        whenToUse: '비교표, 일정표, 가격표처럼 2차원 데이터가 있을 때 사용합니다.',
        pitfalls: '표는 레이아웃용이 아니라 데이터용이라는 점을 계속 기억해야 합니다.',
        practice: {
          instructions: ['caption을 더 설명적으로 바꾸고 thead/tbody를 추가해 보세요.', '열 제목 셀을 th로 다시 점검해 보세요.'],
          expectedOutcome: '표의 전체 구조를 목적에 맞게 채울 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <table>
    <caption>주간 학습 계획</caption>
    <thead>
      <tr><th>요일</th><th>주제</th></tr>
    </thead>
    <tbody>
      <tr><td>월요일</td><td>HTML</td></tr>
      <tr><td>화요일</td><td>CSS</td></tr>
    </tbody>
  </table>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-forms',
        title: '폼과 입력 구조',
        durationMinutes: 15,
        summary: 'form, label, input, button, select, option, optgroup, datalist, textarea, output, progress, meter, fieldset, legend를 묶어 설명합니다.',
        learningGoals: ['폼 요소들의 역할 분담을 안다.', '라벨 연결과 상태 출력의 중요성을 이해한다.'],
        scope: '텍스트 입력, 선택 입력, 긴 입력, 상태 출력, 필드 그룹화까지 폼 구조 전체를 다룹니다.',
        whenToUse: '검색, 신청, 설정, 메모, 필터 같은 사용자 입력 화면을 만들 때 사용합니다.',
        pitfalls: 'placeholder만 두고 label을 생략하거나, progress와 meter를 혼동하기 쉽습니다.',
        practice: {
          instructions: ['label과 input 연결을 다시 확인해 보세요.', 'select나 textarea를 하나 추가해 입력 구성을 넓혀 보세요.'],
          expectedOutcome: '폼 요소들의 목적을 구분해 필요한 입력 조합을 만들 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <form>
    <fieldset>
      <legend>스터디 신청</legend>
      <label for="username">이름</label>
      <input id="username" />
      <label for="topic">관심 주제</label>
      <select id="topic">
        <option>HTML</option>
        <option>CSS</option>
        <option>JavaScript</option>
      </select>
      <button type="submit">신청하기</button>
    </fieldset>
  </form>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-interactive-and-template',
        title: '인터랙티브 요소와 템플릿',
        durationMinutes: 13,
        summary: 'details, summary, dialog, template, slot, del, ins와 제한적 지원 요소의 위치를 설명합니다.',
        learningGoals: ['기본 상호작용을 가진 태그를 안다.', 'template와 slot의 목적을 이해한다.'],
        scope: '열고 닫기, 대화상자, 미리 숨겨 둔 마크업, 문서 수정 표시를 다룹니다.',
        whenToUse: 'FAQ, 모달, 나중에 JS로 복제할 마크업, 문서 변경 표시가 필요할 때 사용합니다.',
        pitfalls: 'dialog는 포커스 흐름을, details는 summary를 함께 생각해야 합니다.',
        practice: {
          instructions: ['details 기본 열림 상태를 바꿔 보세요.', 'template 안 문구를 수정하고 왜 바로 보이지 않는지 확인해 보세요.'],
          expectedOutcome: '기본 제공 인터랙션과 템플릿 개념을 함께 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <details>
    <summary>학습 팁 보기</summary>
    <p>한 번에 한 줄씩 바꾸고 결과를 확인하세요.</p>
  </details>

  <template id="card-template">
    <article class="demo-note">나중에 복제할 카드</article>
  </template>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-global-attributes',
        title: '전역 속성 핵심',
        durationMinutes: 15,
        summary: 'id, class, style, title, lang, dir, hidden, tabindex, role, aria-*, data-* 등 전역 속성을 실전 중심으로 정리합니다.',
        learningGoals: ['선택/식별용 속성과 의미 보강 속성을 구분한다.', 'ARIA와 data 속성의 용도를 이해한다.'],
        scope: '거의 모든 요소에서 반복적으로 만나는 전역 속성과 보조 속성을 다룹니다.',
        whenToUse: '선택, 식별, 언어 지정, 포커스 제어, 접근성 보강, 커스텀 데이터 저장에 사용합니다.',
        pitfalls: '기본 시맨틱이 있는데도 role만 덧씌우거나 tabindex를 무리하게 조정하지 않도록 합니다.',
        practice: {
          instructions: ['class와 id를 동시에 점검해 역할을 다시 적어 보세요.', 'data-* 속성을 하나 추가해 JS에서 읽을 준비를 해 보세요.'],
          expectedOutcome: '전역 속성이 문서 의미와 UI 동작에 어떤 영향을 주는지 설명할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card" id="profile-card" lang="ko" data-level="beginner">
  <h1 title="학습자 프로필">기초 학습 카드</h1>
  <button type="button" aria-expanded="false">자세히 보기</button>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-deeper-document-and-data',
      groupLabel: '문서 세부 구조와 데이터 표현',
    },
    [
      {
        id: 'ref-html-head-assets',
        title: 'head 안의 자원 연결과 스크립트',
        durationMinutes: 12,
        summary: 'link, style, script, noscript, base를 좀 더 세분화해 어떤 자원을 언제 연결하는지 설명합니다.',
        learningGoals: ['외부 CSS/JS 연결 방식을 구분한다.', 'noscript와 base의 용도를 이해한다.'],
        scope: 'head 안에서 자산을 연결하고 기준 URL이나 대체 설명을 두는 요소를 다룹니다.',
        practice: {
          instructions: ['style 블록 안에 한 줄 스타일을 추가해 보세요.', 'script 위치를 바꿨을 때 어떤 차이가 생길지 먼저 예측해 보세요.'],
          expectedOutcome: '문서 정보와 자원 연결이 왜 head 안에 모여 있는지 설명할 수 있습니다.',
          starterCode: basicPage,
        },
      },
      {
        id: 'ref-html-description-lists',
        title: '설명 목록을 깊게 보기',
        durationMinutes: 10,
        summary: 'dl, dt, dd를 따로 떼어 용어-설명 쌍과 프로필 데이터에 어떻게 쓰는지 자세히 봅니다.',
        learningGoals: ['설명 목록의 짝 구조를 이해한다.', '표와 설명 목록의 차이를 안다.'],
        scope: '질문-답변, 속성-값, 프로필 필드 같은 쌍 구조를 다룹니다.',
        practice: {
          instructions: ['프로필 카드의 키-값 정보를 dl 구조로 바꿔 보세요.', '질문과 답변 2세트를 추가해 보세요.'],
          expectedOutcome: '설명 목록이 표와 다른 목적을 가진다는 점을 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <dl>
    <dt>이름</dt>
    <dd>한나</dd>
    <dt>관심 주제</dt>
    <dd>JavaScript</dd>
  </dl>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-image-maps',
        title: '이미지 맵과 클릭 영역',
        durationMinutes: 10,
        summary: 'map과 area를 이용해 이미지 안 여러 구역을 클릭 가능하게 만드는 구조를 설명합니다.',
        learningGoals: ['map과 area의 관계를 안다.', '이미지 맵이 언제 유용하고 언제 불편한지 이해한다.'],
        scope: '한 장의 이미지에 여러 클릭 구역이 필요한 특수한 상황을 다룹니다.',
        practice: {
          instructions: ['area alt 문구를 더 구체적으로 바꿔 보세요.', 'shape와 coords가 무엇을 의미하는지 한 번 읽어 보세요.'],
          expectedOutcome: '이미지 맵이 특수한 도구라는 점과 기본 구조를 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <img src="https://placehold.co/480x260" alt="두 개의 구역이 표시된 예시 도식" usemap="#demo-map" />
  <map name="demo-map">
    <area shape="rect" coords="20,20,220,220" href="https://example.com/a" alt="왼쪽 구역" />
    <area shape="rect" coords="260,20,460,220" href="https://example.com/b" alt="오른쪽 구역" />
  </map>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-table-groups',
        title: 'thead, tbody, tfoot, colgroup을 쓰는 이유',
        durationMinutes: 12,
        summary: '큰 표에서 머리/본문/요약/열 그룹을 나누는 구조를 별도 레슨으로 설명합니다.',
        learningGoals: ['표 그룹화 요소의 역할을 안다.', '열 스타일링과 본문 그룹화를 구분한다.'],
        scope: '큰 데이터 표의 구조와 유지보수성을 높이는 보조 요소를 다룹니다.',
        practice: {
          instructions: ['tfoot에 합계 행을 넣어 보세요.', 'colgroup을 추가해 첫 번째 열의 의미를 의식해 보세요.'],
          expectedOutcome: '작은 표를 넘어 구조화된 표를 설계할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <table>
    <caption>스터디 비용표</caption>
    <colgroup>
      <col />
      <col />
    </colgroup>
    <thead>
      <tr><th>항목</th><th>금액</th></tr>
    </thead>
    <tbody>
      <tr><td>교재</td><td>12000</td></tr>
    </tbody>
    <tfoot>
      <tr><th>합계</th><td>12000</td></tr>
    </tfoot>
  </table>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-deeper-forms',
      groupLabel: '폼 세부 항목과 상태 표현',
    },
    [
      {
        id: 'ref-html-select-and-datalist',
        title: 'select, option, optgroup, datalist',
        durationMinutes: 12,
        summary: '선택형 입력 요소를 따로 떼어 드롭다운과 추천 목록 구조를 설명합니다.',
        learningGoals: ['select와 datalist의 차이를 이해한다.', 'option 묶음 구조를 읽는다.'],
        scope: '정해진 후보 선택과 추천 목록 기반 입력을 다룹니다.',
        practice: {
          instructions: ['optgroup을 추가해 옵션을 묶어 보세요.', 'datalist 추천 항목을 2개 더 넣어 보세요.'],
          expectedOutcome: '선택형 입력과 추천형 입력의 차이를 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <label for="topic">주제 선택</label>
  <select id="topic">
    <optgroup label="기초">
      <option>HTML</option>
      <option>CSS</option>
    </optgroup>
  </select>

  <label for="city">도시 검색</label>
  <input id="city" list="city-list" />
  <datalist id="city-list">
    <option value="서울"></option>
    <option value="부산"></option>
  </datalist>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-textarea-output-progress',
        title: 'textarea, output, progress, meter',
        durationMinutes: 12,
        summary: '긴 입력과 계산 결과, 진행률, 측정값 표시 요소를 따로 정리합니다.',
        learningGoals: ['textarea와 input의 차이를 안다.', 'progress와 meter의 의미 차이를 안다.'],
        scope: '긴 자유 입력과 상태 표현용 요소를 다룹니다.',
        practice: {
          instructions: ['textarea에 기본 안내 문구를 넣어 보세요.', 'progress 값과 meter 값을 각각 바꿔 보세요.'],
          expectedOutcome: '입력과 상태 표현 요소를 목적에 맞게 고를 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <label for="memo">메모</label>
  <textarea id="memo" rows="5">오늘 복습할 내용을 적어 보세요.</textarea>
  <output>글자 수: 21</output>
  <progress value="40" max="100"></progress>
  <meter value="0.7">70%</meter>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-fieldset-and-legend',
        title: 'fieldset과 legend로 묶는 입력',
        durationMinutes: 10,
        summary: '관련 있는 입력을 의미적으로 한 덩어리로 묶는 fieldset/legend를 별도로 설명합니다.',
        learningGoals: ['필드 그룹화의 목적을 이해한다.', '폼 안의 하위 주제를 더 읽기 쉽게 만든다.'],
        scope: '여러 입력이 한 주제에 속할 때 쓰는 그룹 구조를 다룹니다.',
        practice: {
          instructions: ['알림 설정 그룹을 fieldset으로 묶어 보세요.', 'legend 문구를 더 구체적으로 바꿔 보세요.'],
          expectedOutcome: '관련 입력을 한 세트로 조직할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <form>
    <fieldset>
      <legend>알림 설정</legend>
      <label><input type="checkbox" /> 이메일 알림</label>
      <label><input type="checkbox" /> 문자 알림</label>
    </fieldset>
  </form>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-selectedcontent-limited',
        title: 'selectedcontent와 제한적 지원 입력 요소',
        durationMinutes: 8,
        summary: 'selectedcontent 같은 제한적 지원 요소는 왜 기본 학습 경로가 아니라 부록에 가까운지 설명합니다.',
        learningGoals: ['제한적 지원 요소를 코어 커리큘럼과 구분한다.', '브라우저 지원 확인의 중요성을 안다.'],
        scope: '광범위 지원이 아직 아닌 입력 관련 요소를 다룹니다.',
        practice: {
          instructions: ['지원 범위를 먼저 확인해야 하는 이유를 메모해 보세요.', '기본 대체 구조로 무엇을 쓸지 적어 보세요.'],
          expectedOutcome: '최신 표준과 실제 지원 범위를 함께 보는 습관을 갖습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p>이 항목은 기본 코스보다 브라우저 지원표와 함께 보는 부록 성격에 가깝습니다.</p>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'html',
      groupId: 'ref-html-interactive-and-global',
      groupLabel: '인터랙티브, 전역 속성, 부록',
    },
    [
      {
        id: 'ref-html-details-and-dialog',
        title: 'details, summary, dialog',
        durationMinutes: 12,
        summary: '열고 닫기와 대화상자처럼 기본 상호작용이 있는 요소를 별도로 깊게 봅니다.',
        learningGoals: ['details와 dialog의 역할을 구분한다.', '기본 제공 인터랙션의 장점을 안다.'],
        scope: 'FAQ, 보조 설명, 모달 대화상자에 쓰는 기본 상호작용 요소를 다룹니다.',
        practice: {
          instructions: ['details를 기본 열림 상태로 바꿔 보세요.', 'dialog 안 설명 문구를 더 구체적으로 바꿔 보세요.'],
          expectedOutcome: '직접 div를 조립하기 전에 기본 요소를 먼저 검토할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <details open>
    <summary>HTML 팁</summary>
    <p>기본 상호작용 요소를 먼저 확인해 보세요.</p>
  </details>

  <dialog open>
    <p>이것은 열린 대화상자 예시입니다.</p>
  </dialog>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-template-and-slot',
        title: 'template와 slot',
        durationMinutes: 11,
        summary: '바로 그리지 않는 마크업과 삽입 지점이라는 관점에서 template와 slot을 설명합니다.',
        learningGoals: ['template가 바로 보이지 않는 이유를 안다.', 'slot이 삽입 지점이라는 감각을 잡는다.'],
        scope: 'JS 렌더링 준비용 마크업과 웹 컴포넌트 삽입 지점을 다룹니다.',
        practice: {
          instructions: ['template 안 텍스트를 수정해도 바로 화면이 안 바뀌는지 확인해 보세요.', 'slot 이름을 읽고 어떤 의미인지 적어 보세요.'],
          expectedOutcome: '보이는 DOM과 준비용 DOM을 구분할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <template id="user-card">
    <article class="demo-note">복제용 카드</article>
  </template>
  <p>slot은 보통 웹 컴포넌트 안에서 삽입 지점으로 사용합니다.</p>
  <slot name="summary"></slot>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-global-attrs-core',
        title: 'id, class, lang, dir, hidden, tabindex',
        durationMinutes: 13,
        summary: '전역 속성 중에서도 식별, 언어, 표시, 포커스에 직접 연결되는 핵심 속성을 따로 다룹니다.',
        learningGoals: ['식별용 속성과 문맥용 속성을 구분한다.', 'tabindex를 조심해서 다룬다.'],
        scope: '선택, 언어 선언, 숨김, 포커스 순서와 직결되는 속성을 다룹니다.',
        practice: {
          instructions: ['lang과 dir 값을 바꿨을 때 의미를 설명해 보세요.', 'hidden을 제거하거나 추가해 패널 표시를 바꿔 보세요.'],
          expectedOutcome: '전역 속성이 단순 설정이 아니라 문서 의미에 관여한다는 점을 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card" id="lesson-card" lang="ko">
  <p hidden>숨겨진 문장</p>
  <button type="button" tabindex="0">포커스 가능한 버튼</button>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-aria-and-data',
        title: 'role, aria-*, data-*와 보조 속성',
        durationMinutes: 14,
        summary: 'ARIA 상태 전달과 data-* 보조 데이터, contenteditable, inputmode, popover 같은 확장 속성을 정리합니다.',
        learningGoals: ['기본 시맨틱과 ARIA의 관계를 안다.', 'data-*를 JS 보조 데이터로 사용하는 감각을 익힌다.'],
        scope: '접근성 보강과 커스텀 데이터, 입력 힌트에 쓰는 속성을 다룹니다.',
        practice: {
          instructions: ['data-state 속성을 하나 추가해 보세요.', 'aria-expanded 값을 true/false로 바꾸며 상태 의미를 읽어 보세요.'],
          expectedOutcome: 'HTML 구조와 상태 표현을 더 풍부하게 연결할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <button type="button" aria-expanded="false" data-state="closed">자세히 보기</button>
  <div contenteditable="true">여기를 직접 편집해 보세요.</div>
</main>`,
          ),
        },
      },
      {
        id: 'ref-html-edits-and-appendix',
        title: 'del, ins와 제한적 지원 요소 부록',
        durationMinutes: 10,
        summary: '문서 수정 표시 태그와 geolocation, fencedframe 같은 제한적 지원 요소를 부록 성격으로 정리합니다.',
        learningGoals: ['문서 수정 의미를 표현하는 태그를 안다.', '최신 요소를 바로 코어로 쓰지 않는 기준을 이해한다.'],
        scope: '문서 변경 표시와 지원 범위를 따져 봐야 하는 특수 요소를 다룹니다.',
        practice: {
          instructions: ['가격 변경 문구를 del/ins로 표시해 보세요.', '제한적 지원 요소는 왜 부록으로 남겨 두는지 설명해 보세요.'],
          expectedOutcome: '현대 표준의 폭과 실제 사용성 사이 차이를 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <p>이전 가격 <del>19,000원</del> <ins>15,000원</ins></p>
  <p>일부 새 요소는 지원 범위를 확인한 뒤 사용해야 합니다.</p>
</main>`,
          ),
        },
      },
    ],
  ),
]
