import type { Todo, Category } from '../types';

const TODOS_KEY = 'todo-app-todos';
const CATEGORIES_KEY = 'todo-app-categories';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: '개인', color: '#6366F1' },
  { id: 'cat-2', name: '업무', color: '#EC4899' },
  { id: 'cat-3', name: '공부', color: '#F59E0B' },
  { id: 'cat-4', name: '쇼핑', color: '#10B981' },
];

const today = new Date();
const d = (offsetDays: number) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + offsetDays);
  return dt.toISOString().split('T')[0];
};
const ts = (offsetDays: number) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + offsetDays);
  return dt.toISOString();
};

export const SAMPLE_TODOS: Todo[] = [
  {
    id: 'sample-1',
    title: '분기 보고서 초안 작성',
    description: '2분기 매출 현황 및 KPI 달성률 정리. 팀장님 검토 전 초안 완성.',
    completed: false,
    priority: 'high',
    categoryId: 'cat-2',
    tags: ['보고서', 'KPI'],
    dueDate: d(2),
    createdAt: ts(-3),
    updatedAt: ts(-3),
  },
  {
    id: 'sample-2',
    title: 'React 상태 관리 강의 수강',
    description: 'Zustand vs Jotai 비교 강의 완료 후 토이 프로젝트 적용.',
    completed: false,
    priority: 'medium',
    categoryId: 'cat-3',
    tags: ['React', '강의'],
    dueDate: d(7),
    createdAt: ts(-2),
    updatedAt: ts(-2),
  },
  {
    id: 'sample-3',
    title: '헬스장 등록',
    description: '집 근처 PT 3개월 패키지 알아보기.',
    completed: false,
    priority: 'low',
    categoryId: 'cat-1',
    tags: ['운동', '건강'],
    dueDate: d(5),
    createdAt: ts(-1),
    updatedAt: ts(-1),
  },
  {
    id: 'sample-4',
    title: '클라이언트 미팅 준비',
    description: '제안서 PDF 출력 및 노트북 충전 확인. 미팅룸 10시 예약.',
    completed: false,
    priority: 'high',
    categoryId: 'cat-2',
    tags: ['미팅', '제안서'],
    dueDate: d(1),
    createdAt: ts(-1),
    updatedAt: ts(-1),
  },
  {
    id: 'sample-5',
    title: '장보기',
    description: '달걀, 우유, 두부, 닭가슴살, 브로콜리, 그릭요거트',
    completed: false,
    priority: 'medium',
    categoryId: 'cat-4',
    tags: ['식료품'],
    dueDate: d(0),
    createdAt: ts(-1),
    updatedAt: ts(-1),
  },
  {
    id: 'sample-6',
    title: 'TypeScript 핸드북 정독',
    description: 'Generics, Utility Types, Decorators 챕터 중심으로.',
    completed: true,
    priority: 'medium',
    categoryId: 'cat-3',
    tags: ['TypeScript', '공부'],
    dueDate: d(-2),
    createdAt: ts(-7),
    updatedAt: ts(-1),
  },
  {
    id: 'sample-7',
    title: '주간 팀 회의 아젠다 공유',
    description: '월요일 10시 회의 전날까지 슬랙에 아젠다 공유.',
    completed: true,
    priority: 'high',
    categoryId: 'cat-2',
    tags: ['회의', '팀'],
    dueDate: d(-1),
    createdAt: ts(-5),
    updatedAt: ts(0),
  },
  {
    id: 'sample-8',
    title: '독서 — 린 스타트업',
    description: '3장까지 읽고 핵심 개념 노션에 정리.',
    completed: false,
    priority: 'low',
    categoryId: 'cat-1',
    tags: ['독서', '자기계발'],
    dueDate: d(14),
    createdAt: ts(-4),
    updatedAt: ts(-4),
  },
  {
    id: 'sample-9',
    title: '노트북 충전기 구매',
    description: '맥북 65W USB-C 호환 충전기, 쿠팡에서 비교 후 주문.',
    completed: false,
    priority: 'medium',
    categoryId: 'cat-4',
    tags: ['전자기기'],
    dueDate: d(3),
    createdAt: ts(-2),
    updatedAt: ts(-2),
  },
  {
    id: 'sample-10',
    title: '포트폴리오 사이트 업데이트',
    description: '최근 프로젝트 3개 추가. 스택 섹션 수정 및 썸네일 교체.',
    completed: false,
    priority: 'medium',
    categoryId: 'cat-1',
    tags: ['포트폴리오', '개발'],
    dueDate: d(10),
    createdAt: ts(-3),
    updatedAt: ts(-3),
  },
];

export function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(TODOS_KEY);
    if (data) return JSON.parse(data);
    return SAMPLE_TODOS;
  } catch {
    return SAMPLE_TODOS;
  }
}

export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

export function loadCategories(): Category[] {
  try {
    const data = localStorage.getItem(CATEGORIES_KEY);
    return data ? JSON.parse(data) : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export function saveCategories(categories: Category[]): void {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}
