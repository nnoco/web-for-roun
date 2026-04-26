# Curriculum Briefs

## 문서 목적

이 문서는 실제 레슨 본문을 쓰기 전에 필요한 결정을 미리 끝내기 위한 브리프 모음이다.  
본문 작성자는 이 문서를 보고 `무엇을`, `어떤 순서로`, `어떤 예시와 실습으로` 풀어야 하는지 바로 판단할 수 있어야 한다.

이 문서에서 쓰는 두 가지 브리프 타입은 다음과 같다.

- `CourseLessonBrief`: 차례대로 따라가는 입문 코스 레슨용
- `ReferenceEntryBrief`: 사전형 레퍼런스 엔트리용

## 공통 규칙

- 모든 문구는 한국어로 쓴다.
- 초급자 기준에서 결과가 먼저 보이게 설계한다.
- 코스 레슨은 한 번에 한 개념만 강조한다.
- 레퍼런스 엔트리는 `무엇인지 -> 어디에 쓰는지 -> 예시 -> 주의점` 흐름을 유지한다.
- HTML 레퍼런스는 단일 태그 또는 서로 떼기 어려운 태그 묶음 단위로 잡는다.
- CSS 레퍼런스는 속성 하나하나보다 `선택자`, `개념`, `속성군`, `패턴` 중심으로 묶는다.
- JavaScript 레퍼런스는 `언어`, `DOM`, `비동기`, `브라우저 API`, `작은 앱 구조` 단위로 묶는다.

## 브리프 필드 정의

### CourseLessonBrief

- `id`
- `track`
- `domain`
- `groupId`
- `estimatedMinutes`
- `stage`
- `module`
- `title`
- `promise`
- `whyItMatters`
- `prerequisites`
- `concepts`
- `exampleDirection`
- `practiceTask`
- `successCriteria`
- `commonMistakes`
- `nextBridge`

### ReferenceEntryBrief

- `id`
- `track`
- `domain`
- `groupId`
- `estimatedMinutes`
- `category`
- `title`
- `scope`
- `syntaxSurface`
- `coreMeaning`
- `whenToUse`
- `whenNotToUse`
- `requiredContext`
- `exampleDirection`
- `pitfalls`
- `relatedCourseLessons`
- `relatedEntries`

---

## Part A. Course Lesson Briefs

## Stage 0. 웹과 브라우저에 익숙해지기

### `course-s0-l1` 웹 페이지와 웹사이트

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage0-web-basics` / `5`
- `stage/module/title`: `Stage 0` / `웹의 최소 개념`
- `promise`: 웹 페이지와 웹사이트를 헷갈리지 않고 구분한다.
- `whyItMatters`: 뒤에서 배우는 HTML 파일이 실제로 어디에 놓이는지 감이 생긴다.
- `prerequisites`: 없음
- `concepts`: 웹 페이지, 웹사이트, 브라우저
- `exampleDirection`: 단일 소개 페이지와 여러 페이지로 연결된 사이트를 나란히 보여준다.
- `practiceTask`: 제목 한 줄을 바꾸고 새로고침해 화면 변화 확인
- `successCriteria`: 파일 수정이 화면 변화로 이어지는 흐름을 말로 설명할 수 있다.
- `commonMistakes`: 웹사이트 전체를 하나의 파일로 상상함
- `nextBridge`: 다음 레슨에서 HTML, CSS, JavaScript가 각자 맡는 일을 분리한다.

### `course-s0-l2` HTML, CSS, JavaScript는 역할이 다르다

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage0-web-basics` / `5`
- `stage/module/title`: `Stage 0` / `웹의 최소 개념`
- `promise`: 세 언어가 각각 구조, 모양, 동작을 맡는다는 기본 구도를 잡는다.
- `whyItMatters`: 초반부터 역할을 섞어 생각하면 뒤 레슨이 모두 어려워진다.
- `prerequisites`: `course-s0-l1`
- `concepts`: 구조, 표현, 동작
- `exampleDirection`: 같은 버튼을 HTML만 있을 때, CSS를 더했을 때, JS를 더했을 때로 비교
- `practiceTask`: 세 코드 영역 중 어느 영역이 어떤 변화를 만드는지 맞혀보기
- `successCriteria`: 텍스트/색/클릭 반응이 각각 어느 언어 때문인지 구분한다.
- `commonMistakes`: HTML 안에서 색을 바꾸려 하거나 JS가 문서 구조라고 생각함
- `nextBridge`: 다음 레슨에서 파일, 경로, URL이 어떻게 연결되는지 본다.

### `course-s0-l3` 파일, 경로, URL, 새로고침

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage0-web-basics` / `7`
- `stage/module/title`: `Stage 0` / `웹의 최소 개념`
- `promise`: 파일 저장, 상대 경로, 새로고침의 관계를 이해한다.
- `whyItMatters`: 이미지, CSS 파일, JS 파일을 연결할 때 가장 먼저 부딪히는 문제다.
- `prerequisites`: `course-s0-l2`
- `concepts`: 파일, 폴더, 상대 경로, URL
- `exampleDirection`: 잘 되는 이미지 경로와 깨지는 이미지 경로를 비교한다.
- `practiceTask`: 이미지 경로 문자열을 바꿔 성공/실패를 직접 확인
- `successCriteria`: 왜 어떤 경로는 보이고 어떤 경로는 안 보이는지 설명할 수 있다.
- `commonMistakes`: 저장하지 않고 새로고침만 함, `/`와 `./` 차이를 모름
- `nextBridge`: 다음 레슨에서 개발자 도구와 실습 탭을 다루는 루틴을 익힌다.

### `course-s0-l4` 개발자 도구와 실습 루프

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage0-web-basics` / `8`
- `stage/module/title`: `Stage 0` / `웹의 최소 개념`
- `promise`: 화면, 요소, 콘솔을 번갈아 보며 학습하는 기본 루틴을 익힌다.
- `whyItMatters`: 초급자에게 가장 큰 장애물은 문법보다 어디를 봐야 하는지 모르는 것이다.
- `prerequisites`: `course-s0-l3`
- `concepts`: Elements, Console, 저장-실행 루프
- `exampleDirection`: 텍스트 수정, 요소 검사, 콘솔 출력 세 장면을 이어 보여준다.
- `practiceTask`: 설명 탭 코드를 실습 탭으로 옮겨 결과와 콘솔을 함께 확인
- `successCriteria`: 화면이 이상할 때 Console과 Elements를 순서대로 볼 수 있다.
- `commonMistakes`: 오류를 봐도 무시하고 코드만 계속 고침
- `nextBridge`: Stage 1에서 실제 HTML 문서 뼈대를 처음부터 읽는다.

## Stage 1. HTML 기초와 문서 구조

### `course-s1-l1` HTML 문서의 최소 뼈대

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-document-structure` / `7`
- `stage/module/title`: `Stage 1` / `문서의 뼈대`
- `promise`: 빈 HTML 파일에서 시작해 브라우저가 이해하는 최소 문서를 만든다.
- `whyItMatters`: 모든 HTML 페이지의 출발점이다.
- `prerequisites`: `course-s0-l4`
- `concepts`: `<!doctype html>`, `<html>`, `<head>`, `<body>`
- `exampleDirection`: 최소 문서와 잘못된 문서를 나란히 비교
- `practiceTask`: 빈 시작 코드에 문서 뼈대를 채워 제목과 문단 표시
- `successCriteria`: 문서 뼈대를 외워서 쓰지 않아도 역할을 보고 다시 만들 수 있다.
- `commonMistakes`: `<body>` 밖에 콘텐츠 작성, doctype 생략
- `nextBridge`: 다음 레슨에서 화면에 안 보이는 `<head>`의 역할을 다룬다.

### `course-s1-l2` `<head>` 안에서 하는 일

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-document-structure` / `7`
- `stage/module/title`: `Stage 1` / `문서의 뼈대`
- `promise`: 탭 제목, 문자 인코딩, 뷰포트, 외부 자원 연결이 어디서 일어나는지 안다.
- `whyItMatters`: 초급자가 `head`를 그냥 지나치면 문서의 절반을 놓친다.
- `prerequisites`: `course-s1-l1`
- `concepts`: `<title>`, `<meta>`, `<link>`, `<style>`, `<script>`
- `exampleDirection`: 탭 제목이 바뀌고 모바일 폭이 달라지는 장면을 보여준다.
- `practiceTask`: 제목을 바꾸고 내부 스타일 한 줄 추가
- `successCriteria`: 화면에 안 보여도 문서에 중요한 정보가 `head`에 있다는 점을 안다.
- `commonMistakes`: 눈에 보이는 본문을 `head`에 넣음
- `nextBridge`: 이제 실제 본문에서 제목과 문단을 만든다.

### `course-s1-l3` 제목과 문단으로 읽히는 글 만들기

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-text-content` / `6`
- `stage/module/title`: `Stage 1` / `읽히는 본문 만들기`
- `promise`: 제목과 문단만으로도 정보가 정리된 페이지를 만든다.
- `whyItMatters`: 좋은 HTML의 시작은 멋진 스타일보다 읽기 쉬운 구조다.
- `prerequisites`: `course-s1-l2`
- `concepts`: `<h1>`~`<h3>`, `<p>`, `<br>`, `<hr>`
- `exampleDirection`: 줄만 바꾼 글과 제목 구조가 있는 글 비교
- `practiceTask`: 자기소개 초안을 제목, 소제목, 문단으로 나누기
- `successCriteria`: 제목 단계와 문단의 역할을 구분해서 쓴다.
- `commonMistakes`: 큰 글자를 만들기 위해 아무 제목 태그나 고름
- `nextBridge`: 다음 레슨에서 문서를 다른 페이지와 연결하고 이미지를 넣는다.

### `course-s1-l4` 링크와 이미지

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-common-content` / `7`
- `stage/module/title`: `Stage 1` / `자주 쓰는 콘텐츠 블록`
- `promise`: 클릭 가능한 링크와 설명이 있는 이미지를 넣는다.
- `whyItMatters`: 거의 모든 실제 페이지가 링크와 이미지를 쓴다.
- `prerequisites`: `course-s1-l3`
- `concepts`: `<a>`, `<img>`, `href`, `src`, `alt`
- `exampleDirection`: 프로필 링크와 프로필 사진이 있는 카드
- `practiceTask`: 자기소개 페이지에 외부 링크와 이미지 추가
- `successCriteria`: 링크가 작동하고 이미지가 보이며 `alt`를 함께 작성한다.
- `commonMistakes`: 이미지 설명을 파일명으로 대체함
- `nextBridge`: 다음 레슨에서 목록과 figure, 인용 요소를 추가한다.

### `course-s1-l5` 목록, figure, 인용

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-common-content` / `8`
- `stage/module/title`: `Stage 1` / `자주 쓰는 콘텐츠 블록`
- `promise`: 취미, 단계, 용어를 목록으로 정리하고 이미지 설명과 인용문도 넣는다.
- `whyItMatters`: 단순 문단만으로는 표현하기 어려운 정보를 구조화하는 첫 단계다.
- `prerequisites`: `course-s1-l4`
- `concepts`: `<ul>`, `<ol>`, `<li>`, `<figure>`, `<figcaption>`, `<blockquote>`
- `exampleDirection`: 즐겨 쓰는 도구 목록과 한 문장 인용이 들어간 소개 섹션
- `practiceTask`: 취미 목록과 좋아하는 문장 인용을 추가
- `successCriteria`: 항목 나열과 강조된 인용이 문단과 구분돼 보인다.
- `commonMistakes`: 줄바꿈만으로 목록을 흉내 냄
- `nextBridge`: 다음 레슨에서 페이지 전체를 의미 있는 구획으로 나눈다.

### `course-s1-l6` 시맨틱 구조로 페이지 나누기

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-semantic-structure` / `8`
- `stage/module/title`: `Stage 1` / `시맨틱 구조 입문`
- `promise`: 헤더, 본문, 푸터와 구획 태그를 사용해 페이지 골격을 의미 있게 잡는다.
- `whyItMatters`: 초급 단계부터 의미를 가진 구조를 쓰면 접근성과 유지보수가 쉬워진다.
- `prerequisites`: `course-s1-l5`
- `concepts`: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<aside>`
- `exampleDirection`: 모두 `div`로 만든 구조와 시맨틱 구조를 비교
- `practiceTask`: 자기소개 페이지를 헤더/메인/푸터로 재구성
- `successCriteria`: 같은 모양이라도 왜 시맨틱 구조가 더 좋은지 말할 수 있다.
- `commonMistakes`: 모양이 비슷하다고 아무 곳에나 `<section>` 사용
- `nextBridge`: 다음 레슨에서 표와 폼을 처음 만나 본다.

### `course-s1-l7` 표를 읽고 기본 표 만들기

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-data-input-preview` / `8`
- `stage/module/title`: `Stage 1` / `데이터와 입력의 입구`
- `promise`: 행과 열의 의미를 알고 간단한 표를 만든다.
- `whyItMatters`: 표는 레이아웃용이 아니라 데이터용이라는 감각을 초반에 잡아야 한다.
- `prerequisites`: `course-s1-l6`
- `concepts`: `<table>`, `<caption>`, `<tr>`, `<th>`, `<td>`
- `exampleDirection`: 기술 스택 표, 시간표, 가격표 예시 비교
- `practiceTask`: 자기소개 페이지에 관심 분야 표 추가
- `successCriteria`: 제목 셀과 데이터 셀을 구분해 표를 만든다.
- `commonMistakes`: 단순 2단 배치를 표로 만들려 함
- `nextBridge`: 다음 레슨에서 입력 필드와 버튼이 들어간 폼을 맛본다.

### `course-s1-l8` 폼의 첫걸음

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage1-data-input-preview` / `8`
- `stage/module/title`: `Stage 1` / `데이터와 입력의 입구`
- `promise`: 이름 입력과 전송 버튼이 있는 가장 작은 폼을 만든다.
- `whyItMatters`: 사용자 입력을 받는 순간부터 웹 페이지는 문서를 넘어 앱이 되기 시작한다.
- `prerequisites`: `course-s1-l7`
- `concepts`: `<form>`, `<label>`, `<input>`, `<button>`
- `exampleDirection`: 연락받기 폼, 댓글 입력 폼, 검색 폼의 공통 구조
- `practiceTask`: 이름과 이메일 입력칸을 추가하고 라벨 연결
- `successCriteria`: 라벨을 클릭해도 입력칸에 포커스가 간다.
- `commonMistakes`: placeholder만 넣고 label을 생략함
- `nextBridge`: Stage 2에서 HTML에 CSS를 붙여 보기 시작한다.

## Stage 2. CSS 기초와 시각 스타일

### `course-s2-l1` CSS 규칙은 어떻게 생겼을까

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-css-basics` / `6`
- `stage/module/title`: `Stage 2` / `CSS를 붙이는 방법`
- `promise`: 선택자와 선언 블록으로 구성된 CSS 규칙을 읽는다.
- `whyItMatters`: 문법 구조를 모르면 어떤 속성도 안정적으로 추가할 수 없다.
- `prerequisites`: `course-s1-l8`
- `concepts`: selector, property, value
- `exampleDirection`: 한 문단의 색과 크기를 바꾸는 가장 작은 규칙
- `practiceTask`: 문단 색과 배경색 한 줄씩 추가
- `successCriteria`: 중괄호 안과 밖이 각각 무슨 역할인지 설명할 수 있다.
- `commonMistakes`: 세미콜론과 중괄호 위치를 자주 틀림
- `nextBridge`: 다음 레슨에서 가장 기본이 되는 선택자를 배운다.

### `course-s2-l2` 태그, 클래스, ID로 고르기

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-css-basics` / `7`
- `stage/module/title`: `Stage 2` / `CSS를 붙이는 방법`
- `promise`: 어떤 요소에 스타일을 적용할지 정확히 고른다.
- `whyItMatters`: CSS는 결국 무엇을 선택할지를 이해해야 읽힌다.
- `prerequisites`: `course-s2-l1`
- `concepts`: type selector, class selector, id selector
- `exampleDirection`: 모든 문단, 특정 카드, 딱 하나의 버튼을 각각 선택
- `practiceTask`: 자기소개 페이지 일부만 강조하는 클래스 추가
- `successCriteria`: 같은 스타일을 여러 곳에 줄 때 class를 선택한다.
- `commonMistakes`: 재사용할 요소에 ID를 남발함
- `nextBridge`: 다음 레슨에서 상태와 조합 선택자를 더한다.

### `course-s2-l3` 클래스 조합과 상태 선택자

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-css-basics` / `8`
- `stage/module/title`: `Stage 2` / `선택자 읽기 훈련`
- `promise`: 특정 구역 안의 요소, hover 상태 요소를 골라 스타일링한다.
- `whyItMatters`: 실제 UI는 대부분 상태와 맥락에 따라 모양이 바뀐다.
- `prerequisites`: `course-s2-l2`
- `concepts`: 후손 선택자, 묶음 선택자, `:hover`
- `exampleDirection`: 카드 안 링크만 색 바꾸기, 버튼 hover 만들기
- `practiceTask`: 버튼 hover와 카드 내부 텍스트만 다른 색 적용
- `successCriteria`: CSS 한 줄이 어떤 요소에 걸리는지 추적할 수 있다.
- `commonMistakes`: 공백 하나의 의미를 모른 채 복사함
- `nextBridge`: 다음 레슨에서 색과 배경으로 시각 분위기를 만든다.

### `course-s2-l4` 색과 배경

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-colors` / `7`
- `stage/module/title`: `Stage 2` / `색과 텍스트`
- `promise`: 글자색, 배경색, 배경 이미지의 가장 기본적인 조합을 만든다.
- `whyItMatters`: 초급자에게 가장 즉각적인 성공 경험을 주는 영역이다.
- `prerequisites`: `course-s2-l3`
- `concepts`: `color`, `background-color`, `background-image`
- `exampleDirection`: 평범한 소개 섹션을 배경색과 강조색으로 바꾸기
- `practiceTask`: 테마 색 2개를 정해 카드에 적용
- `successCriteria`: 텍스트가 읽히는 대비를 유지한 채 색을 바꾼다.
- `commonMistakes`: 예쁜 색만 보고 대비를 무시함
- `nextBridge`: 다음 레슨에서 글꼴과 문단 스타일을 다룬다.

### `course-s2-l5` 글꼴과 텍스트 정리

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-typography` / `8`
- `stage/module/title`: `Stage 2` / `색과 텍스트`
- `promise`: 글꼴, 크기, 줄간격, 정렬을 조절해 읽기 쉬운 텍스트를 만든다.
- `whyItMatters`: 웹에서 좋은 인상은 복잡한 효과보다 읽기 쉬운 타이포그래피에서 나온다.
- `prerequisites`: `course-s2-l4`
- `concepts`: `font-family`, `font-size`, `font-weight`, `line-height`, `text-align`
- `exampleDirection`: 읽기 어려운 긴 문단과 읽기 쉬운 문단 비교
- `practiceTask`: 소개 문단과 소제목에 서로 다른 타이포그래피 적용
- `successCriteria`: 제목과 본문이 역할에 맞는 크기와 간격을 가진다.
- `commonMistakes`: 모든 텍스트를 크게만 키움
- `nextBridge`: 다음 레슨에서 박스 모델로 여백과 테두리를 다룬다.

### `course-s2-l6` 박스 모델과 여백

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-box-model` / `8`
- `stage/module/title`: `Stage 2` / `박스 모델`
- `promise`: 요소가 차지하는 공간을 눈으로 이해한다.
- `whyItMatters`: 레이아웃 문제의 절반은 여백과 크기에서 나온다.
- `prerequisites`: `course-s2-l5`
- `concepts`: `margin`, `padding`, `border`, `width`, `box-sizing`
- `exampleDirection`: 같은 카드가 padding 유무에 따라 어떻게 달라지는지 비교
- `practiceTask`: 프로필 카드 안쪽 여백과 바깥 여백 조정
- `successCriteria`: 안쪽 여백과 바깥 여백을 의도대로 구분해 사용한다.
- `commonMistakes`: margin과 padding을 뒤섞음
- `nextBridge`: 다음 레슨에서 테두리, 그림자, 둥근 모서리로 마무리한다.

### `course-s2-l7` 카드처럼 보이게 만들기

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage2-decoration` / `7`
- `stage/module/title`: `Stage 2` / `블록의 표정 만들기`
- `promise`: 단순한 박스를 버튼과 카드처럼 보이게 만든다.
- `whyItMatters`: 초급자에게 “내가 UI를 만들었다”는 감각을 준다.
- `prerequisites`: `course-s2-l6`
- `concepts`: `border-radius`, `box-shadow`, `cursor`, `transition` 입문
- `exampleDirection`: 평평한 링크 박스를 클릭 가능한 버튼처럼 바꾸기
- `practiceTask`: 카드와 CTA 버튼 스타일 완성
- `successCriteria`: 카드와 버튼이 시각적으로 구분되고 hover 변화가 있다.
- `commonMistakes`: 그림자와 효과를 과하게 사용함
- `nextBridge`: Stage 3에서 요소를 원하는 위치에 배치하는 법을 배운다.

## Stage 3. CSS 레이아웃과 반응형

### `course-s3-l1` 일반 흐름과 `display`

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage3-layout` / `8`
- `stage/module/title`: `Stage 3` / `흐름과 display`
- `promise`: 요소가 기본적으로 세로로 쌓이는 이유를 이해한다.
- `whyItMatters`: Flexbox와 Grid도 결국 기본 흐름 위에서 작동한다.
- `prerequisites`: `course-s2-l7`
- `concepts`: block, inline, `display`
- `exampleDirection`: 같은 요소를 block과 inline으로 바꿔 배치 비교
- `practiceTask`: 링크 목록을 버튼 줄처럼 보이게 바꾸기
- `successCriteria`: 왜 줄이 바뀌는지, 왜 한 줄에 붙는지 설명할 수 있다.
- `commonMistakes`: `display`를 모른 채 margin만 조절함
- `nextBridge`: 다음 레슨에서 크기와 넘침을 다룬다.

### `course-s3-l2` 크기, 넘침, 반응형 단위

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage3-layout` / `8`
- `stage/module/title`: `Stage 3` / `크기와 넘침`
- `promise`: 박스가 너무 크거나 작을 때 어떤 속성을 봐야 하는지 안다.
- `whyItMatters`: 반응형 레이아웃의 기초는 고정 폭을 줄이고 유연한 단위를 쓰는 데 있다.
- `prerequisites`: `course-s3-l1`
- `concepts`: `width`, `max-width`, `overflow`, `%`, `rem`, `vw`
- `exampleDirection`: 모바일에서 넘치는 카드와 안정적인 카드 비교
- `practiceTask`: 카드 폭을 고정값에서 유연한 값으로 변경
- `successCriteria`: 화면 폭이 바뀌어도 콘텐츠가 크게 깨지지 않는다.
- `commonMistakes`: 모든 폭을 px로만 지정함
- `nextBridge`: 다음 레슨에서 요소를 흐름 밖으로 옮기는 위치 속성을 본다.

### `course-s3-l3` `position`과 겹침

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage3-layout` / `8`
- `stage/module/title`: `Stage 3` / `위치와 겹침`
- `promise`: 배지, 고정 버튼, 카드 모서리 라벨처럼 흐름 밖 요소를 배치한다.
- `whyItMatters`: position을 모르면 작은 UI 디테일을 구현하기 어렵다.
- `prerequisites`: `course-s3-l2`
- `concepts`: `position`, `top/right/bottom/left`, `z-index`
- `exampleDirection`: 카드 우상단 배지와 고정된 도움말 버튼
- `practiceTask`: 카드 한쪽에 “New” 배지 배치
- `successCriteria`: 기준 요소와 절대 위치 요소의 관계를 설명할 수 있다.
- `commonMistakes`: `absolute`만 주고 기준 부모를 설정하지 않음
- `nextBridge`: 다음 레슨에서 한 줄 배치를 쉽게 만드는 Flexbox를 배운다.

### `course-s3-l4` Flexbox로 줄 맞추기

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage3-flex` / `9`
- `stage/module/title`: `Stage 3` / `Flexbox`
- `promise`: 메뉴, 버튼 그룹, 카드 행을 쉽게 정렬한다.
- `whyItMatters`: 초급자가 가장 빨리 실전 감각을 얻는 레이아웃 도구다.
- `prerequisites`: `course-s3-l3`
- `concepts`: `display: flex`, `justify-content`, `align-items`, `gap`
- `exampleDirection`: 버튼 두 개를 예쁘게 정렬한 CTA 영역
- `practiceTask`: 소개 카드 여러 개를 가로 정렬
- `successCriteria`: 주축과 교차축을 기준으로 정렬을 설명할 수 있다.
- `commonMistakes`: `justify-content`와 `align-items` 축을 헷갈림
- `nextBridge`: 다음 레슨에서 2차원 배치 도구인 Grid를 본다.

### `course-s3-l5` Grid와 미디어 쿼리

- `track/domain/groupId/estimatedMinutes`: `course` / `css` / `stage3-grid-responsive` / `10`
- `stage/module/title`: `Stage 3` / `Grid와 반응형`
- `promise`: 카드 목록과 2단 레이아웃을 만들고 화면 폭에 따라 모양을 바꾼다.
- `whyItMatters`: 실제 페이지 대부분은 열과 영역 배치를 필요로 한다.
- `prerequisites`: `course-s3-l4`
- `concepts`: `display: grid`, `grid-template-columns`, `fr`, `@media`
- `exampleDirection`: 모바일 1열, 데스크톱 3열 카드 목록
- `practiceTask`: 랜딩 페이지 기능 카드 영역을 Grid로 구성
- `successCriteria`: 화면 폭이 달라질 때 열 수가 자연스럽게 바뀐다.
- `commonMistakes`: Flex와 Grid를 목적 없이 섞음
- `nextBridge`: Stage 4에서 화면을 바꾸는 언어인 JavaScript를 배운다.

## Stage 4. JavaScript 언어 기초

### `course-s4-l1` `<script>`와 콘솔

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `6`
- `stage/module/title`: `Stage 4` / `JavaScript를 만나는 법`
- `promise`: 브라우저 콘솔에 값을 출력하며 JS가 실행되는 감각을 잡는다.
- `whyItMatters`: 초급자는 화면보다 콘솔에서 먼저 언어 감각을 익히는 편이 안전하다.
- `prerequisites`: `course-s3-l5`
- `concepts`: `<script>`, `console.log`, 주석
- `exampleDirection`: 버튼을 바꾸기 전 콘솔에 문자열과 숫자 출력
- `practiceTask`: 이름, 숫자, 계산 결과를 콘솔에 출력
- `successCriteria`: Console 탭에서 출력 결과를 확인할 수 있다.
- `commonMistakes`: JS 코드를 HTML 태그처럼 작성함
- `nextBridge`: 다음 레슨에서 값과 변수, 타입을 다룬다.

### `course-s4-l2` 값, 변수, 타입

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `8`
- `stage/module/title`: `Stage 4` / `값과 변수`
- `promise`: 문자열, 숫자, 불리언을 변수에 담아 다시 쓴다.
- `whyItMatters`: 상태를 기억하는 모든 코드는 변수에서 시작한다.
- `prerequisites`: `course-s4-l1`
- `concepts`: string, number, boolean, `let`, `const`
- `exampleDirection`: 자기소개 문장 조합, 가격 계산, 로그인 여부 예시
- `practiceTask`: 이름과 나이를 변수로 만들고 문장 조합 출력
- `successCriteria`: 값과 변수의 차이를 설명할 수 있다.
- `commonMistakes`: `const`를 바꾸려다 오류를 냄
- `nextBridge`: 다음 레슨에서 값끼리 비교하고 계산한다.

### `course-s4-l3` 연산자와 비교

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `8`
- `stage/module/title`: `Stage 4` / `값과 변수`
- `promise`: 계산, 비교, 논리 판단을 코드로 표현한다.
- `whyItMatters`: 조건문과 반복문은 연산 결과 위에서 작동한다.
- `prerequisites`: `course-s4-l2`
- `concepts`: `+`, `-`, `*`, `/`, `===`, `>`, `&&`, `||`
- `exampleDirection`: 점수 합계, 나이 비교, 할인 여부 계산
- `practiceTask`: 두 숫자 계산기와 합격 여부 출력
- `successCriteria`: 비교 결과가 `true/false`로 나온다는 점을 안다.
- `commonMistakes`: `=`와 `===`를 헷갈림
- `nextBridge`: 다음 레슨에서 이 비교 결과를 기준으로 분기한다.

### `course-s4-l4` 조건문

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `8`
- `stage/module/title`: `Stage 4` / `조건과 비교`
- `promise`: 조건에 따라 다른 결과를 출력한다.
- `whyItMatters`: 앱은 거의 항상 입력에 따라 다른 반응을 해야 한다.
- `prerequisites`: `course-s4-l3`
- `concepts`: `if`, `else if`, `else`
- `exampleDirection`: 나이에 따라 문구 변경, 점수에 따라 등급 표시
- `practiceTask`: 온도에 따라 다른 추천 문구 출력
- `successCriteria`: 조건과 결과를 단계적으로 읽을 수 있다.
- `commonMistakes`: 서로 배타적인 조건을 겹쳐 씀
- `nextBridge`: 다음 레슨에서 같은 일을 여러 번 반복하는 방법을 배운다.

### `course-s4-l5` 반복문과 배열

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `9`
- `stage/module/title`: `Stage 4` / `반복과 묶음`
- `promise`: 여러 값을 묶고 차례대로 처리한다.
- `whyItMatters`: 목록 렌더링과 데이터 처리의 핵심 기초다.
- `prerequisites`: `course-s4-l4`
- `concepts`: array, index, `for`
- `exampleDirection`: 할 일 목록을 한 줄씩 출력
- `practiceTask`: 과일 배열을 반복하며 번호와 함께 출력
- `successCriteria`: 배열에서 몇 번째 값을 꺼내는지 이해한다.
- `commonMistakes`: 배열 길이보다 큰 인덱스를 참조함
- `nextBridge`: 다음 레슨에서 객체와 함수로 코드를 더 구조화한다.

### `course-s4-l6` 객체와 함수

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage4-js-basics` / `10`
- `stage/module/title`: `Stage 4` / `함수`
- `promise`: 관련 값을 객체에 묶고, 반복되는 계산을 함수로 분리한다.
- `whyItMatters`: 작은 앱을 만들려면 데이터를 구조화하고 기능을 이름 붙여 꺼내야 한다.
- `prerequisites`: `course-s4-l5`
- `concepts`: object, property, function, parameter, return
- `exampleDirection`: 사용자 정보 객체와 인사 문장 함수
- `practiceTask`: 점수 평균을 계산하는 함수 작성
- `successCriteria`: 입력값과 결과값이 있는 함수를 만들 수 있다.
- `commonMistakes`: 함수 안에서만 필요한 값과 바깥 값을 구분하지 못함
- `nextBridge`: Stage 5에서 이 로직을 실제 화면 요소와 연결한다.

## Stage 5. DOM과 이벤트

### `course-s5-l1` DOM 트리와 요소 선택

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `8`
- `stage/module/title`: `Stage 5` / `DOM 읽기`
- `promise`: HTML 문서를 JavaScript가 객체처럼 다룬다는 감각을 잡는다.
- `whyItMatters`: JS가 화면을 바꾸는 모든 일은 DOM에서 시작한다.
- `prerequisites`: `course-s4-l6`
- `concepts`: DOM, `document`, `querySelector`
- `exampleDirection`: 버튼, 문단, 카드 요소를 선택해 콘솔로 확인
- `practiceTask`: 제목 요소와 버튼 요소를 찾아 변수에 저장
- `successCriteria`: CSS 선택자와 DOM 선택이 연결된다는 점을 이해한다.
- `commonMistakes`: 요소 여러 개를 찾을 때 하나만 나오는 줄 앎
- `nextBridge`: 다음 레슨에서 선택한 요소의 내용을 바꾼다.

### `course-s5-l2` 텍스트, 속성, HTML 바꾸기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `8`
- `stage/module/title`: `Stage 5` / `내용 바꾸기`
- `promise`: 문구, 링크, 이미지 설명처럼 보이는 내용을 코드로 바꾼다.
- `whyItMatters`: 가장 즉각적인 인터랙션은 내용 변경에서 시작한다.
- `prerequisites`: `course-s5-l1`
- `concepts`: `textContent`, `innerHTML`, `setAttribute`
- `exampleDirection`: 버튼 클릭 전후 안내 문구와 링크 주소 변경
- `practiceTask`: 버튼을 누르면 제목 문구 바꾸기
- `successCriteria`: 텍스트 변경과 속성 변경을 구분해 사용한다.
- `commonMistakes`: `innerHTML`만 남용함
- `nextBridge`: 다음 레슨에서 클래스와 스타일도 바꾼다.

### `course-s5-l3` 클래스 토글과 스타일 변경

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `8`
- `stage/module/title`: `Stage 5` / `내용 바꾸기`
- `promise`: 상태에 따라 CSS 클래스를 붙였다 뗐다 한다.
- `whyItMatters`: 실제 UI 변화는 보통 스타일을 직접 바꾸기보다 클래스를 토글하는 방식이 안정적이다.
- `prerequisites`: `course-s5-l2`
- `concepts`: `classList.add/remove/toggle`, `style`
- `exampleDirection`: 카드 열고 닫기, 완료 항목에 취소선 추가
- `practiceTask`: 버튼 클릭으로 카드 강조 상태 토글
- `successCriteria`: JS와 CSS 역할 분리를 유지하며 시각 상태를 바꾼다.
- `commonMistakes`: 색과 크기를 모두 JS 인라인 스타일로만 처리함
- `nextBridge`: 다음 레슨에서 요소를 새로 만들고 제거한다.

### `course-s5-l4` 요소 만들기와 목록 렌더링

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `10`
- `stage/module/title`: `Stage 5` / `요소 추가와 제거`
- `promise`: 입력한 값을 목록 항목으로 화면에 추가한다.
- `whyItMatters`: 정적인 문서를 앱처럼 느끼게 만드는 첫 전환점이다.
- `prerequisites`: `course-s5-l3`
- `concepts`: `createElement`, `append`, `remove`
- `exampleDirection`: 할 일 항목이 입력될 때마다 리스트가 늘어나는 장면
- `practiceTask`: 새 항목 추가 버튼으로 리스트 생성
- `successCriteria`: 새 DOM 노드가 만들어져 화면에 보인다.
- `commonMistakes`: HTML 문자열을 무분별하게 이어 붙임
- `nextBridge`: 다음 레슨에서 사용자 행동에 반응하는 이벤트를 연결한다.

### `course-s5-l5` 클릭, 입력, 제출 이벤트

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `8`
- `stage/module/title`: `Stage 5` / `이벤트`
- `promise`: 버튼 클릭, 입력 변화, 폼 제출을 감지한다.
- `whyItMatters`: 화면과 사용자가 만나는 접점이 이벤트다.
- `prerequisites`: `course-s5-l4`
- `concepts`: `addEventListener`, `click`, `input`, `submit`
- `exampleDirection`: 입력 즉시 글자 수 표시, 버튼 클릭 시 상태 변경
- `practiceTask`: 입력칸에 타이핑하면 미리보기 문구 갱신
- `successCriteria`: 어떤 행동이 어떤 이벤트를 발생시키는지 구분한다.
- `commonMistakes`: 이벤트 이름 문자열을 잘못 입력함
- `nextBridge`: 다음 레슨에서 이벤트 객체와 전파를 본다.

### `course-s5-l6` 버블링과 이벤트 위임

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage5-dom-events` / `10`
- `stage/module/title`: `Stage 5` / `이벤트 흐름`
- `promise`: 부모에 하나의 이벤트만 걸고 여러 자식 요소를 처리한다.
- `whyItMatters`: 동적으로 늘어나는 목록에서는 이벤트 위임이 특히 중요하다.
- `prerequisites`: `course-s5-l5`
- `concepts`: event object, target, bubbling, delegation
- `exampleDirection`: 목록 전체에 한 번만 클릭 리스너를 두고 삭제 처리
- `practiceTask`: 각 항목 완료 버튼을 부모 하나의 리스너로 처리
- `successCriteria`: 왜 새로 만든 항목도 클릭되는지 설명할 수 있다.
- `commonMistakes`: 항목마다 개별 리스너를 무한히 붙임
- `nextBridge`: Stage 6에서 입력, 상태, 저장을 하나의 흐름으로 묶는다.

## Stage 6. 폼, 상태, 저장

### `course-s6-l1` 폼 제출과 입력값 읽기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage6-state-storage` / `8`
- `stage/module/title`: `Stage 6` / `폼 흐름 완성`
- `promise`: 폼 입력값을 읽고 제출 시 원하는 동작을 실행한다.
- `whyItMatters`: 실제 앱은 대부분 폼 처리에서 시작한다.
- `prerequisites`: `course-s5-l6`
- `concepts`: `submit`, `preventDefault`, input value
- `exampleDirection`: 메모 입력 후 목록에 추가되는 작은 폼
- `practiceTask`: 이름 입력 폼을 제출해 인사 문구 출력
- `successCriteria`: 제출 시 페이지가 새로고침되지 않게 막을 수 있다.
- `commonMistakes`: 기본 제출 동작을 막지 않아 화면이 리셋됨
- `nextBridge`: 다음 레슨에서 잘못된 입력을 잡아내는 규칙을 추가한다.

### `course-s6-l2` 유효성 검사와 오류 메시지

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage6-state-storage` / `8`
- `stage/module/title`: `Stage 6` / `유효성 검사`
- `promise`: 빈 값, 너무 짧은 값, 형식이 맞지 않는 값을 구분한다.
- `whyItMatters`: 사용자가 잘못 입력했을 때 앱이 조용히 망가지지 않게 막는다.
- `prerequisites`: `course-s6-l1`
- `concepts`: required check, length check, message rendering
- `exampleDirection`: 이름이 비었을 때 안내 문구와 테두리 강조
- `practiceTask`: 메모 길이가 2자 미만이면 저장 막기
- `successCriteria`: 오류 상태와 정상 상태를 화면에서 구분할 수 있다.
- `commonMistakes`: 오류 메시지를 한 번 보여주고 다시 지우지 않음
- `nextBridge`: 다음 레슨에서 상태를 화면과 분리해 생각한다.

### `course-s6-l3` 데이터 상태와 화면 상태

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage6-state-storage` / `9`
- `stage/module/title`: `Stage 6` / `상태 이해하기`
- `promise`: 실제 데이터와 화면 표시용 상태를 나누어 본다.
- `whyItMatters`: 작은 앱이 커질수록 상태를 섞으면 버그가 급격히 늘어난다.
- `prerequisites`: `course-s6-l2`
- `concepts`: data state, UI state, selected state, empty state
- `exampleDirection`: 메모 목록 데이터와 “열림/닫힘” UI 상태 분리
- `practiceTask`: 목록 데이터와 필터 버튼 상태를 따로 변수로 관리
- `successCriteria`: 어떤 값이 앱의 사실이고 어떤 값이 화면용인지 설명할 수 있다.
- `commonMistakes`: DOM을 상태 저장소처럼 직접 사용함
- `nextBridge`: 다음 레슨에서 상태를 localStorage에 저장한다.

### `course-s6-l4` localStorage로 저장하고 복원하기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage6-state-storage` / `9`
- `stage/module/title`: `Stage 6` / `브라우저 저장`
- `promise`: 새로고침 후에도 메모 목록이 남도록 만든다.
- `whyItMatters`: 초급 단계에서 “앱 같다”는 느낌을 가장 크게 주는 기능이다.
- `prerequisites`: `course-s6-l3`
- `concepts`: `localStorage`, `JSON.stringify`, `JSON.parse`
- `exampleDirection`: 새로고침 전후에도 남아 있는 할 일 목록
- `practiceTask`: 현재 메모 배열을 저장하고 페이지 시작 시 복원
- `successCriteria`: 새로고침해도 이전 데이터가 돌아온다.
- `commonMistakes`: 문자열만 저장된다는 점을 잊고 배열을 그대로 넣음
- `nextBridge`: 다음 레슨에서 URL에도 상태를 반영한다.

### `course-s6-l5` URL과 hash로 현재 상태 표시하기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage6-state-storage` / `9`
- `stage/module/title`: `Stage 6` / `URL 상태`
- `promise`: 현재 탭이나 필터 상태를 주소에 반영한다.
- `whyItMatters`: 공유 가능한 상태와 새로고침 복원 UX의 시작점이다.
- `prerequisites`: `course-s6-l4`
- `concepts`: `location.hash`, `URLSearchParams`
- `exampleDirection`: “완료만 보기” 필터가 주소에도 반영되는 목록 앱
- `practiceTask`: 현재 보기 모드를 hash 값으로 저장
- `successCriteria`: URL을 보고 어떤 상태인지 대략 알 수 있다.
- `commonMistakes`: URL은 바꾸지만 초기 복원을 하지 않음
- `nextBridge`: Stage 7에서 비동기 데이터와 외부 API를 다룬다.

## Stage 7. 비동기, fetch, 핵심 Web API

### `course-s7-l1` 동기와 비동기 감각

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage7-async-api` / `7`
- `stage/module/title`: `Stage 7` / `비동기 감각`
- `promise`: “나중에 도착하는 일”을 기다리는 코드의 필요성을 이해한다.
- `whyItMatters`: 네트워크와 사용자 권한 API는 대부분 바로 결과를 주지 않는다.
- `prerequisites`: `course-s6-l5`
- `concepts`: sync, async, waiting
- `exampleDirection`: 타이머와 즉시 실행 로그 순서 비교
- `practiceTask`: setTimeout 실행 순서 예측 후 확인
- `successCriteria`: 왜 출력 순서가 예상과 달랐는지 설명할 수 있다.
- `commonMistakes`: 코드가 위에서 아래로만 완전히 순서대로 실행된다고 믿음
- `nextBridge`: 다음 레슨에서 Promise를 배운다.

### `course-s7-l2` Promise의 기본

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage7-async-api` / `9`
- `stage/module/title`: `Stage 7` / `비동기 감각`
- `promise`: 성공하거나 실패할 수 있는 비동기 결과를 Promise로 이해한다.
- `whyItMatters`: `fetch`와 대부분의 현대 비동기 API가 Promise를 쓴다.
- `prerequisites`: `course-s7-l1`
- `concepts`: Promise, `then`, `catch`
- `exampleDirection`: 1초 뒤 성공/실패를 반환하는 가짜 요청 예시
- `practiceTask`: Promise 완료 후 문구 출력
- `successCriteria`: 성공 흐름과 실패 흐름을 각각 처리할 수 있다.
- `commonMistakes`: Promise 객체 자체를 결과값으로 착각함
- `nextBridge`: 다음 레슨에서 더 읽기 쉬운 `async/await`로 바꾼다.

### `course-s7-l3` `async/await`와 `try/catch`

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage7-async-api` / `8`
- `stage/module/title`: `Stage 7` / `async/await`
- `promise`: 비동기 코드를 동기처럼 읽히게 정리한다.
- `whyItMatters`: 초급자에게 Promise 체이닝보다 훨씬 읽기 쉽다.
- `prerequisites`: `course-s7-l2`
- `concepts`: `async`, `await`, `try/catch`
- `exampleDirection`: Promise 체이닝과 `async/await` 버전 비교
- `practiceTask`: 1초 후 데이터 받아오기 예시를 `await`로 변환
- `successCriteria`: 비동기 성공/실패 경로를 함수 하나 안에서 읽을 수 있다.
- `commonMistakes`: `await`를 `async` 없는 함수 안에서 사용함
- `nextBridge`: 다음 레슨에서 실제 네트워크 요청인 `fetch`를 다룬다.

### `course-s7-l4` `fetch`와 JSON

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage7-async-api` / `10`
- `stage/module/title`: `Stage 7` / `fetch와 JSON`
- `promise`: 외부 데이터를 불러와 화면에 뿌리는 첫 단계를 완성한다.
- `whyItMatters`: 외부 API를 쓰는 순간 웹앱의 가능성이 크게 넓어진다.
- `prerequisites`: `course-s7-l3`
- `concepts`: `fetch`, response, `json()`
- `exampleDirection`: 검색어 기반 데이터 카드 1~3개 표시
- `practiceTask`: 공개 API 또는 목업 JSON을 받아 리스트 렌더링
- `successCriteria`: 데이터를 받아 콘솔이 아니라 화면에 표시한다.
- `commonMistakes`: `response.json()` 앞에 `await`를 빼먹음
- `nextBridge`: 다음 레슨에서 로딩, 빈 결과, 오류 상태까지 채운다.

### `course-s7-l5` 로딩, 오류, 빈 결과와 작은 Web API

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage7-async-api` / `10`
- `stage/module/title`: `Stage 7` / `화면 상태 설계`
- `promise`: 요청 전, 성공, 실패, 빈 결과를 각각 다른 화면으로 처리한다.
- `whyItMatters`: 실제 서비스 품질은 성공 화면보다 실패 화면에서 드러난다.
- `prerequisites`: `course-s7-l4`
- `concepts`: loading state, error state, empty state, timers, clipboard
- `exampleDirection`: 검색 중 스피너, 결과 없음 문구, 복사 버튼이 있는 결과 카드
- `practiceTask`: API 예제에 로딩 문구와 재시도 버튼 추가
- `successCriteria`: 성공하지 않은 상황도 앱이 무너지지 않는다.
- `commonMistakes`: 오류가 나면 그냥 콘솔에만 찍고 화면은 빈 채로 둠
- `nextBridge`: Stage 8에서 품질과 접근성 관점으로 기존 결과물을 다듬는다.

## Stage 8. 접근성, 디버깅, 성능, 구조화

### `course-s8-l1` 시맨틱 구조와 대체 텍스트 점검

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage8-quality` / `8`
- `stage/module/title`: `Stage 8` / `접근성의 기본`
- `promise`: 지금까지 만든 페이지를 의미 구조와 이미지 설명 관점에서 다시 본다.
- `whyItMatters`: 초급 단계에서 접근성을 별도 과목처럼 분리하면 나중에 고치기 어렵다.
- `prerequisites`: `course-s7-l5`
- `concepts`: headings, landmarks, alt text
- `exampleDirection`: 좋은 alt와 나쁜 alt, 좋은 heading 구조와 나쁜 구조 비교
- `practiceTask`: 기존 프로젝트의 이미지와 제목 구조 수정
- `successCriteria`: 화면을 보지 않고도 구조를 상상할 수 있게 개선한다.
- `commonMistakes`: 장식 이미지에도 불필요한 설명을 장황하게 씀
- `nextBridge`: 다음 레슨에서 키보드와 포커스를 점검한다.

### `course-s8-l2` 키보드와 포커스 흐름

- `track/domain/groupId/estimatedMinutes`: `course` / `html` / `stage8-quality` / `8`
- `stage/module/title`: `Stage 8` / `키보드와 포커스`
- `promise`: 마우스 없이도 주요 기능을 사용할 수 있게 만든다.
- `whyItMatters`: 키보드 접근성은 초급 단계에서도 바로 확인 가능한 품질 지표다.
- `prerequisites`: `course-s8-l1`
- `concepts`: tab order, focus style, label/button semantics
- `exampleDirection`: 포커스가 안 보이는 폼과 잘 보이는 폼 비교
- `practiceTask`: 버튼, 링크, 입력칸에 포커스 스타일 점검
- `successCriteria`: Tab 키만으로 주요 흐름을 따라갈 수 있다.
- `commonMistakes`: outline을 없애고 대체 표시를 넣지 않음
- `nextBridge`: 다음 레슨에서 콘솔과 DevTools로 문제를 추적한다.

### `course-s8-l3` DevTools로 문제 찾기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage8-quality` / `9`
- `stage/module/title`: `Stage 8` / `디버깅 습관`
- `promise`: 콘솔, Elements, Network, Application 탭을 문제 상황에 맞게 사용한다.
- `whyItMatters`: 초급자가 스스로 해결하는 힘은 디버깅 루틴에서 나온다.
- `prerequisites`: `course-s8-l2`
- `concepts`: console error, inspect, network, localStorage view
- `exampleDirection`: 이미지 깨짐, JS 오류, 저장 실패를 각각 어디서 보는지 데모
- `practiceTask`: 일부러 오류를 넣고 탭별로 원인 추적
- `successCriteria`: “어디부터 볼지” 순서를 정할 수 있다.
- `commonMistakes`: 화면이 안 나오면 코드 전체를 무작정 다시 씀
- `nextBridge`: 다음 레슨에서 성능과 자원 사용을 간단히 점검한다.

### `course-s8-l4` 성능의 첫걸음

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage8-quality` / `8`
- `stage/module/title`: `Stage 8` / `성능의 첫걸음`
- `promise`: 초급자 수준에서 피해야 할 무거운 패턴을 구분한다.
- `whyItMatters`: 성능은 고급 주제 같지만, 기본만 알아도 불필요한 실수를 크게 줄인다.
- `prerequisites`: `course-s8-l3`
- `concepts`: repeated DOM work, image size, unnecessary rerender
- `exampleDirection`: 루프 안에서 DOM을 계속 바꾸는 코드와 한 번에 그리는 코드 비교
- `practiceTask`: 목록 렌더링 코드를 덜 반복적으로 정리
- `successCriteria`: 어떤 코드가 불필요하게 무거운지 대략 짚을 수 있다.
- `commonMistakes`: 성능을 애니메이션 효과 추가와 같은 뜻으로 이해함
- `nextBridge`: 다음 레슨에서 파일과 함수 구조를 정리한다.

### `course-s8-l5` 파일 분리와 작은 리팩터링

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage8-quality` / `9`
- `stage/module/title`: `Stage 8` / `파일 구조와 분리`
- `promise`: HTML, CSS, JS의 책임을 다시 정리하고 중복을 줄인다.
- `whyItMatters`: 완성보다 유지보수가 어려운 프로젝트를 방지하는 첫 습관이다.
- `prerequisites`: `course-s8-l4`
- `concepts`: separation of concerns, reusable function, naming
- `exampleDirection`: 같은 기능을 복붙한 코드와 함수로 분리한 코드 비교
- `practiceTask`: 중복된 버튼 로직을 함수 하나로 추출
- `successCriteria`: “왜 이 파일에 이 코드가 있는지” 설명할 수 있다.
- `commonMistakes`: 무조건 파일만 나누고 책임은 그대로 섞어 둠
- `nextBridge`: Stage 9에서 최종 미니 프로젝트를 계획하고 마감한다.

## Stage 9. 미니 프로젝트와 최종 정리

### `course-s9-l1` 프로젝트 주제와 최소 기능 정하기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage9-project-lab` / `8`
- `stage/module/title`: `Stage 9` / `프로젝트 기획`
- `promise`: 아이디어를 “오늘 만들 수 있는 크기”로 줄인다.
- `whyItMatters`: 초급자는 구현보다 범위 조절에서 더 자주 실패한다.
- `prerequisites`: `course-s8-l5`
- `concepts`: problem statement, MVP, feature list
- `exampleDirection`: 메모 앱 아이디어를 3개 핵심 기능으로 축소
- `practiceTask`: 원하는 앱 주제를 한 문장 목표와 기능 3개로 정리
- `successCriteria`: 있으면 좋은 기능과 꼭 필요한 기능을 구분한다.
- `commonMistakes`: 첫 프로젝트에 로그인, 검색, 저장, 애니메이션을 모두 넣으려 함
- `nextBridge`: 다음 레슨에서 구현 순서를 잡는다.

### `course-s9-l2` 구현 순서 짜기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage9-project-lab` / `8`
- `stage/module/title`: `Stage 9` / `첫 버전 만들기`
- `promise`: HTML 구조 -> CSS 기본형 -> JS 동작 순으로 구현한다.
- `whyItMatters`: 초급자는 동시에 다 하려다 자주 길을 잃는다.
- `prerequisites`: `course-s9-l1`
- `concepts`: build order, scaffold first
- `exampleDirection`: 체크리스트 앱을 3단계로 나눠 만드는 예시
- `practiceTask`: 프로젝트를 HTML/CSS/JS 작업 목록으로 분리
- `successCriteria`: 오늘 먼저 만들 것과 나중에 다듬을 것을 나눌 수 있다.
- `commonMistakes`: 빈 화면에서 바로 JS만 쓰기 시작함
- `nextBridge`: 다음 레슨에서 QA 체크리스트로 마무리한다.

### `course-s9-l3` QA 체크리스트로 다듬기

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage9-project-lab` / `8`
- `stage/module/title`: `Stage 9` / `QA와 마무리`
- `promise`: 기능, 반응형, 접근성, 오류 경로를 빠르게 점검한다.
- `whyItMatters`: 초급자 프로젝트도 마감 직전 점검 루틴이 있으면 완성도가 크게 오른다.
- `prerequisites`: `course-s9-l2`
- `concepts`: functional check, empty state, keyboard check, mobile check
- `exampleDirection`: 체크리스트 형식의 QA 시트
- `practiceTask`: 만든 앱을 점검하고 수정 3개 적용
- `successCriteria`: “동작함”과 “써도 됨”의 차이를 경험한다.
- `commonMistakes`: 성공한 한 경로만 확인하고 끝냄
- `nextBridge`: 마지막 레슨에서 배포와 회고 감각을 정리한다.

### `course-s9-l4` 공개 설명과 다음 학습 연결

- `track/domain/groupId/estimatedMinutes`: `course` / `javascript` / `stage9-project-lab` / `7`
- `stage/module/title`: `Stage 9` / `공개와 회고`
- `promise`: 만든 것을 짧게 설명하고 다음 학습 방향을 잡는다.
- `whyItMatters`: 결과를 설명할 수 있어야 스스로 배운 것을 정리했다고 볼 수 있다.
- `prerequisites`: `course-s9-l3`
- `concepts`: README sentence, feature summary, retrospective
- `exampleDirection`: “무엇을 만들었고, 무엇을 배웠고, 무엇을 개선할지” 3문장 정리
- `practiceTask`: 프로젝트 소개 문장과 개선 아이디어 3개 작성
- `successCriteria`: 결과물의 목적과 한계를 짧게 설명할 수 있다.
- `commonMistakes`: 만든 기능 목록만 나열하고 배운 점을 정리하지 않음
- `nextBridge`: 이제 레퍼런스 북을 병행하며 원하는 주제를 더 깊게 파고들 수 있다.

---

## Part B. Reference Entry Briefs

## HTML Reference

### `ref-html-001` 문서 뼈대 (`<!doctype html>`, `<html>`, `<head>`, `<body>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-structure` / `12`
- `category/title`: `문서 구조` / `문서 뼈대`
- `scope`: 모든 HTML 문서의 출발점과 최상위 구조
- `syntaxSurface`: `<!doctype html>`, `<html lang="ko">`, `<head>`, `<body>`
- `coreMeaning`: 브라우저에 문서 형식과 보이는 영역, 메타데이터 영역을 알려준다.
- `whenToUse`: 새 HTML 문서를 시작할 때 항상 사용
- `whenNotToUse`: 없음. 축약은 설명하되 교육용 기본형은 항상 완전한 문서로 유지
- `requiredContext`: `course-s1-l1`
- `exampleDirection`: 제목과 한 문단만 있는 최소 문서
- `pitfalls`: doctype 누락, `body` 밖 콘텐츠, `lang` 미설정
- `relatedCourseLessons`: `course-s1-l1`, `course-s1-l2`
- `relatedEntries`: `ref-html-002`, `ref-html-023`, `ref-js-001`

### `ref-html-002` 메타데이터 (`<title>`, `<meta>`, `<link>`, `<style>`, `<script>`, `<noscript>`, `<base>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-metadata` / `16`
- `category/title`: `메타데이터` / `문서 정보와 외부 자원 연결`
- `scope`: 사용자에게 직접 보이지 않지만 문서 동작에 큰 영향을 주는 head 요소
- `syntaxSurface`: charset, viewport, stylesheet link, inline style, deferred script
- `coreMeaning`: 제목, 문자 집합, 뷰포트, 스타일시트, 스크립트 로딩을 관리한다.
- `whenToUse`: 문서 품질과 자원 연결을 명시할 때
- `whenNotToUse`: 화면 본문 콘텐츠를 넣는 용도로 사용하지 않음
- `requiredContext`: `course-s1-l2`, `course-s4-l1`
- `exampleDirection`: 제목이 바뀌고 CSS/JS 파일이 연결되는 예시
- `pitfalls`: `script` 위치 혼동, viewport 누락, 상대 경로 오류
- `relatedCourseLessons`: `course-s1-l2`, `course-s4-l1`
- `relatedEntries`: `ref-css-001`, `ref-js-001`

### `ref-html-003` 구획과 랜드마크 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`, `<search>`, `<h1>`~`<h6>`, `<hgroup>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-landmarks` / `18`
- `category/title`: `시맨틱 구조` / `구획과 랜드마크`
- `scope`: 페이지 전체와 섹션 단위 구조를 의미 있게 나누는 요소
- `syntaxSurface`: header-main-footer skeleton, nested section/article, heading hierarchy
- `coreMeaning`: 모양이 아니라 역할을 드러내는 구조를 만든다.
- `whenToUse`: 페이지 구역, 내비게이션, 본문, 보조 콘텐츠, 검색 구역을 나눌 때
- `whenNotToUse`: 스타일만 필요할 때 아무 의미 없이 남용하지 않음
- `requiredContext`: `course-s1-l3`, `course-s1-l6`, `course-s8-l1`
- `exampleDirection`: 블로그 글 상세 페이지 구조 예시
- `pitfalls`: 제목 순서 건너뛰기, 모든 블록을 section으로 처리, `search`를 일반 div로 대체만 반복
- `relatedCourseLessons`: `course-s1-l3`, `course-s1-l6`, `course-s8-l1`
- `relatedEntries`: `ref-html-004`, `ref-html-024`

### `ref-html-004` 기본 블록 요소 (`<p>`, `<div>`, `<hr>`, `<pre>`, `<figure>`, `<figcaption>`, `<blockquote>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-block-content` / `14`
- `category/title`: `본문 블록` / `문단, 구분, 인용, 캡션`
- `scope`: 문서 본문에서 자주 만나는 블록형 콘텐츠
- `syntaxSurface`: 문단, 수평 구분, 코드/고정폭 텍스트, 이미지+캡션, 긴 인용
- `coreMeaning`: 읽기 흐름을 유지하며 콘텐츠 묶음을 표현한다.
- `whenToUse`: 문단, 구획 구분, 인용, 그림 설명이 필요할 때
- `whenNotToUse`: 의미 있는 태그가 있는데 `div`만으로 대체하지 않음
- `requiredContext`: `course-s1-l3`, `course-s1-l5`
- `exampleDirection`: 블로그 포스트의 본문 일부
- `pitfalls`: `pre`를 레이아웃 용도로 오용, 인용문에 일반 문단만 사용
- `relatedCourseLessons`: `course-s1-l3`, `course-s1-l5`
- `relatedEntries`: `ref-html-005`, `ref-html-008`

### `ref-html-005` 목록 (`<ul>`, `<ol>`, `<li>`, `<menu>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-lists` / `12`
- `category/title`: `목록` / `순서 없는 목록과 순서 있는 목록`
- `scope`: 항목 나열과 단계 표현
- `syntaxSurface`: unordered list, ordered list, list item, menu-style list
- `coreMeaning`: 나열인지 순서인지 문서 의미를 분명히 한다.
- `whenToUse`: 체크리스트, 단계, 메뉴 항목, 특징 목록
- `whenNotToUse`: 단순 줄바꿈 묶음을 목록으로 오해하지 않음
- `requiredContext`: `course-s1-l5`
- `exampleDirection`: 기능 목록과 가입 단계 목록
- `pitfalls`: `<li>`를 `<ul>` 바깥에 둠, 시각용 점만 필요해서 목록을 남용
- `relatedCourseLessons`: `course-s1-l5`
- `relatedEntries`: `ref-html-006`, `ref-css-013`

### `ref-html-006` 설명 목록 (`<dl>`, `<dt>`, `<dd>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-lists` / `10`
- `category/title`: `목록` / `용어와 설명 목록`
- `scope`: 이름-설명 쌍, 질문-답변 쌍, 속성-값 목록
- `syntaxSurface`: term-definition pairs
- `coreMeaning`: 표가 아니라 설명 관계를 가진 쌍을 표현한다.
- `whenToUse`: 프로필 정보, FAQ 일부, 속성 목록
- `whenNotToUse`: 단순 2열 레이아웃만 필요할 때 남용하지 않음
- `requiredContext`: `course-s1-l5`
- `exampleDirection`: 프로필 필드명과 값 목록
- `pitfalls`: `dt`와 `dd`의 짝 관계를 무시함
- `relatedCourseLessons`: `course-s1-l5`
- `relatedEntries`: `ref-html-005`, `ref-html-016`

### `ref-html-007` 링크와 인라인 기본 (`<a>`, `<span>`, `<br>`, `<wbr>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-inline-basics` / `12`
- `category/title`: `인라인 기본` / `링크와 줄바꿈`
- `scope`: 클릭 이동, 짧은 인라인 묶음, 줄바꿈 제어
- `syntaxSurface`: hyperlink, inline wrapper, hard break, optional break
- `coreMeaning`: 같은 줄에서 의미를 주거나 이동을 가능하게 한다.
- `whenToUse`: 링크, 문장 일부 강조용 묶음, 주소/코드의 줄바꿈 제어
- `whenNotToUse`: 스타일 목적만으로 무의미한 span을 남발하지 않음
- `requiredContext`: `course-s1-l4`
- `exampleDirection`: 카드 제목 링크와 긴 URL 줄바꿈 예시
- `pitfalls`: `<a>`에 의미 없는 “여기 클릭”만 사용, `<br>`로 레이아웃을 만듦
- `relatedCourseLessons`: `course-s1-l4`
- `relatedEntries`: `ref-html-008`, `ref-css-003`

### `ref-html-008` 텍스트 의미 요소 (`<em>`, `<strong>`, `<small>`, `<mark>`, `<b>`, `<i>`, `<u>`, `<s>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-inline-semantics` / `14`
- `category/title`: `인라인 의미` / `강조, 중요, 주석성 텍스트`
- `scope`: 짧은 텍스트 조각의 의미를 드러내는 요소
- `syntaxSurface`: emphasis, importance, side note, highlight, presentational nuance
- `coreMeaning`: 시각 효과보다 텍스트 의미 차이를 표시한다.
- `whenToUse`: 강조, 중요, 취소선, 작은 주석, 하이라이트
- `whenNotToUse`: 굵게 보이게 하려고 무조건 strong을 쓰지 않음
- `requiredContext`: `course-s1-l3`, `course-s1-l5`
- `exampleDirection`: 공지 문장과 경고 문장 안에서 의미 비교
- `pitfalls`: CSS 대용으로 시맨틱 태그 선택, `<u>`를 링크처럼 보이게 사용
- `relatedCourseLessons`: `course-s1-l3`, `course-s1-l5`
- `relatedEntries`: `ref-html-009`, `ref-css-007`

### `ref-html-009` 기술/인용/정의 텍스트 (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<abbr>`, `<cite>`, `<q>`, `<dfn>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-inline-semantics` / `16`
- `category/title`: `인라인 의미` / `기술 문서용 텍스트 요소`
- `scope`: 코드, 사용자 입력, 출력, 변수, 약어, 짧은 인용, 용어 정의
- `syntaxSurface`: code sample, keyboard input, inline quote, definition term
- `coreMeaning`: 문서 성격이 기술 문서일 때 정보의 종류를 정확히 표시한다.
- `whenToUse`: 키 설명, 코드 설명, 용어 정의, 짧은 인용문
- `whenNotToUse`: 그냥 monospace로 보이게 하려는 용도로 쓰지 않음
- `requiredContext`: `course-s1-l3`, `course-s1-l5`
- `exampleDirection`: HTML 학습 페이지 안의 단축키 설명
- `pitfalls`: 긴 인용에 `<q>` 사용, 용어 정의가 아닌데 `<dfn>` 사용
- `relatedCourseLessons`: `course-s1-l3`, `course-s1-l5`
- `relatedEntries`: `ref-html-004`, `ref-html-010`

### `ref-html-010` 데이터, 시간, 방향, 루비 (`<data>`, `<time>`, `<sub>`, `<sup>`, `<bdi>`, `<bdo>`, `<ruby>`, `<rt>`, `<rp>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-inline-advanced` / `16`
- `category/title`: `인라인 의미` / `기계 판독과 글자 방향`
- `scope`: 날짜/시간, 데이터 값, 첨자, 양방향 텍스트, 루비 주석
- `syntaxSurface`: time with datetime, machine-readable data, ruby annotation
- `coreMeaning`: 사람용 텍스트에 기계용 정보나 발음 정보를 붙인다.
- `whenToUse`: 날짜, 가격 코드, 수식 첨자, 다국어 문장, 한자 발음 표시
- `whenNotToUse`: 단순 디자인 효과만 필요할 때 복잡한 태그를 쓰지 않음
- `requiredContext`: `course-s1-l3`
- `exampleDirection`: 행사 날짜와 제품 코드, 루비 예시
- `pitfalls`: `time`에 기계 판독 가능한 값 누락, 루비 구조 잘못 중첩
- `relatedCourseLessons`: `course-s1-l3`
- `relatedEntries`: `ref-html-008`, `ref-html-024`

### `ref-html-011` 반응형 이미지 (`<img>`, `<picture>`, `<source>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-media` / `14`
- `category/title`: `이미지` / `기본 이미지와 대체 소스`
- `scope`: 단일 이미지와 화면 상황에 따라 달라지는 이미지 소스
- `syntaxSurface`: img with alt, responsive picture source set concept
- `coreMeaning`: 같은 이미지라도 기기와 레이아웃에 따라 더 적절한 파일을 제공할 수 있다.
- `whenToUse`: 배너, 썸네일, 아트 디렉션, 고해상도 대응
- `whenNotToUse`: 단순 장식만을 위해 의미 없는 이미지를 무분별하게 넣지 않음
- `requiredContext`: `course-s1-l4`, `course-s8-l1`
- `exampleDirection`: 모바일/데스크톱 배너 전환
- `pitfalls`: alt 누락, `source`만 쓰고 fallback img를 빼먹음
- `relatedCourseLessons`: `course-s1-l4`, `course-s8-l1`
- `relatedEntries`: `ref-html-012`, `ref-css-006`

### `ref-html-012` 오디오와 비디오 (`<audio>`, `<video>`, `<track>`, `<source>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-media` / `14`
- `category/title`: `미디어` / `재생 가능한 미디어`
- `scope`: 음성, 영상, 자막 트랙
- `syntaxSurface`: controls video, multiple source, subtitles track
- `coreMeaning`: 브라우저 안에서 직접 재생 가능한 미디어를 제공한다.
- `whenToUse`: 강의 영상, 팟캐스트, 데모 음성
- `whenNotToUse`: 자동재생 중심 UX를 기본값으로 두지 않음
- `requiredContext`: `course-s1-l4`
- `exampleDirection`: 자막이 달린 짧은 데모 영상
- `pitfalls`: 대체 텍스트/설명 없음, 자막 트랙 미제공
- `relatedCourseLessons`: `course-s1-l4`
- `relatedEntries`: `ref-html-011`, `ref-html-024`

### `ref-html-013` 이미지 맵 (`<map>`, `<area>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-media` / `10`
- `category/title`: `이미지` / `이미지의 클릭 영역`
- `scope`: 한 장의 이미지 안에 여러 클릭 영역 만들기
- `syntaxSurface`: map name + area shape/coords
- `coreMeaning`: 시각적 구역을 링크 구역으로 바꾼다.
- `whenToUse`: 도식 이미지, 좌석도, 메뉴판 같은 특수한 사례
- `whenNotToUse`: 일반 내비게이션이나 카드 링크에 우선 사용하지 않음
- `requiredContext`: `course-s1-l4`
- `exampleDirection`: 방 배치도에서 구역별 링크
- `pitfalls`: 좌표 유지보수 어려움, 모바일 대응 취약
- `relatedCourseLessons`: `course-s1-l4`
- `relatedEntries`: `ref-html-011`

### `ref-html-014` 임베드와 그래픽 (`<iframe>`, `<embed>`, `<object>`, `<svg>`, `<math>`, `<canvas>`, `<fencedframe>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-embedded` / `18`
- `category/title`: `임베드` / `외부 문서와 그래픽`
- `scope`: 다른 문서, 벡터 그래픽, 수식, 스크립트 기반 캔버스, 제한적 지원 프레임
- `syntaxSurface`: iframe src/title, inline svg, canvas drawing surface
- `coreMeaning`: HTML 밖 자산이나 별도 렌더링 컨텍스트를 문서 안에 포함한다.
- `whenToUse`: 외부 문서 임베드, SVG 아이콘/도형, 그래프 캔버스
- `whenNotToUse`: 단순 이미지를 위해 canvas나 object를 우선 사용하지 않음
- `requiredContext`: `course-s0-l3`, `course-s8-l1`
- `exampleDirection`: 지도 iframe, SVG 아이콘, canvas 메모장 예시
- `pitfalls`: iframe title 누락, canvas에 텍스트 대안 없음, limited-support 요소를 기본 학습 경로에 넣음
- `relatedCourseLessons`: `course-s0-l3`, `course-s8-l1`
- `relatedEntries`: `ref-html-024`, `ref-js-017`

### `ref-html-015` 표 기본 (`<table>`, `<caption>`, `<tr>`, `<th>`, `<td>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-tables` / `14`
- `category/title`: `표` / `행, 열, 헤더 셀`
- `scope`: 데이터 테이블의 최소 구조와 헤더 셀 개념
- `syntaxSurface`: caption + rows + header cells + data cells
- `coreMeaning`: 표는 2차원 데이터 관계를 표현한다.
- `whenToUse`: 비교표, 일정표, 가격표, 데이터 목록
- `whenNotToUse`: 레이아웃 정렬 용도로 사용하지 않음
- `requiredContext`: `course-s1-l7`
- `exampleDirection`: 주간 학습 계획표
- `pitfalls`: 첫 줄을 모두 `td`로만 작성, caption 생략
- `relatedCourseLessons`: `course-s1-l7`
- `relatedEntries`: `ref-html-016`, `ref-css-013`

### `ref-html-016` 표 그룹화 (`<thead>`, `<tbody>`, `<tfoot>`, `<colgroup>`, `<col>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-tables` / `12`
- `category/title`: `표` / `표 구조 심화`
- `scope`: 표의 머리, 본문, 요약, 열 그룹
- `syntaxSurface`: head/body/foot sections, column group definitions
- `coreMeaning`: 큰 표를 더 읽기 쉽게 구조화한다.
- `whenToUse`: 열 요약, 큰 데이터 표, 프린트/스타일 제어가 필요한 표
- `whenNotToUse`: 아주 작은 표에 구조만 늘리기 위해 남용하지 않음
- `requiredContext`: `course-s1-l7`
- `exampleDirection`: 가격 합계가 있는 주문표
- `pitfalls`: `tfoot` 위치와 의미 혼동, 열 그룹을 행 스타일링 용도로 오해
- `relatedCourseLessons`: `course-s1-l7`
- `relatedEntries`: `ref-html-015`, `ref-css-013`

### `ref-html-017` 폼 기초 (`<form>`, `<label>`, `<input>`, `<button>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-forms` / `16`
- `category/title`: `폼` / `폼의 최소 구조`
- `scope`: 입력과 제출의 중심이 되는 핵심 폼 요소
- `syntaxSurface`: labeled text input, submit button, input types overview
- `coreMeaning`: 사용자 입력을 수집하고 전송하거나 앱 상태를 바꾸는 기본 구조
- `whenToUse`: 로그인, 검색, 메모 추가, 필터 입력
- `whenNotToUse`: 버튼처럼 보이는 링크를 폼 제출 버튼 대용으로 남용하지 않음
- `requiredContext`: `course-s1-l8`, `course-s6-l1`, `course-s8-l2`
- `exampleDirection`: 검색 폼과 연락 폼의 공통 구조
- `pitfalls`: label 생략, type 기본값 혼동, 버튼 type 누락
- `relatedCourseLessons`: `course-s1-l8`, `course-s6-l1`, `course-s8-l2`
- `relatedEntries`: `ref-html-018`, `ref-html-019`, `ref-js-016`

### `ref-html-018` 선택 계열 입력 (`<select>`, `<option>`, `<optgroup>`, `<datalist>`, `<selectedcontent>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-forms` / `14`
- `category/title`: `폼` / `선택형 입력`
- `scope`: 드롭다운과 추천 목록, 제한적 지원 선택 콘텐츠
- `syntaxSurface`: select menu, grouped options, input+datalist
- `coreMeaning`: 사용자가 정해진 후보 중 하나 또는 일부를 고르게 한다.
- `whenToUse`: 카테고리 선택, 지역 선택, 자동완성 추천
- `whenNotToUse`: 후보 수가 적을 때 굳이 복잡한 드롭다운을 강요하지 않음
- `requiredContext`: `course-s1-l8`
- `exampleDirection`: 카테고리 드롭다운과 도시 자동완성
- `pitfalls`: placeholder처럼 첫 option만 넣고 상태 처리 안 함, limited-support selectedcontent를 기본 경로로 사용
- `relatedCourseLessons`: `course-s1-l8`
- `relatedEntries`: `ref-html-017`, `ref-html-019`

### `ref-html-019` 텍스트 입력과 상태 출력 (`<textarea>`, `<output>`, `<progress>`, `<meter>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-forms` / `12`
- `category/title`: `폼` / `긴 입력과 진행 상태`
- `scope`: 긴 텍스트, 계산 결과, 진행률, 측정값
- `syntaxSurface`: textarea, live output, progress bar, meter gauge
- `coreMeaning`: 자유 입력과 계산/진행 상태를 표현한다.
- `whenToUse`: 메모, 댓글, 진행률 표시, 점수 수준 표시
- `whenNotToUse`: 단순 숫자 출력에 progress/meter를 장식처럼 사용하지 않음
- `requiredContext`: `course-s1-l8`, `course-s6-l1`
- `exampleDirection`: 글자 수 출력과 업로드 진행률 예시
- `pitfalls`: `progress`와 `meter`의 의미 혼동
- `relatedCourseLessons`: `course-s1-l8`, `course-s6-l1`
- `relatedEntries`: `ref-html-017`, `ref-js-016`

### `ref-html-020` 필드 그룹 (`<fieldset>`, `<legend>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-forms` / `10`
- `category/title`: `폼` / `관련 입력 묶기`
- `scope`: 관련 있는 폼 컨트롤을 의미적으로 한 덩어리로 묶기
- `syntaxSurface`: fieldset with legend caption
- `coreMeaning`: 폼 안의 하위 주제를 드러내 접근성과 읽기 흐름을 개선한다.
- `whenToUse`: 배송 정보 묶음, 알림 설정 묶음, 선택 그룹
- `whenNotToUse`: 단순 시각 테두리 용도로만 쓰지 않음
- `requiredContext`: `course-s1-l8`, `course-s8-l2`
- `exampleDirection`: 알림 설정 그룹화 예시
- `pitfalls`: legend 생략, 관련 없는 입력까지 한 fieldset에 몰아넣음
- `relatedCourseLessons`: `course-s1-l8`, `course-s8-l2`
- `relatedEntries`: `ref-html-017`

### `ref-html-021` 인터랙티브 요소 (`<details>`, `<summary>`, `<dialog>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-interactive` / `14`
- `category/title`: `인터랙티브` / `열고 닫기와 대화상자`
- `scope`: 기본 제공 상호작용이 있는 요소
- `syntaxSurface`: disclosure widget, modal dialog
- `coreMeaning`: 직접 만든 div 기반 UI보다 기본 의미와 접근성을 더 쉽게 얻는다.
- `whenToUse`: FAQ, 추가 설명, 설정 대화상자
- `whenNotToUse`: 아주 복잡한 커스텀 패널을 단순 dialog로 무리하게 해결하지 않음
- `requiredContext`: `course-s5-l3`, `course-s8-l2`
- `exampleDirection`: 자주 묻는 질문과 설정 모달 예시
- `pitfalls`: summary 없는 details, 포커스 흐름 없는 dialog 사용
- `relatedCourseLessons`: `course-s5-l3`, `course-s8-l2`
- `relatedEntries`: `ref-js-014`, `ref-html-024`

### `ref-html-022` 스크립팅 보조 (`<template>`, `<slot>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-scripting` / `12`
- `category/title`: `스크립팅` / `렌더링 지연과 컴포넌트 슬롯`
- `scope`: 즉시 그리지 않는 템플릿과 웹 컴포넌트 슬롯
- `syntaxSurface`: inert template content, named slot concept
- `coreMeaning`: 나중에 JS로 복제할 마크업과 컴포넌트 삽입 지점을 정의한다.
- `whenToUse`: 반복 렌더링 템플릿, 웹 컴포넌트 기초
- `whenNotToUse`: 단순 복사 가능한 정적 HTML에는 과도하게 도입하지 않음
- `requiredContext`: `course-s5-l4`
- `exampleDirection`: 카드 템플릿을 복제해 목록 렌더링
- `pitfalls`: template 내용이 바로 보일 것이라 착각함
- `relatedCourseLessons`: `course-s5-l4`
- `relatedEntries`: `ref-js-013`, `ref-html-014`

### `ref-html-023` 문서 수정 표시 (`<del>`, `<ins>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-edits` / `8`
- `category/title`: `문서 변경` / `삭제와 삽입`
- `scope`: 문서 수정 이력이나 비교 표현
- `syntaxSurface`: deleted range, inserted range
- `coreMeaning`: 단순 취소선이 아니라 문서 변경 사실을 의미로 표현한다.
- `whenToUse`: 변경 이력, 가격 변경, 편집 비교
- `whenNotToUse`: 스타일만 위한 취소선에 `del`을 무분별하게 쓰지 않음
- `requiredContext`: `course-s1-l3`
- `exampleDirection`: 가격 할인 전/후 표시
- `pitfalls`: 시각 취소선과 의미적 삭제를 구분하지 못함
- `relatedCourseLessons`: `course-s1-l3`
- `relatedEntries`: `ref-html-008`

### `ref-html-024` 전역 속성 핵심 (`id`, `class`, `style`, `title`, `lang`, `dir`, `hidden`, `tabindex`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-global-attrs` / `18`
- `category/title`: `전역 속성` / `식별, 언어, 표시, 포커스`
- `scope`: 거의 모든 HTML 요소에서 반복적으로 만나는 핵심 전역 속성
- `syntaxSurface`: unique id, reusable classes, language tag, focus order
- `coreMeaning`: 요소를 식별하고 선택하고 문맥을 보강하는 공통 설정
- `whenToUse`: CSS/JS 선택, 언어 선언, 숨김 처리, 키보드 이동 제어
- `whenNotToUse`: `tabindex`를 무분별하게 큰 값으로 주지 않음
- `requiredContext`: `course-s1-l4`, `course-s2-l2`, `course-s8-l2`
- `exampleDirection`: 다국어 카드, 숨김 패널, 고유한 앵커 링크 예시
- `pitfalls`: ID 중복, `hidden`과 CSS 숨김 혼동, 잘못된 tabindex
- `relatedCourseLessons`: `course-s1-l4`, `course-s2-l2`, `course-s8-l2`
- `relatedEntries`: `ref-html-025`, `ref-css-003`, `ref-js-011`

### `ref-html-025` 접근성과 데이터 속성 (`role`, `aria-*`, `data-*`, `contenteditable`, `draggable`, `spellcheck`, `inputmode`, `enterkeyhint`, `autofocus`, `inert`, `popover`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-global-attrs` / `20`
- `category/title`: `전역 속성` / `접근성, 커스텀 데이터, 편집/입력 확장`
- `scope`: 고급 문맥을 추가하는 전역 속성과 보조 속성
- `syntaxSurface`: aria label/expanded, custom data attributes, editable regions, virtual keyboard hints
- `coreMeaning`: 기본 HTML만으로 부족할 때 의미, 데이터, 상호작용 힌트를 보강한다.
- `whenToUse`: 커스텀 UI 상태 전달, 스크립트용 데이터 저장, 편집 가능 영역, 팝오버
- `whenNotToUse`: 기본 시맨틱으로 해결 가능한 문제를 ARIA만으로 덮지 않음
- `requiredContext`: `course-s5-l3`, `course-s8-l1`, `course-s8-l2`
- `exampleDirection`: 아코디언의 `aria-expanded`와 `data-state` 동시 사용 예시
- `pitfalls`: 버튼이 아닌 요소에 role만 얹고 키보드 동작을 구현하지 않음
- `relatedCourseLessons`: `course-s5-l3`, `course-s8-l1`, `course-s8-l2`
- `relatedEntries`: `ref-html-021`, `ref-js-014`

### `ref-html-026` 제한적 지원 요소 부록 (`<selectedcontent>`, `<geolocation>`, `<fencedframe>`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `html` / `html-limited-support` / `12`
- `category/title`: `부록` / `제한적 지원 또는 실험적 요소`
- `scope`: 현대 표준 논의에 들어오지만 교육용 기본 경로에 넣기엔 이른 요소
- `syntaxSurface`: selectedcontent, geolocation element, fenced frame concept
- `coreMeaning`: 표준은 움직이고 있으며, 모든 새 요소가 곧바로 기초 학습 코어가 되지는 않는다.
- `whenToUse`: 호기심 확장, 브라우저 지원표와 함께 검토할 때
- `whenNotToUse`: 초급자 기본 코스, 광범위 지원이 필요한 제품 기본 경로
- `requiredContext`: `course-s7-l5`
- `exampleDirection`: “왜 본문이 아니라 부록으로 배치했는가”를 설명하는 note 형식
- `pitfalls`: 브라우저 지원 확인 없이 기본 학습 예제로 채택
- `relatedCourseLessons`: `course-s7-l5`
- `relatedEntries`: `ref-html-018`, `ref-html-014`

## CSS Reference

### `ref-css-001` CSS 문법과 규칙셋

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-syntax` / `12`
- `category/title`: `문법` / `규칙을 읽는 법`
- `scope`: 선택자, 선언, 속성, 값, 주석의 최소 구조
- `syntaxSurface`: `selector { property: value; }`
- `coreMeaning`: CSS는 “무엇에 어떤 값을 줄지”를 선언하는 언어다.
- `whenToUse`: 모든 CSS 작성의 시작점
- `whenNotToUse`: 없음
- `requiredContext`: `course-s2-l1`
- `exampleDirection`: 문단 하나의 색과 여백만 바꾸는 예시
- `pitfalls`: 중괄호, 세미콜론, 콜론 위치 실수
- `relatedCourseLessons`: `course-s2-l1`
- `relatedEntries`: `ref-css-002`, `ref-css-003`

### `ref-css-002` Cascade, Inheritance, Specificity, Layers

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-foundations` / `18`
- `category/title`: `기초 개념` / `왜 어떤 스타일이 이기는가`
- `scope`: 충돌하는 스타일의 우선순위와 상속 규칙
- `syntaxSurface`: source order, selector weight, inherited vs non-inherited, `@layer`
- `coreMeaning`: CSS는 뒤에 쓴다고 무조건 이기는 언어가 아니라 규칙이 있는 언어다.
- `whenToUse`: 스타일 충돌 디버깅, 구조 설계
- `whenNotToUse`: specificity 싸움을 키우는 방식으로 임시 해결만 반복하지 않음
- `requiredContext`: `course-s2-l2`, `course-s2-l3`
- `exampleDirection`: 같은 버튼에 class/id/inline style이 동시에 걸리는 사례
- `pitfalls`: `!important` 남용, layer 없이 거대한 전역 CSS 충돌
- `relatedCourseLessons`: `course-s2-l2`, `course-s2-l3`
- `relatedEntries`: `ref-css-003`, `ref-css-016`

### `ref-css-003` 핵심 선택자 (type, class, id, attribute, combinator)

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-selectors` / `18`
- `category/title`: `선택자` / `무엇을 고를 것인가`
- `scope`: 가장 자주 쓰는 요소 선택 방법 전체
- `syntaxSurface`: `p`, `.card`, `#hero`, `[type="email"]`, `.card a`
- `coreMeaning`: CSS의 절반은 선택자 읽기다.
- `whenToUse`: 일반 스타일링, 폼 상태 분리, 문맥 기반 선택
- `whenNotToUse`: DOM 구조에 지나치게 의존하는 긴 선택자 사슬
- `requiredContext`: `course-s2-l2`, `course-s2-l3`
- `exampleDirection`: 카드 컴포넌트에 여러 선택자 조합 적용
- `pitfalls`: ID 기반 과도한 결합, 공백/결합자 의미 혼동
- `relatedCourseLessons`: `course-s2-l2`, `course-s2-l3`
- `relatedEntries`: `ref-css-004`, `ref-html-024`

### `ref-css-004` 상태와 생성형 선택자 (pseudo-class, pseudo-element)

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-selectors` / `16`
- `category/title`: `선택자` / `상태와 생성 요소`
- `scope`: hover, focus, first-child, before/after 등 상태 기반 선택
- `syntaxSurface`: `:hover`, `:focus-visible`, `::before`, `::after`
- `coreMeaning`: 요소가 가진 상태와 문서 위치, 생성 콘텐츠를 스타일링한다.
- `whenToUse`: 버튼 상태, 포커스 표시, 장식 아이콘, 첫/마지막 항목 제어
- `whenNotToUse`: 의미를 전달해야 하는 핵심 콘텐츠를 generated content에만 넣지 않음
- `requiredContext`: `course-s2-l3`, `course-s8-l2`
- `exampleDirection`: 포커스 링, 체크 아이콘, 첫 카드 강조
- `pitfalls`: hover만 고려하고 keyboard focus를 빼먹음
- `relatedCourseLessons`: `course-s2-l3`, `course-s8-l2`
- `relatedEntries`: `ref-css-015`, `ref-html-025`

### `ref-css-005` 값, 단위, 함수, 변수

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-values` / `18`
- `category/title`: `값 체계` / `크기와 색을 표현하는 방법`
- `scope`: px, rem, %, vw, 색상 함수, `calc()`, `var()`
- `syntaxSurface`: lengths, percentages, colors, functions, custom properties
- `coreMeaning`: CSS의 힘은 속성보다 값을 유연하게 표현하는 데 있다.
- `whenToUse`: 반응형 간격, 테마 색상, 계산 기반 크기
- `whenNotToUse`: 고정값만 반복해서 유지보수성을 해치지 않음
- `requiredContext`: `course-s2-l4`, `course-s3-l2`
- `exampleDirection`: 카드 간격과 색을 변수로 통일
- `pitfalls`: `rem`과 `em` 혼동, fallback 없는 `var()` 사용
- `relatedCourseLessons`: `course-s2-l4`, `course-s3-l2`
- `relatedEntries`: `ref-css-006`, `ref-css-016`

### `ref-css-006` 색, 배경, 이미지

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-paint` / `14`
- `category/title`: `표면` / `색과 배경 구성`
- `scope`: color, background-color, background-image, size, position, repeat
- `syntaxSurface`: solid color, gradient, background layers
- `coreMeaning`: 요소의 표면 분위기를 결정하는 속성군
- `whenToUse`: 카드, 섹션, 배너, 강조 박스
- `whenNotToUse`: 가독성을 해치는 장식 배경을 기본값으로 두지 않음
- `requiredContext`: `course-s2-l4`
- `exampleDirection`: 카드 배경과 hero gradient
- `pitfalls`: 텍스트 대비 부족, 큰 배경 이미지 최적화 미흡
- `relatedCourseLessons`: `course-s2-l4`
- `relatedEntries`: `ref-css-005`, `ref-html-011`

### `ref-css-007` 타이포그래피와 텍스트

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-typography` / `18`
- `category/title`: `텍스트` / `글꼴, 줄간격, 장식`
- `scope`: `font-*`, `line-height`, `letter-spacing`, `text-*`, `white-space`, `text-overflow`
- `syntaxSurface`: typography scale, alignment, wrapping
- `coreMeaning`: 읽기 쉬운 웹은 텍스트 스타일이 안정적이다.
- `whenToUse`: 본문, 제목, 캡션, 버튼, 코드 텍스트
- `whenNotToUse`: 제목/본문 역할 차이 없이 동일한 스타일을 강제하지 않음
- `requiredContext`: `course-s2-l5`
- `exampleDirection`: 제목 체계와 본문 체계가 있는 article layout
- `pitfalls`: line-height가 너무 좁거나 너무 넓음
- `relatedCourseLessons`: `course-s2-l5`
- `relatedEntries`: `ref-html-008`, `ref-html-009`

### `ref-css-008` 박스 모델, 크기, 넘침

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-box-model` / `18`
- `category/title`: `레이아웃 기초` / `공간과 치수`
- `scope`: `width`, `height`, `min/max-*`, `margin`, `padding`, `border`, `box-sizing`, `overflow`, `aspect-ratio`
- `syntaxSurface`: content-box vs border-box, min/max sizing
- `coreMeaning`: 요소가 차지하는 공간과 안팎 여백을 제어한다.
- `whenToUse`: 거의 모든 레이아웃과 컴포넌트
- `whenNotToUse`: 넘침을 무조건 숨겨 문제를 덮지 않음
- `requiredContext`: `course-s2-l6`, `course-s3-l2`
- `exampleDirection`: 고정 폭 카드와 유연한 카드 비교
- `pitfalls`: padding이 width에 더해지는 걸 놓침, overflow hidden 남용
- `relatedCourseLessons`: `course-s2-l6`, `course-s3-l2`
- `relatedEntries`: `ref-css-009`, `ref-css-010`

### `ref-css-009` 테두리, 그림자, 효과

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-decoration` / `14`
- `category/title`: `장식` / `경계와 입체감`
- `scope`: `border-*`, `border-radius`, `box-shadow`, `opacity`, `filter`
- `syntaxSurface`: solid border, rounded corners, layered shadows
- `coreMeaning`: 컴포넌트의 경계와 깊이를 만든다.
- `whenToUse`: 카드, 모달, 버튼, 강조 박스
- `whenNotToUse`: 과한 shadow와 filter로 가독성을 해치지 않음
- `requiredContext`: `course-s2-l7`
- `exampleDirection`: 카드 세 가지 깊이 단계
- `pitfalls`: 그림자와 blur를 과도하게 사용해 무거워 보임
- `relatedCourseLessons`: `course-s2-l7`
- `relatedEntries`: `ref-css-006`, `ref-css-015`

### `ref-css-010` `display`, `position`, `z-index`, `float`

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-layout-core` / `18`
- `category/title`: `배치` / `흐름과 위치`
- `scope`: 문서 흐름, 위치 지정, 겹침 순서, 오래된 float 패턴
- `syntaxSurface`: block/inline/flex/grid, static/relative/absolute/fixed/sticky
- `coreMeaning`: 요소를 흐름 안에 둘지, 밖으로 빼서 겹치게 둘지 결정한다.
- `whenToUse`: 배지, 스티키 헤더, 오버레이, 기본 display 제어
- `whenNotToUse`: 레이아웃 전체를 position과 float만으로 해결하려 하지 않음
- `requiredContext`: `course-s3-l1`, `course-s3-l3`
- `exampleDirection`: 고정 도움말 버튼과 카드 배지
- `pitfalls`: 기준 부모 없는 absolute, z-index 전쟁
- `relatedCourseLessons`: `course-s3-l1`, `course-s3-l3`
- `relatedEntries`: `ref-css-011`, `ref-css-012`

### `ref-css-011` Flexbox

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-flex` / `18`
- `category/title`: `배치` / `한 축 중심 레이아웃`
- `scope`: 주축/교차축 정렬, 크기 분배, 줄바꿈
- `syntaxSurface`: `display:flex`, `justify-content`, `align-items`, `flex`, `gap`
- `coreMeaning`: 한 줄 또는 한 축 중심 배치를 빠르게 해결한다.
- `whenToUse`: 메뉴, 버튼 그룹, 카드 행, 폼 행 정렬
- `whenNotToUse`: 표나 명확한 행/열 구조를 모두 Flex로만 해결하지 않음
- `requiredContext`: `course-s3-l4`
- `exampleDirection`: CTA 버튼 묶음과 카드 row
- `pitfalls`: 축 개념 혼동, 자식에 flex 속성 과도 적용
- `relatedCourseLessons`: `course-s3-l4`
- `relatedEntries`: `ref-css-012`

### `ref-css-012` Grid, Alignment, Gap

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-grid` / `18`
- `category/title`: `배치` / `2차원 레이아웃`
- `scope`: 행/열 정의, fr 단위, 영역, 공통 정렬 속성
- `syntaxSurface`: `grid-template-columns`, `repeat`, `minmax`, `place-items`, `gap`
- `coreMeaning`: 행과 열을 동시에 제어하는 2차원 배치 도구
- `whenToUse`: 카드 목록, 대시보드, 본문/사이드바 레이아웃
- `whenNotToUse`: 단순 한 줄 정렬에 과하게 사용하지 않음
- `requiredContext`: `course-s3-l5`
- `exampleDirection`: 모바일 1열, 데스크톱 3열 그리드
- `pitfalls`: auto-fit/auto-fill 차이 없이 복사 사용
- `relatedCourseLessons`: `course-s3-l5`
- `relatedEntries`: `ref-css-011`, `ref-css-015`

### `ref-css-013` 리스트, 표, 폼 컨트롤 스타일

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-ui-elements` / `14`
- `category/title`: `기본 요소 스타일링` / `목록, 표, 폼`
- `scope`: `list-style-*`, `table-layout`, `border-collapse`, `appearance`, `accent-color`
- `syntaxSurface`: bullets, table rendering, native control tuning
- `coreMeaning`: 브라우저 기본 UI의 모양을 필요한 만큼만 조정한다.
- `whenToUse`: 체크박스 색상, 표 경계, 목록 마커 조절
- `whenNotToUse`: 기본 접근성 행동을 깨뜨리며 네이티브 컨트롤을 과도 커스터마이즈하지 않음
- `requiredContext`: `course-s1-l7`, `course-s1-l8`, `course-s8-l2`
- `exampleDirection`: 읽기 쉬운 데이터 표와 체크박스 테마 색
- `pitfalls`: appearance 제거 후 포커스/상태 스타일을 안 넣음
- `relatedCourseLessons`: `course-s1-l7`, `course-s1-l8`, `course-s8-l2`
- `relatedEntries`: `ref-html-015`, `ref-html-017`

### `ref-css-014` Transform, Transition, Animation

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-motion` / `16`
- `category/title`: `움직임` / `변형과 전환`
- `scope`: `transform`, `transition`, `animation`, `@keyframes`
- `syntaxSurface`: hover lift, fade, slide, spin
- `coreMeaning`: 위치를 다시 계산하지 않고도 부드러운 시각 변화를 만든다.
- `whenToUse`: hover 피드백, 로딩, 진입 전환, 소규모 모션
- `whenNotToUse`: 학습 흐름을 방해할 만큼 과도한 애니메이션
- `requiredContext`: `course-s2-l7`, `course-s3-l5`
- `exampleDirection`: 카드 hover lift와 부드러운 등장 효과
- `pitfalls`: 모든 속성에 transition, reduced motion 미고려
- `relatedCourseLessons`: `course-s2-l7`, `course-s3-l5`
- `relatedEntries`: `ref-css-015`

### `ref-css-015` 핵심 at-rule와 반응형 패턴 (`@media`, `@supports`, `@font-face`, `@layer`, `@container`, `@scope`, `@property`, `@page`, `@starting-style`, `@view-transition`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-at-rules` / `20`
- `category/title`: `구조와 조건` / `언제 이 스타일을 적용할 것인가`
- `scope`: 조건부 적용, 폰트 선언, 계층과 범위, 고급 전환
- `syntaxSurface`: media query, feature query, container query, layer, font-face
- `coreMeaning`: CSS는 같은 규칙만 쓰는 것이 아니라 조건과 범위를 설계하는 언어다.
- `whenToUse`: 반응형, 기능 지원 분기, 테마 구조화, 폰트 로딩
- `whenNotToUse`: 간단한 문제를 지나치게 많은 규칙 블록으로 복잡하게 만들지 않음
- `requiredContext`: `course-s3-l5`, `course-s8-l5`
- `exampleDirection`: 카드 컴포넌트의 container query와 전역 layer 구조
- `pitfalls`: breakpoint만 늘리고 정보 구조 문제를 해결하지 않음
- `relatedCourseLessons`: `course-s3-l5`, `course-s8-l5`
- `relatedEntries`: `ref-css-002`, `ref-css-016`

### `ref-css-016` CSS 구조화, 접근성, 디버깅

- `track/domain/groupId/estimatedMinutes`: `reference` / `css` / `css-ops` / `18`
- `category/title`: `운영 패턴` / `읽기 쉽고 접근 가능한 CSS`
- `scope`: naming, token usage, focus style, reduced motion, DevTools inspection
- `syntaxSurface`: class naming, custom properties, focus-visible, prefers-reduced-motion
- `coreMeaning`: 좋은 CSS는 예쁘기만 한 CSS가 아니라 유지보수 가능한 CSS다.
- `whenToUse`: 프로젝트 규모가 커질 때, 디자인 시스템 감각을 만들 때
- `whenNotToUse`: 임시 스타일이 쌓였는데도 정리 시점을 끝없이 미루지 않음
- `requiredContext`: `course-s8-l2`, `course-s8-l5`
- `exampleDirection`: 토큰과 layer를 가진 작은 CSS 구조 예시
- `pitfalls`: focus outline 제거, 명명 규칙 없이 클래스 폭증
- `relatedCourseLessons`: `course-s8-l2`, `course-s8-l5`
- `relatedEntries`: `ref-css-002`, `ref-css-015`

## JavaScript Reference

### `ref-js-001` 브라우저에서 JS가 실행되는 방식 (`<script>`, `defer`, `type="module"`, strict mode, event loop`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-runtime` / `18`
- `category/title`: `실행 환경` / `언제 실행되고 무엇을 기다리는가`
- `scope`: 스크립트 로딩 시점, 모듈 로딩, 엄격 모드, 이벤트 루프 큰 그림
- `syntaxSurface`: inline script, deferred external script, ES module entry
- `coreMeaning`: JavaScript는 브라우저가 정한 타이밍과 큐 안에서 실행된다.
- `whenToUse`: 초기 구조 설계, DOM 준비 시점 판단, 모듈 진입점 작성
- `whenNotToUse`: 로딩 시점을 이해하지 않은 채 임의로 script를 여기저기 배치하지 않음
- `requiredContext`: `course-s4-l1`, `course-s7-l1`
- `exampleDirection`: defer 유무에 따른 실행 순서 비교
- `pitfalls`: DOM 생성 전 요소 접근, module과 일반 script 문법 혼동
- `relatedCourseLessons`: `course-s4-l1`, `course-s7-l1`
- `relatedEntries`: `ref-html-002`, `ref-js-008`, `ref-js-009`

### `ref-js-002` 값, 타입, 변수

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-language-basics` / `16`
- `category/title`: `언어 기초` / `값을 저장하고 다시 쓰기`
- `scope`: primitive values, reference values, `let`, `const`, `typeof`
- `syntaxSurface`: declarations, literals, type checks
- `coreMeaning`: JS 프로그램은 결국 값의 이동과 변환이다.
- `whenToUse`: 모든 로직의 시작점
- `whenNotToUse`: `var` 중심 설명을 기본 경로로 두지 않음
- `requiredContext`: `course-s4-l2`
- `exampleDirection`: 사용자 정보와 계산값 변수 예시
- `pitfalls`: `undefined`와 `null` 의미 혼동, 상수 재할당
- `relatedCourseLessons`: `course-s4-l2`
- `relatedEntries`: `ref-js-003`, `ref-js-004`

### `ref-js-003` 연산자와 제어 흐름

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-language-basics` / `16`
- `category/title`: `언어 기초` / `계산하고 분기하기`
- `scope`: arithmetic, comparison, logical operators, if/switch, loops
- `syntaxSurface`: comparison chains, boolean expressions, conditional blocks
- `coreMeaning`: 데이터에 따라 다른 결과를 내는 가장 기본적인 구조
- `whenToUse`: 판단, 분기, 반복, 조건 렌더링 전 로직
- `whenNotToUse`: 중첩이 너무 깊어 읽기 어려운 조건문을 방치하지 않음
- `requiredContext`: `course-s4-l3`, `course-s4-l4`, `course-s4-l5`
- `exampleDirection`: 점수 판별과 목록 반복 출력
- `pitfalls`: `=`/`===` 혼동, 조건식과 결과 블록 분리 실패
- `relatedCourseLessons`: `course-s4-l3`, `course-s4-l4`, `course-s4-l5`
- `relatedEntries`: `ref-js-002`, `ref-js-005`

### `ref-js-004` 함수, 스코프, 클로저

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-functions` / `18`
- `category/title`: `함수` / `기능에 이름 붙이기`
- `scope`: declaration, expression, arrow function, parameters, return, lexical scope
- `syntaxSurface`: reusable helper, callback, closure note
- `coreMeaning`: 함수는 코드를 묶고, 입력과 출력을 분리하고, 상태를 캡슐화한다.
- `whenToUse`: 중복 제거, 이벤트 처리, 렌더 함수, 데이터 변환
- `whenNotToUse`: 너무 많은 일을 한 함수 하나로 모든 책임을 몰지 않음
- `requiredContext`: `course-s4-l6`
- `exampleDirection`: 점수 평균 계산 함수와 카운터 클로저 예시
- `pitfalls`: return 누락, 바깥 변수에 과도 의존
- `relatedCourseLessons`: `course-s4-l6`
- `relatedEntries`: `ref-js-005`, `ref-js-009`

### `ref-js-005` 배열, 객체, 구조 분해, rest/spread

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-data-structures` / `18`
- `category/title`: `데이터 구조` / `묶고 꺼내고 복사하기`
- `scope`: arrays, objects, destructuring, spread, basic array methods
- `syntaxSurface`: list transform, object copy/update
- `coreMeaning`: 앱 데이터 대부분은 배열과 객체로 표현된다.
- `whenToUse`: 목록 처리, 설정 객체, 상태 복사
- `whenNotToUse`: 얕은 복사와 깊은 구조를 같은 것으로 착각하지 않음
- `requiredContext`: `course-s4-l5`, `course-s4-l6`
- `exampleDirection`: todo 배열 추가/수정 예시
- `pitfalls`: 객체와 배열의 참조 공유를 놓침
- `relatedCourseLessons`: `course-s4-l5`, `course-s4-l6`
- `relatedEntries`: `ref-js-004`, `ref-js-006`, `ref-js-016`

### `ref-js-006` 내장 객체와 컬렉션 (`Map`, `Set`, `Date`, `JSON`, 문자열/배열 메서드`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-builtins` / `18`
- `category/title`: `내장 도구` / `언어가 이미 제공하는 도구`
- `scope`: built-ins commonly useful in browser apps
- `syntaxSurface`: unique sets, key-value maps, JSON parse/stringify, date formatting basics
- `coreMeaning`: 반복해서 직접 만들 필요 없는 공통 기능이 이미 언어에 들어 있다.
- `whenToUse`: 중복 제거, ID 인덱싱, 날짜 처리, 저장 직렬화
- `whenNotToUse`: 지나치게 추상적인 자료구조를 초급자 기본 경로에 강요하지 않음
- `requiredContext`: `course-s4-l6`, `course-s6-l4`
- `exampleDirection`: 중복 태그 제거와 localStorage JSON 처리
- `pitfalls`: Date 문자열 파싱을 브라우저마다 같을 거라 믿음
- `relatedCourseLessons`: `course-s4-l6`, `course-s6-l4`
- `relatedEntries`: `ref-js-005`, `ref-js-016`

### `ref-js-007` 클래스, 프로토타입, 에러 처리

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-intermediate` / `18`
- `category/title`: `중급 언어` / `객체 생성과 실패 다루기`
- `scope`: class syntax, prototype mental model, `try/catch`, custom error basics
- `syntaxSurface`: class constructor/methods, throw/catch
- `coreMeaning`: JS의 객체 모델과 에러 전파 방식을 이해하면 복잡한 코드를 읽기 쉬워진다.
- `whenToUse`: 구조화된 객체 표현, 실패 경로 명시
- `whenNotToUse`: 초급 UI 예제 대부분에 class를 의무적으로 넣지 않음
- `requiredContext`: `course-s4-l6`, `course-s7-l3`
- `exampleDirection`: 간단한 Timer class와 잘못된 입력 에러 처리
- `pitfalls`: class가 다른 모든 객체 패턴보다 무조건 낫다고 생각함
- `relatedCourseLessons`: `course-s4-l6`, `course-s7-l3`
- `relatedEntries`: `ref-js-004`, `ref-js-009`

### `ref-js-008` 모듈과 파일 분리

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-modules` / `16`
- `category/title`: `구조화` / `파일을 나누는 기준`
- `scope`: import/export, entry file, shared utility, feature split
- `syntaxSurface`: named export, default export note, browser module import
- `coreMeaning`: 큰 파일 하나보다 책임이 나뉜 작은 모듈 여러 개가 유지보수에 유리하다.
- `whenToUse`: 프로젝트가 여러 기능으로 커질 때
- `whenNotToUse`: 극단적으로 잘게 쪼개서 오히려 읽기 어렵게 만들지 않음
- `requiredContext`: `course-s8-l5`
- `exampleDirection`: data, render, events 파일 3개로 쪼갠 예시
- `pitfalls`: 순환 참조, 상대 경로 지옥
- `relatedCourseLessons`: `course-s8-l5`
- `relatedEntries`: `ref-js-001`, `ref-js-019`

### `ref-js-009` Promise와 `async/await`

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-async` / `18`
- `category/title`: `비동기` / `나중에 오는 값을 다루기`
- `scope`: Promise states, chaining, async functions, error handling
- `syntaxSurface`: `then/catch/finally`, `async/await`
- `coreMeaning`: 비동기 코드는 값을 나중에 받는다는 전제를 코드 구조에 반영해야 한다.
- `whenToUse`: 네트워크, 권한 요청, 지연 실행, 비동기 초기화
- `whenNotToUse`: 단순 동기 계산에 Promise를 불필요하게 감싸지 않음
- `requiredContext`: `course-s7-l1`, `course-s7-l2`, `course-s7-l3`
- `exampleDirection`: 지연 응답을 기다려 화면 상태를 바꾸는 예시
- `pitfalls`: await 누락, catch 없는 비동기 흐름
- `relatedCourseLessons`: `course-s7-l1`, `course-s7-l2`, `course-s7-l3`
- `relatedEntries`: `ref-js-010`, `ref-js-019`

### `ref-js-010` `fetch`, JSON, 네트워크 응답

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-network` / `18`
- `category/title`: `네트워크` / `브라우저에서 데이터 받기`
- `scope`: request/response, status handling, JSON parsing, retries basics
- `syntaxSurface`: `fetch(url)`, `response.ok`, `await response.json()`
- `coreMeaning`: 데이터를 받아오는 코드는 성공/실패/빈 결과를 모두 고려해야 한다.
- `whenToUse`: 공개 API 호출, 정적 JSON 파일 로드
- `whenNotToUse`: 네트워크 실패를 무시한 채 happy path만 구현하지 않음
- `requiredContext`: `course-s7-l4`, `course-s7-l5`
- `exampleDirection`: 검색 결과 카드 렌더링
- `pitfalls`: `response.ok` 확인 누락, JSON 구조 확인 안 함
- `relatedCourseLessons`: `course-s7-l4`, `course-s7-l5`
- `relatedEntries`: `ref-js-009`, `ref-js-016`

### `ref-js-011` DOM 선택과 탐색

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-dom` / `16`
- `category/title`: `DOM` / `무엇을 읽고 바꿀지 찾기`
- `scope`: `querySelector`, `querySelectorAll`, parent/child traversal
- `syntaxSurface`: CSS selector based DOM queries
- `coreMeaning`: DOM 조작은 “어떤 요소를 잡느냐”에서 절반이 결정된다.
- `whenToUse`: 모든 DOM 기반 인터랙션
- `whenNotToUse`: 구조가 쉽게 바뀌는 깊은 CSS 선택자에 과도하게 의존하지 않음
- `requiredContext`: `course-s5-l1`
- `exampleDirection`: 카드 안 버튼과 메시지 영역 찾기
- `pitfalls`: 한 개와 여러 개 선택 결과 타입 차이를 놓침
- `relatedCourseLessons`: `course-s5-l1`
- `relatedEntries`: `ref-html-024`, `ref-js-012`

### `ref-js-012` 텍스트, 속성, 클래스, 스타일 조작

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-dom` / `16`
- `category/title`: `DOM` / `보이는 내용을 바꾸기`
- `scope`: `textContent`, `innerHTML`, attributes, `classList`, inline styles
- `syntaxSurface`: content swap, link update, class toggle
- `coreMeaning`: DOM 조작은 내용, 속성, 상태 클래스로 나누어 생각해야 안전하다.
- `whenToUse`: 문구 변경, 이미지 대체, 상태 표시, 시각 토글
- `whenNotToUse`: 구조 변경이 잦은 내용을 `innerHTML`로만 계속 다시 그리지 않음
- `requiredContext`: `course-s5-l2`, `course-s5-l3`
- `exampleDirection`: 버튼 클릭으로 경고 박스 열기/닫기
- `pitfalls`: class 대신 inline style 남용, 사용자 입력을 innerHTML로 바로 넣음
- `relatedCourseLessons`: `course-s5-l2`, `course-s5-l3`
- `relatedEntries`: `ref-js-011`, `ref-js-013`

### `ref-js-013` 요소 생성, 제거, 렌더링

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-dom` / `18`
- `category/title`: `DOM` / `목록을 그리는 패턴`
- `scope`: `createElement`, append/remove, template cloning, render loop basics
- `syntaxSurface`: create node, set content, append to list
- `coreMeaning`: 앱 UI는 결국 상태를 DOM 노드 묶음으로 바꾸는 일이다.
- `whenToUse`: 동적 목록, 카드 렌더링, 빈 상태 전환
- `whenNotToUse`: 작은 변경도 매번 전체 DOM을 무식하게 갈아엎지 않음
- `requiredContext`: `course-s5-l4`
- `exampleDirection`: 할 일 목록 렌더 함수
- `pitfalls`: 매 렌더마다 리스너를 중복 연결함
- `relatedCourseLessons`: `course-s5-l4`
- `relatedEntries`: `ref-html-022`, `ref-js-014`

### `ref-js-014` 이벤트 기본과 위임

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-events` / `18`
- `category/title`: `이벤트` / `사용자 행동을 잡는 법`
- `scope`: addEventListener, event object, bubbling, delegation, default actions
- `syntaxSurface`: click/input/submit listeners and target-based branching
- `coreMeaning`: 이벤트는 DOM 구조와 함께 읽어야 이해된다.
- `whenToUse`: 버튼 동작, 입력 미리보기, 목록 액션, 모달 닫기
- `whenNotToUse`: 동적 목록에 항목별 리스너를 과도하게 붙이지 않음
- `requiredContext`: `course-s5-l5`, `course-s5-l6`
- `exampleDirection`: 체크리스트 항목 완료/삭제 처리
- `pitfalls`: `preventDefault`와 `stopPropagation`을 목적 없이 남용
- `relatedCourseLessons`: `course-s5-l5`, `course-s5-l6`
- `relatedEntries`: `ref-html-021`, `ref-js-015`

### `ref-js-015` 폼, 검증, 상태 모델

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-state` / `18`
- `category/title`: `상태` / `입력값에서 앱 상태까지`
- `scope`: form submit handling, validation, UI state vs data state
- `syntaxSurface`: read values, validate, update state, rerender
- `coreMeaning`: 폼 처리는 단순 입력 읽기가 아니라 상태 흐름 설계다.
- `whenToUse`: 메모 앱, 검색 폼, 설정 화면
- `whenNotToUse`: DOM 내용을 그대로 데이터 진실로 취급하지 않음
- `requiredContext`: `course-s6-l1`, `course-s6-l2`, `course-s6-l3`
- `exampleDirection`: 오류 메시지가 있는 메모 입력 폼
- `pitfalls`: 검증 실패와 성공 상태를 분리하지 않음
- `relatedCourseLessons`: `course-s6-l1`, `course-s6-l2`, `course-s6-l3`
- `relatedEntries`: `ref-html-017`, `ref-js-016`

### `ref-js-016` 저장, URL, 히스토리 (`localStorage`, `sessionStorage`, `URLSearchParams`, `history`, `location`)

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-browser-state` / `18`
- `category/title`: `브라우저 상태` / `남기고 복원하고 공유하기`
- `scope`: storage APIs, URL state, history navigation
- `syntaxSurface`: save/load JSON, set hash/query, push/replace state concept
- `coreMeaning`: 상태를 화면 밖에도 남겨야 새로고침과 공유가 가능해진다.
- `whenToUse`: 사용자 설정, 필터 상태, 임시 데이터 보존
- `whenNotToUse`: 민감한 데이터를 localStorage에 평문으로 저장하지 않음
- `requiredContext`: `course-s6-l4`, `course-s6-l5`
- `exampleDirection`: 필터가 URL에 반영되는 목록 앱
- `pitfalls`: 저장 복원 시 기본값 병합을 잊음
- `relatedCourseLessons`: `course-s6-l4`, `course-s6-l5`
- `relatedEntries`: `ref-js-015`, `ref-js-010`

### `ref-js-017` timer, clipboard, geolocation, observers

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-web-apis` / `18`
- `category/title`: `브라우저 API` / `앱을 넓혀 주는 작은 도구들`
- `scope`: `setTimeout`, `setInterval`, clipboard API, geolocation API, IntersectionObserver basics
- `syntaxSurface`: delayed actions, copy button, viewport detection, location fetch
- `coreMeaning`: 브라우저는 DOM과 fetch 말고도 많은 기능을 제공한다.
- `whenToUse`: 복사 버튼, 자동 갱신, 스크롤 감지, 위치 기반 기능
- `whenNotToUse`: 권한이 필요한 API를 무조건 페이지 로드 시점에 호출하지 않음
- `requiredContext`: `course-s7-l5`
- `exampleDirection`: 복사 버튼, 무한 스크롤 관찰, 위치 가져오기 예시
- `pitfalls`: interval 정리 누락, 권한 거부 경로 미처리
- `relatedCourseLessons`: `course-s7-l5`
- `relatedEntries`: `ref-html-026`, `ref-js-009`

### `ref-js-018` 작은 앱 구조와 렌더링 패턴

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-app-architecture` / `18`
- `category/title`: `앱 구조` / `state -> render -> event`
- `scope`: small app loop, single source of truth, render functions, derived state
- `syntaxSurface`: state object, update function, render function, event handlers
- `coreMeaning`: 프레임워크 없이도 작은 앱 구조는 일정한 패턴을 가진다.
- `whenToUse`: todo, timer, tab UI, filter list
- `whenNotToUse`: 전역 변수와 DOM 조작을 여기저기 흩뿌린 상태로 방치하지 않음
- `requiredContext`: `course-s5-l4`, `course-s6-l3`, `course-s8-l5`
- `exampleDirection`: 체크리스트 앱 구조 분해
- `pitfalls`: 상태와 DOM을 서로 진실 원본처럼 둘 다 수정함
- `relatedCourseLessons`: `course-s5-l4`, `course-s6-l3`, `course-s8-l5`
- `relatedEntries`: `ref-js-013`, `ref-js-015`, `ref-js-019`

### `ref-js-019` 디버깅, 구조화, 품질

- `track/domain/groupId/estimatedMinutes`: `reference` / `javascript` / `js-app-architecture` / `18`
- `category/title`: `품질` / `읽기 쉽고 고치기 쉬운 JS`
- `scope`: naming, guard clauses, logging, breakpoints, file split, residual risk checks
- `syntaxSurface`: early return, named helpers, console grouping, devtools breakpoints
- `coreMeaning`: 좋은 JS는 돌아가기만 하는 JS가 아니라 이해 가능한 JS다.
- `whenToUse`: 기능이 하나 이상 붙기 시작한 모든 프로젝트
- `whenNotToUse`: “나중에 정리”만 반복하며 구조 문제를 무시하지 않음
- `requiredContext`: `course-s8-l3`, `course-s8-l5`, `course-s9-l3`
- `exampleDirection`: before/after 리팩터링 비교
- `pitfalls`: 로그를 지우지 않거나, 반대로 디버깅 정보 없이 추측으로만 고침
- `relatedCourseLessons`: `course-s8-l3`, `course-s8-l5`, `course-s9-l3`
- `relatedEntries`: `ref-css-016`, `ref-js-008`, `ref-js-018`

---

## 다음 단계 연결

이 문서 다음 단계에서는 아래 작업으로 이어간다.

1. 이 브리프를 기준으로 실제 본문 레슨 데이터를 작성한다.
2. 코스 레슨과 레퍼런스 엔트리를 현재 앱 콘텐츠 스키마에 매핑한다.
3. 샘플 레슨을 폐기하고 새 사이드바 정보 구조에 맞는 실제 콘텐츠로 교체한다.
4. 필요하면 레퍼런스 전용 탐색 UX와 교차 링크 UI를 추가한다.
