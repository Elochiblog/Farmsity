# Farmsity — web app

Farm to Doorstep. Freshness You Can Trust.
A three-sided marketplace (buyers · farmers · Farmsity Ops) launching in Lagos.

**Stack:** Next.js 16 (App Router, Turbopack) · TypeScript · pnpm · Tailwind CSS v4 · shadcn/ui (Radix) · Lucide · React Hook Form + Zod · TanStack Query · Zustand · Plus Jakarta Sans (self-hosted).

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
pnpm build          # production build
pnpm lint           # ESLint (+ Prettier compat)
pnpm typecheck      # next typegen && tsc
pnpm format         # Prettier (sorts Tailwind classes)
```

## Try it

| URL              | What                                                                           |
| ---------------- | ------------------------------------------------------------------------------ |
| `/`              | Homepage with the rotating 3-audience hero                                     |
| `/get-started`   | The two sign-up paths                                                          |
| `/buyer`         | Buyer app. Use the **Household / Business** switch to preview the vendor layer |
| `/farmer`        | Farmer portal                                                                  |
| `/admin`         | Ops panel                                                                      |
| `/design-system` | Living reference of every token and shared component (dev/QA only)             |

## Folder structure

```
src/
├─ app/                              # ROUTES ONLY — thin pages that compose features
│  ├─ (marketing)/                   # public site: header + footer layout
│  │  ├─ page.tsx                    #   /
│  │  ├─ how-it-works/ farmers/ farmers/[slug]/ about/ privacy/ terms/
│  ├─ (auth)/                        # split-panel auth screens
│  │  ├─ get-started/ sign-in/ verify/ sign-up/buyer/ sign-up/farmer/
│  ├─ (portals)/                     # authenticated apps, each with its own PortalShell
│  │  ├─ buyer/                      # ONE buyer app (household + vendor)
│  │  │  ├─ page.tsx browse/ planner/ basket/ checkout/ orders/ profile/
│  │  │  └─ (vendor)/                # vendor-only tools, guarded by (vendor)/layout.tsx
│  │  │     ├─ bulk-order/ standing-orders/ billing/
│  │  ├─ farmer/                     # dashboard, orders, earnings, inventory, profile
│  │  └─ admin/                      # dashboard, farmers, orders, quality-flags, catalogue, payouts…
│  ├─ (dev)/design-system/           # component reference (remove/protect before launch)
│  ├─ layout.tsx                     # root: font, metadata, providers
│  └─ globals.css                    # design tokens + type scale (single source of truth)
├─ components/
│  ├─ ui/                            # shadcn primitives (branded: button, badge, card, inputs)
│  ├─ shared/                        # Farmsity building blocks used across portals
│  ├─ layout/                        # PortalShell, SiteHeader/Footer, AuthShell, PlaceholderPage
│  └─ brand/                         # Logo (single file to swap when final logo lands)
├─ features/                         # DOMAIN code, grouped by business area
│  ├─ auth/        components/ schemas.ts
│  ├─ marketing/   components/ data.ts
│  ├─ buyer/       components/
│  ├─ catalogue/   components/
│  ├─ basket/      store.ts
│  ├─ farmer/      components/
│  ├─ orders/  planner/  admin/       # (to be filled phase by phase)
│  └─ <domain>/{components,api.ts,hooks.ts,schemas.ts,types.ts}   ← the pattern for every feature
├─ config/         site.ts (brand name, order prefix…) · nav.ts (all portal navigation)
├─ lib/            utils.ts (cn) · format.ts (₦, dates, order IDs) · constants.ts · api/client.ts · auth/
├─ providers/      app-providers.tsx (React Query, tooltips, toasts)
├─ mocks/          seed data from the Figma screens (until the API exists)
├─ types/          shared domain types
└─ proxy.ts        route protection (Next 16's replacement for middleware)
```

### Conventions

- **Pages stay thin.** `app/**/page.tsx` fetches data and composes components. Business logic, forms and API calls go in `features/<domain>`.
- **Three component tiers:** `ui/` (primitives, no business meaning) → `shared/` (Farmsity patterns, used by 2+ features) → `features/*/components` (used by one domain).
- **Never hard-code hex values.** Use tokens such as `bg-primary`, `text-ts`, `bg-gold-light` and `rounded-card`. Use the type scale (`h3-b`, `b2-r`, `eyebrow`, `num`) instead of ad-hoc font sizes.
- **Money is integer kobo** everywhere. Format only at render time with `formatNaira()`.
- **Mobile-first.** Write base classes for phones, then add `sm:` / `md:` / `lg:` overrides. Portals switch to a sidebar at `lg`, and below that they use a top bar, a drawer and a bottom tab bar.
- **Server → client props must be serialisable.** Pass flags rather than components or functions. This is why `PortalShell` resolves its nav from `config/nav.ts` itself.
- **Files are kebab-case** and use named exports. Shared components are re-exported from `@/components/shared`.

## Design tokens

All tokens live in `src/app/globals.css`. The file is laid out as `:root` tokens → `@theme` → `body` → `@layer components` (type scale and helpers).

| Token (class)                                         | Value                                | Use                                                          |
| ----------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------ |
| `primary` / `primary-light` / `primary-dark`          | #1A6B3A / 10% / #14532D              | Farmsity Green: buttons, active states, tinted panels, hover |
| `secondary` / `secondary-light`                       | #2E8B57 / 10%                        | Leaf Green accents                                           |
| `cream` / `cream-stroke`                              | #F0EDD8 / #E2DDBE                    | warm sections, auth panel                                    |
| `gold` / `gold-light` / `gold-dark`                   | #C17F24 / 10% / #8F5C14              | accent only (badges, planner CTA)                            |
| `soil` · `forest`                                     | #1A1A1A · #1C2A1E                    | dark sidebars, footer, AI banner                             |
| `text` · `ts` · `disabled`                            | #1A1A1A · #5B5D57 · #A3A39B          | primary, secondary (grey), disabled text                     |
| `background` · `surface` · `muted` · `overlay`        | #FCFCFA · #FFF · #F5F5F2 · 25% black | page, cards, dashboard bg, modal backdrop                    |
| `stroke` · `stroke-strong`                            | #EBEAE5 · #D9D8D1                    | borders                                                      |
| `success` · `warning` · `error` · `info` (+ `-light`) |                                      | order status badges                                          |

- **Naming:** `-light` means the base colour at 10% opacity (`1a`), as in the template. `-dark` is the hover shade, or text placed on a `-light` background.
- **Type scale:** `h1`–`h6`, `b1`, `b2`, `f1`, `f2`, each in b/m/r weights (`h3-b`, `b2-r`, `f1-m` …).
  - Headings scale fluidly with `clamp()`.
  - These are `@layer components` classes, so responsive variants (`md:h1-b`) don't apply to them. That's fine, because the clamp already resizes them.
- **Helpers:** `eyebrow`, `num` (tabular figures), `container-site` and `scrollbar-none`.
- **Radius:** `rounded-app-radius` (25px), `rounded-btn-radius` (12px), `rounded-input-radius` (12px), `rounded-card` (20px).
- **Font:** `font-primary` / `font-secondary`. Both are Plus Jakarta Sans and are already applied on `body`.

Don't use shadcn's default token names (`bg-card`, `text-muted-foreground`, `border-input`, `ring-ring` …). They aren't defined here, so map them to the tokens above when you add a new shadcn component. There is no purple.

## Adding shadcn components

`ui.shadcn.com` was not reachable from the build environment, so the primitives were taken from the official shadcn GitHub source (new-york-v4) and their import paths fixed. On your machine, `pnpm dlx shadcn@latest add <component>` works normally with the included `components.json`. After adding one, swap shadcn token classes for Farmsity ones: `bg-card`/`bg-popover` → `bg-surface`, `text-foreground` → `text-text`, `text-muted-foreground` → `text-ts`, `border-input`/`border-border` → `border-stroke`, `ring-ring` → `ring-primary`, `bg-accent` → `bg-primary-light`, `bg-destructive` → `bg-error`. Also use the brand radius classes and remove `dark:` classes.

## What's mocked

- **`lib/auth/session.ts`:** a cookie-based mock session. Real phone + OTP auth replaces it in Phase 2.
- **`mocks/data.ts`:** placeholder data.
- **Product and farmer images:** placeholders. Use real Farmsity photos only (the brand brief forbids stock imagery).
- **Logo:** a placeholder for concept 01 "The Joined Path" in `components/brand/logo.tsx`.
