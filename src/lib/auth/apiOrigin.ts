/** Where farmsity-api runs, for server-side calls (the browser goes through the /api rewrite instead). */
export const API_ORIGIN = (process.env.API_ORIGIN ?? 'http://localhost:4000').replace(/\/$/, '');
