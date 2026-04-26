import type { Lesson } from '../../entities/lesson/model/lesson'

export const cssColorsLesson: Lesson = {
  id: 'css-colors',
  order: 2,
  title: '글자색과 배경색 바꾸기',
  category: 'css',
  durationMinutes: 8,
  summary: 'CSS의 color와 background-color를 이용해 화면 분위기를 직접 바꿔 봅니다.',
  learningGoals: [
    'color와 background-color의 차이를 이해한다.',
    '한 요소의 글자색과 배경색을 각각 바꿀 수 있다.',
    '색을 바꾸면 화면 느낌이 어떻게 달라지는지 확인한다.',
  ],
  explanationSections: [
    {
      type: 'text',
      title: '무엇이 달라지나요?',
      body: '같은 문장이라도 색을 바꾸면 강조되는 느낌이 달라집니다. CSS는 화면의 분위기를 만드는 가장 쉬운 도구 중 하나입니다.',
    },
    {
      type: 'code',
      title: '색을 바꾸는 예시',
      language: 'css',
      code: `body {
  background-color: #fef3c7;
}

.message {
  color: #1d4ed8;
  background-color: #dbeafe;
}`,
      description: 'body는 페이지 전체, .message는 class가 message인 요소에 적용됩니다.',
    },
    {
      type: 'tip',
      title: '자주 하는 실수',
      body: 'background-color를 바꿨는데 글자가 안 보이면 글자색(color)도 함께 조절해 주세요. 배경과 글자 대비가 중요합니다.',
    },
  ],
  practice: {
    instructions: [
      '배경색을 원하는 색으로 바꿔보세요.',
      '카드의 글자색을 바꿔보세요.',
      '버튼 배경색도 함께 바꿔보세요.',
    ],
    hints: [
      '전체 배경색은 body에, 카드 색은 .card에 적용해 보세요.',
      '글자색은 color 속성입니다.',
      '원하는 색 이름이나 hex 색상값을 써도 됩니다.',
    ],
    expectedOutcome: '배경, 카드, 버튼 색이 모두 바뀌고 글자가 잘 읽히면 성공입니다.',
    starterCode: {
      html: `<div class="card">
  <h1>색을 바꿔 봅시다</h1>
  <p>CSS를 바꾸면 화면 분위기가 달라집니다.</p>
  <button>색 바꾸는 중</button>
</div>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
  background-color: #f4f7fb;
}

.card {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
}

button {
  border: none;
  border-radius: 10px;
  padding: 12px 16px;
  background-color: #2563eb;
  color: white;
}`,
      javascript: `console.log("CSS 색을 바꿔 보세요.")`,
    },
    solutionCode: {
      html: `<div class="card">
  <h1>색을 바꿔 봅시다</h1>
  <p>CSS를 바꾸면 화면 분위기가 달라집니다.</p>
  <button>색 바꾸는 중</button>
</div>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
  background-color: #ecfeff;
}

.card {
  background-color: #cffafe;
  border-radius: 16px;
  padding: 24px;
  color: #155e75;
}

button {
  border: none;
  border-radius: 10px;
  padding: 12px 16px;
  background-color: #0f766e;
  color: white;
}`,
      javascript: `console.log("색을 잘 바꿨어요.")`,
    },
  },
}
