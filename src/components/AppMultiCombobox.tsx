'use client';

import { useId, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AppMultiComboboxGroup {
  label: string;
  options: readonly string[];
}

export interface AppMultiComboboxProps {
  label: string;
  /** Grouped suggestions shown in the dropdown and searched as you type */
  groups: readonly AppMultiComboboxGroup[];
  value: readonly string[];
  onChange: (value: string[]) => void;
  /** Offer "Add “…”" for anything not in the list */
  allowCustom?: boolean;
  max?: number;
  placeholder?: string;
  hint?: string;
  error?: string;
  onBlur?: () => void;
  className?: string;
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

type Item = { kind: 'option'; value: string } | { kind: 'custom'; value: string };

/**
 * Searchable multi-select ("What do you grow?"): one input, chosen items as small removable tags,
 * a grouped dropdown filtered as you type, and "Add “…”" for anything missing.
 * ARIA combobox + listbox: ↑ ↓ move, Enter or comma adds, Backspace removes the last tag, Esc closes.
 */
export default function AppMultiCombobox({
  label,
  groups,
  value,
  onChange,
  allowCustom,
  max = Infinity,
  placeholder = 'Search…',
  hint,
  error,
  onBlur,
  className,
}: AppMultiComboboxProps) {
  const id = useId();
  const inputId = `${id}-input`;
  const listId = `${id}-list`;
  const optionId = (i: number) => `${id}-opt-${i}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const full = value.length >= max;
  const q = norm(query);
  const chosen = new Set(value.map(norm));

  const visible = groups
    .map((g) => ({
      label: g.label,
      options: g.options.filter((o) => !chosen.has(norm(o)) && (!q || norm(o).includes(q))),
    }))
    .filter((g) => g.options.length > 0);

  // No "Add" when the text already names a listed item, e.g. "rodo" → "Scotch bonnet (Rodo)"
  const word =
    q && new RegExp(`(^|[^a-z0-9])${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`);
  const exists =
    chosen.has(q) || (!!word && groups.some((g) => g.options.some((o) => word.test(norm(o)))));
  const custom = allowCustom && q.length >= 2 && !exists ? query.trim().replace(/\s+/g, ' ') : '';

  const items: Item[] = [
    ...visible.flatMap((g) => g.options.map((v) => ({ kind: 'option' as const, value: v }))),
    ...(custom ? [{ kind: 'custom' as const, value: custom }] : []),
  ];
  const activeIndex = Math.min(active, Math.max(items.length - 1, 0));
  const expanded = open && !full;

  const add = (item: Item) => {
    if (full) return;
    const v =
      item.kind === 'custom'
        ? item.value.charAt(0).toUpperCase() + item.value.slice(1)
        : item.value;
    onChange([...value, v.slice(0, 40)]);
    setQuery('');
    setActive(0);
    inputRef.current?.focus();
  };

  const remove = (v: string) => {
    onChange(value.filter((x) => x !== v));
    inputRef.current?.focus();
  };

  const move = (to: number) => {
    const next = (to + items.length) % items.length;
    setActive(next);
    requestAnimationFrame(() =>
      document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' }),
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!open) setOpen(true);
        else if (items.length) move(activeIndex + (e.key === 'ArrowDown' ? 1 : -1));
        break;
      case 'Enter':
      case ',':
        // Never submit the form from here; add the highlighted (or exactly typed) item
        if (e.key === 'Enter' && !query && !open) return;
        e.preventDefault();
        if (items.length) add(items[expanded ? activeIndex : 0]);
        break;
      case 'Backspace':
        if (!query && value.length) remove(value[value.length - 1]);
        break;
      case 'Escape':
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
    }
  };

  const describedBy = error ? `${id}-error` : `${id}-hint`;
  // Index of each group's first option in `items` (for ids and keyboard highlight)
  const starts = visible.map((_, gi) =>
    visible.slice(0, gi).reduce((n, g) => n + g.options.length, 0),
  );

  return (
    <div
      ref={rootRef}
      className={cn('space-y-1.5', className)}
      onBlur={(e) => {
        if (rootRef.current?.contains(e.relatedTarget as Node)) return;
        setOpen(false);
        onBlur?.();
      }}
    >
      <label htmlFor={inputId} className="b2-b block text-text">
        {label}
      </label>

      <div className="relative">
        <div
          onClick={() => inputRef.current?.focus()}
          className={cn(
            'flex min-h-11 cursor-text flex-wrap items-center gap-1.5 rounded-input-radius border bg-white px-2 py-1.5 shadow-xs transition-[color,box-shadow] focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/30',
            error ? 'border-error' : 'border-stroke',
          )}
        >
          {value.map((v) => (
            <span
              key={v}
              className="f1-m inline-flex h-7 max-w-full items-center gap-1 rounded-full bg-primary-light pr-1 pl-2.5 text-primary"
            >
              <span className="truncate">{v}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  remove(v);
                }}
                aria-label={`Remove ${v}`}
                className="shrink-0 cursor-pointer rounded-full p-0.5 transition-colors hover:bg-primary/15 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            </span>
          ))}
          <input
            ref={inputRef}
            id={inputId}
            role="combobox"
            aria-expanded={expanded}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={expanded && items.length ? optionId(activeIndex) : undefined}
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            readOnly={full}
            placeholder={
              full ? `Maximum of ${max} reached` : value.length ? 'Add more…' : placeholder
            }
            autoComplete="off"
            enterKeyHint="done"
            className="h-8 min-w-32 flex-1 bg-transparent px-1.5 text-base text-text outline-none placeholder:text-ts md:text-sm"
          />
        </div>

        {expanded && (
          <div
            id={listId}
            role="listbox"
            // Chrome makes scrollable boxes tabbable; keep Tab moving to the next field
            tabIndex={-1}
            aria-label={label}
            aria-multiselectable
            className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-64 overflow-y-auto overscroll-contain rounded-xl border bg-white p-1.5 shadow-lg shadow-black/5"
          >
            {visible.map((g, gi) => (
              <div key={g.label} role="group" aria-labelledby={`${id}-${g.label}`}>
                <p
                  id={`${id}-${g.label}`}
                  className="f1-b px-2.5 pt-2 pb-1 tracking-wide text-ts uppercase"
                >
                  {g.label}
                </p>
                {g.options.map((o, oi) => {
                  const i = starts[gi] + oi;
                  return (
                    <div
                      key={o}
                      id={optionId(i)}
                      role="option"
                      aria-selected={i === activeIndex}
                      onMouseDown={(e) => e.preventDefault()} // keep focus in the input
                      onMouseEnter={() => setActive(i)}
                      onClick={() => add({ kind: 'option', value: o })}
                      className={cn(
                        'b2-r flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2',
                        i === activeIndex ? 'bg-primary-light text-primary' : 'text-text',
                      )}
                    >
                      {o}
                      {i === activeIndex && <Plus className="size-4 shrink-0" aria-hidden />}
                    </div>
                  );
                })}
              </div>
            ))}

            {custom && (
              <div
                id={optionId(items.length - 1)}
                role="option"
                aria-selected={activeIndex === items.length - 1}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(items.length - 1)}
                onClick={() => add({ kind: 'custom', value: custom })}
                className={cn(
                  'b2-m flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2.5 text-primary',
                  visible.length > 0 && 'mt-1 border-t',
                  activeIndex === items.length - 1 && 'bg-primary-light',
                )}
              >
                <Plus className="size-4 shrink-0" aria-hidden />
                <span className="min-w-0 truncate">Add “{custom}”</span>
              </div>
            )}

            {items.length === 0 && (
              <p className="b2-r px-2.5 py-3 text-ts">
                {q.length === 1 && allowCustom ? 'Keep typing…' : 'No matches.'}
              </p>
            )}
          </div>
        )}
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className="f1-m text-error">
          {error}
        </p>
      ) : (
        <p id={`${id}-hint`} className="f1-r flex justify-between gap-3 text-ts">
          <span>{hint}</span>
          {Number.isFinite(max) && (
            <span className="num shrink-0">
              {value.length}/{max}
            </span>
          )}
        </p>
      )}
    </div>
  );
}
