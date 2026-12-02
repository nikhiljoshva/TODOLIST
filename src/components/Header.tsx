import {Plus} from 'lucide-react';

interface HeaderProps {
  onNewTask: () => void;
}

export function Header({onNewTask}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#26262B] bg-[#09090B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316] text-[#09090B]"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.5 10.5L8.2 14.2L15.5 6.5" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            TaskFlow
          </span>
        </a>

        <button
          type="button"
          onClick={onNewTask}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-sm font-semibold text-[#09090B] transition-colors duration-150 hover:bg-[#FB923C] active:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
}
