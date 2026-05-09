import { useState } from 'react';
import { Pencil, Trash2, Calendar, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import type { Todo, Category } from '../types';

const PRIORITY_CONFIG = {
  high: { label: '높음', dot: 'bg-red-500', badge: 'bg-red-50 text-red-600 border-red-100' },
  medium: { label: '보통', dot: 'bg-amber-500', badge: 'bg-amber-50 text-amber-600 border-amber-100' },
  low: { label: '낮음', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
}

function isOverdue(dueDate: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dueDate + 'T00:00:00') < today;
}

function isDueToday(dueDate: string): boolean {
  const today = new Date().toISOString().split('T')[0];
  return dueDate === today;
}

interface TodoItemProps {
  todo: Todo;
  categories: Category[];
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, categories, onToggle, onEdit, onDelete }: TodoItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const category = categories.find(c => c.id === todo.categoryId);
  const priority = PRIORITY_CONFIG[todo.priority];
  const overdue = !todo.completed && todo.dueDate && isOverdue(todo.dueDate);
  const dueToday = !todo.completed && todo.dueDate && isDueToday(todo.dueDate);
  const hasDetails = todo.description || todo.tags.length > 0;

  function handleDelete() {
    if (confirmDelete) { onDelete(todo.id); }
    else { setConfirmDelete(true); setTimeout(() => setConfirmDelete(false), 3000); }
  }

  return (
    <div className={`group bg-white rounded-2xl border transition-all duration-200 hover:shadow-md ${
      todo.completed ? 'border-slate-100 opacity-60' : overdue ? 'border-red-200 shadow-sm' : 'border-slate-200 hover:border-slate-300'
    }`}>
      <div className="flex items-start gap-3 px-4 py-3.5">
        {/* Priority dot + checkbox */}
        <div className="flex flex-col items-center gap-1 pt-0.5 flex-shrink-0">
          <div className={`w-2 h-2 rounded-full ${priority.dot} ${todo.completed ? 'opacity-30' : ''}`} />
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
              todo.completed
                ? 'bg-emerald-500 border-emerald-500'
                : 'border-slate-300 hover:border-indigo-500'
            }`}
          >
            {todo.completed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-white">
                <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 flex-wrap">
            <span className={`text-sm font-medium leading-relaxed break-words flex-1 ${
              todo.completed ? 'line-through text-slate-400' : 'text-slate-800'
            }`}>
              {todo.title}
            </span>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
            {/* Category */}
            {category && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: category.color + 'CC' }}>
                {category.name}
              </span>
            )}

            {/* Due date */}
            {todo.dueDate && (
              <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                overdue ? 'bg-red-100 text-red-600' :
                dueToday ? 'bg-amber-100 text-amber-600' :
                'bg-slate-100 text-slate-500'
              }`}>
                <Calendar size={10} />
                {overdue ? '기한 초과 · ' : dueToday ? '오늘 · ' : ''}{formatDate(todo.dueDate)}
              </span>
            )}

            {/* Priority badge */}
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${priority.badge}`}>
              {priority.label}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          {hasDetails && (
            <button
              onClick={() => setExpanded(v => !v)}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          )}
          <button
            onClick={() => onEdit(todo)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={handleDelete}
            className={`p-1.5 rounded-lg transition-colors ${
              confirmDelete
                ? 'text-white bg-red-500 hover:bg-red-600'
                : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
            }`}
            title={confirmDelete ? '한 번 더 클릭하면 삭제됩니다' : '삭제'}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && hasDetails && (
        <div className="px-4 pb-3.5 pt-0 animate-slide-up border-t border-slate-50">
          {todo.description && (
            <p className="text-sm text-slate-500 leading-relaxed mt-2.5 whitespace-pre-wrap">{todo.description}</p>
          )}
          {todo.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {todo.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-xs">
                  <Tag size={9} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
