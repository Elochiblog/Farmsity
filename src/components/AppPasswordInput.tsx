'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import AppInput, { type AppInputProps } from '@/components/AppInput';

/** Password field with a show/hide button (no "confirm password" needed — people can check what they typed). */
export default function AppPasswordInput({
  autoComplete = 'current-password',
  ...props
}: Omit<AppInputProps, 'type' | 'endAdornment'>) {
  const [visible, setVisible] = useState(false);
  return (
    <AppInput
      {...props}
      type={visible ? 'text' : 'password'}
      autoComplete={autoComplete}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-ts transition-colors hover:bg-muted hover:text-text focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none"
        >
          {visible ? (
            <EyeOff className="size-4" aria-hidden />
          ) : (
            <Eye className="size-4" aria-hidden />
          )}
        </button>
      }
    />
  );
}
