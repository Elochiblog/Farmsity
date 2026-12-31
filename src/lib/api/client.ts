/**
 * Typed fetch wrapper for the Farmsity API.
 * Each domain gets its own file in this folder (e.g. auth.api.ts) that calls `api()`.
 * In the browser it calls `/api/…`, which next.config.ts forwards to the API (same site, so the
 * httpOnly session cookie just works).
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  /** The API's stable error code ("EMAIL_TAKEN", "INVALID_CREDENTIALS"…): branch on this, not on `message`. */
  get code(): string | undefined {
    return (this.details as { errorCode?: string } | undefined)?.errorCode;
  }

  /** Per-field problems from a 400 VALIDATION_FAILED ("business.addresses.0" → message). */
  get fieldErrors(): { path: string; message: string }[] {
    const d = this.details as { details?: { issues?: { path: string; message: string }[] } };
    return d?.details?.issues ?? [];
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || '/api';

export async function api<T>(
  path: string,
  init: RequestInit & { json?: unknown } = {},
): Promise<T> {
  const { json, headers, ...rest } = init;
  // Review copy: samples instead of the API. Spelled out (not REVIEW) so normal builds drop the import
  if (process.env.NEXT_PUBLIC_REVIEW === 'true') {
    return (await import('@/lib/review/reviewApi')).reviewApi(path, json) as Promise<T>;
  }
  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...rest,
      credentials: 'include', // httpOnly session cookie — never store tokens in localStorage
      headers: {
        Accept: 'application/json',
        ...(json !== undefined && { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });
  } catch {
    throw new ApiError("We couldn't reach Farmsity. Check your connection and try again.", 0);
  }

  if (!res.ok) {
    const details = await res.json().catch(() => undefined);
    const message = (details as { message?: string })?.message;
    // No JSON message means the API never answered (it's down, or /api isn't forwarded to it):
    // say so instead of showing a raw "Not Found" / "Bad Gateway".
    throw new ApiError(
      message ??
        (res.status === 404 || res.status >= 500
          ? "We couldn't reach the Farmsity server. Please try again in a moment."
          : 'Something went wrong. Please try again.'),
      res.status,
      details,
    );
  }
  // 204 / empty bodies → undefined
  return (await res.json().catch(() => undefined)) as T;
}

/** The user-facing message for any error thrown by `api()` (or anything else). */
export const errorMessage = (e: unknown) =>
  e instanceof ApiError ? e.message : 'Something went wrong. Please try again.';
