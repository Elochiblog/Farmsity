/**
 * Pickup routes: the corridors our trucks drive to collect from farms and bring the harvest to the
 * sorting bay in Lagos. They replace cluster points (dropped before launch). A farm's route comes from
 * its town.
 * TODO: serve routes from the API once Ops plans them there.
 */
export interface PickupRoute {
  id: string;
  name: string;
  /** Lower-case town names on this corridor */
  towns: readonly string[];
}

export const PICKUP_ROUTES: readonly PickupRoute[] = [
  {
    id: 'abeokuta',
    name: 'Abeokuta corridor',
    towns: ['abeokuta', 'odeda', 'ofada', 'ifo', 'owode', 'obafemi', 'sango', 'otta', 'ota'],
  },
  {
    id: 'ijebu',
    name: 'Ijebu corridor',
    towns: ['ijebu', 'ikenne', 'sagamu', 'shagamu', 'ikorodu', 'epe'],
  },
  {
    id: 'ibadan',
    name: 'Ibadan corridor',
    towns: ['ibadan', 'eruwa', 'oyo', 'iseyin', 'saki', 'ogbomoso'],
  },
];

/** "Abeokuta, Ogun State" → the route its town is on, or undefined when no route reaches it yet. */
export function routeFor(location: string) {
  const town = location.split(',')[0].toLowerCase();
  return PICKUP_ROUTES.find((r) => r.towns.some((t) => town.includes(t)));
}

/** "Abeokuta, Ogun State" → "Ogun" */
export const stateOf = (location: string) =>
  location.split(',')[1]?.replace(/state/i, '').trim() || 'Unknown';

/** How many farms per state and per route, largest first (Ops farmer counts). */
export function farmCounts(locations: readonly string[]) {
  const tally = (keys: string[]) =>
    [...keys.reduce((m, k) => m.set(k, (m.get(k) ?? 0) + 1), new Map<string, number>())].sort(
      (a, b) => b[1] - a[1],
    );
  return {
    states: tally(locations.map(stateOf)),
    routes: tally(locations.map((l) => routeFor(l)?.name ?? 'No route yet')),
  };
}
