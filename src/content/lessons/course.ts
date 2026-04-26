import { createCourseGroup, cssPractice, htmlPractice, jsPractice } from './builders'

const stage0Workspace = htmlPractice(
  `<main class="demo-card">
  <h1>웹을 여는 첫 화면</h1>
  <p>코드를 바꾸고 실행하면 화면이 바로 달라집니다.</p>
</main>`,
)

const stage1Document = htmlPractice(
  `<main class="demo-card">
  <h1>안녕하세요!</h1>
  <p>실습 탭에서는 body 안 콘텐츠를 중심으로 직접 수정해 봅니다.</p>
</main>`,
)

const stage2Card = cssPractice(
  `<main class="demo-card">
  <h1 class="card-title">프로필 카드</h1>
  <p class="card-copy">색, 글꼴, 여백을 바꿔 카드처럼 보이게 만듭니다.</p>
  <a class="card-link" href="https://developer.mozilla.org/" target="_blank" rel="noreferrer">참고 링크</a>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
  background: linear-gradient(180deg, #f8fbff 0%, #eef5ff 100%);
  color: #1f2937;
}

.demo-card {
  max-width: 560px;
  margin: 0 auto;
  border-radius: 24px;
  padding: 28px;
  background: white;
  border: 1px solid #dbe3ee;
}
`,
)

const stage3Layout = cssPractice(
  `<main class="layout">
  <section class="panel">왼쪽 카드</section>
  <section class="panel">가운데 카드</section>
  <section class="panel">오른쪽 카드</section>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
  background: #f4f7fb;
}

.layout {
  display: grid;
  gap: 16px;
}

.panel {
  padding: 24px;
  border-radius: 20px;
  background: white;
  border: 1px solid #dbe3ee;
}
`,
)

const stage4Console = jsPractice(
  `<main class="demo-card">
  <h1>콘솔 연습</h1>
  <p>브라우저 콘솔과 결과 화면을 함께 보세요.</p>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  max-width: 520px;
  border-radius: 20px;
  padding: 24px;
  background: #f8fbff;
  border: 1px solid #dbe3ee;
}
`,
  `const learnerName = "민지";
console.log("안녕하세요,", learnerName);
`,
)

const stage5Dom = jsPractice(
  `<main class="demo-card">
  <h1 id="title">버튼을 눌러 보세요</h1>
  <p id="message">아직 아무 일도 일어나지 않았어요.</p>
  <button id="toggle-button" type="button">문구 바꾸기</button>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  max-width: 520px;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #dbe3ee;
  background: white;
}

.is-active {
  background: #eff6ff;
  border-color: #93c5fd;
}
`,
  `const button = document.querySelector("#toggle-button");
const title = document.querySelector("#title");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  title.textContent = "문구가 바뀌었어요";
  message.textContent = "JavaScript가 DOM을 바꾸었습니다.";
});
`,
)

const stage6Form = jsPractice(
  `<main class="demo-card">
  <form id="memo-form">
    <label for="memo-input">메모</label>
    <input id="memo-input" name="memo" placeholder="할 일을 적어 보세요" />
    <button type="submit">추가</button>
  </form>
  <p id="feedback">아직 메모가 없습니다.</p>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  display: grid;
  gap: 16px;
  max-width: 560px;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #dbe3ee;
  background: white;
}

form {
  display: grid;
  gap: 12px;
}
`,
  `const form = document.querySelector("#memo-form");
const input = document.querySelector("#memo-input");
const feedback = document.querySelector("#feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = input.value.trim() ? \`저장 예정: \${input.value}\` : "먼저 내용을 입력해 주세요.";
});
`,
)

const stage7Async = jsPractice(
  `<main class="demo-card">
  <button id="load-button" type="button">데이터 불러오기</button>
  <p id="status">아직 요청하지 않았습니다.</p>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  max-width: 520px;
  border-radius: 20px;
  padding: 24px;
  border: 1px solid #dbe3ee;
  background: white;
}
`,
  `const button = document.querySelector("#load-button");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  status.textContent = "불러오는 중...";

  await new Promise((resolve) => setTimeout(resolve, 600));
  status.textContent = "가짜 데이터를 받아 왔습니다.";
});
`,
)

const stage8Quality = jsPractice(
  `<main class="demo-card">
  <h1>접근성과 품질 점검</h1>
  <button id="focus-target" type="button">키보드로 선택해 보세요</button>
  <img src="https://placehold.co/320x160" alt="샘플 배너 이미지" />
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  display: grid;
  gap: 16px;
  max-width: 560px;
  padding: 24px;
  border-radius: 20px;
  background: white;
  border: 1px solid #dbe3ee;
}

button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
`,
  `console.log("Tab 키로 버튼 포커스를 확인해 보세요.");`,
)

const stage9Project = jsPractice(
  `<main class="demo-card">
  <h1>최종 미니 제품 체크리스트</h1>
  <ul id="qa-list">
    <li>핵심 기능이 실제로 동작하나요?</li>
    <li>모바일 화면에서도 읽기 쉬운가요?</li>
    <li>빈 상태와 오류 상태를 확인했나요?</li>
  </ul>
  <button id="done-button" type="button">점검 완료 표시</button>
</main>`,
  `body {
  margin: 0;
  padding: 24px;
  font-family: "Pretendard Variable", sans-serif;
}

.demo-card {
  max-width: 640px;
  padding: 24px;
  border-radius: 20px;
  background: white;
  border: 1px solid #dbe3ee;
}

.done {
  color: #166534;
  font-weight: 700;
}
`,
  `document.querySelector("#done-button").addEventListener("click", () => {
  document.querySelector("#qa-list").classList.add("done");
});
`,
)

export const courseLessons = [
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'foundations',
      groupId: 'course-stage-0',
      groupLabel: 'Stage 0. 웹과 브라우저에 익숙해지기',
    },
    [
      {
        id: 'course-web-loop',
        title: '웹 페이지와 파일 수정 루프',
        durationMinutes: 6,
        summary: '웹 페이지가 파일 조합으로 만들어지고, 수정과 새로고침으로 결과를 확인한다는 감각을 잡습니다.',
        learningGoals: ['웹 페이지와 웹사이트를 구분한다.', '수정 -> 실행 -> 확인 루프를 익힌다.'],
        practice: {
          instructions: ['제목 문구를 바꾸고 다시 실행해 보세요.', '문장 하나를 더 추가해 화면 변화가 생기는지 확인해 보세요.'],
          hints: ['한 줄만 바꾸고 결과를 먼저 확인해 보세요.'],
          expectedOutcome: '코드를 바꾼 뒤 화면이 즉시 달라지는 흐름을 스스로 설명할 수 있습니다.',
          starterCode: stage0Workspace,
        },
        exampleCode: {
          title: '가장 작은 시작 화면',
          language: 'html',
          description: 'HTML 한 조각만 있어도 브라우저에 결과가 보입니다.',
          code: `<main class="demo-card">
  <h1>웹을 여는 첫 화면</h1>
  <p>코드를 바꾸고 실행하면 화면이 바로 달라집니다.</p>
</main>`,
        },
      },
      {
        id: 'course-language-roles',
        title: 'HTML, CSS, JavaScript의 역할',
        durationMinutes: 7,
        summary: '구조, 모양, 동작이 각각 어떤 언어의 책임인지 구분합니다.',
        learningGoals: ['HTML, CSS, JavaScript의 차이를 설명한다.', '변화의 원인이 어느 코드인지 구분한다.'],
        whyItMatters: '세 언어의 역할을 섞어 생각하면 뒤 레슨이 모두 어렵게 느껴집니다.',
        concepts: ['구조', '표현', '동작'],
        exampleDirection: '같은 버튼을 HTML만 있을 때, CSS를 더했을 때, JS를 더했을 때로 비교합니다.',
        practice: {
          instructions: ['HTML 문구를 바꾸고, CSS 색을 바꾸고, JS 로그를 바꿔 보세요.', '세 변화가 각각 어느 영역 때문인지 말로 적어 보세요.'],
          hints: ['HTML은 보이는 내용, CSS는 모양, JS는 행동을 바꿉니다.'],
          expectedOutcome: '어떤 변화가 어느 언어에서 왔는지 구분할 수 있습니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-file-paths-and-url',
        title: '파일, 경로, URL의 기본',
        durationMinutes: 7,
        summary: '파일 저장, 상대 경로, URL이 왜 연결 문제의 핵심인지 초급자 관점에서 익힙니다.',
        learningGoals: ['파일과 경로를 화면 변화와 연결한다.', '상대 경로가 왜 중요한지 이해한다.'],
        practice: {
          instructions: ['링크 주소 문구를 바꾸고 어떤 부분이 주소인지 읽어 보세요.', '이미지 주소를 다른 값으로 바꿨을 때 결과를 예측해 보세요.'],
          expectedOutcome: '코드 안 문자열 하나가 파일이나 주소를 가리킬 수 있다는 점을 이해합니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <h1>경로 연습</h1>
  <p><a href="https://developer.mozilla.org/">MDN으로 이동</a></p>
  <img src="https://placehold.co/320x160" alt="회색 배경의 샘플 이미지" />
</main>`,
          ),
        },
      },
      {
        id: 'course-browser-tools-loop',
        title: '브라우저 개발자 도구와 학습 루프',
        durationMinutes: 8,
        summary: 'Elements와 Console을 번갈아 보며 화면 문제를 추적하는 초급자 루틴을 만듭니다.',
        learningGoals: ['Elements와 Console의 역할을 구분한다.', '문제가 생겼을 때 어디부터 볼지 안다.'],
        practice: {
          instructions: ['콘솔에 로그를 한 줄 더 남겨 보세요.', '화면 문구를 바꾼 뒤 Elements에서 바뀐 텍스트를 확인해 보세요.'],
          expectedOutcome: '코드 수정과 결과 확인, 콘솔 확인이 하나의 루프로 연결됩니다.',
          starterCode: stage4Console,
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'html',
      groupId: 'course-stage-1',
      groupLabel: 'Stage 1. HTML 기초와 문서 구조',
    },
    [
      {
        id: 'course-html-document',
        title: 'HTML 문서의 최소 뼈대',
        durationMinutes: 8,
        summary: '빈 파일에서 시작해 doctype, html, head, body가 있는 최소 문서를 직접 만듭니다.',
        learningGoals: ['HTML 문서의 최상위 구조를 안다.', 'body 안과 head 안의 역할을 구분한다.'],
        practice: {
          instructions: ['starter code에서 제목과 문단 내용을 자신의 문장으로 바꿔 보세요.', 'lang 값을 ko로 유지한 채 title도 함께 수정해 보세요.'],
          expectedOutcome: '문서 뼈대를 보고 새 HTML 문서를 다시 만들 수 있습니다.',
          starterCode: stage1Document,
        },
        exampleCode: {
          title: '최소 HTML 문서',
          language: 'html',
          code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <title>내 첫 HTML 문서</title>
  </head>
  <body>
    <h1>안녕하세요!</h1>
  </body>
</html>`,
        },
      },
      {
        id: 'course-html-text',
        title: '제목과 문단으로 읽히는 글 만들기',
        durationMinutes: 7,
        summary: '제목과 문단을 사용해 정보가 단계적으로 읽히는 본문을 만듭니다.',
        learningGoals: ['제목과 문단의 역할을 구분한다.', '문서 구조를 글의 흐름에 맞게 나눈다.'],
        practice: {
          instructions: ['자기소개 초안을 제목, 소제목, 문단으로 나눠 보세요.', '구분선이나 줄바꿈이 정말 필요한지 다시 점검해 보세요.'],
          expectedOutcome: '단순 줄바꿈이 아니라 구조를 가진 글 블록을 만들 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <h1>프론트엔드 학습 기록</h1>
  <h2>오늘 배운 것</h2>
  <p>제목과 문단만으로도 글의 구조를 분명하게 만들 수 있습니다.</p>
</main>`,
          ),
        },
      },
      {
        id: 'course-html-head-meta',
        title: 'title과 meta는 왜 body 밖에 있을까',
        durationMinutes: 7,
        summary: 'head 안 요소가 화면 밖에서 문서 성격과 동작을 정한다는 점을 익힙니다.',
        learningGoals: ['title과 meta의 역할을 안다.', 'head와 body를 다시 구분한다.'],
        practice: {
          instructions: ['title 문구를 바꿔 탭 제목을 상상해 보세요.', '문서에 왜 charset과 viewport가 필요한지 한 줄 메모해 보세요.'],
          expectedOutcome: 'body에 안 보여도 중요한 문서 정보가 있다는 점을 이해합니다.',
          starterCode: stage1Document,
        },
      },
      {
        id: 'course-html-links-media-lists',
        title: '링크, 이미지, 목록을 넣는 법',
        durationMinutes: 8,
        summary: '다른 페이지로 이동하는 링크와 이미지를 넣고, 항목을 목록으로 정리합니다.',
        learningGoals: ['href, src, alt를 구분한다.', '목록이 문단보다 적절한 상황을 안다.'],
        practice: {
          instructions: ['이미지의 alt 문구를 더 설명적으로 바꿔 보세요.', '좋아하는 도구 3개를 목록 항목으로 추가해 보세요.'],
          hints: ['이미지 설명은 파일명이 아니라 화면을 못 보는 사람을 위한 문장입니다.'],
          expectedOutcome: '링크, 이미지, 목록이 함께 있는 소개 블록을 만들 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <h1>학습 도구 모음</h1>
  <img src="https://placehold.co/400x200" alt="메모장과 노트북이 놓인 작업 책상" />
  <p><a href="https://developer.mozilla.org/" target="_blank" rel="noreferrer">MDN 바로가기</a></p>
  <ul>
    <li>코드 에디터</li>
    <li>브라우저 개발자 도구</li>
    <li>메모 앱</li>
  </ul>
</main>`,
          ),
        },
      },
      {
        id: 'course-html-lists-and-figure',
        title: '목록과 figure로 정보 묶기',
        durationMinutes: 8,
        summary: '문단만으로는 어색한 정보를 목록과 figure/figcaption으로 정리합니다.',
        learningGoals: ['목록과 문단의 차이를 안다.', '이미지와 설명을 한 덩어리로 묶는다.'],
        practice: {
          instructions: ['ul에 항목을 두 개 더 추가해 보세요.', 'figcaption 문구를 더 구체적으로 바꿔 보세요.'],
          expectedOutcome: '나열형 정보와 이미지 설명을 구조적으로 정리할 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <figure>
    <img src="https://placehold.co/360x180" alt="작업 책상 위 노트북과 메모" />
    <figcaption>오늘의 실습 환경</figcaption>
  </figure>
  <ul>
    <li>HTML 구조 보기</li>
    <li>CSS 색상 바꾸기</li>
  </ul>
</main>`,
          ),
        },
      },
      {
        id: 'course-html-semantic-landmarks',
        title: 'header, main, footer, section을 고르는 기준',
        durationMinutes: 8,
        summary: '시맨틱 구조 태그를 단순 박스가 아니라 역할 중심으로 고르는 감각을 익힙니다.',
        learningGoals: ['시맨틱 태그와 div를 구분한다.', '섹션 구조와 제목을 함께 생각한다.'],
        practice: {
          instructions: ['section 하나를 article로 바꿔 보고 왜 어색한지 생각해 보세요.', 'footer 안 문구를 실제 페이지 맥락으로 바꿔 보세요.'],
          expectedOutcome: '구조 태그를 모양이 아니라 역할로 설명할 수 있습니다.',
          starterCode: htmlPractice(
            `<header class="demo-card">
  <h1>주간 학습 노트</h1>
</header>
<main class="demo-card">
  <section>
    <h2>이번 주 목표</h2>
    <p>HTML 구조를 더 자연스럽게 쓰기</p>
  </section>
</main>
<footer class="demo-card">
  <p>업데이트: 2026년 4월</p>
</footer>`,
          ),
        },
      },
      {
        id: 'course-html-table-basics',
        title: '표는 레이아웃이 아니라 데이터다',
        durationMinutes: 8,
        summary: 'table, tr, th, td를 이용해 행과 열이 있는 데이터를 표현하는 법을 익힙니다.',
        learningGoals: ['표가 데이터 표현용 구조라는 점을 안다.', 'th와 td를 구분한다.'],
        practice: {
          instructions: ['행 하나를 더 추가해 보세요.', '첫 줄 셀을 th와 td 중 무엇으로 둘지 다시 확인해 보세요.'],
          expectedOutcome: '표의 최소 구조를 스스로 채울 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <table>
    <caption>주간 계획</caption>
    <tr><th>요일</th><th>주제</th></tr>
    <tr><td>월요일</td><td>HTML</td></tr>
  </table>
</main>`,
          ),
        },
      },
      {
        id: 'course-html-form-labels',
        title: 'label과 input이 연결되는 방식',
        durationMinutes: 8,
        summary: '폼의 가장 작은 구조인 label, input, button 관계를 분리해 익힙니다.',
        learningGoals: ['라벨과 입력칸 연결을 이해한다.', 'placeholder와 label의 역할을 구분한다.'],
        practice: {
          instructions: ['라벨을 클릭했을 때 포커스가 이동하는지 확인해 보세요.', '입력칸을 하나 더 추가하고 id/for를 연결해 보세요.'],
          expectedOutcome: '폼 요소의 기본 연결 구조를 직접 만들 수 있습니다.',
          starterCode: htmlPractice(
            `<main class="demo-card">
  <form>
    <label for="email">이메일</label>
    <input id="email" placeholder="you@example.com" />
    <button type="submit">보내기</button>
  </form>
</main>`,
          ),
        },
      },
      {
        id: 'course-html-semantic-and-input',
        title: '시맨틱 구조와 폼/표의 입구',
        durationMinutes: 9,
        summary: 'header, main, footer 같은 구조 태그와 표, 폼의 기본 구도를 한 번에 맛봅니다.',
        learningGoals: ['시맨틱 구조와 단순 div 묶음을 구분한다.', '표와 폼의 기본 목적을 안다.'],
        practice: {
          instructions: ['div 대신 header, main, footer를 써서 구조를 바꿔 보세요.', 'label이 연결된 입력칸 하나와 작은 표 하나를 추가해 보세요.'],
          expectedOutcome: '문서 구조, 표, 입력칸이 함께 있는 작은 HTML 페이지를 완성합니다.',
          starterCode: htmlPractice(
            `<header class="demo-card">
  <h1>스터디 신청</h1>
</header>
<main class="demo-card">
  <section>
    <h2>시간표</h2>
    <table>
      <caption>주간 스터디 일정</caption>
      <tr><th>요일</th><th>주제</th></tr>
      <tr><td>월요일</td><td>HTML</td></tr>
    </table>
  </section>
  <section>
    <h2>신청</h2>
    <form>
      <label for="name">이름</label>
      <input id="name" />
      <button type="submit">신청하기</button>
    </form>
  </section>
</main>`,
          ),
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'css',
      groupId: 'course-stage-2',
      groupLabel: 'Stage 2. CSS 기초와 시각 스타일',
    },
    [
      {
        id: 'course-css-syntax-selectors',
        title: 'CSS 규칙과 선택자 읽기',
        durationMinutes: 8,
        summary: 'selector, property, value로 이루어진 CSS 규칙을 읽고, 태그·클래스·ID 선택자를 구분합니다.',
        learningGoals: ['CSS 규칙셋의 구조를 설명한다.', '기본 선택자를 적절히 고른다.'],
        practice: {
          instructions: ['제목에만 클래스를 붙여 다른 색을 적용해 보세요.', '같은 카드 안의 링크만 별도로 선택해 보세요.'],
          expectedOutcome: '원하는 요소를 CSS로 안정적으로 고를 수 있습니다.',
          starterCode: stage2Card,
        },
        exampleCode: {
          title: '가장 기본적인 CSS 규칙',
          language: 'css',
          code: `.card-title {
  color: #2563eb;
}

.card-link {
  text-decoration: none;
}`,
        },
      },
      {
        id: 'course-css-color-typography',
        title: '색, 배경, 글꼴로 분위기 만들기',
        durationMinutes: 8,
        summary: '색상과 글꼴, 줄간격을 조절해 읽기 쉬운 화면을 만듭니다.',
        learningGoals: ['텍스트 대비와 가독성을 고려한다.', '제목과 본문에 다른 타이포그래피를 준다.'],
        practice: {
          instructions: ['본문 글자색과 배경색을 직접 조절해 보세요.', '제목과 본문에 서로 다른 크기와 줄간격을 적용해 보세요.'],
          expectedOutcome: '색과 타이포그래피만으로도 화면의 인상이 달라지는 것을 확인합니다.',
          starterCode: stage2Card,
        },
      },
      {
        id: 'course-css-class-and-descendant',
        title: '클래스와 후손 선택자 감각',
        durationMinutes: 8,
        summary: '클래스 선택자와 후손 선택자를 함께 써서 필요한 요소만 정확히 고릅니다.',
        learningGoals: ['클래스 재사용 감각을 익힌다.', '공백이 있는 선택자 의미를 안다.'],
        practice: {
          instructions: ['카드 안 링크만 다른 색으로 바꿔 보세요.', '제목 클래스 이름을 바꾼 뒤 CSS도 같이 수정해 보세요.'],
          expectedOutcome: 'CSS가 정확히 어떤 요소를 고르는지 따라갈 수 있습니다.',
          starterCode: stage2Card,
        },
      },
      {
        id: 'course-css-background-and-contrast',
        title: '배경색과 대비 먼저 보기',
        durationMinutes: 7,
        summary: '색을 예쁘게 고르는 것보다 먼저 읽기 쉬운 대비를 확인하는 습관을 익힙니다.',
        learningGoals: ['텍스트 대비를 먼저 점검한다.', '배경과 글자색을 같이 생각한다.'],
        practice: {
          instructions: ['배경색과 글자색을 함께 바꿔 보세요.', '읽기 어려운 조합과 읽기 쉬운 조합을 하나씩 만들어 보세요.'],
          expectedOutcome: '색을 고를 때 가독성을 먼저 떠올릴 수 있습니다.',
          starterCode: stage2Card,
        },
      },
      {
        id: 'course-css-box-card',
        title: '박스 모델로 카드 만들기',
        durationMinutes: 9,
        summary: 'margin, padding, border, radius, shadow를 사용해 평면 콘텐츠를 카드처럼 보이게 만듭니다.',
        learningGoals: ['margin과 padding을 구분한다.', '카드 UI를 만드는 기본 속성을 안다.'],
        practice: {
          instructions: ['카드 안쪽 여백과 바깥 여백을 각각 조절해 보세요.', 'hover 상태에서 카드 배경이나 그림자를 살짝 바꿔 보세요.'],
          hints: ['안쪽 공간은 padding, 바깥 공간은 margin입니다.'],
          expectedOutcome: '박스 모델을 이용해 카드와 버튼의 표정을 만들 수 있습니다.',
          starterCode: stage2Card,
        },
      },
      {
        id: 'course-css-hover-and-button',
        title: 'hover와 버튼 표정 만들기',
        durationMinutes: 8,
        summary: 'hover 상태와 작은 장식 변화를 이용해 버튼과 링크에 클릭 가능한 표정을 줍니다.',
        learningGoals: ['hover 상태를 적용한다.', '버튼처럼 보이는 피드백을 만든다.'],
        practice: {
          instructions: ['링크 hover 시 색이 바뀌게 해 보세요.', '버튼에 radius와 shadow를 더해 보세요.'],
          expectedOutcome: '상태 변화가 보이는 작은 상호작용 스타일을 만들 수 있습니다.',
          starterCode: stage2Card,
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'css',
      groupId: 'course-stage-3',
      groupLabel: 'Stage 3. CSS 레이아웃과 반응형',
    },
    [
      {
        id: 'course-layout-flow-size',
        title: 'display, 크기, 넘침의 기본',
        durationMinutes: 8,
        summary: '요소가 기본적으로 어떻게 흐르는지 이해하고 크기와 넘침을 제어합니다.',
        learningGoals: ['block과 inline 흐름을 이해한다.', 'width, max-width, overflow를 사용한다.'],
        practice: {
          instructions: ['카드 폭을 max-width로 제한해 보세요.', '일부 텍스트를 길게 늘려 overflow가 생기는지 확인해 보세요.'],
          expectedOutcome: '레이아웃이 왜 한 줄에 붙거나 줄바꿈되는지 설명할 수 있습니다.',
          starterCode: stage3Layout,
        },
      },
      {
        id: 'course-layout-position-zindex',
        title: 'position과 z-index의 첫걸음',
        durationMinutes: 9,
        summary: '흐름 밖에 배지를 놓거나 요소를 겹칠 때 필요한 position과 z-index의 기본을 익힙니다.',
        learningGoals: ['relative와 absolute 기준을 안다.', '겹침 순서를 제어한다.'],
        practice: {
          instructions: ['카드 구석에 작은 배지를 absolute로 배치해 보세요.', '겹치는 요소 둘 중 하나의 z-index를 바꿔 보세요.'],
          expectedOutcome: '배지나 고정 요소 같은 작은 레이아웃 디테일을 만들 수 있습니다.',
          starterCode: cssPractice(
            `<main class="layout">
  <section class="panel panel--with-badge">
    <span class="badge">NEW</span>
    카드
  </section>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; background: #f4f7fb; }
.panel { position: relative; width: 280px; padding: 24px; border-radius: 20px; background: white; border: 1px solid #dbe3ee; }
.badge { position: absolute; top: 12px; right: 12px; padding: 6px 10px; border-radius: 999px; background: #2563eb; color: white; }`,
          ),
        },
      },
      {
        id: 'course-layout-flex',
        title: 'Flexbox로 줄 맞추기',
        durationMinutes: 9,
        summary: '한 줄 또는 한 축 중심 레이아웃을 Flexbox로 정렬합니다.',
        learningGoals: ['주축과 교차축을 이해한다.', 'justify-content, align-items, gap을 사용한다.'],
        practice: {
          instructions: ['세 개의 카드를 가로로 정렬해 보세요.', '정렬 방향과 간격을 바꿔 결과 차이를 확인하세요.'],
          expectedOutcome: 'Flexbox로 카드 행이나 버튼 묶음을 정리할 수 있습니다.',
          starterCode: stage3Layout,
        },
      },
      {
        id: 'course-layout-flex-alignment',
        title: 'Flexbox 정렬 축 읽기',
        durationMinutes: 8,
        summary: 'justify-content와 align-items가 각각 어느 축을 기준으로 움직이는지 분리해 익힙니다.',
        learningGoals: ['주축과 교차축을 말로 설명한다.', '정렬 속성 차이를 확인한다.'],
        practice: {
          instructions: ['justify-content 값을 바꿔 보세요.', 'align-items 값을 바꿔 세로 정렬 차이를 확인해 보세요.'],
          expectedOutcome: 'Flex 정렬 축을 외우지 않고도 화면으로 이해할 수 있습니다.',
          starterCode: stage3Layout,
        },
      },
      {
        id: 'course-layout-grid-media',
        title: 'Grid와 미디어 쿼리로 반응형 만들기',
        durationMinutes: 10,
        summary: '2차원 배치와 breakpoint를 이용해 작은 화면과 큰 화면에 모두 맞는 레이아웃을 만듭니다.',
        learningGoals: ['Grid의 행/열 개념을 안다.', '@media로 레이아웃을 바꾼다.'],
        practice: {
          instructions: ['grid-template-columns를 1열과 3열로 바꿔 보세요.', 'media query를 추가해 좁은 화면에서 1열이 되게 해 보세요.'],
          expectedOutcome: '반응형 카드 목록을 직접 만들 수 있습니다.',
          starterCode: stage3Layout,
        },
      },
      {
        id: 'course-layout-transition-responsive',
        title: '반응형과 작은 움직임 더하기',
        durationMinutes: 8,
        summary: '미디어 쿼리와 transition/transform의 아주 작은 조합으로 더 자연스러운 화면을 만듭니다.',
        learningGoals: ['breakpoint 감각을 익힌다.', '과하지 않은 움직임을 넣는다.'],
        practice: {
          instructions: ['좁은 화면 조건을 하나 추가해 보세요.', 'hover 시 카드가 살짝 떠오르게 만들어 보세요.'],
          expectedOutcome: '반응형과 작은 피드백이 함께 들어간 화면을 만들 수 있습니다.',
          starterCode: stage3Layout,
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'javascript',
      groupId: 'course-stage-4',
      groupLabel: 'Stage 4. JavaScript 언어 기초',
    },
    [
      {
        id: 'course-js-values-variables',
        title: 'script, 콘솔, 변수의 첫걸음',
        durationMinutes: 7,
        summary: '브라우저 콘솔에서 값을 출력하고, let과 const로 값을 저장합니다.',
        learningGoals: ['console.log를 사용한다.', '문자열, 숫자, 불리언을 변수에 저장한다.'],
        practice: {
          instructions: ['이름과 나이를 변수로 만들고 콘솔에 출력해 보세요.', '문자열과 숫자를 조합해 문장을 만들어 보세요.'],
          expectedOutcome: '콘솔과 변수의 역할을 분명히 이해합니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-js-types-and-operators',
        title: '문자열, 숫자, 불리언과 기본 연산',
        durationMinutes: 8,
        summary: '값의 종류와 기본 연산을 분리해서 익히고, 비교 결과가 true/false로 나온다는 감각을 잡습니다.',
        learningGoals: ['기본 타입을 구분한다.', '계산과 비교 연산을 사용한다.'],
        practice: {
          instructions: ['숫자 계산 결과를 콘솔에 출력해 보세요.', '비교식 하나를 추가해 true/false를 확인해 보세요.'],
          expectedOutcome: '값의 종류와 연산 결과를 읽는 기초가 생깁니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-js-conditions-loops',
        title: '조건문, 반복문, 배열의 기본',
        durationMinutes: 9,
        summary: '비교와 논리 연산을 바탕으로 조건 분기를 만들고, 배열을 반복 처리합니다.',
        learningGoals: ['if 문으로 분기한다.', '배열과 for 반복문의 관계를 이해한다.'],
        practice: {
          instructions: ['점수에 따라 다른 메시지를 출력해 보세요.', '배열 항목을 하나씩 출력하도록 반복문을 추가해 보세요.'],
          expectedOutcome: '조건과 반복을 사용해 같은 패턴을 여러 번 처리할 수 있습니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-js-truthy-and-branching',
        title: 'truthy, falsy와 조건 흐름 읽기',
        durationMinutes: 8,
        summary: '빈 문자열, 0, undefined 같은 값이 조건문에서 어떻게 읽히는지 초급자 수준으로 익힙니다.',
        learningGoals: ['truthy/falsy 감각을 잡는다.', '조건 흐름을 더 자연스럽게 읽는다.'],
        practice: {
          instructions: ['빈 문자열일 때와 값이 있을 때 다른 문구를 출력해 보세요.', 'if/else 블록을 하나 더 추가해 보세요.'],
          expectedOutcome: '조건식이 값 자체를 판단할 수 있다는 점을 이해합니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-js-objects-functions',
        title: '객체와 함수로 로직 묶기',
        durationMinutes: 10,
        summary: '관련 값을 객체로 묶고, 반복되는 계산이나 문장 생성을 함수로 분리합니다.',
        learningGoals: ['객체 속성을 읽는다.', '함수를 선언하고 호출한다.'],
        practice: {
          instructions: ['사용자 객체를 만들고 이름을 읽어 문장을 출력해 보세요.', '같은 패턴의 문장을 반환하는 함수를 만들어 보세요.'],
          expectedOutcome: '데이터와 기능을 좀 더 구조적으로 정리할 수 있습니다.',
          starterCode: stage4Console,
        },
      },
      {
        id: 'course-js-return-and-reuse',
        title: '반환값과 재사용 함수',
        durationMinutes: 9,
        summary: '함수 안에서 계산한 값을 반환하고, 같은 패턴을 여러 번 재사용하는 감각을 익힙니다.',
        learningGoals: ['return의 의미를 안다.', '반복 로직을 함수로 감싼다.'],
        practice: {
          instructions: ['문자열을 반환하는 함수를 하나 만들어 보세요.', '다른 입력값으로 함수를 두 번 호출해 보세요.'],
          expectedOutcome: '함수가 단순 실행이 아니라 결과를 돌려주는 구조라는 점을 이해합니다.',
          starterCode: stage4Console,
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'javascript',
      groupId: 'course-stage-5',
      groupLabel: 'Stage 5. DOM과 이벤트',
    },
    [
      {
        id: 'course-dom-select-and-update',
        title: 'DOM 선택과 내용 바꾸기',
        durationMinutes: 9,
        summary: 'querySelector로 요소를 찾고, 텍스트와 속성을 JavaScript로 바꿉니다.',
        learningGoals: ['DOM 요소를 찾는다.', 'textContent와 속성을 바꾼다.'],
        practice: {
          instructions: ['버튼 클릭 시 제목 문구를 다른 문장으로 바꿔 보세요.', '링크 주소나 이미지 설명도 함께 수정해 보세요.'],
          expectedOutcome: 'HTML 문서를 JavaScript가 객체처럼 다룬다는 감각을 잡습니다.',
          starterCode: stage5Dom,
        },
      },
      {
        id: 'course-dom-query-multiple',
        title: '여러 요소 찾기와 DOM 읽기',
        durationMinutes: 8,
        summary: 'querySelector 하나가 아니라 여러 요소를 다룰 때 어떻게 읽을지 익힙니다.',
        learningGoals: ['하나의 요소와 여러 요소 선택을 구분한다.', 'DOM 구조를 읽는 시선을 만든다.'],
        practice: {
          instructions: ['같은 클래스 이름을 가진 요소 두 개를 만들고 선택해 보세요.', '선택한 요소 개수를 콘솔에 출력해 보세요.'],
          expectedOutcome: '목록형 DOM을 다룰 준비가 됩니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p class="topic">HTML</p>
  <p class="topic">CSS</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const topics = document.querySelectorAll(".topic");
console.log(topics.length);`,
          ),
        },
      },
      {
        id: 'course-dom-attributes-and-style',
        title: '속성, 클래스, 스타일 바꾸기',
        durationMinutes: 9,
        summary: '텍스트만이 아니라 속성과 클래스, 인라인 스타일도 바꿀 수 있다는 점을 익힙니다.',
        learningGoals: ['속성과 클래스 변경을 안다.', '스타일 변경과 클래스 토글을 구분한다.'],
        practice: {
          instructions: ['버튼 클릭으로 클래스 이름을 토글해 보세요.', '링크 주소나 이미지 alt도 한 번 바꿔 보세요.'],
          expectedOutcome: 'DOM 조작 방법을 목적별로 구분해 쓰기 시작합니다.',
          starterCode: stage5Dom,
        },
      },
      {
        id: 'course-dom-classes-and-render',
        title: '클래스 토글과 요소 추가',
        durationMinutes: 9,
        summary: 'classList로 상태를 토글하고 createElement로 새 항목을 화면에 추가합니다.',
        learningGoals: ['클래스 기반 상태 전환을 이해한다.', '동적으로 DOM 노드를 만든다.'],
        practice: {
          instructions: ['버튼으로 카드 활성 상태를 토글해 보세요.', '새 li 요소를 만들어 목록 끝에 추가해 보세요.'],
          expectedOutcome: 'DOM을 조작해 화면 상태를 바꾸는 기본 패턴을 익힙니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="highlight-button" type="button">강조 토글</button>
  <div id="card" class="demo-note">이 카드는 아직 비활성 상태입니다.</div>
  <ul id="todo-list">
    <li>HTML 복습</li>
  </ul>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }
.demo-card { display: grid; gap: 16px; max-width: 520px; padding: 24px; border-radius: 20px; border: 1px solid #dbe3ee; background: white; }
.demo-note { padding: 16px; border-radius: 16px; background: #f8fafc; border: 1px solid #dbe3ee; }
.is-active { background: #eff6ff; border-color: #93c5fd; }`,
            `const button = document.querySelector("#highlight-button");
const card = document.querySelector("#card");
const list = document.querySelector("#todo-list");

button.addEventListener("click", () => {
  card.classList.toggle("is-active");
  card.textContent = card.classList.contains("is-active")
    ? "이 카드는 활성 상태입니다."
    : "이 카드는 아직 비활성 상태입니다.";
});
`,
          ),
        },
      },
      {
        id: 'course-dom-events',
        title: '클릭, 입력, 제출 이벤트',
        durationMinutes: 10,
        summary: '사용자 행동을 이벤트로 받아 화면 상태와 연결합니다.',
        learningGoals: ['click, input, submit 이벤트를 다룬다.', '기본 동작과 이벤트 위임의 감각을 잡는다.'],
        practice: {
          instructions: ['입력칸에 타이핑할 때 미리보기 문구가 바뀌도록 해 보세요.', '폼 제출 시 preventDefault를 적용해 보세요.'],
          expectedOutcome: '사용자 행동이 발생했을 때 앱이 어떻게 반응할지 설계할 수 있습니다.',
          starterCode: stage6Form,
        },
      },
      {
        id: 'course-dom-event-delegation',
        title: '이벤트 위임의 기본',
        durationMinutes: 9,
        summary: '동적으로 늘어나는 항목을 부모 하나의 이벤트로 처리하는 감각을 익힙니다.',
        learningGoals: ['버블링 감각을 익힌다.', '부모 리스너 하나로 여러 자식 동작을 처리한다.'],
        practice: {
          instructions: ['목록 부모에 클릭 리스너를 걸어 보세요.', '클릭한 버튼의 dataset 값을 읽어 보세요.'],
          expectedOutcome: '목록형 UI에서 이벤트 위임을 써야 하는 이유를 이해합니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <ul id="actions">
    <li><button data-topic="html">HTML</button></li>
    <li><button data-topic="css">CSS</button></li>
  </ul>
  <p id="result">아직 선택 전</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#actions").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  document.querySelector("#result").textContent = button.dataset.topic;
});`,
          ),
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'javascript',
      groupId: 'course-stage-6',
      groupLabel: 'Stage 6. 폼, 상태, 저장',
    },
    [
      {
        id: 'course-form-validation-state',
        title: '폼 처리, 검증, 상태 구분',
        durationMinutes: 10,
        summary: '입력값을 읽고, 잘못된 값을 검사하고, 데이터 상태와 화면 상태를 구분합니다.',
        learningGoals: ['폼 제출을 제어한다.', '검증과 상태를 함께 설계한다.'],
        practice: {
          instructions: ['빈 입력일 때 안내 메시지를 보여 주세요.', '정상 입력일 때와 오류 입력일 때 문구를 다르게 표시해 보세요.'],
          expectedOutcome: '폼의 성공/실패 상태를 코드로 분리할 수 있습니다.',
          starterCode: stage6Form,
        },
      },
      {
        id: 'course-form-submit-feedback',
        title: '폼 제출과 피드백 문구',
        durationMinutes: 8,
        summary: 'submit 이벤트와 사용자 피드백 문구를 더 세밀하게 다룹니다.',
        learningGoals: ['submit 흐름을 제어한다.', '성공/실패 메시지를 분리한다.'],
        practice: {
          instructions: ['제출 성공 문구와 실패 문구를 각각 다르게 만들어 보세요.', '버튼 문구를 제출 상태에 맞게 바꿔 보세요.'],
          expectedOutcome: '폼 제출 뒤 사용자에게 무엇을 보여줘야 하는지 생각할 수 있습니다.',
          starterCode: stage6Form,
        },
      },
      {
        id: 'course-state-empty-success-error',
        title: '빈 상태, 성공 상태, 오류 상태',
        durationMinutes: 8,
        summary: '데이터가 없을 때와 성공했을 때, 오류가 났을 때의 화면을 따로 생각하는 습관을 만듭니다.',
        learningGoals: ['UI 상태를 나눠 본다.', '상태별 문구 설계를 시작한다.'],
        practice: {
          instructions: ['빈 상태 문구를 하나 추가해 보세요.', '오류 상태를 표현하는 변수 이름을 정해 보세요.'],
          expectedOutcome: '사용자에게 보여 줄 상태를 더 세밀하게 구분할 수 있습니다.',
          starterCode: stage6Form,
        },
      },
      {
        id: 'course-storage-url-state',
        title: 'localStorage와 URL 상태',
        durationMinutes: 10,
        summary: '브라우저 저장소와 URL을 이용해 새로고침 후에도 이어지는 경험을 만듭니다.',
        learningGoals: ['localStorage에 데이터를 저장한다.', '현재 상태를 URL에 반영한다.'],
        practice: {
          instructions: ['입력한 값을 localStorage에 저장하는 코드를 추가해 보세요.', '현재 보기 모드를 hash 값으로 남겨 보세요.'],
          hints: ['localStorage에는 문자열만 들어갑니다. JSON.stringify를 떠올려 보세요.'],
          expectedOutcome: '새로고침 후에도 사용자 상태를 일부 복원할 수 있습니다.',
          starterCode: stage6Form,
        },
      },
      {
        id: 'course-storage-json',
        title: 'JSON으로 저장하고 꺼내기',
        durationMinutes: 9,
        summary: 'localStorage에 문자열만 저장된다는 점과 JSON.stringify/parse의 역할을 익힙니다.',
        learningGoals: ['JSON 직렬화/역직렬화를 이해한다.', '배열이나 객체를 저장하는 기초를 안다.'],
        practice: {
          instructions: ['객체 하나를 JSON.stringify로 바꿔 보세요.', '그 결과를 다시 parse한다고 가정하고 값을 읽어 보세요.'],
          expectedOutcome: '브라우저 저장과 문자열 변환의 관계를 이해합니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>콘솔과 함께 저장 흐름을 확인하세요.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const memo = { text: "HTML 복습", done: false };
console.log(JSON.stringify(memo));`,
          ),
        },
      },
      {
        id: 'course-url-hash-state',
        title: 'hash와 현재 보기 상태',
        durationMinutes: 8,
        summary: '현재 탭이나 보기 모드를 URL hash에 남겨 새로고침 후에도 이어지는 감각을 익힙니다.',
        learningGoals: ['hash 상태를 이해한다.', '주소와 현재 화면을 연결한다.'],
        practice: {
          instructions: ['hash 값을 하나 정해 보세요.', '현재 보기 모드 문구와 hash를 함께 바꾸는 코드를 써 보세요.'],
          expectedOutcome: '주소가 현재 상태를 설명하는 도구가 될 수 있다는 점을 이해합니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="set-tab" type="button">practice로 바꾸기</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#set-tab").addEventListener("click", () => {
  location.hash = "tab=practice";
});`,
          ),
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'javascript',
      groupId: 'course-stage-7',
      groupLabel: 'Stage 7. 비동기, fetch, 핵심 Web API',
    },
    [
      {
        id: 'course-async-promise-await',
        title: '비동기와 Promise, async/await',
        durationMinutes: 9,
        summary: '나중에 도착하는 값을 다루는 코드를 Promise와 async/await로 읽습니다.',
        learningGoals: ['비동기 흐름을 이해한다.', 'async/await로 읽기 쉬운 코드를 만든다.'],
        practice: {
          instructions: ['요청 전/후 상태 문구를 바꿔 보세요.', 'setTimeout 기반 예제를 await 흐름으로 읽어 보세요.'],
          expectedOutcome: '성공과 실패를 나눠 비동기 상태를 다룰 수 있습니다.',
          starterCode: stage7Async,
        },
      },
      {
        id: 'course-async-loading-and-error',
        title: '로딩과 오류 상태 먼저 만들기',
        durationMinutes: 8,
        summary: '비동기 요청을 붙이기 전에 로딩과 실패 문구를 먼저 설계하는 습관을 익힙니다.',
        learningGoals: ['로딩 상태를 분리한다.', '실패 문구를 미리 생각한다.'],
        practice: {
          instructions: ['로딩 문구를 더 구체적으로 바꿔 보세요.', '실패했을 때 보여줄 문구를 한 줄 추가해 보세요.'],
          expectedOutcome: '비동기 흐름을 성공 화면만으로 보지 않게 됩니다.',
          starterCode: stage7Async,
        },
      },
      {
        id: 'course-fetch-json-basics',
        title: 'fetch와 JSON 응답 읽기',
        durationMinutes: 9,
        summary: 'fetch 응답을 받고 JSON으로 읽는 흐름을 초급자 눈높이에서 분리해 익힙니다.',
        learningGoals: ['fetch와 json() 흐름을 안다.', '응답을 화면 문구와 연결한다.'],
        practice: {
          instructions: ['가짜 응답 문구를 JSON 데이터라고 가정해 읽어 보세요.', '응답을 콘솔이 아니라 문단 텍스트로 반영해 보세요.'],
          expectedOutcome: '데이터를 받아 화면에 보여 주는 흐름을 한 단계씩 이해합니다.',
          starterCode: stage7Async,
        },
      },
      {
        id: 'course-fetch-and-api-state',
        title: 'fetch와 화면 상태 설계',
        durationMinutes: 10,
        summary: 'fetch로 데이터를 받아오고, 로딩/성공/오류/빈 결과 상태를 화면에 반영합니다.',
        learningGoals: ['fetch 응답을 읽는다.', '로딩과 오류 상태를 UI에 반영한다.'],
        practice: {
          instructions: ['가짜 네트워크 요청 전에 로딩 문구를 보여 주세요.', '실패했을 때의 문구도 하나 추가해 보세요.'],
          expectedOutcome: '데이터 요청이 없는 앱보다 한 단계 더 실제 서비스 같은 흐름을 만듭니다.',
          starterCode: stage7Async,
        },
      },
      {
        id: 'course-browser-api-small-tools',
        title: 'timer, clipboard 같은 작은 Web API',
        durationMinutes: 8,
        summary: '타이머나 복사 기능처럼 작은 브라우저 API가 앱 범위를 어떻게 넓히는지 익힙니다.',
        learningGoals: ['작은 Web API의 존재를 안다.', '언제 필요한지 감을 잡는다.'],
        practice: {
          instructions: ['setTimeout으로 문구가 바뀌게 해 보세요.', '복사 버튼이라면 어떤 문구가 필요할지 적어 보세요.'],
          expectedOutcome: 'DOM과 fetch 외에도 쓸 수 있는 브라우저 기능이 있다는 점을 알게 됩니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="timer-button" type="button">타이머 시작</button>
  <p id="timer-status">대기 중</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#timer-button").addEventListener("click", () => {
  document.querySelector("#timer-status").textContent = "실행 중";
  setTimeout(() => {
    document.querySelector("#timer-status").textContent = "완료";
  }, 500);
});`,
          ),
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'foundations',
      groupId: 'course-stage-8',
      groupLabel: 'Stage 8. 접근성, 디버깅, 성능, 구조화',
    },
    [
      {
        id: 'course-quality-check',
        title: '접근성, 디버깅, 리팩터링 체크리스트',
        durationMinutes: 10,
        summary: '시맨틱 구조, 포커스, 오류 확인, 중복 제거를 한 번에 점검하는 습관을 만듭니다.',
        learningGoals: ['키보드와 포커스를 점검한다.', 'DevTools와 리팩터링 관점을 함께 본다.'],
        practice: {
          instructions: ['Tab 키로 버튼 포커스를 확인해 보세요.', '이미지 alt, 제목 구조, 콘솔 오류를 차례대로 점검해 보세요.'],
          expectedOutcome: '기능 구현 후 어떤 기준으로 마무리 점검해야 하는지 감이 생깁니다.',
          starterCode: stage8Quality,
        },
      },
      {
        id: 'course-accessibility-semantics-focus',
        title: '시맨틱 구조와 포커스 점검',
        durationMinutes: 8,
        summary: '헤딩 구조, alt, label, 포커스 표시처럼 눈에 잘 안 보여도 중요한 품질 기준을 익힙니다.',
        learningGoals: ['기본 접근성 체크 포인트를 안다.', '키보드 사용자 관점을 떠올린다.'],
        practice: {
          instructions: ['버튼 포커스 스타일을 더 선명하게 바꿔 보세요.', '이미지 alt 문구를 실제 설명으로 다시 써 보세요.'],
          expectedOutcome: '화면이 보여도 구조와 접근성을 같이 점검하는 습관이 생깁니다.',
          starterCode: stage8Quality,
        },
      },
      {
        id: 'course-debugging-devtools',
        title: 'Console, Elements, Network를 보는 순서',
        durationMinutes: 8,
        summary: '오류가 났을 때 어디부터 볼지 정하는 초급자용 디버깅 순서를 익힙니다.',
        learningGoals: ['디버깅 루틴을 만든다.', '증상과 도구를 연결한다.'],
        practice: {
          instructions: ['콘솔에 로그를 하나 추가해 보세요.', '어떤 문제를 Elements에서 보고 어떤 문제를 Network에서 보는지 적어 보세요.'],
          expectedOutcome: '추측이 아니라 확인 순서로 문제를 볼 수 있습니다.',
          starterCode: stage8Quality,
        },
      },
      {
        id: 'course-refactoring-and-file-split',
        title: '중복 줄이기와 파일 분리 감각',
        durationMinutes: 9,
        summary: '기능은 되지만 읽기 어려운 코드를 함수와 파일 단위로 어떻게 다듬는지 초반 감각을 익힙니다.',
        learningGoals: ['작은 리팩터링 기준을 안다.', '관심사를 분리하는 이유를 이해한다.'],
        practice: {
          instructions: ['반복되는 문구를 함수로 뺀다고 가정하고 이름을 정해 보세요.', 'HTML/CSS/JS 중 어느 책임이 섞였는지 한 줄 적어 보세요.'],
          expectedOutcome: '유지보수 관점에서 코드를 바라보기 시작합니다.',
          starterCode: stage8Quality,
        },
      },
    ],
  ),
  ...createCourseGroup(
    {
      track: 'course',
      domain: 'foundations',
      groupId: 'course-stage-9',
      groupLabel: 'Stage 9. 미니 프로젝트와 최종 정리',
    },
    [
      {
        id: 'course-project-scope',
        title: '프로젝트 범위를 줄이는 법',
        durationMinutes: 8,
        summary: '처음 만들 프로젝트에서 무엇을 빼야 하는지 판단하는 기준을 익힙니다.',
        learningGoals: ['MVP 범위를 정한다.', '있으면 좋은 기능과 꼭 필요한 기능을 구분한다.'],
        practice: {
          instructions: ['만들고 싶은 앱 기능 5개를 적고, 그중 2개를 지워 보세요.', '오늘 만들 수 있는 범위로 목표 문장을 줄여 보세요.'],
          expectedOutcome: '처음부터 너무 큰 프로젝트를 잡지 않게 됩니다.',
          starterCode: stage9Project,
        },
      },
      {
        id: 'course-project-build-order',
        title: 'HTML -> CSS -> JS 순서로 구현하기',
        durationMinutes: 8,
        summary: '한 번에 다 하려 하지 않고 구조, 모양, 동작 순서로 구현하는 기본 리듬을 익힙니다.',
        learningGoals: ['구현 순서를 정한다.', '빈 화면에서 바로 JS만 쓰지 않는다.'],
        practice: {
          instructions: ['현재 화면에서 먼저 HTML로만 만들 요소를 적어 보세요.', '그다음 CSS와 JS로 나눌 작업을 각각 한 줄씩 적어 보세요.'],
          expectedOutcome: '초급자에게 안정적인 구현 순서를 스스로 고를 수 있습니다.',
          starterCode: stage9Project,
        },
      },
      {
        id: 'course-final-project-checklist',
        title: '최종 미니 제품 체크리스트',
        durationMinutes: 8,
        summary: '주제를 정하고 최소 기능을 만든 뒤, QA 체크리스트로 마무리하는 흐름을 익힙니다.',
        learningGoals: ['MVP 범위를 정한다.', '마감 전 QA 체크리스트를 적용한다.'],
        practice: {
          instructions: ['체크리스트 항목을 자신의 프로젝트 기준으로 다시 써 보세요.', '완료 버튼을 눌렀을 때 시각 상태가 바뀌도록 수정해 보세요.'],
          expectedOutcome: '작은 제품을 끝까지 완성하는 흐름을 이해합니다.',
          starterCode: stage9Project,
        },
      },
    ],
  ),
]
