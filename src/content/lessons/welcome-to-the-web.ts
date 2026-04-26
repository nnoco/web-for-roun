import type { Lesson } from '../../entities/lesson/model/lesson'

export const welcomeToTheWebLesson: Lesson = {
  id: 'welcome-to-the-web',
  order: 0,
  title: '웹 페이지가 무엇인지',
  category: 'getting-started',
  durationMinutes: 5,
  summary: 'HTML, CSS, JavaScript가 각각 어떤 역할을 하는지 아주 짧게 이해합니다.',
  learningGoals: [
    'HTML이 내용의 뼈대라는 점을 이해한다.',
    'CSS가 화면의 모양을 바꾼다는 점을 이해한다.',
    'JavaScript가 동작을 더한다는 점을 이해한다.',
  ],
  explanationSections: [
    {
      type: 'text',
      title: '무엇을 배우나요?',
      body: '웹 페이지는 보통 세 가지 역할로 나뉘어 생각하면 이해하기 쉽습니다. HTML은 내용을 놓고, CSS는 꾸미고, JavaScript는 움직이게 합니다.',
    },
    {
      type: 'code',
      title: '세 가지가 함께 있는 아주 작은 예시',
      language: 'html',
      code: `<h1 id="title">안녕하세요!</h1>
<button onclick="changeTitle()">눌러 보세요</button>`,
      description: 'HTML은 제목과 버튼처럼 화면에 보이는 요소를 만듭니다.',
    },
    {
      type: 'code',
      title: 'CSS 예시',
      language: 'css',
      code: `body {
  font-family: sans-serif;
}

#title {
  color: royalblue;
}`,
      description: 'CSS는 글자색과 글꼴처럼 보이는 모양을 바꿉니다.',
    },
    {
      type: 'code',
      title: 'JavaScript 예시',
      language: 'javascript',
      code: `function changeTitle() {
  document.getElementById("title").textContent = "버튼을 눌렀네요!"
}`,
      description: 'JavaScript는 클릭 같은 행동이 일어났을 때 화면을 바꿉니다.',
    },
    {
      type: 'tip',
      title: '기억하기',
      body: '처음에는 세 언어를 완벽히 구분하려 하지 않아도 괜찮습니다. 화면에 놓기, 꾸미기, 움직이기 정도로만 기억해도 충분합니다.',
    },
  ],
  practice: {
    instructions: [
      '제목 글자를 원하는 인사말로 바꿔보세요.',
      '버튼의 배경색을 바꿔보세요.',
      '버튼을 눌렀을 때 제목이 다른 문장으로 바뀌게 해보세요.',
    ],
    hints: [
      'HTML 안의 글자를 바꾸면 화면 문장이 바로 달라집니다.',
      'CSS의 background-color 속성으로 버튼 색을 바꿀 수 있습니다.',
      'JavaScript에서는 textContent로 글자를 바꿀 수 있습니다.',
    ],
    expectedOutcome: '제목, 버튼 색, 버튼 클릭 후 문장이 모두 바뀐 작은 웹 페이지가 보이면 성공입니다.',
    starterCode: {
      html: `<h1 id="title">나의 첫 웹 페이지</h1>
<p>아래 버튼을 눌러 보면 글자가 바뀝니다.</p>
<button onclick="changeTitle()">클릭</button>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
}

#title {
  color: #2563eb;
}

button {
  border: none;
  border-radius: 10px;
  background-color: #16a34a;
  color: white;
  padding: 12px 16px;
  cursor: pointer;
}`,
      javascript: `function changeTitle() {
  document.getElementById("title").textContent = "버튼이 잘 동작하고 있어요!"
}`,
    },
    solutionCode: {
      html: `<h1 id="title">안녕하세요, 웹!</h1>
<p>아래 버튼을 눌러 보면 글자가 바뀝니다.</p>
<button onclick="changeTitle()">클릭</button>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
}

#title {
  color: #7c3aed;
}

button {
  border: none;
  border-radius: 10px;
  background-color: #f97316;
  color: white;
  padding: 12px 16px;
  cursor: pointer;
}`,
      javascript: `function changeTitle() {
  document.getElementById("title").textContent = "내가 직접 코드를 바꿨어요!"
}`,
    },
  },
}
