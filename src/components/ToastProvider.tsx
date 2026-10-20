'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import AppToast from '@/components/AppToast';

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
let nextId = 1;

interface ToastContextValue {
  showToast: (data: ToastData) => number;
  showSuccess: (title: string, message?: string) => number;
  showError: (title: string, message?: string) => number;
  showWarning: (title: string, message?: string) => number;
  showInfo: (title: string, message?: string) => number;
  hideToast: (id?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Mount ONCE (app/provider.tsx) so toasts work on every page. Renders the toast stack:
 * top-centre on phones, top-right from `sm`.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const hideToast = useCallback((id?: number) => {
    setToasts((prev) => (id === undefined ? [] : prev.filter((t) => t.id !== id)));
  }, []);

  const value = useMemo<ToastContextValue>(() => {
    const showToast = (data: ToastData) => {
      const id = nextId++;
      setToasts((prev) => [...prev, { ...data, id }].slice(-MAX_VISIBLE));
      return id;
    };
    return {
      showToast,
      showSuccess: (title, message) => showToast({ type: 'success', title, message }),
      showError: (title, message) => showToast({ type: 'error', title, message }),
      showWarning: (title, message) => showToast({ type: 'warning', title, message }),
      showInfo: (title, message) => showToast({ type: 'info', title, message }),
      hideToast,
    };
  }, [hideToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-4 top-4 z-100 flex flex-col items-stretch gap-2 sm:inset-x-auto sm:top-5 sm:right-5 sm:items-end print:hidden"
      >
        {toasts.map((t) => (
          <AppToast key={t.id} toast={t} onClose={hideToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/**
 * Global toast hook — same API as Kodebuddy/Maudifai:
 *   const { showSuccess, showError } = useToast();
 *   showSuccess('Added to basket', 'Roma Tomatoes from Mama Toyin');
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
