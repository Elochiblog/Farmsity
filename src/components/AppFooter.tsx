import Link from 'next/link';
import AppLogo from '@/components/AppLogo';
import { siteConfig } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';

/** `href: null` → page not built yet; rendered as plain text until it exists. */
const columns: { title: string; links: { label: string; href: string | null }[] }[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Browse Produce', href: '/buyer/browse' },
      { label: 'AI Meal Planner', href: '/buyer/planner' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Our Farmers', href: '/farmers' },
    ],
  },
  {
    title: 'For Business',
    links: [
      { label: 'Business Sign Up', href: '/sign-up/buyer?type=business' },
      { label: 'Standing Orders', href: '/buyer/standing-orders' },
      { label: 'Bulk Pricing', href: '/buyer/bulk-order' },
      { label: 'Billing', href: '/buyer/billing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: `About ${siteConfig.name}`, href: '/about' },
      { label: 'Blog', href: null },
      { label: 'Careers', href: null },
      { label: 'Contact', href: `mailto:${siteConfig.support.email}` },
    ],
  },
];

const legal = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Support', href: `mailto:${siteConfig.support.email}` },
];

const linkClass =
  'rounded-sm text-white/60 transition-colors outline-none hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/40';

/** Public website footer: brand blurb, link columns, legal row. */
export default function AppFooter() {
  return (
    <footer className="bg-soil text-white">
      {/* Cream divider band (design spec) — separates the footer from any page's last section, even dark ones. */}
      <div aria-hidden className="h-12 bg-cream lg:h-16" />
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.15fr_1fr_1fr_1fr] lg:gap-x-10 lg:py-16">
        <div className="col-span-2 space-y-4 sm:col-span-3 lg:col-span-1">
          <AppLogo tone="inverse" />
          <p className="b2-r max-w-sm leading-relaxed text-white/60 lg:max-w-[16rem]">
            Farm to Doorstep across Nigeria. Starting in {siteConfig.launchCity} — connecting
            verified smallholder farmers directly to households and food businesses.
          </p>
        </div>

        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="space-y-4">
            <h2 className="b2-b text-white">{c.title}</h2>
            <ul className="space-y-3">
              {c.links.map(({ label, href }) => (
                <li key={label} className="b2-r">
                  {href ? (
                    <Link href={href} className={linkClass}>
                      {label}
                    </Link>
                  ) : (
                    <span className="text-white/60">{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-site">
        <div className="f1-r flex flex-col gap-3 border-t border-white/10 py-6 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} Agritech. {siteConfig.launchCity},
            Nigeria · Expanding Nationwide.
          </p>
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {legal.map((l, i) => (
              <li key={l.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>·</span>}
                <Link href={l.href} className={cn(linkClass, 'text-white/50')}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
