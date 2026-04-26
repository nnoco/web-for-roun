import type { Lesson } from '../../entities/lesson/model/lesson'

export const htmlHeadingsAndParagraphsLesson: Lesson = {
  id: 'html-headings-and-paragraphs',
  order: 1,
  title: '제목과 문단 만들기',
  category: 'html',
  durationMinutes: 7,
  summary: 'h1, h2, p 태그로 화면에 읽을거리를 배치하는 가장 기본적인 방법을 익힙니다.',
  learningGoals: [
    '제목 태그와 문단 태그의 차이를 이해한다.',
    '문서를 읽기 쉬운 순서로 배치할 수 있다.',
    '텍스트를 직접 바꿔 보며 HTML 구조에 익숙해진다.',
  ],
  explanationSections: [
    {
      type: 'text',
      title: '왜 제목과 문단이 필요할까요?',
      body: '웹 페이지를 읽는 사람은 먼저 큰 제목을 보고, 그다음 자세한 설명을 읽습니다. 제목과 문단 태그를 나누면 화면이 정리되어 보이고, 읽기도 쉬워집니다.',
    },
    {
      type: 'code',
      title: '기본 예시',
      language: 'html',
      code: `<h1>오늘의 할 일</h1>
<p>아침에 산책을 하고, 오후에는 HTML을 공부합니다.</p>

<h2>공부할 내용</h2>
<p>제목 태그와 문단 태그를 구분해서 써 봅니다.</p>`,
      description: 'h1은 가장 큰 제목, h2는 그보다 작은 제목, p는 설명 문장에 자주 사용합니다.',
    },
    {
      type: 'tip',
      title: '자주 하는 실수',
      body: '화면을 크게 보이게 하려고 모든 문장을 h1으로 만들면 읽기 구조가 무너집니다. 큰 제목은 진짜 중요한 제목에만 써 주세요.',
    },
  ],
  practice: {
    instructions: [
      '메인 제목을 내가 소개하고 싶은 주제로 바꿔보세요.',
      '문단을 하나 더 추가해 보세요.',
      '작은 제목(h2)을 추가해서 내용 구역을 나눠보세요.',
    ],
    hints: [
      '태그 이름은 꺾쇠 안에 씁니다. 예: <h1>제목</h1>',
      '새 문단은 <p> ... </p>로 추가할 수 있습니다.',
      '작은 제목은 <h2>를 사용하면 됩니다.',
    ],
    expectedOutcome: '제목과 문단이 두세 덩어리로 나뉘어 읽기 쉬운 소개 페이지가 보이면 성공입니다.',
    starterCode: {
      html: `<h1>나를 소개합니다</h1>
<p>저는 웹을 처음 배우고 있어요.</p>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
  line-height: 1.6;
}`,
      javascript: `console.log("HTML 구조를 바꿔 보세요.")`,
    },
    solutionCode: {
      html: `<h1>나를 소개합니다</h1>
<p>저는 웹을 처음 배우고 있어요.</p>

<h2>좋아하는 것</h2>
<p>책 읽기와 산책을 좋아합니다.</p>`,
      css: `body {
  font-family: sans-serif;
  padding: 24px;
  line-height: 1.6;
}`,
      javascript: `console.log("문단을 잘 추가했어요.")`,
    },
  },
}
