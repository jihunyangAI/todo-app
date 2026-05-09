import { Search, SortAsc, SortDesc, X } from 'lucide-react';
import type { FilterState, Priority, SortBy } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (f: Partial<FilterState>) => void;
  resultCount: number;
}

const STATUS_TABS: { value: FilterState['status']; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
];

const PRIORITY_OPTIONS: { value: Priority | 'all'; label: string }[] = [
  { value: 'all', label: '모든 우선순위' },
  { value: 'high', label: '높음' },
  { value: 'medium', label: '보통' },
  { value: 'low', label: '낮음' },
];

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'createdAt', label: '생성일' },
  { value: 'dueDate', label: '마감일' },
  { value: 'priority', label: '우선순위' },
  { value: 'title', label: '제목' },
];

export function FilterBar({ filters, onFilterChange, resultCount }: FilterBarProps) {
  const hasActiveFilters =
    filters.search || filters.status !== 'all' || filters.priority !== 'all';

  function clearFilters() {
    onFilterChange({ search: '', status: 'all', priority: 'all', categoryId: 'all' });
  }

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          value={filters.search}
          onChange={e => onFilterChange({ search: e.target.value })}
          placeholder="제목, 설명, 태그 검색..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
        />
        {filters.search && (
          <button
            onClick={() => onFilterChange({ search: '' })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Tabs + filters row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* Status tabs */}
        <div className="flex bg-slate-100 rounded-xl p-1 gap-0.5">
          {STATUS_TABS.map(tab => (
            <button
              key={tab.value}
              onClick={() => onFilterChange({ status: tab.value })}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filters.status === tab.value
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right side: priority + sort */}
        <div className="flex items-center gap-2">
          <select
            value={filters.priority}
            onChange={e => onFilterChange({ priority: e.target.value as Priority | 'all' })}
            className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-600 cursor-pointer shadow-sm"
          >
            {PRIORITY_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl shadow-sm">
            <select
              value={filters.sortBy}
              onChange={e => onFilterChange({ sortBy: e.target.value as SortBy })}
              className="pl-3 pr-1 py-1.5 text-sm focus:outline-none text-slate-600 cursor-pointer bg-transparent"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <button
              onClick={() => onFilterChange({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' })}
              className="px-2 py-1.5 text-slate-400 hover:text-indigo-600 transition-colors border-l border-slate-200"
              title={filters.sortOrder === 'asc' ? '오름차순' : '내림차순'}
            >
              {filters.sortOrder === 'asc' ? <SortAsc size={15} /> : <SortDesc size={15} />}
            </button>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-3 py-1.5 text-sm text-slate-500 hover:text-red-500 bg-white border border-slate-200 rounded-xl hover:border-red-200 transition-colors shadow-sm flex items-center gap-1"
            >
              <X size={12} />
              초기화
            </button>
          )}
        </div>
      </div>

      {/* Result count */}
      <p className="text-xs text-slate-400">
        {resultCount}개 항목
      </p>
    </div>
  );
}
