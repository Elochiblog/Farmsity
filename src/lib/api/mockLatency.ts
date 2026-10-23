/**
 * DEMO stand-in for a network round trip, so buttons show their loading state. Every call sits next
 * to a TODO for the real API request — delete both together when the endpoint exists.
 */
export function mockLatency(ms = 450) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
