'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import { MORE_STAPLES, stapleById } from '@/lib/signup/staples';
import { formatQuantity } from '@/lib/utils';

export type StapleLine = { id: string; quantity: number };

/**
 * Weekly staples with soft − / + steppers and "Add an item" (greens, plantain and more).
 * Controlled: the kitchen setup step owns the list.
 */
export default function StaplesEditor({
  items,
  onChange,
}: {
  items: StapleLine[];
  onChange: (items: StapleLine[]) => void;
}) {
  const [adding, setAdding] = useState(false);
  const extras = MORE_STAPLES.filter((s) => !items.some((i) => i.id === s.id));

  return (
    <div className="space-y-4">
      <ul className="divide-y">
        {items.map(({ id, quantity }) => {
          const staple = stapleById(id);
          if (!staple) return null;
          return (
            <li key={id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0">
              <span className="b1-m min-w-0 text-text">{staple.name}</span>
              <AppQuantityStepper
                variant="soft"
                value={quantity}
                onChange={(q) =>
                  onChange(items.map((i) => (i.id === id ? { ...i, quantity: q } : i)))
                }
                label={staple.name}
                format={(q) => formatQuantity(q, staple.unit)}
              />
            </li>
          );
        })}
      </ul>

      {extras.length > 0 &&
        (adding ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Add an item">
            {extras.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onChange([...items, { id: s.id, quantity: s.business }])}
                className="b2-m inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-cream/70 px-4 text-text transition-colors hover:bg-cream"
              >
                <Plus className="size-4" aria-hidden />
                {s.name}
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="b1-m inline-flex cursor-pointer items-center gap-2 text-primary hover:underline"
          >
            <Plus className="size-5" strokeWidth={2.5} aria-hidden />
            Add an item
          </button>
        ))}
    </div>
  );
}
