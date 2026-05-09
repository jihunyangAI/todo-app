export type Priority = 'high' | 'medium' | 'low';
export type Status = 'all' | 'active' | 'completed';
export type SortBy = 'createdAt' | 'dueDate' | 'priority' | 'title';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  categoryId: string | null;
  tags: string[];
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FilterState {
  search: string;
  status: Status;
  priority: Priority | 'all';
  categoryId: string | 'all';
  sortBy: SortBy;
  sortOrder: 'asc' | 'desc';
}

export interface TodoFormData {
  title: string;
  description: string;
  priority: Priority;
  categoryId: string | null;
  tags: string[];
  dueDate: string | null;
}
