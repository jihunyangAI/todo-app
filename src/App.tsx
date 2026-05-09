import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodos } from './hooks/useTodos';
import type { Todo, TodoFormData } from './types';
import { Sidebar } from './components/Sidebar';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';
import { TodoForm } from './components/TodoForm';

export default function App() {
  const {
    todos, categories, filters, stats,
    setFilters, addTodo, updateTodo, deleteTodo, toggleTodo,
    addCategory, deleteCategory, getTodoCountByCategory,
  } = useTodos();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  function handleOpenAdd() { setEditingTodo(null); setFormOpen(true); }
  function handleOpenEdit(todo: Todo) { setEditingTodo(todo); setFormOpen(true); }
  function handleCloseForm() { setFormOpen(false); setEditingTodo(null); }

  function handleSubmit(data: TodoFormData) {
    if (editingTodo) updateTodo(editingTodo.id, data);
    else addTodo(data);
    handleCloseForm();
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        stats={stats}
        categories={categories}
        filters={filters}
        onFilterChange={partial => setFilters(prev => ({ ...prev, ...partial }))}
        onAddCategory={addCategory}
        onDeleteCategory={deleteCategory}
        getTodoCount={getTodoCountByCategory}
      />

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex-shrink-0 bg-white border-b border-slate-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {filters.categoryId !== 'all'
                  ? categories.find(c => c.id === filters.categoryId)?.name ?? '할 일'
                  : filters.status === 'completed' ? '완료된 할 일'
                  : filters.status === 'active' ? '진행 중인 할 일'
                  : '모든 할 일'}
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">
                {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
              </p>
            </div>
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm active:scale-95"
            >
              <Plus size={16} />
              새 할 일
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="px-8 py-6 max-w-3xl">
            <FilterBar
              filters={filters}
              onFilterChange={partial => setFilters(prev => ({ ...prev, ...partial }))}
              resultCount={todos.length}
            />

            <div className="mt-5">
              <TodoList
                todos={todos}
                categories={categories}
                onToggle={toggleTodo}
                onEdit={handleOpenEdit}
                onDelete={deleteTodo}
                onAddClick={handleOpenAdd}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      {formOpen && (
        <TodoForm
          todo={editingTodo ?? undefined}
          categories={categories}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
