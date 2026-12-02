interface StatsStripProps {
  totalCount: number;
  pendingCount: number;
  completedCount: number;
}

export function StatsStrip({
  totalCount,
  pendingCount,
  completedCount,
}: StatsStripProps) {
  const completionRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section
      aria-label="Task summary metrics"
      className="rounded-xl border border-[#26262B] bg-[#121215]"
    >
      <div className="grid grid-cols-3 divide-x divide-[#26262B]">
        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="text-xs font-medium text-[#A1A1AA]">Total Tasks</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
            {totalCount}
          </p>
        </div>

        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="text-xs font-medium text-[#A1A1AA]">Pending</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-[#F97316] tabular-nums sm:text-3xl">
            {pendingCount}
          </p>
        </div>

        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="text-xs font-medium text-[#A1A1AA]">Completed</p>
          <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 border-t border-[#26262B] px-4 py-3 sm:px-6">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#26262B]">
          <div
            className="h-full rounded-full bg-[#F97316] transition-[width] duration-200 ease-out"
            style={{width: `${completionRate}%`}}
          />
        </div>
        <span className="font-mono text-xs font-medium text-[#A1A1AA] tabular-nums whitespace-nowrap shrink-0">
          {completionRate}% complete
        </span>
      </div>
    </section>
  );
}
