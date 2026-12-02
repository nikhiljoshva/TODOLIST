import {useEffect} from 'react';
import {AlertTriangle, X} from 'lucide-react';
import {Task} from '../types/task';

interface DeleteConfirmModalProps {
  task: Task | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  task,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!task) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onCancel]);

  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-[#26262B] bg-[#121215] shadow-2xl">
        <div className="flex items-start justify-between gap-4 p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F87171]/30 bg-[#F87171]/10 text-[#F87171]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="delete-modal-title"
                className="font-display text-base font-semibold text-white"
              >
                Delete Task
              </h2>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel deletion"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#A1A1AA] transition-colors hover:bg-[#1E1E24] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 pb-6">
          <p
            id="delete-modal-description"
            className="text-sm leading-relaxed text-[#D4D4D8]"
          >
            Are you sure you want to delete{' '}
            <span className="font-semibold text-white">“{task.title}”</span>?
          </p>

          <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#26262B] pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[42px] rounded-lg border border-[#26262B] bg-[#18181C] px-4 py-2 text-sm font-medium text-[#E4E4E7] transition-colors hover:border-[#3F3F46] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] whitespace-nowrap cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="min-h-[42px] rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#EF4444] active:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F87171] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215] whitespace-nowrap cursor-pointer"
            >
              Delete Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
