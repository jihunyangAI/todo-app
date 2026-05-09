import { ClipboardList } from 'lucide-react';
import type { Todo, Category } from '../types';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  categories: Category[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
}

export function TodoList({ todos, categories, onToggle, onEdit, onDelete, onAddClick }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <ClipboardList size={28} className="text-slate-400" />
        </div>
        <p className="text-slate-600 font-medium mb-1">할 일이 없습니다</p>
        <p className="text-slate-400 text-sm mb-5">
          새 할 일을 추가하거나 필터를 변경해보세요.
        </p>
        <button
          onClick={onAddClick}
          className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          첫 번째 할 일 추가
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {todos.map(todo => (
        <div key={todo.id} className="animate-slide-up">
          <TodoItem
            todo={todo}
            categories={categories}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
