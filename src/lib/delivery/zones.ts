/**
 * Where vans run, and when. Sign-up checks a new address against these: a match shows the area's
 * arrival window; no match offers the waitlist.
 * TODO(Phase 2): serve zones from the API (Ops adds areas as routes open) and geocode the address
 * instead of matching words in it.
 */
export interface DeliveryZone {
  name: string;
  /** Lower-case words that put an address in this zone */
  areas: readonly string[];
  /** "7am and 10am" — reads after "arrive between" */
  window: string;
  /** "7 to 10am" — short form for cards and checkout */
  hours: string;
  /** Flat delivery fee for business orders to this zone (households pay the Ops-set fee) */
  feeKobo: number;
}

export const DELIVERY_ZONES: readonly DeliveryZone[] = [
  {
    name: 'Lekki to Victoria Island',
    areas: ['lekki', 'victoria island', 'ikoyi', 'oniru', 'ajah', 'osapa', 'chevron', 'vi'],
    window: '7am and 10am',
    hours: '7 to 10am',
    feeKobo: 350_000,
  },
  {
    name: 'Ikeja',
    areas: ['ikeja', 'maryland', 'ogba', 'opebi', 'alausa', 'agidingbi', 'oregun', 'allen avenue'],
    window: '6am and 9am',
    hours: '6 to 9am',
    feeKobo: 250_000,
  },
  {
    name: 'Yaba and Surulere',
    areas: ['yaba', 'surulere', 'ebute metta', 'akoka', 'gbagada', 'onipanu'],
    window: '7am and 10am',
    hours: '7 to 10am',
    feeKobo: 300_000,
  },
];

/** Vans run twice a week; every order is for one of these days. */
export const DELIVERY_DAYS = ['Wednesday', 'Saturday'] as const;

/** Kitchens can also take Monday and Friday drops (business routes run four days). */
export const KITCHEN_DELIVERY_DAYS = ['Monday', 'Wednesday', 'Friday', 'Saturday'] as const;

/** When a kitchen can take its delivery (sign-up, kitchen setup). */
export const RECEIVING_WINDOWS = ['5 to 7am', '6 to 9am', '7 to 10am', '9am to 12pm'] as const;

/** Smallest household basket we deliver (shown at sign-up). */
export const HOME_MIN_BASKET_KOBO = 2_000_000;

/** The zone an address falls in, or undefined when we don't deliver there yet. */
export function zoneFor(address: string | undefined) {
  if (!address) return undefined;
  const words = ` ${address.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `;
  return DELIVERY_ZONES.find((z) => z.areas.some((a) => words.includes(` ${a} `)));
}
