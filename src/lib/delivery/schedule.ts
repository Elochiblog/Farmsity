import { DELIVERY_DAYS } from './zones';

const LAGOS_OFFSET_MS = 60 * 60 * 1000; // WAT is UTC+1 all year (no daylight saving)
/** Buyers' orders close this many days before delivery, at BUYER_CUTOFF_HOUR */
const CUTOFF_DAYS_BEFORE = 2;
const BUYER_CUTOFF_HOUR = 18;
/** Farmers answer order requests by 10pm the same day buyers' orders close */
const FARMER_REPLY_HOUR = 22;
/** Farmers bring the harvest to their cluster point the day before delivery, by 2pm */
export const DROP_OFF_HOUR = 14;

const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(d);
/** "Wednesday 11 November" */
const dayDate = (d: Date) => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });
/** "Wed 11 Nov" */
const shortDate = (d: Date) => fmt(d, { weekday: 'short', day: 'numeric', month: 'short' });
/** 18 → "6pm", 22 → "10pm" */
const hourLabel = (h: number) => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
const isoDate = (d: Date) => d.toISOString().slice(0, 10);

// All dates below are Lagos wall-clock time read with UTC getters
const lagosNow = (now: Date) => new Date(now.getTime() + LAGOS_OFFSET_MS);
const addDays = (d: Date, days: number, hour = 0) => {
  const out = new Date(d);
  out.setUTCDate(d.getUTCDate() + days);
  out.setUTCHours(hour, 0, 0, 0);
  return out;
};
const isDeliveryDay = (d: Date, days: readonly string[] = DELIVERY_DAYS) =>
  days.includes(fmt(d, { weekday: 'long' }));

/** The next delivery day whose close (`closeHour`, two days before) is still ahead. */
function nextDelivery(lagos: Date, closeHour: number, days: readonly string[] = DELIVERY_DAYS) {
  for (let i = 0; i <= 14; i++) {
    const day = addDays(lagos, i);
    if (!isDeliveryDay(day, days)) continue;
    const close = addDays(day, -CUTOFF_DAYS_BEFORE, closeHour);
    if (close > lagos) return { day, close };
  }
  throw new Error('No delivery day in the next two weeks'); // DELIVERY_DAYS is never empty
}

const dayInfo = (d: Date) => ({
  iso: isoDate(d),
  /** "Saturday 14 November" */
  long: dayDate(d),
  /** "Sat 14 Nov" */
  short: shortDate(d),
  /** "Saturday" */
  weekday: fmt(d, { weekday: 'long' }),
  /** "Sat" */
  weekdayShort: fmt(d, { weekday: 'short' }),
});

/** "2 days 4 hours", "5 hours", "under an hour" */
function timeLeft(ms: number) {
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 1) return 'under an hour';
  const days = Math.floor(hours / 24);
  const rest = hours % 24;
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
  if (!days) return plural(hours, 'hour');
  return rest ? `${plural(days, 'day')} ${plural(rest, 'hour')}` : plural(days, 'day');
}

/** Tracker steps for a delivery, in order (the second is named after the harvest day). */
export const DELIVERY_STEPS = ['Order locked', 'Harvest', 'Packed', 'On the way', 'Delivered'];

/**
 * The buyer's week, in Lagos time, for the delivery `days` they take (vans: Wednesday and
 * Saturday; kitchens can add Monday and Friday):
 * - `next`: the first delivery still to arrive, and how far along it is (0–5 tracker steps done)
 * - `open`: the first delivery still taking orders, with its cut-off (6pm two days before)
 * - `rolled`: set when the nearest delivery day has already closed, so a new order goes on `open`
 */
export function buyerWeek(now = new Date(), days: readonly string[] = DELIVERY_DAYS) {
  const lagos = lagosNow(now);
  const list = days.length ? days : DELIVERY_DAYS;

  // Today's delivery counts until the vans finish (noon)
  let nextDay = addDays(lagos, 0);
  for (let i = 0; i <= 14; i++) {
    const d = addDays(lagos, i);
    if (isDeliveryDay(d, list) && (i > 0 || lagos.getUTCHours() < 12)) {
      nextDay = d;
      break;
    }
  }
  const at = (dayOffset: number, hour: number) => addDays(nextDay, dayOffset, hour);
  const milestones = [
    at(-CUTOFF_DAYS_BEFORE, BUYER_CUTOFF_HOUR), // order locked
    at(-1, DROP_OFF_HOUR), // harvested and at the cluster point
    at(-1, 20), // packed
    at(0, 5), // vans out
    at(0, 10), // delivered
  ];
  const stage = milestones.filter((m) => m <= lagos).length;
  const harvest = at(-1, 0);

  const { day, close } = nextDelivery(lagos, BUYER_CUTOFF_HOUR, list);
  const closeLabel = `${shortDate(close)}, ${hourLabel(BUYER_CUTOFF_HOUR)}`;
  const firstClose = milestones[0];
  return {
    next: {
      ...dayInfo(nextDay),
      stage,
      steps: DELIVERY_STEPS.map((s, i) =>
        i === 1 ? `${s} ${fmt(harvest, { weekday: 'short' })}` : s,
      ),
    },
    open: {
      ...dayInfo(day),
      cutoff: {
        /** "Thursday 12 November, 6pm" */
        long: `${dayDate(close)}, ${hourLabel(BUYER_CUTOFF_HOUR)}`,
        /** "Thu 12 Nov, 6pm" */
        short: closeLabel,
        /** "Thursday 6pm" */
        weekday: `${fmt(close, { weekday: 'long' })} ${hourLabel(BUYER_CUTOFF_HOUR)}`,
        /** "2 days 4 hours" */
        left: timeLeft(close.getTime() - lagos.getTime()),
      },
    },
    rolled:
      isoDate(nextDay) !== isoDate(day) && firstClose <= lagos
        ? { from: dayInfo(nextDay), closedAt: `${shortDate(firstClose)}, 6pm` }
        : undefined,
  };
}

export type BuyerWeek = ReturnType<typeof buyerWeek>;

/**
 * The next delivery still open for orders, in Lagos time:
 * { delivery: "Wednesday 11 November", cutoff: "Monday 9 November, 6pm" }.
 * Deliveries run on DELIVERY_DAYS; each closes two days before at 6pm.
 */
export function nextDeliverySlot(now = new Date()) {
  const { day, close } = nextDelivery(lagosNow(now), BUYER_CUTOFF_HOUR);
  return { delivery: dayDate(day), cutoff: `${dayDate(close)}, ${hourLabel(BUYER_CUTOFF_HOUR)}` };
}

/**
 * The farmer's week, in Lagos time: the delivery their open order requests are for, when to answer
 * them, when to drop off, and the delivery days already past (for payouts).
 */
export function farmerWeek(now = new Date()) {
  const lagos = lagosNow(now);
  const { day, close } = nextDelivery(lagos, FARMER_REPLY_HOUR);
  const dropOff = addDays(day, -1, DROP_OFF_HOUR);
  const today = isoDate(lagos);
  const sameDay = (d: Date) => isoDate(d) === today;

  // Delivered already (before today): what payouts are for
  const previous: Date[] = [];
  for (let i = 1; previous.length < 6 && i <= 28; i++) {
    const d = addDays(lagos, -i);
    if (isDeliveryDay(d)) previous.push(d);
  }

  return {
    /** "Friday 11 December" */
    today: dayDate(lagos),
    /** "December" */
    month: fmt(lagos, { month: 'long' }),
    monthIso: today.slice(0, 7),
    delivery: {
      iso: isoDate(day),
      long: dayDate(day),
      short: shortDate(day),
      weekday: fmt(day, { weekday: 'long' }),
    },
    replyBy: {
      long: `${dayDate(close)}, ${hourLabel(FARMER_REPLY_HOUR)}`,
      short: `${shortDate(close)}, ${hourLabel(FARMER_REPLY_HOUR)}`,
      /** "10pm today" or "Mon 14 Dec, 10pm" */
      relative: sameDay(close)
        ? `${hourLabel(FARMER_REPLY_HOUR)} today`
        : `${shortDate(close)}, ${hourLabel(FARMER_REPLY_HOUR)}`,
    },
    dropOff: {
      short: `${shortDate(dropOff)}, ${hourLabel(DROP_OFF_HOUR)}`,
      weekday: fmt(dropOff, { weekday: 'long' }),
      isToday: sameDay(dropOff),
      time: hourLabel(DROP_OFF_HOUR),
    },
    /** Earlier delivery days, most recent first */
    previous: previous.map((d) => ({ iso: isoDate(d), short: shortDate(d) })),
  };
}

export type FarmerWeek = ReturnType<typeof farmerWeek>;
