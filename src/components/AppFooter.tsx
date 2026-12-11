import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import { siteConfig, whatsappUrl } from '@/lib/config/site.config';
import { cn } from '@/lib/utils';

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'For businesses',
    links: [
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Shop produce', href: '/buyer/browse' },
      { label: 'Book a trial week', href: '/sign-up/buyer?type=business' },
    ],
  },
  {
    title: 'For farmers',
    links: [
      { label: 'Register your farm', href: '/sign-up/farmer' },
      { label: 'Our farmers', href: '/farmers' },
      { label: 'How payouts work', href: '/how-it-works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Terms', href: '/terms' },
      { label: 'Privacy', href: '/privacy' },
    ],
  },
];

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const linkClass =
  'rounded-sm text-white/80 transition-colors outline-none hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/50';

/**
 * Public website footer: brand and contact, three link columns (2-up on phones, 3-up from `sm`),
 * the Founding 100 note, then a bottom bar with © and the social links.
 */
export default function AppFooter() {
  const { support, founding } = siteConfig;
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-site pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="max-w-sm space-y-4">
            <AppLogo tone="inverse" />
            <p className="b1-r text-white/85">{siteConfig.slogan}</p>
            <ul className="b2-r space-y-2.5 pt-1">
              <li>
                <a
                  href={`mailto:${support.email}`}
                  className={cn(linkClass, 'inline-flex items-center gap-2.5')}
                >
                  <Mail className="size-4 shrink-0 text-white/60" aria-hidden />
                  {support.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  {...external}
                  className={cn(linkClass, 'inline-flex items-center gap-2.5')}
                >
                  <MessageCircle className="size-4 shrink-0 text-white/60" aria-hidden />
                  WhatsApp {support.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title} className="space-y-4">
                <h2 className="f1-m tracking-wider text-white/55 uppercase">{c.title}</h2>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label} className="b2-r">
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className="b2-r mt-12 rounded-card bg-white/[0.07] px-5 py-4 text-white/85">
          <span className="b2-b text-white">Founding 100.</span> The first 100 restaurants and
          farmers join fee-free for {founding.period}. Terms and conditions apply.
        </p>

        <div className="mt-8 flex flex-col-reverse gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="f1-r text-white/65">
            © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.launchCity}, Nigeria.
          </p>
          <ul aria-label="Social media" className="flex flex-wrap gap-x-5 gap-y-2">
            {siteConfig.social.map((s) => (
              <li key={s.label} className="f1-m">
                {s.href ? (
                  <a href={s.href} {...external} className={linkClass}>
                    {s.label}
                  </a>
                ) : (
                  <span className="text-white/65">{s.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
