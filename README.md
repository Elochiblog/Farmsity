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
- **Never hard-code hex values.** Use tokens such as `bg-primary`, `text-text-secondary`, `bg-gold-light` and `rounded-card`. Use the type scale (`h3-b`, `b2-r`, `eyebrow`, `num`) instead of ad-hoc font sizes.
- **Money is integer kobo** everywhere. Format only at render time with `formatNaira()`.
- **Mobile-first.** Write base classes for phones, then add `sm:` / `md:` / `lg:` overrides. Portals switch to a sidebar at `lg`, and below that they use a top bar, a drawer and a bottom tab bar.
- **Server → client props must be serialisable.** Pass flags rather than components or functions. This is why `PortalShell` resolves its nav from `config/nav.ts` itself.
- **Files are kebab-case** and use named exports. Shared components are re-exported from `@/components/shared`.

## Design tokens

All tokens live in `src/app/globals.css`:

- **Brand:** primary `#1A6B3A` (+ 50/light/200/dark/darker), leaf `#2E8B57`, cream `#F0EDD8`, gold `#C17F24`, soil `#1A1A1A`, forest `#1C2A1E` (farmer sidebar)
- **Neutrals:** warm greys used for secondary/meta text and borders
- **Status:** success, warning, error, info
- **shadcn semantic tokens:** mapped onto the brand palette
- **Radii:** btn 10, input 10, card 16, panel 24
- **Shadows**
- **Fluid type scale:** `h1`–`h6`, `b1`, `b2`, `f1`, `f2` in b/s/m/r weights. These are defined as Tailwind `@utility` classes, so `md:h1-b` works.

There is no purple. Don't add new hues without founder approval.

## Adding shadcn components

`ui.shadcn.com` was not reachable from the build environment, so the primitives were taken from the official shadcn GitHub source (new-york-v4) and their import paths fixed. On your machine, `pnpm dlx shadcn@latest add <component>` works normally with the included `components.json`. After adding one, re-apply the brand radius (`rounded-btn` / `rounded-input` / `rounded-card`) if needed.

## What's mocked

- **`lib/auth/session.ts`:** a cookie-based mock session. Real phone + OTP auth replaces it in Phase 2.
- **`mocks/data.ts`:** placeholder data.
- **Product and farmer images:** placeholders. Use real Farmsity photos only (the brand brief forbids stock imagery).
- **Logo:** a placeholder for concept 01 "The Joined Path" in `components/brand/logo.tsx`.
