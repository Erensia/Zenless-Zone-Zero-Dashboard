# ZZZ Agent Dashboard

젠레스 존 제로(Zenless Zone Zero)의 캐릭터(에이전트) 배너 이력과 빌드 추천 정보를 정리해서 보여주는 정적 웹 대시보드입니다. 순수 JavaScript(바닐라 JS)로 구현했으며, 데이터와 UI 로직을 분리한 구조가 특징입니다.

## 기술 스택

- **Frontend:** Vanilla JavaScript (ES Modules), HTML5, CSS3 — 프레임워크 미사용
- **데이터 검증:** Node.js 스크립트(`validate-data.mjs`)
- **상태 저장:** `localStorage` (언어 설정, 관심 목록, 할 일 목록)
- **다국어(i18n):** 영어 / 한국어 지원

## 설계 포인트

### 1. 데이터와 UI 로직의 분리

캐릭터 정보, 배너 이력, 빌드 추천 데이터를 `data/agents.json`에 별도로 관리합니다. 이렇게 분리한 이유는, 게임 업데이트로 캐릭터 정보가 바뀔 때마다 UI 코드(`app.js`)를 건드리지 않고 JSON 파일만 수정하면 되도록 하기 위해서입니다. 데이터 출처(Icy Veins, Prydwen 등 커뮤니티 가이드)와 검수 상태(`reviewStatus`)도 메타데이터로 함께 기록해, 어떤 정보가 검증된 것인지 추적할 수 있게 했습니다.

### 2. 데이터 유효성 검증 스크립트

`validate-data.mjs`는 `agents.json`의 스키마 버전, 필수 필드(id 중복 여부, rank, role, element 등), 배너 날짜 형식과 기간의 논리적 순서(시작일 ≤ 종료일)를 검사합니다. 한국어 번역 파일(`agent-translations.ko.json`)과 원본 데이터 간 id 불일치도 경고로 잡아냅니다. 데이터 파일을 손으로 수정하는 프로젝트 특성상, 오류를 배포 전에 미리 걸러내기 위해 작성했습니다.

```bash
node validate-data.mjs
```

### 3. 다국어 지원 구조

`translations` 객체에 언어별 문구를 키-값으로 관리하고, HTML 요소에는 `data-i18n` 속성만 부여해 런타임에 텍스트를 주입하는 방식입니다. 언어 전환 시 페이지 새로고침 없이 즉시 반영되며, 선택한 언어는 `localStorage`에 저장되어 재방문 시에도 유지됩니다.

## 핵심 기능

- **에이전트 목록 및 필터:** 역할(Role), 관심 여부(Watch)로 필터링
- **배너 이력 추적:** 리런 주기 임계값(`watch`/`high` threshold)을 기준으로 다음 리런 가능성을 표시
- **빌드 플래너:** Drive Disc(장비) 추천 세트를 캐릭터별로 정리
- **관심 목록 / 할 일 관리:** 브라우저 로컬 저장소 기반으로 별도 서버 없이 동작

## 실행 방법

별도 빌드 과정 없이 정적 파일이므로, 로컬 서버로 `index.html`을 열면 됩니다.

```bash
# 예: Node.js가 설치되어 있다면
npx serve .
```

## 데이터 관리 시 유의점

이 프로젝트의 데이터는 커뮤니티 가이드(Icy Veins, Prydwen 등)를 기반으로 정리한 것으로, `meta.reviewStatus`가 `"draft"`인 항목은 게임 내 실제 정보와 대조 후 사용해야 합니다. 데이터 수정 후에는 반드시 `validate-data.mjs`를 실행해 스키마 오류가 없는지 확인하세요.
