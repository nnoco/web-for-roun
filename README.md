# Interactive Learning Web

브라우저에서 바로 HTML, CSS, JavaScript를 배우고 실습할 수 있는 초급자용 인터랙티브 학습 웹앱입니다.  
React + TypeScript + Vite로 구성했고, 정적 빌드 결과물을 GitHub Pages에 배포하는 전제를 기준으로 설계했습니다.

## 현재 포함된 것

- 좌측 학습 경로형 사이드바
- 설명 / 실습 상단 탭
- 데이터 분리형 레슨 모델과 Zod 스키마 검증
- 샘플 레슨 3개
- CodeMirror 기반 HTML / CSS / JS 편집기
- `iframe srcDoc` 기반 미리보기
- 간단한 콘솔 드로어
- URL 기반 현재 레슨 / 탭 상태 복원
- localStorage 기반 실습 코드 저장
- Vitest + Testing Library 기본 테스트
- GitHub Actions CI / GitHub Pages 배포 workflow

## 스크립트

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test:run
pnpm build
```

## 배포 기준

- 라우팅은 GitHub Pages 대응을 위해 `HashRouter`를 사용합니다.
- Vite `base` 경로는 기본적으로 `/web-for-roun/` 이고, CI에서는 저장소 이름 기준으로 `VITE_BASE_PATH`를 주입합니다.
- GitHub Pages 배포 workflow는 `main` 브랜치 푸시 시 동작합니다.

## GitHub Pages 설정 방법

GitHub 사용이 익숙하지 않다면 아래 순서대로 확인하면 됩니다.

1. GitHub 저장소 `web-for-roun` 로 이동합니다.
2. `Settings > Actions > General` 로 들어갑니다.
3. GitHub Actions 사용이 허용되어 있는지 확인합니다.
4. `Settings > Pages` 로 들어갑니다.
5. `Build and deployment` 섹션의 `Source` 를 `GitHub Actions` 로 선택합니다.
6. 저장 후 `Actions` 탭으로 이동합니다.
7. `Deploy GitHub Pages` workflow가 성공하면 Pages URL에서 사이트가 열립니다.

중요:

- 이 저장소는 `Deploy from a branch` 방식이 아니라 `GitHub Actions` 방식으로 배포합니다.
- `Source` 가 `GitHub Actions` 가 아니면 빌드 결과물 대신 원본 `index.html` 이 노출되어 흰 화면이 나올 수 있습니다.

## 워크플로우 수동 실행 방법

`Deploy GitHub Pages` 는 수동 실행도 가능합니다.

1. 저장소 상단의 `Actions` 탭을 클릭합니다.
2. 왼쪽 목록에서 `Deploy GitHub Pages` 를 선택합니다.
3. 오른쪽 위 `Run workflow` 버튼을 클릭합니다.
4. 브랜치를 `main` 으로 선택합니다.
5. 다시 `Run workflow` 를 클릭합니다.

참고:

- `Run workflow` 버튼은 `workflow_dispatch` 가 설정된 workflow에만 보입니다.
- 현재 저장소에서는 `Deploy GitHub Pages` workflow를 수동 실행할 수 있습니다.
- `CI` workflow는 현재 `push` 와 `pull_request` 에서 자동 실행됩니다.

## 배포 후 흰 화면이 보일 때

만약 Pages URL에 접속했는데 흰 화면만 보이면 아래를 먼저 확인하세요.

1. 브라우저 개발자 도구 콘솔에 `GET ... /src/main.tsx 404` 같은 오류가 있는지 봅니다.
2. 있다면 `Settings > Pages > Source` 가 `GitHub Actions` 인지 확인합니다.
3. `Actions > Deploy GitHub Pages` 실행 결과가 초록색으로 성공했는지 확인합니다.
4. 실패했다면 workflow 로그에서 `build` 또는 `deploy` 단계 오류를 확인합니다.

`/src/main.tsx` 를 찾는 오류는 보통 GitHub Pages가 빌드된 `dist` 결과물이 아니라 원본 소스 파일을 그대로 공개하고 있을 때 발생합니다.

## 문서

- 구조와 제품 흐름: [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md)
- 시각 시스템과 컴포넌트 규칙: [DESIGN.md](./DESIGN.md)
- 작업 기준: [AGENTS.md](./AGENTS.md)
- 개발 계획: [PLAN.md](./PLAN.md)

## 다음 우선 과제

- 레슨 콘텐츠 확장
- 실습 탭 chunk 최적화 추가
- Playwright E2E 도입
- 실제 GitHub Pages 환경에서 배포 결과 확인
