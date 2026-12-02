import {useEffect, useRef, useState, type FormEvent} from 'react';
import {X} from 'lucide-react';
import {Task, TaskFormData, TaskPriority, TaskStatus} from '../types/task';
import {getTodayISO} from '../utils/storage';

interface TaskFormModalProps {
  isOpen: boolean;
  editingTask: Task | null;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
}

const PRIORITY_OPTIONS: {value: TaskPriority; label: string}[] = [
  {value: 'low', label: 'Low'},
  {value: 'medium', label: 'Medium'},
  {value: 'high', label: 'High'},
];

const STATUS_OPTIONS: {value: TaskStatus; label: string}[] = [
  {value: 'pending', label: 'Pending'},
  {value: 'completed', label: 'Completed'},
];

export function TaskFormModal({
  isOpen,
  editingTask,
  onClose,
  onSubmit,
}: TaskFormModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState(getTodayISO());
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [titleError, setTitleError] = useState('');
  const [dueDateError, setDueDateError] = useState('');

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate);
      setStatus(editingTask.status);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate(getTodayISO());
      setStatus('pending');
    }
    setTitleError('');
    setDueDateError('');

    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);

    return () => window.clearTimeout(timer);
  }, [isOpen, editingTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    let hasError = false;

    if (!trimmedTitle) {
      setTitleError('Please enter a task title.');
      hasError = true;
    } else if (trimmedTitle.length > 140) {
      setTitleError('Title must be 140 characters or fewer.');
      hasError = true;
    } else {
      setTitleError('');
    }

    if (!dueDate) {
      setDueDateError('Please select a due date.');
      hasError = true;
    } else {
      setDueDateError('');
    }

    if (hasError) return;

    onSubmit({
      title: trimmedTitle,
      description: description.trim(),
      priority,
      dueDate,
      status,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-[#26262B] bg-[#121215] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#26262B] px-6 py-4">
          <h2
            id="task-modal-title"
            className="font-display text-lg font-semibold text-white"
          >
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#1E1E24] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6">
          <div>
            <label
              htmlFor="task-title"
              className="block text-sm font-medium text-[#E4E4E7]"
            >
              Task Title <span className="text-[#F97316]">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) setTitleError('');
              }}
              placeholder="e.g., Prepare sprint review agenda"
              maxLength={140}
              className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-[#71717A] transition-colors focus:outline-none focus:ring-1 ${
                titleError
                  ? 'border-[#F87171] focus:border-[#F87171] focus:ring-[#F87171]'
                  : 'border-[#26262B] focus:border-[#F97316] focus:ring-[#F97316]'
              }`}
            />
            {titleError && (
              <p className="mt-1.5 text-xs text-[#F87171]">{titleError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-[#E4E4E7]"
            >
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add helpful context, steps, or notes..."
              maxLength={600}
              className="mt-2 w-full resize-none rounded-lg border border-[#26262B] bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder-[#71717A] transition-colors focus:border-[#F97316] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-[#E4E4E7]">
                Priority
              </span>
              <div
                role="radiogroup"
                aria-label="Task priority"
                className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-[#26262B] bg-[#09090B] p-1"
              >
                {PRIORITY_OPTIONS.map((option) => {
                  const selected = priority === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPriority(option.value)}
                      className={`min-h-[36px] rounded-md px-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        selected
                          ? 'bg-[#F97316] font-semibold text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="task-due-date"
                className="block text-sm font-medium text-[#E4E4E7]"
              >
                Due Date <span className="text-[#F97316]">*</span>
              </label>
              <input
                id="task-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (dueDateError) setDueDateError('');
                }}
                className={`mt-2 min-h-[44px] w-full rounded-lg border bg-[#09090B] px-3.5 py-2 text-sm font-mono text-white transition-colors focus:outline-none focus:ring-1 ${
                  dueDateError
                    ? 'border-[#F87171] focus:border-[#F87171] focus:ring-[#F87171]'
                    : 'border-[#26262B] focus:border-[#F97316] focus:ring-[#F97316]'
                }`}
              />
              {dueDateError && (
                <p className="mt-1.5 text-xs text-[#F87171]">{dueDateError}</p>
              )}
            </div>
          </div>

          {editingTask && (
            <div>
              <span className="block text-sm font-medium text-[#E4E4E7]">
                Status
              </span>
              <div
                role="radiogroup"
                aria-label="Task status"
                className="mt-2 grid grid-cols-2 gap-1 rounded-lg border border-[#26262B] bg-[#09090B] p-1"
              >
                {STATUS_OPTIONS.map((option) => {
                  const selected = status === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setStatus(option.value)}
                      className={`min-h-[38px] rounded-md px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        selected
                          ? 'bg-white font-semibold text-[#09090B]'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-[#26262B] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-[#26262B] bg-[#18181C] px-4 py-2 text-sm font-medium text-[#E4E4E7] transition-colors hover:border-[#3F3F46] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] whitespace-nowrap cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-lg bg-[#F97316] px-5 py-2 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#FB923C] active:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215] whitespace-nowrap cursor-pointer"
            >
              {editingTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
