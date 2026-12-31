import Link from 'next/link';
import AppLogo from '@/components/AppLogo';
import AppSocialLinks from '@/components/AppSocialLinks';
import { siteConfig } from '@/lib/config/site.config';
import JoinButton from './waitlist/components/JoinButton';

/**
 * Pre-launch pages (/waitlist, /privacy and the terms pages): a slim header and footer, without the site's navigation, so people
 * arriving from social media stay on the one thing to do here.
 */
export default function WaitlistLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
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
      <footer className="border-t border-white/10 bg-primary-dark text-white">
        <div className="container-site flex flex-col items-center gap-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <AppLogo tone="inverse" className="h-6" />
            <p className="f1-r text-white/70">{siteConfig.slogan}</p>
          </div>
          <nav
            aria-label="Footer"
            className="f1-m flex flex-wrap justify-center gap-x-5 gap-y-2 text-white/80"
          >
            <a href={`mailto:${siteConfig.support.email}`} className="hover:text-white">
              {siteConfig.support.email}
            </a>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/founding-terms" className="hover:text-white">
              Founding 100 terms
            </Link>
            <Link href="/farmer-terms" className="hover:text-white">
              Farmer terms
            </Link>
          </nav>
          <div className="flex flex-col items-center gap-3 sm:items-end">
            <AppSocialLinks />
            <p className="f1-r text-white/60">
              © {year} {siteConfig.name}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
