import { useState } from 'react';
import {
  CheckSquare, ListTodo, CheckCheck, AlertCircle, Tag,
  Plus, Trash2, LayoutDashboard, ChevronDown, ChevronRight
} from 'lucide-react';
import type { Category, FilterState } from '../types';

const CATEGORY_COLORS = [
  '#6366F1', '#EC4899', '#F59E0B', '#10B981',
  '#3B82F6', '#EF4444', '#8B5CF6', '#14B8A6',
];

interface SidebarProps {
  stats: { total: number; active: number; completed: number; overdue: number };
  categories: Category[];
  filters: FilterState;
  onFilterChange: (f: Partial<FilterState>) => void;
  onAddCategory: (name: string, color: string) => void;
  onDeleteCategory: (id: string) => void;
  getTodoCount: (categoryId: string) => number;
}

export function Sidebar({
  stats, categories, filters, onFilterChange,
  onAddCategory, onDeleteCategory, getTodoCount,
}: SidebarProps) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState(CATEGORY_COLORS[0]);
  const [showAddCat, setShowAddCat] = useState(false);
  const [showCategories, setShowCategories] = useState(true);

  function handleAddCategory() {
    if (!newCatName.trim()) return;
    onAddCategory(newCatName.trim(), newCatColor);
    setNewCatName('');
    setNewCatColor(CATEGORY_COLORS[0]);
    setShowAddCat(false);
  }

  const statusItems = [
    { label: '전체', value: 'all', icon: LayoutDashboard, count: stats.total, color: 'text-slate-600' },
    { label: '진행 중', value: 'active', icon: ListTodo, count: stats.active, color: 'text-indigo-600' },
    { label: '완료', value: 'completed', icon: CheckCheck, count: stats.completed, color: 'text-emerald-600' },
    { label: '기한 초과', value: 'overdue-filter', icon: AlertCircle, count: stats.overdue, color: 'text-red-500' },
  ] as const;

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 overflow-y-auto scrollbar-thin">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <CheckSquare size={16} className="text-white" />
          </div>
          <span className="text-lg font-bold text-slate-800 tracking-tight">Todo App</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {/* Status filters */}
        <div className="mb-2">
          <p className="px-2 mb-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">필터</p>
          {statusItems.map(item => {
            const Icon = item.icon;
            const isActive =
              item.value === 'overdue-filter'
                ? false
                : filters.status === item.value && filters.categoryId === 'all';
            return (
              <button
                key={item.value}
                onClick={() => {
                  if (item.value === 'overdue-filter') return;
                  onFilterChange({ status: item.value as FilterState['status'], categoryId: 'all' });
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={16} className={isActive ? 'text-indigo-600' : item.color} />
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-700'
                      : item.value === 'overdue-filter'
                      ? 'bg-red-100 text-red-600'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Categories */}
        <div className="pt-2">
          <button
            onClick={() => setShowCategories(v => !v)}
            className="w-full flex items-center justify-between px-2 mb-1 text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-slate-600 transition-colors"
          >
            <span>카테고리</span>
            {showCategories ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          </button>

          {showCategories && (
            <div className="space-y-0.5 animate-fade-in">
              <button
                onClick={() => onFilterChange({ categoryId: 'all', status: 'all' })}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                  filters.categoryId === 'all' ? 'bg-slate-100 text-slate-700 font-medium' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Tag size={14} className="text-slate-400" />
                전체 카테고리
              </button>

              {categories.map(cat => {
                const count = getTodoCount(cat.id);
                const isActive = filters.categoryId === cat.id;
                return (
                  <div key={cat.id} className="group flex items-center">
                    <button
                      onClick={() => onFilterChange({ categoryId: cat.id, status: 'all' })}
                      className={`flex-1 flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive ? 'bg-slate-100 text-slate-700 font-medium' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                        <span className="truncate max-w-[110px]">{cat.name}</span>
                      </span>
                      {count > 0 && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">
                          {count}
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => onDeleteCategory(cat.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 mr-1 text-slate-300 hover:text-red-400 rounded transition-all"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                );
              })}

              {/* Add category */}
              {showAddCat ? (
                <div className="px-2 py-2 space-y-2 animate-slide-up">
                  <input
                    autoFocus
                    value={newCatName}
                    onChange={e => setNewCatName(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAddCategory(); if (e.key === 'Escape') setShowAddCat(false); }}
                    placeholder="카테고리 이름"
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORY_COLORS.map(c => (
                      <button
                        key={c}
                        onClick={() => setNewCatColor(c)}
                        className={`w-5 h-5 rounded-full transition-transform ${newCatColor === c ? 'scale-125 ring-2 ring-offset-1 ring-slate-400' : 'hover:scale-110'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={handleAddCategory}
                      className="flex-1 px-2 py-1 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                    >
                      추가
                    </button>
                    <button
                      onClick={() => setShowAddCat(false)}
                      className="flex-1 px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                      취소
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddCat(true)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                >
                  <Plus size={14} />
                  카테고리 추가
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Stats footer */}
      <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-lg font-bold text-slate-700">{stats.total}</p>
            <p className="text-xs text-slate-400">전체</p>
          </div>
          <div>
            <p className="text-lg font-bold text-indigo-600">{stats.active}</p>
            <p className="text-xs text-slate-400">진행중</p>
          </div>
          <div>
            <p className="text-lg font-bold text-emerald-600">{stats.completed}</p>
            <p className="text-xs text-slate-400">완료</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
