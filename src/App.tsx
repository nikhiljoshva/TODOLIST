import {useCallback, useEffect, useMemo, useState} from 'react';
import {DeleteConfirmModal} from './components/DeleteConfirmModal';
import {EmptyState} from './components/EmptyState';
import {FilterToolbar} from './components/FilterToolbar';
import {Header} from './components/Header';
import {StatsStrip} from './components/StatsStrip';
import {TaskCard} from './components/TaskCard';
import {TaskFormModal} from './components/TaskFormModal';
import {ToastContainer} from './components/ToastContainer';
import {
  Task,
  TaskFilter,
  TaskFormData,
  TaskSort,
  ToastMessage,
} from './types/task';
import {
  createTaskId,
  loadTasks,
  PRIORITY_WEIGHT,
  saveTasks,
} from './utils/storage';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [sortBy, setSortBy] = useState<TaskSort>('dueDate');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showSuccessToast = useCallback(
    (message: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), {id, message, tone: 'success'}]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const counts = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = total - completed;
    return {all: total, pending, completed};
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (activeFilter !== 'all' && task.status !== activeFilter) {
        return false;
      }
      if (
        normalizedQuery &&
        !task.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (a.status !== b.status) {
          return a.status === 'pending' ? -1 : 1;
        }
        if (a.dueDate !== b.dueDate) {
          return a.dueDate.localeCompare(b.dueDate);
        }
        return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      }

      if (sortBy === 'priority') {
        if (a.status !== b.status) {
          return a.status === 'pending' ? -1 : 1;
        }
        const weightDiff =
          PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
        if (weightDiff !== 0) return weightDiff;
        return a.dueDate.localeCompare(b.dueDate);
      }

      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, searchQuery, activeFilter, sortBy]);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = (formData: TaskFormData) => {
    const nowIso = new Date().toISOString();

    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                title: formData.title,
                description: formData.description,
                priority: formData.priority,
                dueDate: formData.dueDate,
                status: formData.status,
                updatedAt: nowIso,
              }
            : task
        )
      );
      showSuccessToast('Task updated successfully');
    } else {
      const newTask: Task = {
        id: createTaskId(),
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        dueDate: formData.dueDate,
        status: 'pending',
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setTasks((prev) => [newTask, ...prev]);
      showSuccessToast('Task created successfully');
    }

    handleCloseFormModal();
  };

  const handleToggleStatus = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;

    const nextStatus = target.status === 'completed' ? 'pending' : 'completed';
    const nowIso = new Date().toISOString();

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {...task, status: nextStatus, updatedAt: nowIso}
          : task
      )
    );

    showSuccessToast(
      nextStatus === 'completed'
        ? 'Task marked as completed'
        : 'Task moved back to pending'
    );
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    setTasks((prev) => prev.filter((task) => task.id !== taskToDelete.id));
    setTaskToDelete(null);
    showSuccessToast('Task deleted successfully');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveFilter('all');
  };

  const sectionHeading =
    activeFilter === 'all'
      ? 'All Tasks'
      : activeFilter === 'pending'
        ? 'Pending Tasks'
        : 'Completed Tasks';

  return (
    <div id="top" className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Header onNewTask={handleOpenCreateModal} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <section className="flex flex-col gap-1">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
            Manage your daily tasks
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            Create tasks, prioritize deadlines, and keep everything synced in
            your browser.
          </p>
        </section>

        <StatsStrip
          totalCount={counts.all}
          pendingCount={counts.pending}
          completedCount={counts.completed}
        />

        <FilterToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          counts={counts}
        />

        <section aria-label="Task list" className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-[#26262B] pb-3">
            <h2 className="font-display text-base font-semibold text-white">
              {sectionHeading}
            </h2>
            <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
              {visibleTasks.length} of {counts.all}{' '}
              {counts.all === 1 ? 'task' : 'tasks'}
            </span>
          </div>

          {visibleTasks.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleStatus={handleToggleStatus}
                  onEdit={handleOpenEditModal}
                  onDelete={setTaskToDelete}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              hasAnyTasks={tasks.length > 0}
              activeFilter={activeFilter}
              searchQuery={searchQuery}
              onNewTask={handleOpenCreateModal}
              onResetFilters={handleResetFilters}
            />
          )}
        </section>
      </main>

      <TaskFormModal
        isOpen={isFormOpen}
        editingTask={editingTask}
        onClose={handleCloseFormModal}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmModal
        task={taskToDelete}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
