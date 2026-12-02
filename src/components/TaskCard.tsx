import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  CircleDot,
  Flag,
  Pencil,
  Trash2,
} from 'lucide-react';
import {Task} from '../types/task';
import {
  formatDueDate,
  isTaskOverdue,
  PRIORITY_LABEL,
} from '../utils/storage';

interface TaskCardProps {
  task: Task;
  onToggleStatus: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const isCompleted = task.status === 'completed';
  const overdue = isTaskOverdue(task.dueDate, task.status);

  const priorityColorClass =
    task.priority === 'high'
      ? 'text-[#F97316]'
      : task.priority === 'medium'
        ? 'text-[#E4E4E7]'
        : 'text-[#A1A1AA]';

  return (
    <article
      className={`group flex flex-col justify-between rounded-xl border p-5 transition-colors duration-150 ${
        isCompleted
          ? 'border-[#222226] bg-[#101013]'
          : 'border-[#26262B] bg-[#121215] hover:border-[#3F3F46]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <button
              type="button"
              onClick={() => onToggleStatus(task.id)}
              aria-label={
                isCompleted
                  ? `Mark "${task.title}" as pending`
                  : `Mark "${task.title}" as completed`
              }
              aria-pressed={isCompleted}
              className="-ml-1.5 -mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors duration-150 ${
                  isCompleted
                    ? 'border-[#F97316] bg-[#F97316] text-[#09090B]'
                    : 'border-[#52525B] bg-[#09090B] text-transparent group-hover:border-[#F97316]'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <h3
                className={`font-display text-base font-semibold leading-snug text-balance break-words transition-colors duration-150 ${
                  isCompleted ? 'text-[#71717A] line-through' : 'text-white'
                }`}
              >
                {task.title}
              </h3>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 -mr-1.5 -mt-1.5">
            <button
              type="button"
              onClick={() => onEdit(task)}
              aria-label={`Edit "${task.title}"`}
              title="Edit task"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors duration-150 hover:bg-[#1E1E24] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(task)}
              aria-label={`Delete "${task.title}"`}
              title="Delete task"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors duration-150 hover:bg-[#2A1515] hover:text-[#F87171] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {task.description ? (
          <p
            className={`mt-2.5 pl-8 text-sm leading-relaxed break-words ${
              isCompleted ? 'text-[#71717A]' : 'text-[#A1A1AA]'
            }`}
          >
            {task.description}
          </p>
        ) : (
          <p className="mt-2.5 pl-8 text-sm italic text-[#52525B]">
            No description provided
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#26262B]/80 pt-3.5 pl-8 text-xs">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${priorityColorClass}`}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PRIORITY_LABEL[task.priority]}</span>
          </span>

          <span className="text-[#52525B]" aria-hidden="true">
            ·
          </span>

          <span
            className={`inline-flex items-center gap-1.5 font-mono tabular-nums ${
              overdue ? 'font-medium text-[#F87171]' : 'text-[#A1A1AA]'
            }`}
          >
            {overdue ? (
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Calendar className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
            )}
            <span>
              {overdue
                ? `Overdue (${formatDueDate(task.dueDate)})`
                : formatDueDate(task.dueDate)}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleStatus(task.id)}
          className={`inline-flex items-center gap-1.5 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded px-1 py-0.5 whitespace-nowrap shrink-0 cursor-pointer ${
            isCompleted
              ? 'text-[#4ADE80] hover:text-[#86EFAC]'
              : 'text-[#F97316] hover:text-[#FB923C]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pending</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
