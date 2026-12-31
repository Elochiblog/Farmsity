/**
 * The team's review copy (dev.farmsity.com), switched on when the site is BUILT with
 * NEXT_PUBLIC_REVIEW=true (`pnpm cf:build:dev`). Never set it for farmsity.com. It:
 *   - opens every page, including the ones that redirect to the waitlist before launch
 *   - opens the dashboards as demo users (lib/auth/demoUsers.ts), no sign-in
 *   - answers API calls in the browser with samples (reviewApi.ts), so it never reaches an API
 *   - shows the "Review copy" pill, serves /review and asks search engines to stay away
 */
export const REVIEW = process.env.NEXT_PUBLIC_REVIEW === 'true';

/** Which demo buyer the buyer app shows: "business", or anything else for a home. */
export const REVIEW_ACCOUNT_COOKIE = 'fs-review-account';

/** Opens a buyer page as a home or a business (app/review/as/route.ts sets the cookie). */
export const reviewAs = (account: 'household' | 'business', to: string) =>
  `/review/as?account=${account}&to=${encodeURIComponent(to)}`;
