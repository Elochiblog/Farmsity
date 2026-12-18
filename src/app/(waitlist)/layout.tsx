import Link from 'next/link';
import AppLogo from '@/components/AppLogo';
import { siteConfig, whatsappUrl } from '@/lib/config/site.config';
import JoinButton from './waitlist/components/JoinButton';

/**
 * Pre-launch pages (/waitlist): a slim header and footer, without the site's navigation, so people
 * arriving from social media stay on the one thing to do here.
 */
export default function WaitlistLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
  const social = siteConfig.social.filter((s) => s.href);
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <AppLogo className="h-7" />
          <JoinButton size="sm" className="px-4">
            Join the waitlist
          </JoinButton>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-soil text-white">
        <div className="container-site flex flex-col gap-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <AppLogo tone="inverse" className="h-6" />
            <p className="f1-r text-white/70">{siteConfig.slogan}</p>
          </div>
          <nav aria-label="Footer" className="f1-m flex flex-wrap gap-x-5 gap-y-2 text-white/80">
            <a href={`mailto:${siteConfig.support.email}`} className="hover:text-white">
              {siteConfig.support.email}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              WhatsApp
            </a>
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {s.label}
              </a>
            ))}
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </nav>
          <p className="f1-r text-white/60">
            © {year} {siteConfig.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
