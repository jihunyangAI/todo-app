import { useState, useEffect, useMemo } from 'react';
import type { Todo, Category, FilterState, Priority, TodoFormData } from '../types';
import { loadTodos, saveTodos, loadCategories, saveCategories } from '../utils/storage';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [categories, setCategories] = useState<Category[]>(loadCategories);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: 'all',
    priority: 'all',
    categoryId: 'all',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  useEffect(() => { saveTodos(todos); }, [todos]);
  useEffect(() => { saveCategories(categories); }, [categories]);

  const filteredTodos = useMemo(() => {
    let result = [...todos];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (filters.status === 'active') result = result.filter(t => !t.completed);
    else if (filters.status === 'completed') result = result.filter(t => t.completed);

    if (filters.priority !== 'all') result = result.filter(t => t.priority === filters.priority);

    if (filters.categoryId !== 'all') result = result.filter(t => t.categoryId === filters.categoryId);

    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === 'createdAt') {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (filters.sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) cmp = 0;
        else if (!a.dueDate) cmp = 1;
        else if (!b.dueDate) cmp = -1;
        else cmp = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else if (filters.sortBy === 'priority') {
        cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      } else if (filters.sortBy === 'title') {
        cmp = a.title.localeCompare(b.title, 'ko');
      }
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [todos, filters]);

  function addTodo(data: TodoFormData): void {
    const now = new Date().toISOString();
    const todo: Todo = {
      ...data,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setTodos(prev => [todo, ...prev]);
  }

  function updateTodo(id: string, data: Partial<TodoFormData>): void {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
    ));
  }

  function deleteTodo(id: string): void {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  function toggleTodo(id: string): void {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() } : t
    ));
  }

  function addCategory(name: string, color: string): void {
    const cat: Category = { id: crypto.randomUUID(), name, color };
    setCategories(prev => [...prev, cat]);
  }

  function deleteCategory(id: string): void {
    setCategories(prev => prev.filter(c => c.id !== id));
    setTodos(prev => prev.map(t => t.categoryId === id ? { ...t, categoryId: null } : t));
  }

  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return {
      total: todos.length,
      active: todos.filter(t => !t.completed).length,
      completed: todos.filter(t => t.completed).length,
      overdue: todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < today).length,
    };
  }, [todos]);

  function getTodoCountByCategory(categoryId: string): number {
    return todos.filter(t => t.categoryId === categoryId && !t.completed).length;
  }

  return {
    todos: filteredTodos,
    allTodos: todos,
    categories,
    filters,
    stats,
    setFilters,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    addCategory,
    deleteCategory,
    getTodoCountByCategory,
  };
}
