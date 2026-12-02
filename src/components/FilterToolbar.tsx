import {ArrowUpDown, Search, X} from 'lucide-react';
import {TaskFilter, TaskSort} from '../types/task';

interface FilterToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  sortBy: TaskSort;
  onSortChange: (sort: TaskSort) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
}

export function FilterToolbar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  sortBy,
  onSortChange,
  counts,
}: FilterToolbarProps) {
  const filterTabs: {id: TaskFilter; label: string; count: number}[] = [
    {id: 'all', label: 'All', count: counts.all},
    {id: 'pending', label: 'Pending', count: counts.pending},
    {id: 'completed', label: 'Completed', count: counts.completed},
  ];

  return (
    <section
      aria-label="Search and filter tasks"
      className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="relative flex-1 lg:max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks by title..."
          aria-label="Search tasks by title"
          className="min-h-[44px] w-full rounded-lg border border-[#26262B] bg-[#121215] pl-10 pr-10 text-sm text-white placeholder-[#71717A] transition-colors duration-150 focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
        />
        {searchQuery.length > 0 && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#26262B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
        <div
          role="tablist"
          aria-label="Filter tasks by status"
          className="inline-flex items-center gap-1 rounded-lg border border-[#26262B] bg-[#121215] p-1"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`inline-flex min-h-[36px] items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                  isActive
                    ? 'bg-[#F97316] text-[#09090B] font-semibold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#09090B]/80' : 'text-[#71717A]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative flex items-center">
          <ArrowUpDown
            className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#71717A]"
            aria-hidden="true"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as TaskSort)}
            aria-label="Sort tasks"
            className="min-h-[44px] appearance-none rounded-lg border border-[#26262B] bg-[#121215] pl-8 pr-8 text-sm font-medium text-[#E4E4E7] transition-colors duration-150 hover:border-[#3F3F46] focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316] cursor-pointer"
          >
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="newest">Sort: Newest</option>
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute right-2.5 h-4 w-4 text-[#71717A]"
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
