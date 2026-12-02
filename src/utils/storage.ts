import {Task, TaskPriority} from '../types/task';

const STORAGE_KEY = 'taskflow_tasks_v1';

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysISO(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getStarterTasks(): Task[] {
  const nowIso = new Date().toISOString();
  return [
    {
      id: 'task-starter-1',
      title: 'Finalize Q4 product roadmap presentation',
      description:
        'Consolidate engineering milestones, review design deliverables, and prepare executive summary slides for Thursday sync.',
      priority: 'high',
      dueDate: addDaysISO(1),
      status: 'pending',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'task-starter-2',
      title: 'Audit API response caching headers',
      description:
        'Verify CDN cache-control policies across public endpoints and document recommended TTL thresholds.',
      priority: 'medium',
      dueDate: addDaysISO(3),
      status: 'pending',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'task-starter-3',
      title: 'Update client onboarding checklist',
      description:
        'Add kickoff call agenda template and security questionnaire link to the shared workspace guide.',
      priority: 'low',
      dueDate: addDaysISO(6),
      status: 'completed',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const initial = getStarterTasks();
      saveTasks(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is Task =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        (item.priority === 'low' || item.priority === 'medium' || item.priority === 'high') &&
        (item.status === 'pending' || item.status === 'completed')
    );
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function formatDueDate(dateStr: string): string {
  if (!dateStr) return 'No due date';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateStr;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function isTaskOverdue(dueDate: string, status: Task['status']): boolean {
  if (!dueDate || status === 'completed') return false;
  return dueDate < getTodayISO();
}

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const PRIORITY_LABEL: Record<TaskPriority, string> = {
  high: 'High Priority',
  medium: 'Medium Priority',
  low: 'Low Priority',
};
