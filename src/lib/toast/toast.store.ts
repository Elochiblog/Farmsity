/**
 * Global toast store — framework-free, so toasts can be fired from anywhere:
 * React components (via useToast), server-action results, React Query onError, the API client…
 * <ToastProvider /> (mounted once in app/provider.tsx) subscribes and renders them.
 */

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastData {
  type: ToastType;
  title: string;
  message?: string;
  /** ms before auto-dismiss; null keeps it open until closed. Default: 4000 (errors 6000) */
  duration?: number | null;
  action?: { label: string; onClick: () => void };
}

export interface ToastItem extends ToastData {
  id: number;
}

const MAX_VISIBLE = 3;
let toasts: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export const toastStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => toasts,
  getServerSnapshot: () => [] as ToastItem[],
};

function show(data: ToastData) {
  const id = nextId++;
  toasts = [...toasts, { ...data, id }].slice(-MAX_VISIBLE);
  emit();
  return id;
}

function dismiss(id?: number) {
  toasts = id === undefined ? [] : toasts.filter((t) => t.id !== id);
  emit();
}

/** Imperative API — usable outside React: toast.success('Saved', 'Your address was updated') */
export const toast = {
  show,
  success: (title: string, message?: string) => show({ type: 'success', title, message }),
  error: (title: string, message?: string) => show({ type: 'error', title, message }),
  warning: (title: string, message?: string) => show({ type: 'warning', title, message }),
  info: (title: string, message?: string) => show({ type: 'info', title, message }),
  dismiss,
};
