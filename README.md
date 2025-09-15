# Monorepo Modular Frontend  
**App Shell + Feature Modules + Domain SDK**

> 이 저장소는 “작은 팀에서도 안정적으로 커질 수 있는 프론트엔드 분할 구조”를 **실습**하기 위한 데모입니다.  
> 핵심 아이디어는 **App Shell(껍데기)**, **Feature Modules(기능 모듈)**, **Domain SDK(도메인 계약층)** 으로 나눠서,  
> 기능별로 **독립 개발·테스트**하고 **계약(Contract)** 으로만 소통하게 만드는 것입니다.

---

## ✨ 왜 이 구조인가?

- **안정성**: 기능을 패키지 단위로 고립 → 단위 테스트/시각 회귀가 쉬움
- **확장성**: 기능 추가/교체가 쉬움. 교차 변경은 Shell 한 곳에서 조정
- **예측 가능한 변경**: 외부엔 오직 계약만 노출 → 내부 구현 변경에 덜 취약
- **모노레포 효율**: 한 저장소에서 앱/패키지 동시 개발(pnpm workspace)

> Micro Frontend처럼 “런타임 통합(예: Module Federation)”까지는 가지 않고,  
> **빌드 타임 통합 + 계약 기반 오케스트레이션**으로 단순함과 안정성을 잡습니다.

---

## 🧭 아키텍처 한눈에 보기

```
App Shell
 ├─ Routing / Global Layout
 ├─ Global Store / Event Bus
 └─ Orchestration (교차 동작을 한 곳에서)

Feature Modules (여러 개)
 ├─ feature-alerts
 ├─ feature-dashboard
 └─ feature-...
(각각 UI·내부 상태·테스트 보유, 외부엔 공개 API만 export)

Domain SDK
 └─ Types / API Client / Validators / Utilities
(백엔드-프론트엔드 사이 계약을 캡슐화)
```

**소통은 “계약(Contracts)”으로만**  
- **Routes**: URL/파라미터 스펙  
- **Events**: 전역 이벤트 이름/페이로드  
- **Types**: DTO/인터페이스

---

## 📁 레포 구조

```
repo/
├─ apps/
│  └─ web/                     # App Shell (Vite + React + Router + Redux)
│     └─ src/
│        ├─ AppShell.tsx
│        ├─ routes.tsx         # Feature 라우트 조립 + 오케스트레이션
│        ├─ store.ts           # 전역 이벤트 버스/스토어
│        └─ appEvents.ts       # 전역 이벤트 계약
├─ packages/
│  ├─ domain-sdk/              # 타입·API 클라이언트·공통 유틸 (계약층)
│  │  └─ src/{types,client,index}.ts
│  ├─ feature-alerts/          # 기능 A (자체 UI/상태/테스트)
│  │  └─ src/{AlertsPanel.tsx,index.ts}
│  └─ feature-dashboard/       # 기능 B
│     └─ src/{DashboardRoute.tsx,index.ts}
├─ package.json
└─ pnpm-workspace.yaml
```

네이밍(예시): `@demo/domain-sdk`, `@demo/feature-alerts`, `@demo/feature-dashboard`

---

## 🧩 핵심 개념

### App Shell
- 앱의 **뼈대**: 라우팅, 전역 레이아웃, 전역 스토어 초기화
- **오케스트레이션**: 기능 간 교차 동작(예: Alerts 클릭 → Dashboard 포커스)을 **Shell에서만** 처리
- Feature끼리 서로 import 금지, Shell이 **조립자** 역할

### Feature Modules
- **자족적인 기능**(페이지/섹션)를 패키지로 캡슐화
- 외부 공개 API만 export (예: `Route` 컴포넌트, `reducer`, `navItem`, `guard`, `messages`)
- 교차 의존 금지(다른 Feature 내부 참조 금지). 필요한 건 **Props/Events/Routes**로 주고받기

### Domain SDK
- **단일 출처의 계약층**: 타입(DTO), API 클라이언트, 밸리데이터, 에러 규칙
- 백엔드 스키마 변경이 있어도 **SDK 내부 수정**으로 영향 최소화
- 모든 Feature는 SDK 타입/클라이언트를 사용

### Contracts (계약)
- **Events**: `ALERT_SELECTED` 처럼 이벤트 이름·페이로드 스펙
- **Routes**: `/dashboard?alertId=...` 같은 URL 규약
- **Types**: `Alert`, `User` 등 인터페이스
- 내부 구현은 바뀌어도 **계약만 유지**하면 다른 모듈은 안전

---

## ▶️ 실행 방법

### 요구 사항
- Node 18+
- pnpm 설치: `npm i -g pnpm`

### 설치 & 실행
```bash
pnpm install            # 루트에서 모든 워크스페이스 설치
pnpm dev                # apps/web 개발 서버 실행 (Vite)
# 브라우저: http://localhost:5173
```

### 빌드
```bash
pnpm build              # apps/web 빌드
pnpm -C apps/web preview
```

---

## 🔄 동작 흐름(데모 시나리오)

1) **Alerts** 페이지에서 특정 알림을 클릭  
2) Feature-Alerts는 **(직접 이동하지 않고)** `onSelectAlert` 같은 **계약된 이벤트**를 호출  
3) **App Shell**이 그 이벤트를 수신 → **라우팅으로 해석**하여 `/dashboard?alertId=...` 이동  
4) **Feature-Dashboard**는 URL 파라미터(`alertId`)만 읽어 **자기 내부 상태 업데이트**

→ Feature끼리는 서로를 알지 못하고, **Shell + 계약**만으로 연결됩니다.

---

## 💡 개발 규칙(요약)

- Feature ↔ Feature **직접 import 금지**
- **Domain SDK**를 통해서만 도메인/네트워크 접근
- **교차 동작은 Shell에서만** (라우팅/이벤트 처리)
- 모든 공개물은 **index.ts**에서 명시적으로 export
- 공통 UI는 `ui-kit`(옵션)로 별도 분리

---

## 🧪 테스트 전략

- **Unit (Feature 내부)**: 훅/리듀서/컴포넌트 (Vitest/Jest + React Testing Library)
- **Contract**:
  - UI 계약: Storybook + 시각 회귀(Chromatic/Loki)
  - API 계약: Domain SDK 타입 + (옵션) Pact
- **Integration (Feature 경계 내부)**: 라우트 흐름/폼 검증
- **E2E (선택·최소)**: App Shell을 통한 핵심 시나리오만 (Playwright)

---

## 🚀 릴리스/버전 (선택)

- **Changesets** + **SemVer**
- Feature 패키지를 `workspace:*`로 개발하다가, 필요 시 사내 레지스트리 배포
- 호스트(App Shell)는 안정 범위(`~1.2.x`)로 의존 → 안전 업데이트

---

## 🛠️ Vite/TS 세팅 포인트

- **JSX 활성화**: 루트 `tsconfig.base.json`에 `"jsx": "react-jsx"` + `@types/react`
- **Vite alias**: `apps/web/vite.config.ts`에서 워크스페이스 패키지 경로 매핑
- **Feature 패키지에서 SDK 사용**: 각 Feature `package.json`에 `"@demo/domain-sdk": "workspace:*"`

---

## 🧩 새 Feature 추가 가이드(요약)

1) `packages/feature-foo` 생성
2) `package.json` → `"name": "@demo/feature-foo"`, `"main": "src/index.ts"`, peerDeps에 `react`, `react-dom`
3) `src/FooRoute.tsx` 작성, `src/index.ts`에서 공개 API export
4) 필요하면 `@demo/domain-sdk` 의존 추가 (`workspace:*`)
5) `apps/web/src/routes.tsx`에서 라우트 연결
6) 교차 동작은 **Shell에서만** (이벤트/라우팅)

---

## 🧯 트러블슈팅 (자주 만난 오류들)

- **`Cannot use JSX unless the '--jsx' flag is provided`**
- **`Failed to resolve import '@demo/feature-*'`**
- **`Cannot find module '@demo/domain-sdk'`**
- **`Cannot find name '__dirname'`**
- **10k 파일이 스테이징됨** → `.gitignore` 추가

---

## ❓FAQ

- **Micro Frontend랑 차이는?**  
  MFEs는 보통 서로 다른 앱을 **런타임**에 합칩니다. 이 데모는 워크스페이스 패키지를 **빌드 타임**에 합치며, 오케스트레이션은 Shell에서 **계약 기반**으로 수행합니다.

- **작은 팀에도 이득이 있나?**  
  네. 기능 모듈 단위로 테스트/리뷰/릴리스가 분리되어 **안정성**과 **개발 체감 품질**이 올라갑니다. 과한 분할만 피하면 관리 오버헤드도 낮습니다.

---

## 📜 라이선스
MIT (원하는 대로 변경해주세요)

---

## 🧷 한 줄 요약
> **Monorepo Modular Frontend**: App Shell이 라우팅·오케스트레이션을 담당하고, 각 Feature Module은 독립 패키지로 캡슐화된다. 도메인 타입과 API는 Domain SDK에서 단일 출처로 제공되며, 모듈 간 상호작용은 Routes/Events/Types로 정의된 **Contracts**로만 수행한다.
