'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderLine } from '@/types/order.types';

export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export interface StandingOrder {
  id: string;
  name: string;
  days: Weekday[];
  lines: OrderLine[];
  active: boolean;
}

export type StandingOrderInput = Omit<StandingOrder, 'id'>;

/** What a new business account starts with (Figma examples). */
const SEED: StandingOrder[] = [
  {
    id: 'so_weekly',
    name: 'Weekly Tomatoes & Peppers',
    days: ['Tuesday', 'Friday'],
    lines: [
      { productId: 'p_1', quantity: 12 },
      { productId: 'p_4', quantity: 4 },
      { productId: 'p_2', quantity: 6 },
    ],
    active: true,
  },
  {
    id: 'so_greens',
    name: 'Monday Greens',
    days: ['Monday'],
    lines: [
      { productId: 'p_7', quantity: 6 },
      { productId: 'p_3', quantity: 3 },
    ],
    active: true,
  },
];

interface StandingOrdersState {
  /** Keyed by user id so each business account has its own */
  byUser: Record<string, StandingOrder[]>;
  save: (userId: string, input: StandingOrderInput, id?: string) => void;
  remove: (userId: string, id: string) => void;
}

/**
 * Standing (recurring) orders — TEMPORARY browser store until the API schedules them server-side.
 * Used by the Standing Orders page and the business dashboard.
 */
export const useStandingOrders = create<StandingOrdersState>()(
  persist(
    (set) => ({
      byUser: {},
      save: (userId, input, id) =>
        set((s) => {
          const list = s.byUser[userId] ?? SEED;
          const next = id
            ? list.map((o) => (o.id === id ? { ...input, id } : o))
            : [{ ...input, id: `so_${Date.now().toString(36)}` }, ...list];
          return { byUser: { ...s.byUser, [userId]: next } };
        }),
      remove: (userId, id) =>
        set((s) => ({
          byUser: { ...s.byUser, [userId]: (s.byUser[userId] ?? SEED).filter((o) => o.id !== id) },
        })),
    }),
    { name: 'farmsity-standing-orders' },
  ),
);

/** The user's standing orders — undefined until loaded (keeps server and first client render identical). */
export function useUserStandingOrders(userId: string) {
  const hydrated = useSyncExternalStore(
    (cb) => useStandingOrders.persist.onFinishHydration(cb),
    () => useStandingOrders.persist.hasHydrated(),
    () => false,
  );
  const list = useStandingOrders((s) => s.byUser[userId]);
  return hydrated ? (list ?? SEED) : undefined;
}

/** "Tuesday & Friday", "Mon, Wed & Fri" */
export function formatDays(days: readonly Weekday[]) {
  const ordered = WEEKDAYS.filter((d) => days.includes(d));
  const names = ordered.length > 2 ? ordered.map((d) => d.slice(0, 3)) : [...ordered];
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} & ${names.at(-1)}` : (names[0] ?? '');
}

/** Next delivery day from today (Sunday → Monday), e.g. "Tuesday" or "Tomorrow". */
export function nextDelivery(days: readonly Weekday[], today = new Date()) {
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const name = d.toLocaleDateString('en-GB', { weekday: 'long' }) as Weekday;
    if (days.includes(name)) return i === 1 ? 'Tomorrow' : name;
  }
  return undefined;
}
