import { useState, useEffect, useRef, type KeyboardEvent } from 'react';
import { X, Plus, Tag } from 'lucide-react';
import type { Todo, TodoFormData, Priority, Category } from '../types';

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string; bg: string }[] = [
  { value: 'high', label: '높음', color: 'text-red-600', bg: 'bg-red-50 border-red-200 hover:bg-red-100' },
  { value: 'medium', label: '보통', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200 hover:bg-amber-100' },
  { value: 'low', label: '낮음', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100' },
];

interface TodoFormProps {
  todo?: Todo;
  categories: Category[];
  onSubmit: (data: TodoFormData) => void;
  onClose: () => void;
}

export function TodoForm({ todo, categories, onSubmit, onClose }: TodoFormProps) {
  const [title, setTitle] = useState(todo?.title ?? '');
  const [description, setDescription] = useState(todo?.description ?? '');
  const [priority, setPriority] = useState<Priority>(todo?.priority ?? 'medium');
  const [categoryId, setCategoryId] = useState<string | null>(todo?.categoryId ?? null);
  const [dueDate, setDueDate] = useState(todo?.dueDate ?? '');
  const [tags, setTags] = useState<string[]>(todo?.tags ?? []);
  const [tagInput, setTagInput] = useState('');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function addTag() {
    const val = tagInput.trim().replace(/^#/, '');
    if (val && !tags.includes(val)) setTags(prev => [...prev, val]);
    setTagInput('');
  }

  function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); }
    if (e.key === 'Backspace' && !tagInput && tags.length) {
      setTags(prev => prev.slice(0, -1));
    }
  }

  function removeTag(tag: string) { setTags(prev => prev.filter(t => t !== tag)); }

  function handleSubmit() {
    if (!title.trim()) { titleRef.current?.focus(); return; }
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      categoryId,
      tags,
      dueDate: dueDate || null,
    });
  }

  function handleBackdropClick(e: React.MouseEvent) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800">
            {todo ? '할 일 수정' : '새 할 일'}
          </h2>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <input
              ref={titleRef}
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) handleSubmit(); }}
              placeholder="할 일을 입력하세요 *"
              className="w-full px-0 py-1 text-base font-medium text-slate-800 placeholder-slate-300 border-0 border-b-2 border-slate-100 focus:border-indigo-500 focus:outline-none transition-colors bg-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="설명 (선택)"
              rows={2}
              className="w-full px-3 py-2.5 text-sm text-slate-700 placeholder-slate-300 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-colors"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-2">우선순위</label>
            <div className="flex gap-2">
              {PRIORITY_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setPriority(opt.value)}
                  className={`flex-1 py-2 text-sm font-medium rounded-xl border-2 transition-all ${opt.bg} ${opt.color} ${
                    priority === opt.value ? 'ring-2 ring-offset-1 ring-indigo-400 border-indigo-300' : ''
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category & Due Date */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">카테고리</label>
              <select
                value={categoryId ?? ''}
                onChange={e => setCategoryId(e.target.value || null)}
                className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors appearance-none cursor-pointer"
              >
                <option value="">없음</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">마감일</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">태그</label>
            <div className="flex flex-wrap gap-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent min-h-[42px] transition-colors">
              {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                  <Tag size={10} />
                  {tag}
                  <button onClick={() => removeTag(tag)} className="ml-0.5 hover:text-indigo-900">×</button>
                </span>
              ))}
              <input
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={addTag}
                placeholder={tags.length === 0 ? '태그 입력 후 Enter' : ''}
                className="flex-1 min-w-[80px] bg-transparent text-sm text-slate-700 placeholder-slate-300 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-xl transition-colors font-medium"
          >
            취소
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="flex items-center gap-1.5 px-5 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <Plus size={15} />
            {todo ? '저장' : '추가'}
          </button>
        </div>
      </div>
    </div>
  );
}
