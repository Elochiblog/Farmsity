'use client';

import { useCallback, useSyncExternalStore } from 'react';
import AppToast from '@/components/AppToast';
import { toast, toastStore, type ToastData } from '@/lib/toast/toast.store';

/**
 * Mount ONCE (app/provider.tsx). Renders the toast stack:
 * top-centre on phones, top-right from `sm`.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toasts = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
    toastStore.getServerSnapshot,
  );
  const close = useCallback((id: number) => toast.dismiss(id), []);

  return (
    <>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-stretch gap-2 sm:inset-x-auto sm:top-5 sm:right-5 sm:items-end"
      >
        {toasts.map((t) => (
          <AppToast key={t.id} toast={t} onClose={close} />
        ))}
      </div>
    </>
  );
}

/**
 * Global toast hook — same API as Kodebuddy/Maudifai:
 *   const { showSuccess, showError } = useToast();
 *   showSuccess('Added to basket', 'Roma Tomatoes from Mama Toyin');
 * Outside React, import { toast } from '@/lib/toast/toast.store' instead.
 */
export function useToast() {
  return {
    showToast: (data: ToastData) => toast.show(data),
    showSuccess: (title: string, message?: string) => toast.success(title, message),
    showError: (title: string, message?: string) => toast.error(title, message),
    showWarning: (title: string, message?: string) => toast.warning(title, message),
    showInfo: (title: string, message?: string) => toast.info(title, message),
    hideToast: (id?: number) => toast.dismiss(id),
  };
}
