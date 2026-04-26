# Curriculum Outline

## 문서 목적

이 문서는 이 프로젝트의 새 커리큘럼 구조를 확정하기 위한 기준선이다.  
기존 샘플 레슨은 더 이상 기준으로 삼지 않고, 아래 두 축을 동시에 만족하는 구조를 목표로 한다.

- 앞에서부터 차례대로 따라가는 `입문 코스`
- 필요할 때 펼쳐서 찾아보는 `레퍼런스 북`

핵심 원칙은 다음과 같다.

- 대상은 프로그래밍을 처음 배우는 한국어 사용자다.
- 모든 설명은 결과 중심, 실습 중심, 초급자 친화적 문장으로 쓴다.
- 코스 레슨은 `5~10분짜리 미세 레슨`으로 잘게 나눈다.
- 레퍼런스는 책처럼 길게 읽을 수 있게 설계하되, 나중에 데이터화하기 쉽게 구조화한다.
- 범위는 `현대 표준 브라우저 환경의 HTML, CSS, JavaScript`로 제한한다.
- 프레임워크 대신 `Vanilla Web`에 집중한다.

## 전체 구조

### Part A. Guided Course

완전 초급자가 순서대로 따라가며 웹의 기본기를 쌓는 선형 학습 경로다.  
각 Stage는 `목표 -> 모듈 -> 레슨 -> 마일스톤 프로젝트` 순서로 설계한다.

### Part B. Reference Library

코스 뒤에서 펼쳐보는 사전형 자료다.  
HTML은 `태그와 속성 중심`, CSS는 `개념과 속성군 중심`, JavaScript는 `언어 + DOM + 브라우저 API 중심`으로 묶는다.

---

## Part A. Guided Course

## Stage 0. 웹과 브라우저에 익숙해지기

**목표**

- 웹 페이지가 파일 조합으로 만들어진다는 감각을 잡는다.
- 브라우저에서 `수정 -> 저장 -> 새로고침 -> 확인` 루프를 익힌다.
- 학습 앱의 설명 탭과 실습 탭 사용법을 안다.

**모듈**

### Module 0-1. 웹의 최소 개념

- 웹 페이지와 웹사이트
- 브라우저가 HTML, CSS, JavaScript를 읽는 방식
- 파일, 폴더, URL, 경로의 기초
- 개발자 도구와 실습 워크벤치 사용법

**Stage 종료 후 할 수 있는 것**

- 파일 하나를 열고 수정해 화면 변화가 생기는 과정을 이해한다.
- 학습 앱 안에서 직접 코드를 바꾸고 결과를 확인한다.

---

## Stage 1. HTML 기초와 문서 구조

**목표**

- HTML 문서의 뼈대를 이해하고, 읽을 수 있는 단일 페이지를 만든다.
- 자주 쓰는 기본 태그를 목적에 맞게 구분해 쓴다.

**모듈**

### Module 1-1. 문서의 뼈대

- `<!doctype html>`
- `<html>`, `<head>`, `<body>`
- `<title>`, `<meta>`, `<link>`, `<style>`, `<script>`의 위치 감각

### Module 1-2. 읽히는 본문 만들기

- 제목과 문단
- 줄바꿈과 구분선
- 강조, 인용, 코드 조각, 시간, 약어

### Module 1-3. 자주 쓰는 콘텐츠 블록

- 링크
- 이미지와 figure
- 순서 없는 목록, 순서 있는 목록, 설명 목록
- `div`와 `span`

### Module 1-4. 시맨틱 구조 입문

- `header`, `main`, `footer`
- `section`, `article`, `nav`, `aside`
- `address`, `figure`, `blockquote`

### Module 1-5. 데이터와 입력의 입구

- 표의 기본 구조
- 폼의 기본 구조
- `label`, `input`, `button`의 첫 사용

**마일스톤 프로젝트 1**

- 이름: `자기소개 단일 페이지`
- 결과물: 제목, 소개 문단, 링크, 이미지, 목록, 연락 폼 자리, 간단한 표가 들어간 한 페이지
- 핵심 기술: 문서 뼈대, 텍스트 태그, 링크, 이미지, 목록, 시맨틱 구조

**Stage 종료 후 할 수 있는 것**

- HTML 문서 한 장을 처음부터 끝까지 읽고 구성할 수 있다.
- 의미에 맞는 태그와 그냥 묶는 태그를 구분할 수 있다.

---

## Stage 2. CSS 기초와 시각 스타일

**목표**

- HTML에 색, 글꼴, 여백, 테두리 같은 기본 스타일을 입힌다.
- 선택자와 클래스의 역할을 이해한다.

**모듈**

### Module 2-1. CSS를 붙이는 방법

- 인라인 스타일과 `<style>`
- 기본 규칙셋 구조
- 태그 선택자, 클래스 선택자, ID 선택자

### Module 2-2. 색과 텍스트

- 색상 값
- 배경색과 배경 이미지의 기초
- 글꼴, 크기, 굵기, 줄간격, 정렬

### Module 2-3. 박스 모델

- `width`, `height`
- `margin`, `padding`, `border`
- `box-sizing`

### Module 2-4. 블록의 표정 만들기

- 테두리, 둥근 모서리, 그림자
- hover 상태의 첫 경험
- 버튼과 카드처럼 보이게 만들기

### Module 2-5. 선택자 읽기 훈련

- 후손 선택자
- 묶음 선택자
- 상태 선택자
- `class`를 설계하는 감각

**마일스톤 프로젝트 2**

- 이름: `프로필 카드와 소개 섹션`
- 결과물: 카드형 소개 박스, 버튼, 링크 상태, 강조 텍스트가 있는 짧은 랜딩 섹션
- 핵심 기술: 선택자, 클래스, 색상, 텍스트, 박스 모델, hover

**Stage 종료 후 할 수 있는 것**

- HTML에 기본적인 시각 스타일을 입힐 수 있다.
- 클래스 이름을 중심으로 스타일을 반복 적용할 수 있다.

---

## Stage 3. CSS 레이아웃과 반응형

**목표**

- 화면에서 요소가 어떻게 흐르고 배치되는지 이해한다.
- 모바일과 데스크톱에서 무너지지 않는 레이아웃을 만든다.

**모듈**

### Module 3-1. 흐름과 display

- 일반 문서 흐름
- 블록과 인라인
- `display` 기초

### Module 3-2. 크기와 넘침

- `min/max-width`
- `overflow`
- 퍼센트, `rem`, `vw`, `vh`

### Module 3-3. 위치와 겹침

- `position`
- `top/right/bottom/left`
- `z-index`

### Module 3-4. Flexbox

- 주축과 교차축
- 정렬
- 간격
- 카드 행, 메뉴, 버튼 그룹

### Module 3-5. Grid

- 행과 열
- 비율 기반 배치
- 영역 개념
- 카드 목록과 2단 레이아웃

### Module 3-6. 반응형과 작은 움직임

- `@media`
- breakpoint 감각
- `transition`과 `transform`의 입문

**마일스톤 프로젝트 3**

- 이름: `반응형 랜딩 페이지`
- 결과물: hero, 기능 카드, CTA, footer가 포함된 1페이지 랜딩
- 핵심 기술: Flexbox, Grid, 반응형 단위, 미디어 쿼리

**Stage 종료 후 할 수 있는 것**

- 레이아웃이 왜 깨지는지 추적할 수 있다.
- 작은 화면과 큰 화면에서 모두 읽히는 구성을 만들 수 있다.

---

## Stage 4. JavaScript 언어 기초

**목표**

- 브라우저 콘솔에서 값을 다루고, 조건과 반복, 함수로 로직을 쓴다.
- 화면을 건드리기 전에 언어 자체의 사고를 먼저 익힌다.

**모듈**

### Module 4-1. JavaScript를 만나는 법

- `<script>`의 위치
- 콘솔 출력
- 주석

### Module 4-2. 값과 변수

- 문자열, 숫자, 불리언, `null`, `undefined`
- `let`, `const`
- 기본 연산자

### Module 4-3. 조건과 비교

- `if`, `else if`, `else`
- 비교 연산자와 논리 연산자
- truthy / falsy 감각

### Module 4-4. 반복과 묶음

- `for`, `while`
- 배열과 객체
- 인덱스와 속성 접근

### Module 4-5. 함수

- 매개변수와 반환값
- 작은 기능 쪼개기
- 같은 일을 다시 쓰지 않는 이유

### Module 4-6. 작은 문제 해결 패턴

- 점수 계산
- 문자열 조합
- 조건에 따라 다른 결과 만들기

**마일스톤 프로젝트 4**

- 이름: `콘솔 미니 문제집`
- 결과물: 나이 판별, 평균 계산, 간단한 반복 출력, 문자열 조합 등의 작은 로직 모음
- 핵심 기술: 변수, 조건문, 반복문, 배열, 객체, 함수

**Stage 종료 후 할 수 있는 것**

- 브라우저 콘솔에서 작은 문제를 코드로 풀 수 있다.
- 화면이 없어도 로직을 단계적으로 설명할 수 있다.

---

## Stage 5. DOM과 이벤트

**목표**

- HTML 문서를 JavaScript로 읽고 바꾸는 방법을 익힌다.
- 클릭과 입력에 반응하는 인터랙션을 만든다.

**모듈**

### Module 5-1. DOM 읽기

- DOM 트리 감각
- `querySelector`
- 요소 하나와 여러 개 찾기

### Module 5-2. 내용 바꾸기

- 텍스트 바꾸기
- 속성 읽기/쓰기
- 클래스 토글
- 인라인 스타일 조작

### Module 5-3. 요소 추가와 제거

- `createElement`
- `append`
- `remove`
- 목록 렌더링 기초

### Module 5-4. 이벤트

- 클릭 이벤트
- 입력 이벤트
- 제출 이벤트
- `preventDefault`

### Module 5-5. 이벤트 흐름

- 이벤트 객체
- 버블링
- 이벤트 위임

### Module 5-6. 작은 인터랙션 패턴

- 열고 닫기
- 카운터
- 체크리스트
- 탭 UI의 구조

**마일스톤 프로젝트 5**

- 이름: `인터랙티브 체크리스트`
- 결과물: 항목 추가, 완료 표시, 개수 표시, 비어 있을 때 안내 문구가 있는 작은 앱
- 핵심 기술: DOM 선택, 요소 생성, 이벤트, 클래스 토글, 상태 표시

**Stage 종료 후 할 수 있는 것**

- 버튼 클릭과 입력값 변화를 화면에 연결할 수 있다.
- DOM을 직접 건드리는 코드와 데이터 상태를 구분하기 시작한다.

---

## Stage 6. 폼, 상태, 저장

**목표**

- 사용자의 입력을 다루고, 상태를 저장하고, 새로고침 후에도 이어지는 경험을 만든다.

**모듈**

### Module 6-1. 폼 흐름 완성

- 폼 제출
- 입력값 읽기
- 메시지 출력

### Module 6-2. 유효성 검사

- 필수 입력
- 길이 검사
- 형식 검사
- 오류 메시지 문구

### Module 6-3. 상태 이해하기

- 데이터 상태와 화면 상태
- 선택 상태
- 로딩/성공/오류 상태

### Module 6-4. 브라우저 저장

- `localStorage`
- 직렬화와 역직렬화
- 저장 실패에 대비하기

### Module 6-5. URL 상태

- hash
- `URLSearchParams`
- 현재 상태를 공유 가능한 주소로 바꾸기

### Module 6-6. 상태 기반 미니 앱

- 입력 -> 상태 업데이트 -> 화면 다시 그리기
- 새로고침 후 복원

**마일스톤 프로젝트 6**

- 이름: `메모 또는 할 일 앱`
- 결과물: 입력, 목록 표시, 완료/삭제, 저장 복원, 빈 상태 안내를 가진 앱
- 핵심 기술: 폼 처리, 검증, 상태 모델, localStorage, URL 상태

**Stage 종료 후 할 수 있는 것**

- 사용자가 입력한 내용을 구조화해서 저장하고 복원할 수 있다.
- 단순 DOM 조작을 넘어 상태 중심으로 작은 앱을 설명할 수 있다.

---

## Stage 7. 비동기, fetch, 핵심 Web API

**목표**

- 나중에 도착하는 데이터를 기다리는 법을 익힌다.
- 네트워크와 브라우저 API를 이용해 앱의 범위를 넓힌다.

**모듈**

### Module 7-1. 비동기 감각

- 동기와 비동기
- callback의 한계
- Promise의 약속 모델

### Module 7-2. `async/await`

- `await`
- `try/catch`
- 실패했을 때의 흐름

### Module 7-3. `fetch`와 JSON

- 요청 보내기
- 응답 읽기
- 데이터 구조 확인하기

### Module 7-4. 화면 상태 설계

- 로딩 상태
- 오류 상태
- 빈 결과 상태
- 다시 시도 버튼

### Module 7-5. 작은 브라우저 API 모음

- timer
- clipboard
- URL/history
- geolocation
- observer 계열

### Module 7-6. 외부 데이터를 쓰는 미니 앱

- 검색 결과 표시
- 카드 렌더링
- 실패 문구와 재시도 UX

**마일스톤 프로젝트 7**

- 이름: `API 기반 정보 조회 앱`
- 결과물: 검색어를 입력하면 외부 데이터를 가져와 결과를 카드로 보여주는 앱
- 핵심 기술: Promise, `async/await`, fetch, 로딩/오류 상태, 작은 API 활용

**Stage 종료 후 할 수 있는 것**

- 외부 데이터를 받아 화면에 표시할 수 있다.
- 성공 경로만이 아니라 실패 경로도 함께 설계할 수 있다.

---

## Stage 8. 접근성, 디버깅, 성능, 구조화

**목표**

- 동작하는 코드를 더 읽기 쉽고, 접근 가능하고, 유지보수 가능하게 다듬는다.

**모듈**

### Module 8-1. 접근성의 기본

- 시맨틱 태그 재점검
- heading 구조
- 대체 텍스트
- label과 버튼 문구

### Module 8-2. 키보드와 포커스

- 탭 이동
- 포커스 표시
- 대화상자와 폼의 포커스 흐름

### Module 8-3. 디버깅 습관

- 콘솔 읽기
- DOM 검사
- 네트워크와 저장소 확인
- 오류를 재현하는 순서

### Module 8-4. 성능의 첫걸음

- 불필요한 DOM 작업 줄이기
- 이미지와 자산의 기본 최적화
- 렌더링 비용 감각

### Module 8-5. 파일 구조와 분리

- HTML/CSS/JS 역할 분리
- 모듈 파일 쪼개기
- 재사용 가능한 함수와 UI 패턴

### Module 8-6. 리팩터링 훈련

- 중복 줄이기
- 클래스명과 함수명 다듬기
- 작은 개선을 안전하게 반복하기

**마일스톤 프로젝트 8**

- 이름: `품질 개선 리팩터링 랩`
- 결과물: 기존 미니 앱 하나를 골라 접근성, 성능, 구조, 문구를 개선한 버전
- 핵심 기술: 시맨틱 점검, 키보드 UX, 디버깅, 파일 분리, 리팩터링

**Stage 종료 후 할 수 있는 것**

- 왜 어떤 코드가 읽기 어렵고 유지보수하기 힘든지 설명할 수 있다.
- 접근성과 품질을 기능 뒤에 붙이는 것이 아니라 설계 일부로 다룰 수 있다.

---

## Stage 9. 미니 프로젝트와 최종 정리

**목표**

- 배운 내용을 묶어 작은 완성형 결과물을 만든다.
- 구현, 점검, 수정, 공개까지 한 흐름으로 묶는다.

**모듈**

### Module 9-1. 프로젝트 기획

- 문제 정의
- 최소 기능 정리
- 화면 구성 메모

### Module 9-2. 첫 버전 만들기

- HTML 구조
- CSS 레이아웃
- JavaScript 상태와 이벤트

### Module 9-3. QA와 마무리

- 체크리스트 기반 점검
- 접근성/오류/반응형 확인
- 문구와 빈 상태 다듬기

### Module 9-4. 공개와 회고

- 정적 배포 감각
- README/설명 문장 쓰기
- 다음 개선 항목 정리

**마일스톤 프로젝트 9**

- 이름: `최종 미니 제품`
- 결과물: 학습자 스스로 주제를 고른 브라우저 앱 하나
- 후보 주제: 메모 앱, 습관 추적기, 타이머, 북마크 리스트, 날씨 검색기
- 핵심 기술: HTML/CSS/JavaScript 전 범위 통합

**Stage 종료 후 할 수 있는 것**

- 프레임워크 없이도 의미 있는 브라우저 앱을 끝까지 만들 수 있다.
- 이후 React 같은 프레임워크를 배울 때 왜 필요한지도 이해할 수 있다.

---

## Part B. Reference Library

## HTML Handbook

레퍼런스 북의 HTML 파트는 `문서 구조 -> 본문 구성 -> 데이터 표현 -> 입력과 상호작용 -> 고급/제한적 기능` 순서로 읽게 한다.

### 1. 문서 뼈대와 메타데이터

- `<!doctype html>`
- `<html>`
- `<head>`
- `<body>`
- `<title>`
- `<meta>`
- `<link>`
- `<style>`
- `<script>`
- `<noscript>`
- `<base>`

### 2. 구획과 랜드마크

- `<header>`
- `<nav>`
- `<main>`
- `<section>`
- `<article>`
- `<aside>`
- `<footer>`
- `<address>`
- `<search>`
- `<h1>` ~ `<h6>`
- `<hgroup>`

### 3. 블록형 본문 요소

- `<p>`
- `<div>`
- `<hr>`
- `<pre>`
- `<blockquote>`
- `<figure>`
- `<figcaption>`

### 4. 목록 요소

- `<ul>`
- `<ol>`
- `<li>`
- `<dl>`
- `<dt>`
- `<dd>`
- `<menu>`

### 5. 인라인 의미 요소

- `<a>`
- `<span>`
- `<em>`
- `<strong>`
- `<small>`
- `<mark>`
- `<code>`
- `<kbd>`
- `<samp>`
- `<var>`
- `<sub>`
- `<sup>`
- `<abbr>`
- `<cite>`
- `<q>`
- `<dfn>`
- `<data>`
- `<time>`
- `<i>`
- `<b>`
- `<u>`
- `<s>`
- `<ruby>`
- `<rt>`
- `<rp>`
- `<bdi>`
- `<bdo>`
- `<br>`
- `<wbr>`

### 6. 이미지와 미디어

- `<img>`
- `<picture>`
- `<source>`
- `<audio>`
- `<video>`
- `<track>`
- `<map>`
- `<area>`

### 7. 임베드와 그래픽

- `<iframe>`
- `<embed>`
- `<object>`
- `<svg>`
- `<math>`
- `<canvas>`
- `<fencedframe>` `제한적 지원 부록`

### 8. 표

- `<table>`
- `<caption>`
- `<colgroup>`
- `<col>`
- `<thead>`
- `<tbody>`
- `<tfoot>`
- `<tr>`
- `<th>`
- `<td>`

### 9. 폼과 입력

- `<form>`
- `<label>`
- `<input>`
- `<button>`
- `<select>`
- `<option>`
- `<optgroup>`
- `<datalist>`
- `<selectedcontent>` `제한적 지원 부록`
- `<textarea>`
- `<output>`
- `<progress>`
- `<meter>`
- `<fieldset>`
- `<legend>`

### 10. 인터랙티브와 스크립팅 보조

- `<details>`
- `<summary>`
- `<dialog>`
- `<template>`
- `<slot>`
- `<del>`
- `<ins>`
- `<geolocation>` `제한적 지원 부록`

### 11. 전역 속성 핸드북

- 핵심 식별/선택: `id`, `class`, `style`, `title`
- 언어/방향: `lang`, `dir`, `translate`
- 표시/포커스: `hidden`, `tabindex`, `autofocus`, `inert`, `popover`
- 편집/입력: `contenteditable`, `spellcheck`, `inputmode`, `enterkeyhint`
- 드래그/제어: `draggable`, `accesskey`
- 접근성: `role`, `aria-*`
- 커스텀 데이터: `data-*`

### 12. HTML 레퍼런스 부록

- 제한적 지원 요소 모음
- 더 이상 새 프로젝트에 쓰지 않는 obsolete 요소는 본문에서 제외
- 필요한 경우 별도 `legacy note`로만 다룸

---

## CSS Handbook

CSS 파트는 `왜 적용되는가`를 먼저 설명하고, 그다음 `무엇을 어떻게 바꾸는가`로 들어간다.

### 1. CSS 문법과 규칙셋

- 선언 블록
- 속성과 값
- 주석
- 적용 우선순위의 감각

### 2. Cascade, Inheritance, Specificity, Layers

- 어디에서 온 스타일인가
- 왜 어떤 값이 이기는가
- 상속되는 속성과 상속되지 않는 속성
- `@layer`로 충돌 관리하기

### 3. 선택자 전체 지도

- type, class, id
- attribute selector
- combinator
- pseudo-class
- pseudo-element
- selector list
- nesting 개념

### 4. 값, 단위, 함수

- 길이 단위
- 색상 값
- 비율과 각도
- 함수형 값
- `var()`와 custom properties

### 5. 글자와 텍스트

- `font-*`
- `line-height`
- `letter-spacing`
- `text-align`
- `text-decoration`
- `white-space`
- `text-overflow`

### 6. 박스 모델과 치수

- `width`, `height`
- `min/max-*`
- `margin`, `padding`, `border`
- `box-sizing`
- `overflow`
- `aspect-ratio`

### 7. 배경과 장식

- `background-*`
- `border-*`
- `border-radius`
- `box-shadow`
- `opacity`
- `filter`

### 8. 흐름과 배치

- `display`
- `visibility`
- `position`
- `inset`
- `z-index`
- `float`, `clear`

### 9. Flexbox

- 방향
- 정렬
- 간격
- 줄바꿈
- 아이템 크기 분배

### 10. Grid

- 행/열 정의
- `fr`
- 영역
- 자동 배치
- 간격

### 11. 정렬과 간격 체계

- `align-*`
- `justify-*`
- `place-*`
- `gap`

### 12. 리스트, 표, 폼 컨트롤

- `list-style-*`
- `table-layout`
- `border-collapse`
- `appearance`
- `accent-color`
- form 상태 스타일링

### 13. 변형과 움직임

- `transform`
- `transition`
- `animation`
- `@keyframes`
- `@starting-style`

### 14. 핵심 at-rule

- `@import`
- `@media`
- `@supports`
- `@font-face`
- `@layer`
- `@container`
- `@scope`
- `@property`
- `@page`
- `@view-transition` `확장 파트`

### 15. 반응형, 접근성, 디버깅 패턴

- breakpoint 설계
- 줄 길이와 가독성
- 포커스 스타일
- reduced motion
- 색 대비
- DevTools로 스타일 추적하기

---

## JavaScript Handbook

JavaScript 파트는 `언어 자체 -> 브라우저에서의 실행 -> DOM과 UI -> 네트워크와 API -> 구조화` 순서로 읽게 한다.

### 1. 브라우저에서 JavaScript가 실행되는 방식

- `<script>` 로딩
- `defer`, `type="module"`
- strict mode
- event loop의 큰 그림

### 2. 문법, 값, 타입

- 식별자와 선언
- 문자열, 숫자, 불리언
- `null`, `undefined`
- 객체와 참조

### 3. 연산자와 제어 흐름

- 산술, 비교, 논리
- `if`, `switch`
- `for`, `while`
- `break`, `continue`

### 4. 함수와 스코프

- 함수 선언/표현식
- 화살표 함수
- 매개변수와 반환값
- 스코프와 클로저

### 5. 배열, 객체, 컬렉션

- 배열 메서드
- 객체 속성
- 구조 분해
- rest/spread
- `Map`, `Set`

### 6. 클래스, 프로토타입, 에러 처리

- 객체 생성 패턴
- `class`
- 상속의 감각
- `try/catch`
- `Error`

### 7. Promise와 비동기

- Promise 상태
- 체이닝
- `async/await`
- 실패 다루기

### 8. 모듈과 파일 분리

- `export`
- `import`
- 엔트리 파일
- 관심사 분리

### 9. DOM 읽기와 쓰기

- 선택
- 탐색
- 생성
- 삽입
- 제거
- 속성과 클래스

### 10. 이벤트와 사용자 입력

- 클릭, 입력, 제출
- 이벤트 객체
- 버블링
- 위임
- 커스텀 이벤트

### 11. 브라우저 상태와 저장

- `localStorage`
- `sessionStorage`
- URL과 `URLSearchParams`
- `history`
- `location`

### 12. 네트워크와 데이터

- `fetch`
- JSON
- 상태 코드 감각
- 로딩과 실패 처리

### 13. 주요 브라우저 API

- timer
- clipboard
- geolocation
- observer 계열
- media 관련 API 입문

### 14. 작은 앱 구조와 디버깅

- state -> render -> event loop
- 파일 나누기
- 재사용 가능한 함수
- 콘솔, 브레이크포인트, 네트워크 디버깅

---

## 사이드바 정보 구조 가정

나중에 실제 앱 정보 구조를 개편할 때는 사이드바를 아래처럼 나누는 것을 기본 가정으로 둔다.

- `학습 코스`
- `HTML 레퍼런스`
- `CSS 레퍼런스`
- `JavaScript 레퍼런스`
- `프로젝트 랩`

코스 레슨에서 레퍼런스 엔트리로, 레퍼런스 엔트리에서 코스 레슨으로 서로 이동 가능한 구조를 전제로 한다.

## 다음 단계 연결

이 문서를 바탕으로 다음 단계에서는 아래를 순서대로 진행한다.

1. `BRIEFS.md`에서 각 레슨과 레퍼런스 엔트리의 집필 브리프를 확정한다.
2. 브리프를 실제 콘텐츠 데이터 스키마에 맞춰 변환한다.
3. 앱의 샘플 레슨을 새 코스/레퍼런스 구조로 교체한다.
4. 필요하면 사이드바 정보 구조와 탐색 UX도 코스/레퍼런스 이중 구조에 맞게 개편한다.
