# Farmsity — web app

Farm to Doorstep. Freshness You Can Trust.
A three-sided marketplace (buyers · farmers · Farmsity Ops) launching in Lagos.

**Stack:** Next.js 16 (App Router) · TypeScript · pnpm · Tailwind CSS v4 · shadcn/ui (Radix) · Lucide · React Hook Form + Zod · TanStack Query · Zustand · Plus Jakarta Sans (self-hosted).

```bash
pnpm install
cp .env.example .env.local   # API_ORIGIN points at farmsity-api (default http://localhost:4000)
pnpm dev            # http://localhost:3000 — start farmsity-api first (see its README)
pnpm build          # production build
pnpm lint           # ESLint
pnpm typecheck      # next typegen && tsc
pnpm format         # Prettier (sorts Tailwind classes)
```

| Try            | What                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `/`            | Landing page with the rotating 3-audience hero                                                      |
| `/get-started` | The two sign-up paths                                                                               |
| `/buyer`       | Buyer app. Sign up as **Business** to see the business tools (bulk order, standing orders, billing) |
| `/farmer`      | Farmer portal                                                                                       |
| `/admin`       | Ops panel                                                                                           |

Sign in with email + password. After `pnpm db:seed` in farmsity-api every demo account uses the password `Farmsity123`: `adaeze@email.com` (household buyer), `orders@mamacaro.ng` (business buyer), `toyin-adeyemi@farmsity.test` (farmer; every demo farmer is `<name>@farmsity.test`), `ops@farmsity.com` (Ops).

## Folder structure

```
src/
├─ app/
│  ├─ (public)/                 # public website — no login
│  │  ├─ components/            #   HeroSection, WhyFarmsitySection, FreshProduceSection, FarmersSection…
│  │  ├─ data/                  #   landing.data.ts (copy, slides, stats)
│  │  ├─ page.tsx               #   /  (composes the section components)
│  │  └─ about/ how-it-works/ farmers/ farmers/[slug]/ privacy/ terms/
│  ├─ (auth)/                   # sign-in / sign-up / verify email / password reset
│  │  ├─ components/            #   SignInForm, SignupAccountStep, ForgotPasswordForm, ResetPasswordForm, VerifyEmail, StepActions
│  │  └─ get-started/ sign-in/ verify-email/ forgot-password/ reset-password/ sign-up/buyer/ sign-up/farmer/
│  ├─ (protected)/              # logged-in dashboards (guarded by src/proxy.ts)
│  │  ├─ components/            #   DashboardShell, AppSidebar, AppTopbar, AppBottomNav, BuyerSearch,
│  │  │                         #   NotificationSettings, PasswordSection (shared by all portals)
│  │  ├─ buyer/                 #   ONE buyer app (household + business)
│  │  │  ├─ components/         #     FreshTodayGrid, QuickReorderGrid, StandingOrdersOverview
│  │  │  ├─ (business)/         #     business-only pages, guarded by (business)/layout.tsx
│  │  │  │  └─ bulk-order/ standing-orders/ billing/ billing/invoices/[invoiceId]/
│  │  │  └─ browse/ planner/ basket/ checkout/ orders/ profile/
│  │  ├─ farmer/                #   components/ (IncomingOrderCard, PayoutList…) + dashboard,
│  │  │                         #   orders, earnings, inventory, profile
│  │  └─ admin/                 #   components/ (QualityFlagsPanel, ReviewFlagDialog…) + dashboard,
│  │                            #   farmers, orders, orders/[orderId], quality-flags, users, settings,
│  │                            #   catalogue + payouts (placeholders until their screens are designed)
│  ├─ layout.tsx  provider.tsx  globals.css  manifest.ts
├─ assets/images/               # images imported in code: brand/ landing/ farmers/ produce/ icons/
├─ components/                  # reusable components (flat)
│  ├─ AppButton.tsx AppCard.tsx AppPill.tsx AppInput.tsx AppSelect.tsx AppModal.tsx AppLogo.tsx …
│  ├─ AppTable.tsx AppList.tsx AppPagination.tsx AppDetailList.tsx  # data lists, tables, label/value rows
│  ├─ AppSearchInput.tsx AppSwitchRow.tsx AppTextarea.tsx AppSkeleton.tsx AppBackLink.tsx
│  ├─ AppOrderItems.tsx AppOrderSummary.tsx AppRiderCard.tsx  # order detail pieces (buyer + Ops)
│  ├─ AppHeader.tsx AppFooter.tsx  # public website header + footer
│  ├─ AppToast.tsx ToastProvider.tsx  # global toasts (useToast)
│  ├─ SectionWrapper.tsx        # frame for every landing/public page section
│  ├─ AuthWrapper.tsx           # frame for every sign-in / sign-up screen
│  └─ ui/                       # shadcn primitives (managed by the shadcn CLI — don't import in pages)
├─ lib/
│  ├─ api/client.ts             # fetch wrapper (calls /api → farmsity-api); add <domain>.api.ts files here
│  │  └─ auth.api.ts            # sign-up, login, logout, verify email, forgot/reset/change password
│  │  └─ mockLatency.ts         # DEMO network delay — delete each call with its TODO when the API lands
│  ├─ hooks/                    # usePagedList (URL paging), useStoreHydrated, useDialogTarget
│  ├─ admin/ settings/          # Ops stores: flags, applicants, users, platform settings
│  ├─ auth/                     # session.ts (reads /v1/auth/me), useLogout, redirect, sign-up draft
│  ├─ basket/                   # useBasket, useBasketItems
│  ├─ business/                 # plans.ts (plans, discounts, lead times), bulk + standing order stores
│  ├─ farmer/                   # inventory + order-status stores
│  ├─ orders/ profile/ planner/ # placed orders, profile edits + saved addresses, demo meal planner
│  ├─ config/                   # site.config.ts (brand name, order prefix), nav.config.ts (all menus)
│  ├─ data/mock.data.ts         # sample data from the Figma, until the API exists
│  ├─ utils/                    # cn, formatNaira, formatDate, formatPhone, greeting…
│  ├─ validations/              # Zod schemas: auth, signup, profile, checkout, business
│  └─ constants.ts              # delivery windows + fees, crops, banks, business types
├─ types/                       # auth.types.ts, catalogue.types.ts, order.types.ts
└─ proxy.ts                     # route protection (Next 16's name for middleware)
public/                         # files served by URL: favicon set (Logo Pack 04_Favicon), og-image, robots.txt
```

## Where does new code go?

| You're writing…                                           | Put it in                                                                                                 |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| A component used in **2+ places** across the app          | `src/components/AppX.tsx`                                                                                 |
| A component used by **one section** only (one page group) | that route's `components/` folder, e.g. `app/(protected)/buyer/components/`                               |
| Static copy or form config for one section                | that route's `data/` folder                                                                               |
| API calls, hooks, stores, validation (no JSX)             | `src/lib/<area>/` (`lib/api/orders.api.ts`, `lib/orders/useOrders.ts`, `lib/validations/order.schema.ts`) |
| Types shared between files                                | `src/types/<area>.types.ts`                                                                               |
| Images used in components                                 | `src/assets/images/<folder>/` → `import hero from '@/assets/images/landing/hero.jpg'`                     |
| Files that need a fixed public URL                        | `public/`                                                                                                 |

If a route component starts being used somewhere else, promote it to `src/components/` and give it the `App` prefix.

## Building pages

- **Public sections:** wrap each section in `SectionWrapper`. It handles the background, spacing, container, header pill, title, description and CTA. Put only the section's own content inside it:
  ```tsx
  <SectionWrapper
    background="cream"
    header="Our farmers"
    subheader="You know who grew your food"
    cta={{ label: 'Meet them all', href: '/farmers', size: 'sm' }}
  >
    …cards…
  </SectionWrapper>
  ```
- **Auth screens:** wrap them in `AuthWrapper` with `title` (green panel) and `formTitle` (form card), and put the form inside.
- **Dashboard pages:** these are already framed by `DashboardShell` in each portal's `layout.tsx`. Start the page with `AppPageHeader`.
- **Long lists:** page anything that grows forever (history: past orders, invoices, payouts, flags) with `AppPagination`, 10 or so per page. Sizes live in `PAGE_SIZES` (`lib/constants.ts`). Server pages call `paginate(items, Number(searchParams.page), size)`; client lists call `usePagedList(items, size, { anchor })`, which reads `?page=` and keeps the other query params. Show `pageSummary(paged, ['order', 'orders'])` above the list. Lists of things in progress (new orders, deliveries on the way) stay short and aren't paged.
- **Tables:** use `AppTable` with column definitions — don't hand-write `<table>` markup. Pass `cards` (usually an `AppList` of rows) for the phone layout, and `stackBelow="xl"` when the sidebar leaves too little room for the columns:
  ```tsx
  <AppTable
    caption="All orders"
    rows={orders}
    rowKey={(o) => o.id}
    stackBelow="xl"
    cards={<AppList>{orders.map((o) => <AppOrderRow key={o.id} order={o} />)}</AppList>}
    columns={[
      { header: 'Order', className: 'num b2-b text-text', cell: (o) => `#${o.id}` },
      { header: 'Total', align: 'end', cell: (o) => formatNaira(o.totalKobo) },
      { header: 'Actions', hideHeader: true, align: 'end', cell: (o) => <AppButton …>View</AppButton> },
    ]}
  />
  ```

## Toasts

`ToastProvider` is mounted once in `app/provider.tsx`, so toasts work on every page.

```tsx
import { useToast } from '@/components/ToastProvider';

const { showSuccess, showError, showWarning, showInfo, showToast, hideToast } = useToast();
showSuccess('Added to basket', 'Roma Tomatoes from Mama Toyin');
showToast({
  type: 'error',
  title: 'Payment failed',
  message: 'Try another card',
  duration: null,
  action: { label: 'Retry', onClick: retry },
});
```

- **Position:** top-centre on phones, top-right from `sm`.
- **Stacking:** at most 3 at once.
- **Timing:** auto-close after 4s (errors after 6s). Hovering pauses the timer.
- **Screen readers:** errors and warnings are announced straight away.

## Conventions

- **Naming:**
  - Reusable components are `App` + PascalCase with one default export per file (`AppButton.tsx` → `export default function AppButton`). Page frames end in `Wrapper` (`SectionWrapper`, `AuthWrapper`), as in Maudifai.
  - Route components are PascalCase without the prefix (`HeroSection.tsx`).
  - Lib files are camelCase with a type suffix (`auth.schema.ts`, `nav.config.ts`, `mock.data.ts`, `useBasket.ts`).
  - Types live in `<area>.types.ts`.
- **Pages use App\* components.** Only files in `src/components/` and the layout shells import from `components/ui/`. Need a new shadcn primitive? Add it with the CLI, then wrap it in an App* component.
- **Tokens only.** Never hard-code hex values. Use `bg-primary`, `text-ts`, `rounded-card`, and the type scale (`h3-b`, `b2-r`, `eyebrow`, `num`). See `src/app/globals.css`.
- **Money is integer kobo.** Format it only when rendering, with `formatNaira()`.
- **Mobile-first.** Write base classes for phones, then add `sm:` / `md:` / `lg:`. Dashboards use a top bar, drawer and bottom tabs on phones, and a sidebar from `lg`.
- **Server → client props must be serialisable.** Pass flags, not icons or functions. This is why `DashboardShell` resolves the nav itself.
- **Code style:** Prettier with single quotes and Tailwind class sorting.

## Design tokens

Everything lives in `src/app/globals.css`: `:root` tokens → `@theme` → `body` → `@layer components`.

| Class                                                 | Value                                | Use                                      |
| ----------------------------------------------------- | ------------------------------------ | ---------------------------------------- |
| `primary` / `primary-light` / `primary-dark`          | #1A6B3A / 10% / #14532D              | Farmsity Green                           |
| `secondary` / `secondary-light`                       | #2E8B57 / 10%                        | Leaf Green accents                       |
| `cream` / `cream-stroke`                              | #F0EDD8 / #E2DDBE                    | warm sections                            |
| `gold` / `gold-light` / `gold-dark`                   | #C17F24 / 10% / #8F5C14              | accent only                              |
| `soil` · `forest`                                     | #1A1A1A · #1C2A1E                    | dark sidebars, footer                    |
| `text` · `ts` · `disabled`                            | #1A1A1A · #5B5D57 · #A3A39B          | primary, secondary (grey), disabled text |
| `background` · `surface` · `muted` · `overlay`        | #FCFCFA · #FFF · #F5F5F2 · 25% black | surfaces                                 |
| `stroke` · `stroke-strong`                            | #EBEAE5 · #D9D8D1                    | borders                                  |
| `success` · `warning` · `error` · `info` (+ `-light`) |                                      | status pills                             |

- **Radius classes:** `rounded-app-radius` (25px), `rounded-btn-radius` (12px), `rounded-input-radius` (12px), `rounded-card` (20px).
- **Type scale:** `h1`–`h6`, `b1`, `b2`, `f1`, `f2`, each in b/m/r weights.
- **No purple.**

## Adding a shadcn component

Run `pnpm dlx shadcn@latest add <name>`. It lands in `components/ui/`. Then swap shadcn's token classes for Farmsity's:

| shadcn class                     | Farmsity class     |
| -------------------------------- | ------------------ |
| `bg-card` / `bg-popover`         | `bg-surface`       |
| `text-foreground`                | `text-text`        |
| `text-muted-foreground`          | `text-ts`          |
| `border-input` / `border-border` | `border-stroke`    |
| `ring-ring`                      | `ring-primary`     |
| `bg-accent`                      | `bg-primary-light` |
| `bg-destructive`                 | `bg-error`         |

Also remove any `dark:` classes. Finally, wrap the primitive in an `AppX` component.

## Deploying (Cloudflare Workers)

The site runs on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). `wrangler.jsonc` holds the Worker config.

```bash
pnpm cf:preview   # build for Cloudflare and run it locally (http://localhost:8787), the closest check to production
pnpm cf:deploy    # build and deploy from your machine (run `pnpm exec wrangler login` once first)
```

**Deploying from GitHub (Workers Builds):** in the Cloudflare dashboard, go to Workers & Pages → Create → Import a repository, pick this repo, then set:

- **Build command:** `pnpm exec opennextjs-cloudflare build`
- **Deploy command:** `pnpm exec opennextjs-cloudflare deploy`
- **Build variables:** `API_ORIGIN=https://farmsity-api.onrender.com` (the `/api` rewrite is fixed at build time) and `NEXT_PUBLIC_SITE_URL=https://farmsity.com`
- **Secret** (Settings → Variables and Secrets → type _Secret_): `PROXY_SECRET`, the same value as on the API

The other runtime settings (`API_ORIGIN`, `AUTH_ENFORCED`, `NEXT_PUBLIC_SITE_URL`) are in `wrangler.jsonc` under `vars`, because every deploy replaces plain dashboard variables with those. Change them there. For `pnpm cf:preview` against a local API, put `API_ORIGIN=http://localhost:4000` in `.dev.vars`.

On the API, `APP_ORIGINS` must include the site's URL and `APP_URL` should be it.

### Branches and the review copy

| Branch | Worker         | Address            | What it is                                                                 |
| ------ | -------------- | ------------------ | -------------------------------------------------------------------------- |
| `main` | `farmsity`     | `farmsity.com`     | Production                                                                 |
| `dev`  | `farmsity-dev` | `dev.farmsity.com` | Review copy for the team: every page open, demo users, sample data, no API |

Branch from `dev` and merge back into it. Once a change is approved on `dev.farmsity.com`, merge `dev` into `main`.

`farmsity-dev` builds with `pnpm cf:build:dev` and deploys with `pnpm cf:deploy:dev`. It needs no secrets or variables. Cloudflare Access decides who can open it, so set that up before the first deploy. To run it locally: `NEXT_PUBLIC_REVIEW=true pnpm dev`, then open `/review`.

**Limits to watch:** the free Workers plan allows 10 ms of CPU per request. If dashboards start failing under load, Workers Paid ($5/month) raises it. The sign-in guard (`src/proxy.ts`) runs as Node middleware, which OpenNext marks as experimental on Cloudflare. It passes `pnpm cf:preview`; re-check it after upgrading Next or OpenNext.

## What's mocked

- **Login is real:** email + password against farmsity-api. `next.config.ts` rewrites `/api/*` to `${API_ORIGIN}/v1/*`, so the API's httpOnly `fs-session` cookie is first-party. `lib/auth/session.ts` reads the user from `/v1/auth/me` on the server. Set `AUTH_ENFORCED=false` to browse the dashboards as demo users without signing in.
- **Data:** `lib/data/mock.data.ts` holds sample data.
- **Ops changes** (applicants, flag outcomes, offboarding, delivery settings) are saved in the browser (`lib/admin/*`, `lib/settings/*`), as are saved addresses, standing orders and profile edits. Each store has a `TODO(Phase 4)` for its API call.

## Placeholders (screens to come)

Ops tools that serve farmers, kept in the admin sidebar as placeholder pages (`AppPlaceholder`) until their Figma screens are ready. Build each one in place: same route, same nav entry.

- **Catalogue & pricing** (`/admin/catalogue`): approve farmers' "Request new produce" submissions from Inventory, manage categories, units and price rules.
- **Payouts** (`/admin/payouts`): weekly farmer payout runs via Paystack Transfers, released once buyers confirm delivery (farmers already see their payout history under Earnings).
- **Images:** produce and farmer images are placeholders. Add real photos to `src/assets/images/`; the brand brief forbids stock imagery.
- **Logo:** `AppLogo` shows the Logo Pack v1.0 wordmark SVGs from `src/assets/images/brand/` (`brand` green on light, `inverse` cream on green/dark). The favicon set is in `public/` and wired in `layout.tsx` + `manifest.ts`. Keep the brand rules: no stretching or recolouring, wordmark at least 80px wide.
