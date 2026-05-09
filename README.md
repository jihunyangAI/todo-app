# Todo App

React + TypeScript로 만든 할 일 관리 웹 애플리케이션입니다.

## 스크린샷

> 개발 서버 실행 후 `http://localhost:5173` 에서 확인할 수 있습니다.

## 주요 기능

- **할 일 CRUD** — 추가, 수정, 삭제, 완료 토글
- **우선순위** — 높음 / 보통 / 낮음 (색상으로 구분)
- **카테고리** — 커스텀 카테고리 생성 및 색상 지정
- **마감일** — 날짜 설정, 기한 초과 시 빨간색 강조
- **태그** — 여러 태그 추가 및 검색 지원
- **실시간 검색** — 제목 · 설명 · 태그 통합 검색
- **필터링** — 상태(전체 / 진행 중 / 완료), 우선순위, 카테고리별 필터
- **정렬** — 생성일 · 마감일 · 우선순위 · 제목 / 오름차순·내림차순
- **데이터 유지** — localStorage 자동 저장 (새로고침 후에도 유지)

## 기술 스택

| 항목 | 내용 |
|------|------|
| 프레임워크 | React 18 |
| 언어 | TypeScript |
| 빌드 도구 | Vite |
| 스타일 | Tailwind CSS v3 |
| 아이콘 | lucide-react |
| 데이터 저장 | localStorage |

## 시작하기

### 요구 사항

- Node.js 18 이상
- npm 9 이상

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/jihunyangAI/todo-app.git
cd todo-app

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과물 미리보기
npm run preview
```

## 프로젝트 구조

```
src/
├── types/
│   └── index.ts          # 타입 정의 (Todo, Category, FilterState 등)
├── utils/
│   └── storage.ts        # localStorage 유틸 및 샘플 데이터
├── hooks/
│   └── useTodos.ts       # 전역 상태 관리 커스텀 훅
├── components/
│   ├── Sidebar.tsx       # 좌측 사이드바 (카테고리, 통계, 필터)
│   ├── FilterBar.tsx     # 검색 · 필터 · 정렬 바
│   ├── TodoList.tsx      # 할 일 목록
│   ├── TodoItem.tsx      # 할 일 개별 카드
│   └── TodoForm.tsx      # 추가 / 수정 모달
├── App.tsx               # 루트 컴포넌트
├── main.tsx              # 앱 진입점
└── index.css             # Tailwind 설정
```

## 사용 방법

| 동작 | 방법 |
|------|------|
| 할 일 추가 | 우측 상단 **새 할 일** 버튼 클릭 |
| 완료 처리 | 항목 왼쪽 원형 체크박스 클릭 |
| 수정 | 항목에 마우스 오버 → 연필 아이콘 클릭 |
| 삭제 | 항목에 마우스 오버 → 휴지통 아이콘 **두 번** 클릭 (확인) |
| 태그 추가 | 폼에서 태그 입력 후 `Enter` 또는 `,` |
| 카테고리 추가 | 사이드바 하단 **카테고리 추가** 클릭 |

## 라이선스

MIT
