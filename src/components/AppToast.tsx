'use client';

import { useEffect, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ToastItem, ToastType } from '@/components/ToastProvider';

const STYLE: Record<ToastType, { icon: typeof Info; iconClass: string; bar: string }> = {
  success: { icon: CircleCheck, iconClass: 'text-success', bar: 'bg-success' },
  error: { icon: CircleAlert, iconClass: 'text-error', bar: 'bg-error' },
  warning: { icon: TriangleAlert, iconClass: 'text-gold-dark', bar: 'bg-warning' },
  info: { icon: Info, iconClass: 'text-info', bar: 'bg-info' },
};

export interface AppToastProps {
  toast: ToastItem;
  onClose: (id: number) => void;
}

/** One toast card. Auto-dismisses (pauses while hovered or focused). Rendered by <ToastProvider>. */
export default function AppToast({ toast, onClose }: AppToastProps) {
  const { icon: Icon, iconClass, bar } = STYLE[toast.type];
  const duration =
    toast.duration === undefined ? (toast.type === 'error' ? 6000 : 4000) : toast.duration;
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration ?? 0);
  const startedAt = useRef(0);

  useEffect(() => {
    if (duration === null || paused) return;
    startedAt.current = Date.now();
    const timer = setTimeout(() => onClose(toast.id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [paused, duration, onClose, toast.id]);

  const urgent = toast.type === 'error' || toast.type === 'warning';

  return (
    <div
      role={urgent ? 'alert' : 'status'}
      aria-live={urgent ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto relative flex w-full animate-in items-start gap-3 overflow-hidden rounded-card border bg-surface py-3.5 pr-3 pl-4 shadow-lg duration-300 fade-in slide-in-from-top-2 sm:w-[360px] sm:slide-in-from-top-0 sm:slide-in-from-right-4"
    >
      <span aria-hidden className={cn('absolute inset-y-0 left-0 w-1', bar)} />
      <Icon aria-hidden className={cn('mt-0.5 size-5 shrink-0', iconClass)} />
      <div className="min-w-0 flex-1">
        <p className="b2-b text-text">{toast.title}</p>
        {toast.message && <p className="f1-r mt-0.5 text-ts">{toast.message}</p>}
        {toast.action && (
          <button
            type="button"
            onClick={() => {
              toast.action!.onClick();
              onClose(toast.id);
            }}
            className="b2-b mt-2 text-primary hover:underline"
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => onClose(toast.id)}
        aria-label="Close notification"
        className={cn(
          'shrink-0 rounded-md p-1 text-ts transition-colors hover:bg-muted hover:text-text',
        )}
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}
