import { createReferenceGroup, jsPractice } from './builders'

export const javascriptReferenceLessons = [
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'javascript',
      groupId: 'ref-js-runtime-language',
      groupLabel: '실행 환경과 언어 기초',
    },
    [
      {
        id: 'ref-js-runtime',
        title: '브라우저에서 JavaScript가 실행되는 방식',
        durationMinutes: 15,
        summary: 'script 로딩, defer, module, strict mode, event loop의 큰 그림을 정리합니다.',
        learningGoals: ['스크립트 실행 시점을 이해한다.', 'event loop의 기본 개념을 설명한다.'],
        scope: '브라우저가 JavaScript를 읽고 실행하는 타이밍과 큐의 큰 흐름을 다룹니다.',
        practice: {
          instructions: ['버튼 클릭 전후의 로그 순서를 바꿔 보세요.', 'setTimeout 로그를 추가해 순서를 비교해 보세요.'],
          expectedOutcome: '코드가 항상 위에서 아래로만 즉시 끝나는 것이 아니라는 점을 이해합니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="run">실행 순서 확인</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }
.demo-card { max-width: 480px; padding: 24px; border-radius: 20px; border: 1px solid #dbe3ee; background: white; }`,
            `console.log("스크립트 시작");

document.querySelector("#run").addEventListener("click", () => {
  console.log("클릭 직후");
  setTimeout(() => {
    console.log("잠시 뒤 실행");
  }, 500);
});

console.log("스크립트 끝");`,
          ),
        },
      },
      {
        id: 'ref-js-values-flow',
        title: '값, 타입, 변수, 연산자, 제어 흐름',
        durationMinutes: 16,
        summary: '값과 타입, let/const, 산술/비교/논리 연산자, if와 반복문을 하나의 언어 기초로 묶어 설명합니다.',
        learningGoals: ['변수와 값을 구분한다.', '조건과 반복을 읽고 수정한다.'],
        scope: '초급 JavaScript 로직의 뼈대가 되는 모든 기본 문법을 다룹니다.',
        practice: {
          instructions: ['배열 항목을 반복 출력해 보세요.', '점수에 따라 메시지가 달라지도록 조건문을 수정해 보세요.'],
          expectedOutcome: '작은 로직 문제를 스스로 읽고 바꿀 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>콘솔을 함께 보세요.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const scores = [72, 88, 95];
const passLine = 80;

for (const score of scores) {
  if (score >= passLine) {
    console.log(score, "통과");
  } else {
    console.log(score, "복습 필요");
  }
}`,
          ),
        },
      },
      {
        id: 'ref-js-functions-objects',
        title: '함수, 스코프, 클로저, 배열, 객체, 구조 분해',
        durationMinutes: 18,
        summary: '함수와 스코프, 배열/객체, 구조 분해와 spread/rest를 실전 감각으로 정리합니다.',
        learningGoals: ['함수 입력/출력 구조를 이해한다.', '객체와 배열을 조합해 데이터를 다룬다.'],
        scope: '재사용 가능한 함수와 가장 자주 쓰는 데이터 구조 패턴을 다룹니다.',
        practice: {
          instructions: ['객체 속성을 구조 분해로 꺼내 보세요.', '같은 패턴의 문장을 함수로 감싸 보세요.'],
          expectedOutcome: '로직과 데이터를 더 읽기 쉬운 단위로 묶을 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>함수와 객체 예제를 확인해 보세요.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const learner = { name: "지훈", favorite: "CSS" };

function greet({ name, favorite }) {
  return \`\${name}님, 오늘은 \${favorite}를 연습해 봅시다.\`;
}

console.log(greet(learner));`,
          ),
        },
      },
      {
        id: 'ref-js-builtins-class-errors',
        title: '내장 객체, 클래스, 프로토타입, 에러 처리',
        durationMinutes: 18,
        summary: 'JSON, Date, Map, Set 같은 내장 도구와 class/prototype, try/catch 흐름을 묶어 설명합니다.',
        learningGoals: ['언어에 이미 있는 도구를 적극 활용한다.', '실패 경로를 코드로 표현한다.'],
        scope: '브라우저 앱에서 자주 마주치는 내장 도구와 중급 언어 개념을 다룹니다.',
        practice: {
          instructions: ['JSON.stringify와 JSON.parse를 각각 실행해 보세요.', 'try/catch로 실패 문구를 바꿔 보세요.'],
          expectedOutcome: '내장 도구와 예외 처리를 실전 코드에서 읽을 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>실패 경로와 내장 도구를 함께 연습합니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `try {
  const raw = '{"topic":"html"}';
  const parsed = JSON.parse(raw);
  console.log(parsed.topic);
} catch (error) {
  console.error("파싱 실패", error);
}`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'javascript',
      groupId: 'ref-js-async-state',
      groupLabel: '비동기, 모듈, 네트워크, 저장',
    },
    [
      {
        id: 'ref-js-async-promise',
        title: 'Promise와 async/await',
        durationMinutes: 16,
        summary: 'Promise 상태와 체이닝, async/await와 try/catch를 연결해 설명합니다.',
        learningGoals: ['Promise의 성공/실패 흐름을 이해한다.', 'await 기반 코드를 읽는다.'],
        scope: '나중에 도착하는 결과를 처리하는 가장 중요한 비동기 패턴을 다룹니다.',
        practice: {
          instructions: ['성공 흐름과 실패 흐름을 각각 로그로 남겨 보세요.', 'await 뒤 결과값을 화면 문구로 반영해 보세요.'],
          expectedOutcome: '비동기 결과를 기다리는 코드를 스스로 읽고 수정할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p id="status">대기 중</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const status = document.querySelector("#status");

async function loadFakeData() {
  status.textContent = "불러오는 중...";
  await new Promise((resolve) => setTimeout(resolve, 700));
  status.textContent = "완료";
}

loadFakeData();`,
          ),
        },
      },
      {
        id: 'ref-js-modules',
        title: '모듈과 파일 분리',
        durationMinutes: 14,
        summary: 'import/export, 엔트리 파일, 관심사 분리라는 관점에서 브라우저용 모듈 구조를 설명합니다.',
        learningGoals: ['파일 분리의 목적을 안다.', 'import/export 문법의 방향을 이해한다.'],
        scope: '작은 앱이 커질 때 필요한 기본 모듈 구조와 분리 원칙을 다룹니다.',
        practice: {
          instructions: ['현재 코드에서 유틸 함수 하나를 따로 뺀다고 가정하고 이름을 정해 보세요.', '어떤 코드를 data/render/event 파일로 나눌지 메모해 보세요.'],
          expectedOutcome: '왜 파일을 나누는지 설명할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>이 레슨은 구조를 설명하는 레퍼런스입니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `console.log("render.js, state.js, events.js 처럼 관심사를 나눠 볼 수 있습니다.");`,
          ),
        },
      },
      {
        id: 'ref-js-fetch-json',
        title: 'fetch, JSON, 네트워크 응답',
        durationMinutes: 16,
        summary: 'fetch 요청, response.ok, JSON 파싱, 오류와 빈 결과 상태를 한 흐름으로 설명합니다.',
        learningGoals: ['fetch 응답 처리 순서를 안다.', '네트워크 실패 경로를 UI에 반영한다.'],
        scope: '브라우저에서 외부 데이터를 받아 화면에 넣는 기본 패턴을 다룹니다.',
        practice: {
          instructions: ['응답 전 로딩 문구를 넣어 보세요.', 'response.ok가 false일 때 문구를 다르게 보여 보세요.'],
          expectedOutcome: '네트워크 결과를 상태별로 나누어 다룰 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="load-button" type="button">가짜 요청</button>
  <p id="status">아직 요청하지 않았습니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const button = document.querySelector("#load-button");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  status.textContent = "요청 중...";
  await new Promise((resolve) => setTimeout(resolve, 600));
  status.textContent = "응답을 처리했습니다.";
});`,
          ),
        },
      },
      {
        id: 'ref-js-browser-state',
        title: 'localStorage, URL, history, location',
        durationMinutes: 15,
        summary: '브라우저 저장소와 URL/히스토리 계열 API를 이용해 상태를 남기고 복원하는 흐름을 다룹니다.',
        learningGoals: ['저장소와 URL 상태를 구분한다.', '새로고침 후 복원 흐름을 이해한다.'],
        scope: '저장, 주소 반영, 뒤로 가기/앞으로 가기와 관련된 브라우저 상태 API를 다룹니다.',
        practice: {
          instructions: ['현재 상태를 localStorage에 저장해 보세요.', 'URLSearchParams 또는 hash에 현재 필터를 남겨 보세요.'],
          expectedOutcome: '상태를 화면 밖에 남기는 기본 패턴을 익힙니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p id="mode-label">현재 모드: 전체 보기</p>
  <button id="change-mode" type="button">모드 바꾸기</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const label = document.querySelector("#mode-label");
const button = document.querySelector("#change-mode");

button.addEventListener("click", () => {
  const nextMode = "완료만 보기";
  label.textContent = \`현재 모드: \${nextMode}\`;
  localStorage.setItem("demo-mode", nextMode);
});`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'javascript',
      groupId: 'ref-js-dom-ui',
      groupLabel: 'DOM, 이벤트, 브라우저 API, 앱 구조',
    },
    [
      {
        id: 'ref-js-dom-selection',
        title: 'DOM 선택과 탐색',
        durationMinutes: 14,
        summary: 'querySelector 계열과 부모/자식 탐색을 이용해 어떤 요소를 읽고 바꿀지 정하는 법을 설명합니다.',
        learningGoals: ['CSS 선택자와 DOM 선택을 연결한다.', '요소 탐색 방향을 이해한다.'],
        scope: '문서에서 원하는 요소를 찾기 위한 기본 DOM 탐색 수단을 다룹니다.',
        practice: {
          instructions: ['버튼, 제목, 목록을 각각 선택해 콘솔에 찍어 보세요.', '부모 요소에서 자식 요소를 다시 찾아 보세요.'],
          expectedOutcome: 'DOM 조작 전에 어떤 요소를 잡아야 하는지 정할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <h1 id="title">DOM 탐색</h1>
  <button class="action-button" type="button">확인</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const title = document.querySelector("#title");
const button = document.querySelector(".action-button");

console.log(title, button);`,
          ),
        },
      },
      {
        id: 'ref-js-dom-update-render',
        title: '텍스트, 속성, 클래스, 스타일, 요소 생성',
        durationMinutes: 16,
        summary: 'textContent, innerHTML, setAttribute, classList, createElement, append/remove를 한 흐름으로 정리합니다.',
        learningGoals: ['내용 변경과 구조 변경을 구분한다.', '동적 목록 생성 기본 패턴을 안다.'],
        scope: 'DOM을 읽는 것을 넘어 실제로 바꾸고 늘리고 지우는 기본 조작을 다룹니다.',
        practice: {
          instructions: ['버튼 클릭으로 클래스 토글과 텍스트 변경을 동시에 해 보세요.', 'li 요소 하나를 새로 만들어 목록에 추가해 보세요.'],
          expectedOutcome: 'DOM 업데이트 패턴을 목적별로 구분해 사용할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="add-item" type="button">항목 추가</button>
  <ul id="list">
    <li>기존 항목</li>
  </ul>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }
.is-active { color: #2563eb; font-weight: 700; }`,
            `const button = document.querySelector("#add-item");
const list = document.querySelector("#list");

button.addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "새 항목";
  item.classList.add("is-active");
  list.append(item);
});`,
          ),
        },
      },
      {
        id: 'ref-js-events',
        title: '이벤트와 이벤트 위임',
        durationMinutes: 16,
        summary: 'click, input, submit, bubbling, delegation, custom event까지 이벤트 흐름을 묶어 설명합니다.',
        learningGoals: ['이벤트 객체와 target을 이해한다.', '부모 하나로 여러 자식 이벤트를 처리한다.'],
        scope: '사용자 행동과 DOM 이벤트 전파 구조를 다룹니다.',
        practice: {
          instructions: ['목록 부모에 클릭 리스너를 하나만 두고 항목을 처리해 보세요.', 'preventDefault가 필요한 장면을 추가해 보세요.'],
          expectedOutcome: '이벤트 위임이 왜 동적 UI에 유리한지 설명할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <ul id="actions">
    <li><button data-action="html">HTML</button></li>
    <li><button data-action="css">CSS</button></li>
  </ul>
  <p id="result">아직 선택하지 않았습니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#actions").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  document.querySelector("#result").textContent = \`\${button.dataset.action} 선택\`;
});`,
          ),
        },
      },
      {
        id: 'ref-js-web-apis',
        title: 'timer, clipboard, geolocation, observers',
        durationMinutes: 16,
        summary: 'setTimeout/setInterval, clipboard, geolocation, IntersectionObserver 같은 브라우저 API를 실전 중심으로 정리합니다.',
        learningGoals: ['브라우저가 DOM과 fetch 말고도 다양한 기능을 제공한다는 점을 안다.', '권한과 정리(cleanup)의 중요성을 이해한다.'],
        scope: '작은 기능 확장에 자주 쓰이는 브라우저 전용 API를 다룹니다.',
        practice: {
          instructions: ['setTimeout 메시지를 바꿔 보세요.', '복사 버튼처럼 쓸 수 있는 UI를 하나 더 상상해 보고 메모해 보세요.'],
          expectedOutcome: '필요한 브라우저 API를 찾고 적용할 때 어떤 점을 주의해야 하는지 알 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="copy-button" type="button">문구 복사</button>
  <p id="status">대기 중</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#copy-button").addEventListener("click", async () => {
  document.querySelector("#status").textContent = "복사 시도 중";

  setTimeout(() => {
    document.querySelector("#status").textContent = "이 예제에서는 타이머만 확인합니다.";
  }, 500);
});`,
          ),
        },
      },
      {
        id: 'ref-js-app-architecture',
        title: '작은 앱 구조와 디버깅',
        durationMinutes: 18,
        summary: 'state -> render -> event 패턴과 파일 분리, naming, DevTools 디버깅 루틴을 묶어 설명합니다.',
        learningGoals: ['작은 앱 구조를 설명한다.', '디버깅과 리팩터링의 기본 루틴을 안다.'],
        scope: '프레임워크 없이도 작은 앱을 유지보수 가능한 형태로 정리하는 기준을 다룹니다.',
        practice: {
          instructions: ['현재 코드를 state, render, events 역할로 나눠 적어 보세요.', 'console.log 한 줄을 어디에 넣으면 가장 빨리 원인을 찾을지 생각해 보세요.'],
          expectedOutcome: '왜 어떤 코드가 읽기 쉽고 어떤 코드는 금방 엉키는지 설명할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>작은 앱 구조를 설명하는 레퍼런스입니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const state = { count: 0 };

function render() {
  console.log("현재 상태", state);
}

render();`,
          ),
        },
      },
    ],
  ),
  ...createReferenceGroup(
    {
      track: 'reference',
      domain: 'javascript',
      groupId: 'ref-js-deeper-practice',
      groupLabel: '내장 도구, 상태, 디버깅 심화',
    },
    [
      {
        id: 'ref-js-builtins-collections',
        title: 'Map, Set, Date, JSON과 문자열/배열 메서드',
        durationMinutes: 16,
        summary: '자주 쓰는 내장 객체와 컬렉션, 직렬화 도구를 한 레슨으로 묶어 설명합니다.',
        learningGoals: ['배열/객체 외의 기본 컬렉션을 안다.', 'JSON 직렬화와 날짜 처리의 기초를 이해한다.'],
        scope: '브라우저 앱에서 자주 만나는 내장 객체와 메서드 패턴을 다룹니다.',
        practice: {
          instructions: ['Set으로 중복을 제거해 보세요.', '객체를 JSON.stringify한 뒤 다시 parse해 보세요.'],
          expectedOutcome: '언어가 이미 제공하는 도구를 활용하는 감각을 익힙니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>내장 도구는 콘솔과 함께 보는 편이 좋습니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const tags = ["html", "css", "html"];
console.log(new Set(tags));
console.log(JSON.stringify({ topic: "javascript" }));`,
          ),
        },
      },
      {
        id: 'ref-js-class-prototype-errors',
        title: 'class, prototype, try/catch, Error',
        durationMinutes: 16,
        summary: '클래스 문법과 프로토타입 감각, 에러 던지기와 잡기를 별도 레슨으로 설명합니다.',
        learningGoals: ['class와 함수 기반 객체 생성의 관계를 안다.', '실패를 Error로 표현하는 흐름을 이해한다.'],
        scope: '조금 더 구조화된 객체 표현과 예외 처리 패턴을 다룹니다.',
        practice: {
          instructions: ['class 이름과 메서드를 하나 더 추가해 보세요.', '조건이 맞지 않을 때 Error를 throw해 보세요.'],
          expectedOutcome: '중급 문법을 읽고 수정하는 데 필요한 기본 감각을 갖습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>클래스와 에러 처리 예시</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `class Counter {
  constructor() {
    this.value = 0;
  }
}

try {
  throw new Error("예시 오류");
} catch (error) {
  console.error(error.message);
}`,
          ),
        },
      },
      {
        id: 'ref-js-forms-validation-state',
        title: '폼, 검증, 데이터 상태와 화면 상태',
        durationMinutes: 17,
        summary: '폼 입력 읽기, 유효성 검사, 데이터 상태와 UI 상태 분리를 상태 설계 관점에서 설명합니다.',
        learningGoals: ['폼 처리 흐름을 단계별로 정리한다.', 'data state와 UI state를 구분한다.'],
        scope: '메모 앱, 검색 폼, 설정 화면 같은 상태형 UI의 기본 패턴을 다룹니다.',
        practice: {
          instructions: ['빈 값과 정상 값을 구분하는 조건을 추가해 보세요.', '오류 상태 문구와 성공 상태 문구를 나눠 보세요.'],
          expectedOutcome: '입력 처리와 상태 설계를 하나의 흐름으로 설명할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <form id="signup-form">
    <label for="nickname">닉네임</label>
    <input id="nickname" />
    <button type="submit">저장</button>
  </form>
  <p id="message">아직 제출 전입니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const form = document.querySelector("#signup-form");
const input = document.querySelector("#nickname");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = input.value.trim() ? "저장 가능" : "닉네임을 입력해 주세요.";
});`,
          ),
        },
      },
      {
        id: 'ref-js-storage-history',
        title: 'sessionStorage, URLSearchParams, history, location',
        durationMinutes: 15,
        summary: '브라우저 저장소와 주소/이동 상태를 분리해 설명하고, 언제 무엇을 남길지 기준을 잡습니다.',
        learningGoals: ['세션 저장과 영구 저장의 차이를 안다.', '주소와 히스토리 상태의 역할을 구분한다.'],
        scope: 'storage와 URL/history 계열 API를 조금 더 세분화해 다룹니다.',
        practice: {
          instructions: ['sessionStorage에 값을 넣어 보세요.', 'URLSearchParams를 읽어 콘솔에 찍어 보세요.'],
          expectedOutcome: '상태를 어디에 남길지 도구별 기준을 세울 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="save-session" type="button">세션 저장</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `document.querySelector("#save-session").addEventListener("click", () => {
  sessionStorage.setItem("demo-session", "saved");
  console.log(new URLSearchParams("?tab=practice").get("tab"));
});`,
          ),
        },
      },
      {
        id: 'ref-js-custom-events-and-render-loop',
        title: 'custom event와 state -> render -> event 루프',
        durationMinutes: 16,
        summary: '커스텀 이벤트와 렌더 루프 패턴을 연결해 작은 앱 구조를 조금 더 세밀하게 설명합니다.',
        learningGoals: ['기본 이벤트 외에 커스텀 이벤트 감각을 잡는다.', '상태 변경과 렌더링 사이 순서를 설명한다.'],
        scope: '단일 이벤트 처리에서 한 단계 더 나아간 작은 앱 아키텍처 패턴을 다룹니다.',
        practice: {
          instructions: ['CustomEvent 이름을 바꾸고 detail 값을 수정해 보세요.', 'state가 바뀐 뒤 render가 호출되는 순서를 읽어 보세요.'],
          expectedOutcome: '상태와 이벤트가 연결된 구조를 좀 더 명확하게 이해합니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <button id="dispatch" type="button">커스텀 이벤트 보내기</button>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `const state = { count: 0 };

function render() {
  console.log("render", state.count);
}

document.addEventListener("counter:changed", (event) => {
  state.count = event.detail.count;
  render();
});

document.querySelector("#dispatch").addEventListener("click", () => {
  document.dispatchEvent(new CustomEvent("counter:changed", { detail: { count: state.count + 1 } }));
});`,
          ),
        },
      },
      {
        id: 'ref-js-debugging-quality',
        title: 'console, breakpoint, guard clause, 리팩터링 체크',
        durationMinutes: 15,
        summary: '디버깅과 품질 관점에서 자주 쓰는 guard clause, 명명, 콘솔 확인, 브레이크포인트 사고를 정리합니다.',
        learningGoals: ['문제 재현과 추적 순서를 안다.', '읽기 쉬운 코드 형태를 판단한다.'],
        scope: '기능이 동작한 뒤에도 코드를 더 안전하게 다루기 위한 디버깅/품질 패턴을 다룹니다.',
        practice: {
          instructions: ['guard clause를 하나 추가해 보세요.', '어디에 breakpoint를 두면 좋을지 코드 줄을 골라 보세요.'],
          expectedOutcome: '“왜 이 코드가 읽기 어렵거나 디버깅하기 힘든지”를 말할 수 있습니다.',
          starterCode: jsPractice(
            `<main class="demo-card">
  <p>디버깅은 추측이 아니라 확인의 순서입니다.</p>
</main>`,
            `body { margin: 0; padding: 24px; font-family: "Pretendard Variable", sans-serif; }`,
            `function printUser(user) {
  if (!user) {
    console.warn("user 없음");
    return;
  }

  console.log(user.name);
}

printUser(null);`,
          ),
        },
      },
    ],
  ),
]
