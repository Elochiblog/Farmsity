/**
 * Typed fetch wrapper for the Farmsity API.
 * Each domain gets its own file in this folder (e.g. orders.api.ts) that calls `api()`.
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
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? '/api';

export async function api<T>(
  path: string,
  init: RequestInit & { json?: unknown } = {},
): Promise<T> {
  const { json, headers, ...rest } = init;
  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    credentials: 'include', // httpOnly session cookie — never store tokens in localStorage
    headers: {
      Accept: 'application/json',
      ...(json !== undefined && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });

  if (!res.ok) {
    const details = await res.json().catch(() => undefined);
    throw new ApiError(
      (details as { message?: string })?.message ?? res.statusText,
      res.status,
      details,
    );
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}
