# AGENTS.md

## 프로젝트 개요

- 이 프로젝트는 브라우저에서 바로 접속해 HTML, CSS, JavaScript를 배울 수 있는 초급자용 인터랙티브 학습 웹앱이다.
- 기술 스택의 기본 가정은 `React + TypeScript + Vite` 이다.
- 배포 대상은 `GitHub Pages` 이며, 서버 없이 정적 빌드 결과물만으로 동작해야 한다.
- 학습 대상은 프로그래밍을 처음 접하는 사용자다. 모든 설명, 예시, 실습은 초급자의 눈높이에 맞춰 구성한다.

## 문서 기준

- 제품 구조, 정보 구조, 화면 구성은 `SYSTEM_DESIGN.md` 를 따른다.
- 시각 스타일, 디자인 토큰, 컴포넌트 형태, 상태 표현, 인터랙션 세부 규칙은 `DESIGN.md` 를 따른다.
- `DESIGN.md` 는 Google `design.md` 형식처럼 YAML front matter 기반 토큰과 markdown 설명을 함께 유지한다.
- UI 관련 구현이나 변경 작업 전에는 반드시 `SYSTEM_DESIGN.md` 와 `DESIGN.md` 를 함께 확인한다.
- 두 문서가 충돌할 경우:
  - 정보 구조와 제품 수준 UX 흐름은 `SYSTEM_DESIGN.md`
  - 시각 스타일과 컴포넌트 세부 규칙은 `DESIGN.md`

## 제품 요구사항

### 필수 UI 구조

- 왼쪽 사이드바에 학습 목차를 표시한다.
- 목차 항목을 클릭하면 해당 학습 내용이 메인 영역에 표시된다.
- 메인 영역은 두 개의 탭으로 나눈다.
- `설명 탭`은 예시 코드, 설명 텍스트, 결과 이미지(있다면)를 보여준다.
- `실습 탭`은 사용자가 직접 HTML, CSS, JavaScript를 수정하고 실행 결과를 즉시 확인할 수 있어야 한다.
- 실습 환경은 `w3schools` 와 `CodePen` 의 중간 형태를 목표로 한다.

### 실습 기능 요구사항

- 브라우저만으로 동작해야 한다. 별도 서버나 백엔드 실행이 필요하면 안 된다.
- 편집기는 `HTML`, `CSS`, `JavaScript` 문법 강조를 지원해야 한다.
- 실행 결과는 브라우저 안에서 즉시 확인할 수 있어야 한다.
- 실행 결과 렌더링은 가능한 한 `iframe + srcDoc` 기반으로 격리한다.
- 학습자가 실수를 해도 브라우저 전체가 깨지지 않도록 실습 영역을 앱 본문과 분리한다.

### 학습 콘텐츠 요구사항

- 학습 페이지의 기능과 학습 내용은 분리한다.
- 학습 내용은 재사용 가능한 데이터로 관리한다.
- 페이지 컴포넌트는 데이터를 읽어 렌더링만 담당한다.
- 콘텐츠를 수정하더라도 페이지 로직을 함께 고치지 않도록 구조를 설계한다.
- 초급자용 콘텐츠는 작은 단위로 나누고, 한 번에 하나의 개념만 도입한다.

## 사용자 경험 원칙

- 사용자-facing 문구는 기본적으로 한국어로 작성한다.
- 어려운 용어는 바로 설명하거나 쉬운 표현으로 바꾼다.
- 각 학습 항목은 아래 순서를 기본 구조로 가진다.
  - 무엇을 배우는지
  - 왜 필요한지
  - 예시 코드
  - 실행 결과
  - 직접 해보기
  - 자주 하는 실수
- 예시 코드는 짧고 바로 실행 가능해야 한다.
- 실습 시작 코드는 학습자가 약간만 수정해도 눈에 띄는 결과가 나오도록 만든다.
- 실패 메시지나 빈 화면보다, 힌트와 기본 상태를 제공하는 편을 우선한다.

## 아키텍처 원칙

이 프로젝트는 프론트엔드에 맞춘 클린 아키텍처를 따른다. 핵심 원칙은 `의존성은 안쪽으로만 향한다`, `콘텐츠 데이터는 UI에서 분리한다`, `기능 추가 시 테스트와 검토를 함께 추가한다` 이다.

### 권장 레이어

```text
src/
  app/
    providers/
    router/
    styles/
  pages/
    lesson-browser/
  widgets/
    lesson-layout/
    lesson-tabs/
    lesson-sidebar/
  features/
    select-lesson/
    switch-lesson-tab/
    run-playground/
    reset-playground/
  entities/
    lesson/
      model/
      lib/
      api/
      ui/
  shared/
    ui/
    lib/
    config/
    types/
  content/
    lessons/
    images/
```

### 레이어별 책임

- `app`: 앱 진입점, 전역 스타일, 라우팅, 전역 Provider만 둔다.
- `pages`: URL 단위 화면을 조합한다.
- `widgets`: 여러 feature/entity를 조합해 화면 영역을 만든다.
- `features`: 사용자 행동 단위 기능을 구현한다. 예: 탭 전환, 실습 실행, 목차 선택.
- `entities`: 핵심 도메인 모델을 정의한다. 예: `Lesson`, `PracticeSnippet`.
- `shared`: 범용 UI, 유틸, 타입, 설정을 둔다.
- `content`: 순수 학습 데이터와 관련 에셋만 둔다.

### 의존성 규칙

- `app -> pages -> widgets -> features -> entities -> shared`
- `content` 는 화면에서 직접 마구 읽지 말고, `entities/lesson` 쪽의 로더나 리포지토리 인터페이스를 통해 접근한다.
- 상위 레이어에서 하위 레이어를 참조하는 것은 허용하지만 역방향 참조는 금지한다.
- 한 컴포넌트 안에 콘텐츠 데이터, 상태 제어, 렌더링 규칙을 모두 섞지 않는다.

## 콘텐츠 데이터 설계 원칙

### 콘텐츠 저장 방식

- 콘텐츠는 하드코딩한 JSX가 아니라 구조화된 데이터로 저장한다.
- 기본 형식은 `TypeScript data module + schema validation` 을 권장한다.
- 각 레슨은 독립 파일로 유지한다.
- 콘텐츠 데이터는 가능한 한 `문자열`, `배열`, `객체`, `코드 스니펫`, `이미지 경로` 수준에서 표현한다.
- 데이터 파일 안에 복잡한 UI 로직이나 임의 JSX 삽입은 금지한다.

### 권장 스키마 예시

```ts
type Lesson = {
  id: string;
  order: number;
  title: string;
  category: "html" | "css" | "javascript";
  difficulty: "beginner";
  summary: string;
  learningGoals: string[];
  explanationSections: Array<
    | { type: "text"; title?: string; body: string }
    | { type: "code"; title?: string; language: "html" | "css" | "javascript"; code: string }
    | { type: "image"; title?: string; src: string; alt: string }
    | { type: "tip"; title?: string; body: string }
  >;
  practice: {
    instructions: string[];
    starterCode: {
      html: string;
      css: string;
      javascript: string;
    };
    expectedOutcome?: string;
    hints?: string[];
    solutionCode?: {
      html: string;
      css: string;
      javascript: string;
    };
  };
};
```

### 콘텐츠 작성 규칙

- 레슨 하나당 핵심 개념은 가능하면 1개만 다룬다.
- 이전 레슨 지식을 자연스럽게 재사용하되, 필수 전제는 다시 짧게 설명한다.
- 설명은 "정의"보다 "결과가 어떻게 바뀌는지"를 먼저 보여준다.
- 모든 레슨은 최소 1개의 실습 시작 코드와 1개의 명확한 학습 목표를 포함한다.
- 결과 이미지가 있으면 이해를 돕는 용도로만 사용하고, 이미지가 없어도 학습 흐름이 성립해야 한다.

## 구현 가이드

### 라우팅과 상태

- `GitHub Pages` 특성을 고려해 `HashRouter` 또는 URL hash 기반 상태 동기화를 우선 검토한다.
- 현재 선택된 레슨과 활성 탭은 URL 또는 직렬화 가능한 상태로 동기화해 새로고침 후에도 복원 가능하게 한다.
- 실습 코드 임시 상태는 레슨 단위로 관리하고, 필요 시 `localStorage` 로 복구 가능하게 한다.

### 코드 에디터

- 기본 에디터는 `CodeMirror 6` 을 우선 검토한다.
- HTML/CSS/JavaScript 문법 강조와 탭/들여쓰기 경험이 안정적이어야 한다.
- 무거운 전역 상태 도입은 피하고, 에디터 상태는 실습 feature 범위 안에서 캡슐화한다.

### 실행 결과 프리뷰

- 사용자 입력 코드는 `iframe srcDoc` 로 렌더링한다.
- 앱 UI와 실습 결과 DOM을 분리한다.
- 프리뷰 생성 로직은 재사용 가능한 유틸 또는 feature service 로 분리한다.
- 렌더링 실패 시 빈 화면 대신 안내 문구 또는 오류 상태를 보여준다.

## 품질 기준

### 반드시 자동화할 것

- `lint`
- `typecheck`
- `unit test`
- `component/integration test`
- `build`

### 권장 테스트 구성

- `Vitest`: 도메인 로직, 유틸, 콘텐츠 스키마 검증
- `React Testing Library`: 사이드바, 탭, 콘텐츠 렌더링, 실습 동작
- `Playwright`: 핵심 사용자 흐름 E2E

### 최소 검증 시나리오

- 목차 클릭 시 올바른 레슨이 열린다.
- 탭 전환 시 해당 패널만 보인다.
- 실습 코드 수정 후 실행 결과가 반영된다.
- 잘못된 콘텐츠 데이터는 스키마 검증에서 실패한다.
- 정적 빌드 후 GitHub Pages 환경에서 진입 가능하다.

### CI/CD 원칙

- 모든 PR과 main 브랜치 푸시에서 자동 검증이 돌아야 한다.
- 권장 GitHub Actions 흐름:
  - 의존성 설치
  - 린트
  - 타입체크
  - 테스트
  - 빌드
  - GitHub Pages 배포
- 배포 전 단계가 실패하면 배포하지 않는다.
- 가능하면 브랜치 보호 규칙으로 필수 체크를 강제한다.

## 코드 리뷰 원칙

- 새 기능에는 기능 코드만이 아니라 테스트도 함께 추가한다.
- UI 변경에는 스크린샷 또는 시각적 확인 절차를 남긴다.
- 콘텐츠 변경도 스키마 검증과 렌더링 확인 대상이다.
- "일단 동작함" 수준으로 머지하지 않는다.
- 재사용 가능한 구조보다 빠른 임시 구현을 택했다면, 이유와 정리 계획을 문서에 남긴다.

## 정의된 완료 조건

기능은 아래 조건을 만족해야 완료로 본다.

- 요구된 사용자 흐름이 동작한다.
- 콘텐츠와 기능의 책임이 분리되어 있다.
- 관련 테스트가 추가되거나 갱신되었다.
- 린트, 타입체크, 테스트, 빌드가 통과한다.
- GitHub Pages 배포 기준을 만족한다.
- 초급자 기준에서 문구와 예시가 이해 가능하다.

## 이 저장소에서 작업하는 에이전트에게

- 학습 콘텐츠를 컴포넌트 내부에 직접 박아 넣지 말 것.
- 초급자용 설명은 짧고 구체적으로 쓸 것.
- 새 레슨을 추가할 때는 기존 UI를 수정하기보다 콘텐츠 데이터만 추가해도 동작하는 구조를 우선할 것.
- 새 기능을 추가할 때는 아키텍처 경계를 먼저 확인할 것.
- 테스트 자동화 없이 기능만 추가하는 변경은 불완전한 작업으로 간주할 것.
