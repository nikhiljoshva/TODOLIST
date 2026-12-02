import {ClipboardList, Plus, RotateCcw, SearchX} from 'lucide-react';
import {TaskFilter} from '../types/task';

interface EmptyStateProps {
  hasAnyTasks: boolean;
  activeFilter: TaskFilter;
  searchQuery: string;
  onNewTask: () => void;
  onResetFilters: () => void;
}

export function EmptyState({
  hasAnyTasks,
  activeFilter,
  searchQuery,
  onNewTask,
  onResetFilters,
}: EmptyStateProps) {
  if (!hasAnyTasks) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#26262B] bg-[#121215]/60 px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#26262B] bg-[#18181C] text-[#F97316]">
          <ClipboardList className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-lg font-semibold text-white">
          No tasks yet
        </h2>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
          Add your first task with a priority and due date to start organizing
          your day in TaskFlow.
        </p>
        <button
          type="button"
          onClick={onNewTask}
          className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F97316] px-5 py-2 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#FB923C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] whitespace-nowrap cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          <span>Create First Task</span>
        </button>
      </div>
    );
  }

  const filterText =
    activeFilter === 'completed'
      ? 'completed'
      : activeFilter === 'pending'
        ? 'pending'
        : '';

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#26262B] bg-[#121215]/60 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#26262B] bg-[#18181C] text-[#A1A1AA]">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-display text-lg font-semibold text-white">
        No matching tasks found
      </h2>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
        {searchQuery.trim()
          ? `No ${filterText ? `${filterText} ` : ''}tasks match "${searchQuery.trim()}".`
          : `You have no ${filterText} tasks at the moment.`}
      </p>
      <button
        type="button"
        onClick={onResetFilters}
        className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#26262B] bg-[#18181C] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#3F3F46] hover:bg-[#222228] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] whitespace-nowrap cursor-pointer"
      >
        <RotateCcw className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
        <span>Show All Tasks</span>
      </button>
    </div>
  );
}
