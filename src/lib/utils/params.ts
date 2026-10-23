/** First value of a search param (`?q=a&q=b` → "a"); "" when it's missing. */
export function firstParam(v: string | string[] | undefined) {
  return (Array.isArray(v) ? v[0] : v) ?? '';
}
