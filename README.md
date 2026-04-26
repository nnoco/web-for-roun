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
- Vite `base` 경로는 기본적으로 `/interactive-learning-web/` 이고, CI에서는 저장소 이름 기준으로 `VITE_BASE_PATH`를 주입합니다.
- GitHub Pages 배포 workflow는 `main` 브랜치 푸시 시 동작합니다.

## 문서

- 구조와 제품 흐름: [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md)
- 시각 시스템과 컴포넌트 규칙: [DESIGN.md](./DESIGN.md)
- 작업 기준: [AGENTS.md](./AGENTS.md)
- 개발 계획: [PLAN.md](./PLAN.md)

## 다음 우선 과제

- 레슨 콘텐츠 확장
- 실습 탭 chunk 최적화 추가
- Playwright E2E 도입
- Git 초기화 및 실제 GitHub 원격 연결 후 Pages 배포
