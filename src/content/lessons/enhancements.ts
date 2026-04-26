import type { ExplanationSection } from '../../entities/lesson/model/lesson'
import type { LessonSeed } from './builders'

type LessonEnhancement = {
  relatedLessonIds?: string[]
  explanationSections?: ExplanationSection[]
}

type RelatedBridgeRule = {
  keywords: string[]
  toReference: string[]
  toCourse: string[]
}

const lessonEnhancementsById: Record<string, LessonEnhancement> = {
  'course-web-loop': {
    relatedLessonIds: ['ref-html-document-skeleton', 'ref-js-runtime'],
    explanationSections: [
      stepsSection('가장 작은 학습 루프', [
        '코드 한 줄만 바꾸고 결과가 어떻게 달라질지 먼저 예상합니다.',
        '실행한 뒤 화면과 콘솔 중 무엇이 바뀌었는지 확인합니다.',
        '예상과 결과가 다르면 다시 한 줄만 바꾸며 원인을 좁힙니다.',
      ]),
    ],
  },
  'course-html-document': {
    relatedLessonIds: ['ref-html-document-skeleton', 'ref-html-head-assets'],
    explanationSections: [
      listSection('문서 뼈대에서 먼저 찾는 칸', 'bullet', [
        '`<!doctype html>`: 브라우저에 현대 HTML 문서라고 알려 줍니다.',
        '`<head>`: 탭 제목, 문자 인코딩, 뷰포트처럼 화면 밖 정보를 담습니다.',
        '`<body>`: 사용자가 실제로 읽고 클릭하는 본문이 들어갑니다.',
      ]),
    ],
  },
  'course-html-links-media-lists': {
    relatedLessonIds: ['ref-html-inline-basics', 'ref-html-images', 'ref-html-lists'],
  },
  'course-html-semantic-landmarks': {
    relatedLessonIds: ['ref-html-landmarks', 'ref-html-global-attributes'],
  },
  'course-html-table-basics': {
    relatedLessonIds: ['ref-html-tables', 'ref-html-table-groups'],
  },
  'course-html-form-labels': {
    relatedLessonIds: ['ref-html-forms', 'ref-html-select-and-datalist'],
  },
  'course-css-syntax-selectors': {
    relatedLessonIds: ['ref-css-syntax', 'ref-css-selectors'],
    explanationSections: [
      stepsSection('규칙 한 블록을 읽는 순서', [
        '맨 앞 선택자가 어떤 요소를 고르는지 읽습니다.',
        '중괄호 안에서 어떤 속성을 바꾸는지 찾습니다.',
        '값이 색인지, 간격인지, 글꼴인지 분류해 보면 더 빨리 익숙해집니다.',
      ]),
    ],
  },
  'course-css-color-typography': {
    relatedLessonIds: ['ref-css-color-background', 'ref-css-typography'],
  },
  'course-css-box-card': {
    relatedLessonIds: ['ref-css-box-model', 'ref-css-decoration-effects'],
  },
  'course-layout-position-zindex': {
    relatedLessonIds: ['ref-css-layout-core'],
  },
  'course-layout-flex': {
    relatedLessonIds: ['ref-css-flex-grid'],
  },
  'course-layout-grid-media': {
    relatedLessonIds: ['ref-css-flex-grid', 'ref-css-at-rules-quality'],
  },
  'course-js-values-variables': {
    relatedLessonIds: ['ref-js-values-flow'],
    explanationSections: [
      listSection('가장 자주 만나는 값 종류', 'bullet', [
        '문자열은 이름, 문구, 주소처럼 글자를 담습니다.',
        '숫자는 계산이나 개수 비교에 씁니다.',
        '불리언은 맞다/아니다처럼 조건 흐름을 나눌 때 씁니다.',
      ]),
    ],
  },
  'course-js-objects-functions': {
    relatedLessonIds: ['ref-js-functions-objects'],
  },
  'course-dom-select-and-update': {
    relatedLessonIds: ['ref-js-dom-selection', 'ref-js-dom-update-render'],
  },
  'course-dom-events': {
    relatedLessonIds: ['ref-js-events', 'ref-js-forms-validation-state'],
    explanationSections: [
      listSection('이벤트에서 늘 묻는 질문', 'check', [
        '누가 행동했나요?',
        '기본 동작을 막아야 하나요?',
        '이 행동 뒤에 화면에서 무엇이 달라져야 하나요?',
      ]),
    ],
  },
  'course-form-validation-state': {
    relatedLessonIds: ['ref-html-forms', 'ref-js-forms-validation-state'],
  },
  'course-storage-url-state': {
    relatedLessonIds: ['ref-js-browser-state'],
  },
  'course-async-promise-await': {
    relatedLessonIds: ['ref-js-async-promise'],
  },
  'course-fetch-json-basics': {
    relatedLessonIds: ['ref-js-fetch-json'],
  },
  'course-browser-api-small-tools': {
    relatedLessonIds: ['ref-js-web-apis'],
  },
  'course-accessibility-semantics-focus': {
    relatedLessonIds: ['ref-html-aria-and-data', 'ref-css-quality-patterns'],
    explanationSections: [
      listSection('초급자 접근성 기본 점검', 'check', [
        '제목 구조가 순서대로 읽히는가',
        '라벨과 입력칸이 연결되는가',
        '이미지 설명이 실제 의미를 전달하는가',
        '키보드 포커스가 눈에 보이는가',
      ]),
    ],
  },
  'course-refactoring-and-file-split': {
    relatedLessonIds: ['ref-js-modules', 'ref-js-app-architecture'],
  },
  'course-project-build-order': {
    relatedLessonIds: ['ref-js-app-architecture'],
  },
  'ref-html-document-skeleton': {
    relatedLessonIds: ['course-web-loop', 'course-html-document'],
    explanationSections: [
      listSection('head 안에서 가장 먼저 보는 항목', 'bullet', [
        '`charset`은 문자가 깨지지 않게 돕습니다.',
        '`viewport`는 모바일 화면 폭과 확대 기준을 정합니다.',
        '`title`은 탭 이름과 문서 식별에 바로 쓰입니다.',
      ]),
    ],
  },
  'ref-html-landmarks': {
    relatedLessonIds: ['course-html-semantic-landmarks', 'course-accessibility-semantics-focus'],
  },
  'ref-html-lists': {
    relatedLessonIds: ['course-html-links-media-lists', 'course-html-lists-and-figure'],
  },
  'ref-html-images': {
    relatedLessonIds: ['course-html-links-media-lists'],
  },
  'ref-html-tables': {
    relatedLessonIds: ['course-html-table-basics'],
  },
  'ref-html-forms': {
    relatedLessonIds: ['course-html-form-labels', 'course-form-validation-state'],
  },
  'ref-html-aria-and-data': {
    relatedLessonIds: ['course-accessibility-semantics-focus'],
  },
  'ref-css-syntax': {
    relatedLessonIds: ['course-css-syntax-selectors'],
  },
  'ref-css-selectors': {
    relatedLessonIds: ['course-css-syntax-selectors', 'course-css-class-and-descendant'],
    explanationSections: [
      listSection('선택자를 고르기 전에 떠올릴 질문', 'check', [
        '정말 하나의 요소만 고르면 되나요, 아니면 묶음을 고르면 되나요?',
        '문서 구조를 따라가야 하나요, 아니면 클래스 이름만으로 충분한가요?',
        '평소 상태가 아니라 hover, focus, checked 같은 상태를 고르는 건가요?',
      ]),
    ],
  },
  'ref-css-color-background': {
    relatedLessonIds: ['course-css-color-typography', 'course-css-background-and-contrast'],
  },
  'ref-css-typography': {
    relatedLessonIds: ['course-css-color-typography'],
  },
  'ref-css-box-model': {
    relatedLessonIds: ['course-css-box-card'],
  },
  'ref-css-layout-core': {
    relatedLessonIds: ['course-layout-position-zindex'],
  },
  'ref-css-flex-grid': {
    relatedLessonIds: ['course-layout-flex', 'course-layout-grid-media'],
  },
  'ref-css-quality-patterns': {
    relatedLessonIds: ['course-accessibility-semantics-focus'],
  },
  'ref-js-values-flow': {
    relatedLessonIds: ['course-js-values-variables', 'course-js-conditions-loops'],
  },
  'ref-js-functions-objects': {
    relatedLessonIds: ['course-js-objects-functions', 'course-js-return-and-reuse'],
  },
  'ref-js-async-promise': {
    relatedLessonIds: ['course-async-promise-await'],
  },
  'ref-js-fetch-json': {
    relatedLessonIds: ['course-fetch-json-basics', 'course-fetch-and-api-state'],
  },
  'ref-js-browser-state': {
    relatedLessonIds: ['course-storage-url-state', 'course-storage-json'],
  },
  'ref-js-dom-selection': {
    relatedLessonIds: ['course-dom-select-and-update', 'course-dom-query-multiple'],
    explanationSections: [
      stepsSection('DOM을 찾기 전에 먼저 볼 것', [
        'HTML 구조에서 고유한 id나 클래스가 있는지 확인합니다.',
        '같은 이름의 요소가 여러 개인지 먼저 세어 봅니다.',
        '선택한 결과를 콘솔에 찍어 실제로 원하는 요소가 잡혔는지 확인합니다.',
      ]),
    ],
  },
  'ref-js-dom-update-render': {
    relatedLessonIds: ['course-dom-attributes-and-style', 'course-dom-classes-and-render'],
  },
  'ref-js-events': {
    relatedLessonIds: ['course-dom-events', 'course-dom-event-delegation'],
  },
  'ref-js-web-apis': {
    relatedLessonIds: ['course-browser-api-small-tools'],
  },
  'ref-js-app-architecture': {
    relatedLessonIds: ['course-refactoring-and-file-split', 'course-project-build-order'],
  },
  'ref-js-forms-validation-state': {
    relatedLessonIds: ['course-form-validation-state', 'course-form-submit-feedback'],
  },
  'ref-js-modules': {
    relatedLessonIds: ['course-refactoring-and-file-split'],
  },
}

export function enhanceLessons(seeds: LessonSeed[]) {
  const lessonById = new Map(seeds.map((lesson) => [lesson.id, lesson]))

  return seeds.map((lesson) => {
    const enhancement = lessonEnhancementsById[lesson.id]
    const manualRelatedLessonIds = enhancement?.relatedLessonIds ?? lesson.relatedLessonIds
    const automaticRelatedLessonIds = getAutomaticRelatedLessonIds(lesson)
    const relatedLessonIds = unique([...manualRelatedLessonIds, ...automaticRelatedLessonIds])
      .filter((relatedLessonId) => lessonById.has(relatedLessonId) && lessonById.get(relatedLessonId)?.track !== lesson.track)
      .slice(0, 4)

    return {
      ...lesson,
      relatedLessonIds,
      explanationSections: injectExplanationSections(lesson.explanationSections, enhancement?.explanationSections ?? []),
    }
  })
}

const relatedBridgeRules: RelatedBridgeRule[] = [
  {
    keywords: ['웹 페이지', 'browser', 'script', 'runtime', 'event loop', '콘솔', '개발자 도구'],
    toReference: ['ref-js-runtime', 'ref-html-document-skeleton'],
    toCourse: ['course-web-loop', 'course-browser-tools-loop'],
  },
  {
    keywords: ['역할', 'html, css, javascript', '구조, 모양, 동작'],
    toReference: ['ref-html-document-skeleton', 'ref-css-syntax', 'ref-js-runtime'],
    toCourse: ['course-language-roles'],
  },
  {
    keywords: ['path', 'url', '경로', '주소', 'hash', 'location'],
    toReference: ['ref-html-inline-basics', 'ref-js-browser-state'],
    toCourse: ['course-file-paths-and-url', 'course-url-hash-state'],
  },
  {
    keywords: ['document', 'doctype', 'head', 'meta', 'title', '문서 뼈대', 'head 안'],
    toReference: ['ref-html-document-skeleton', 'ref-html-head-assets'],
    toCourse: ['course-html-document', 'course-html-head-meta'],
  },
  {
    keywords: ['heading', 'paragraph', 'text', '문단', '제목', '본문'],
    toReference: ['ref-html-block-content', 'ref-html-inline-semantics'],
    toCourse: ['course-html-text', 'course-html-lists-and-figure'],
  },
  {
    keywords: ['link', 'image', 'media', 'list', 'figure', 'img', 'href', 'src', 'alt', '링크', '이미지', '목록', '피겨'],
    toReference: ['ref-html-inline-basics', 'ref-html-images', 'ref-html-lists'],
    toCourse: ['course-html-links-media-lists', 'course-html-lists-and-figure'],
  },
  {
    keywords: ['semantic', 'landmark', 'header', 'main', 'footer', 'section', 'article', '시맨틱', '랜드마크', '구조 태그'],
    toReference: ['ref-html-landmarks', 'ref-html-global-attributes'],
    toCourse: ['course-html-semantic-landmarks', 'course-accessibility-semantics-focus'],
  },
  {
    keywords: ['table', 'caption', 'thead', 'tbody', '표', '행', '열'],
    toReference: ['ref-html-tables', 'ref-html-table-groups'],
    toCourse: ['course-html-table-basics', 'course-html-semantic-and-input'],
  },
  {
    keywords: ['form', 'input', 'label', 'select', 'textarea', 'fieldset', 'legend', '폼', '입력', '라벨', '검증'],
    toReference: ['ref-html-forms', 'ref-html-select-and-datalist', 'ref-js-forms-validation-state'],
    toCourse: ['course-html-form-labels', 'course-form-validation-state', 'course-form-submit-feedback'],
  },
  {
    keywords: ['aria', 'data-', 'global attribute', 'alt', 'focus', 'accessibility', '접근성', '포커스'],
    toReference: ['ref-html-aria-and-data', 'ref-css-quality-patterns'],
    toCourse: ['course-accessibility-semantics-focus', 'course-quality-check'],
  },
  {
    keywords: ['css 문법', 'syntax', '규칙', 'selector', 'class', 'id', 'descendant', '선택자', '클래스'],
    toReference: ['ref-css-syntax', 'ref-css-selectors'],
    toCourse: ['course-css-syntax-selectors', 'course-css-class-and-descendant'],
  },
  {
    keywords: ['color', 'background', 'contrast', 'font', 'typography', 'text', '색', '배경', '타이포그래피', '글꼴', '대비'],
    toReference: ['ref-css-color-background', 'ref-css-typography'],
    toCourse: ['course-css-color-typography', 'course-css-background-and-contrast'],
  },
  {
    keywords: ['box', 'card', 'padding', 'margin', 'border', 'radius', 'shadow', '박스', '카드', '여백'],
    toReference: ['ref-css-box-model', 'ref-css-decoration-effects'],
    toCourse: ['course-css-box-card', 'course-css-hover-and-button'],
  },
  {
    keywords: ['display', 'position', 'z-index', 'overflow', 'size', 'float', '흐름', '겹침'],
    toReference: ['ref-css-layout-core'],
    toCourse: ['course-layout-flow-size', 'course-layout-position-zindex'],
  },
  {
    keywords: ['flex', 'grid', 'responsive', 'media query', 'gap', 'alignment', '반응형', '정렬', '레이아웃'],
    toReference: ['ref-css-flex-grid', 'ref-css-at-rules-quality'],
    toCourse: ['course-layout-flex', 'course-layout-grid-media', 'course-layout-transition-responsive'],
  },
  {
    keywords: ['hover', 'transition', 'transform', 'animation', 'motion', 'effect', '움직임', '애니메이션'],
    toReference: ['ref-css-ui-motion', 'ref-css-motion-only'],
    toCourse: ['course-css-hover-and-button', 'course-layout-transition-responsive'],
  },
  {
    keywords: ['value', 'variable', 'type', 'operator', 'condition', 'loop', 'truthy', 'falsy', '값', '변수', '조건', '반복'],
    toReference: ['ref-js-values-flow'],
    toCourse: ['course-js-values-variables', 'course-js-types-and-operators', 'course-js-conditions-loops', 'course-js-truthy-and-branching'],
  },
  {
    keywords: ['function', 'object', 'array', 'return', 'scope', 'closure', 'reuse', '함수', '객체', '배열', '반환'],
    toReference: ['ref-js-functions-objects', 'ref-js-builtins-collections'],
    toCourse: ['course-js-objects-functions', 'course-js-return-and-reuse'],
  },
  {
    keywords: ['json', 'date', 'map', 'set', 'class', 'prototype', 'error', 'try', 'catch', '내장 객체', '프로토타입', '에러'],
    toReference: ['ref-js-builtins-class-errors', 'ref-js-class-prototype-errors', 'ref-js-builtins-collections'],
    toCourse: ['course-js-objects-functions', 'course-js-return-and-reuse'],
  },
  {
    keywords: ['dom', 'query', 'selector', 'select and update', '탐색', '선택', 'queryselector'],
    toReference: ['ref-js-dom-selection'],
    toCourse: ['course-dom-select-and-update', 'course-dom-query-multiple'],
  },
  {
    keywords: ['attribute', 'classlist', 'render', 'style', 'update', '속성', '클래스', '렌더'],
    toReference: ['ref-js-dom-update-render'],
    toCourse: ['course-dom-attributes-and-style', 'course-dom-classes-and-render'],
  },
  {
    keywords: ['event', 'click', 'input', 'submit', 'delegation', 'bubble', '이벤트', '클릭', '제출', '위임'],
    toReference: ['ref-js-events', 'ref-js-custom-events-and-render-loop'],
    toCourse: ['course-dom-events', 'course-dom-event-delegation'],
  },
  {
    keywords: ['state', 'validation', 'empty', 'success', 'error', 'feedback', '상태', '검증', '피드백'],
    toReference: ['ref-js-forms-validation-state', 'ref-js-debugging-quality'],
    toCourse: ['course-form-validation-state', 'course-form-submit-feedback', 'course-state-empty-success-error'],
  },
  {
    keywords: ['storage', 'history', 'location', 'localstorage', 'url', 'hash', '저장', '복원', '히스토리'],
    toReference: ['ref-js-browser-state', 'ref-js-storage-history'],
    toCourse: ['course-storage-url-state', 'course-storage-json', 'course-url-hash-state'],
  },
  {
    keywords: ['async', 'await', 'promise', 'loading', '비동기', '로딩'],
    toReference: ['ref-js-async-promise'],
    toCourse: ['course-async-promise-await', 'course-async-loading-and-error'],
  },
  {
    keywords: ['fetch', 'api', 'network', 'response', '요청', '응답', '네트워크'],
    toReference: ['ref-js-fetch-json'],
    toCourse: ['course-fetch-json-basics', 'course-fetch-and-api-state'],
  },
  {
    keywords: ['timer', 'clipboard', 'geolocation', 'observer', 'web api', '브라우저 api', '타이머', '복사'],
    toReference: ['ref-js-web-apis'],
    toCourse: ['course-browser-api-small-tools'],
  },
  {
    keywords: ['module', 'architecture', 'file split', 'refactor', 'project', 'qa', 'debug', 'quality', '모듈', '아키텍처', '리팩터링', '프로젝트', '디버깅', '품질'],
    toReference: ['ref-js-modules', 'ref-js-app-architecture', 'ref-js-debugging-quality'],
    toCourse: ['course-debugging-devtools', 'course-refactoring-and-file-split', 'course-project-build-order', 'course-final-project-checklist'],
  },
]

function injectExplanationSections(baseSections: ExplanationSection[], extraSections: ExplanationSection[]) {
  if (extraSections.length === 0) {
    return baseSections
  }

  const firstTipIndex = baseSections.findIndex((section) => section.type === 'tip')

  if (firstTipIndex === -1) {
    return [...baseSections, ...extraSections]
  }

  return [...baseSections.slice(0, firstTipIndex), ...extraSections, ...baseSections.slice(firstTipIndex)]
}

function listSection(title: string, variant: 'bullet' | 'check', items: string[]): ExplanationSection {
  return {
    type: 'list',
    title,
    variant,
    items,
  }
}

function stepsSection(title: string, items: string[]): ExplanationSection {
  return {
    type: 'steps',
    title,
    items,
  }
}

function getAutomaticRelatedLessonIds(lesson: LessonSeed) {
  const haystack = `${lesson.id} ${lesson.title} ${lesson.summary} ${lesson.group.label}`.toLowerCase()
  const bridgeCandidates = relatedBridgeRules.flatMap((rule) => {
    if (!rule.keywords.some((keyword) => haystack.includes(keyword.toLowerCase()))) {
      return []
    }

    return lesson.track === 'course' ? rule.toReference : rule.toCourse
  })

  if (bridgeCandidates.length > 0) {
    return unique(bridgeCandidates)
  }

  return getFallbackRelatedLessonIds(lesson)
}

function getFallbackRelatedLessonIds(lesson: LessonSeed) {
  if (lesson.track === 'course') {
    if (lesson.domain === 'html') {
      return ['ref-html-document-skeleton', 'ref-html-landmarks', 'ref-html-forms']
    }

    if (lesson.domain === 'css') {
      return ['ref-css-syntax', 'ref-css-box-model', 'ref-css-flex-grid']
    }

    if (lesson.group.id === 'course-stage-0') {
      return ['ref-html-document-skeleton', 'ref-css-syntax', 'ref-js-runtime']
    }

    if (lesson.group.id === 'course-stage-8') {
      return ['ref-html-aria-and-data', 'ref-css-quality-patterns', 'ref-js-debugging-quality']
    }

    if (lesson.group.id === 'course-stage-9') {
      return ['ref-js-app-architecture', 'ref-js-modules']
    }

    return ['ref-js-values-flow', 'ref-js-dom-selection', 'ref-js-async-promise']
  }

  if (lesson.domain === 'html') {
    return ['course-html-document', 'course-html-links-media-lists', 'course-html-semantic-landmarks']
  }

  if (lesson.domain === 'css') {
    return ['course-css-syntax-selectors', 'course-css-box-card', 'course-layout-grid-media']
  }

  return ['course-js-values-variables', 'course-dom-select-and-update', 'course-async-promise-await']
}

function unique(items: string[]) {
  return [...new Set(items)]
}
