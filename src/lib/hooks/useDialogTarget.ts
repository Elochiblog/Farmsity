'use client';

import { useState } from 'react';

/**
 * Which item a dialog is for, kept apart from whether it's open — so the dialog keeps showing its
 * item while it animates closed. `show(item)` opens it; pass `open` + `setOpen` to the dialog.
 */
export function useDialogTarget<T>() {
  const [target, setTarget] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const show = (item: T) => {
    setTarget(item);
    setOpen(true);
  };
  return { target, open, setOpen, show };
}
