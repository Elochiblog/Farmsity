import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import { cn } from '@/lib/utils';

export interface AuthPanel {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Ticked list under the title */
  points?: readonly string[];
  /** Extra content at the bottom of the panel (e.g. the next-delivery card on sign-in) */
  children?: React.ReactNode;
}

export interface AuthWrapperProps {
  /** Green brand panel — desktop only (phones go straight to the form) */
  panel: AuthPanel;
  /**
   * Sign-up steps: phones show a round back button + this title instead of the logo; desktop shows a
   * small "Back" link. Leave out on entry screens (sign-in, get started) to show the logo.
   */
  nav?: { title: string; backHref: string };
  /** Green line above the title, e.g. "Step 1 of 4 · your phone" */
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** center = entry screens (vertically centred on desktop) · top = sign-up steps */
  align?: 'center' | 'top';
  footerText?: string;
  footerLink?: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
}

/**
 * Frame for every sign-in / sign-up / code screen (Figma: green brand panel + form on the page
 * background). Desktop: panel left (sticky), form right. Phones: form only.
 */
export default function AuthWrapper({
  panel,
  nav,
  eyebrow,
  title,
  subtitle,
  align = 'top',
  footerText,
  footerLink,
  children,
  className,
}: AuthWrapperProps) {
  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="hidden bg-primary text-white lg:block">
        <div className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto px-12 py-14 xl:px-16 xl:py-16">
          <AppLogo tone="inverse" className="h-8" />
          <h2 className="h2-b mt-8 max-w-lg text-balance xl:mt-10">{panel.title}</h2>
          {panel.description && (
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/90">{panel.description}</p>
          )}
          {panel.points && (
            <ul className="mt-6 space-y-4">
              {panel.points.map((p) => (
                <li key={p} className="b1-r flex items-start gap-3 text-white/90 xl:text-lg">
                  <Check className="mt-1 size-4 shrink-0 text-cream" strokeWidth={3} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          )}
          {panel.children && <div className="mt-8 max-w-lg">{panel.children}</div>}
        </div>
      </aside>

      <main
        className={cn(
          'flex flex-col px-5 pt-6 pb-12 sm:px-10 sm:pt-10 lg:min-h-dvh lg:px-16 lg:py-16 xl:px-28',
          align === 'center' && 'lg:justify-center',
          className,
        )}
      >
        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-[40rem]">
          {nav ? (
            <>
              <div className="mb-6 flex items-center gap-4 lg:hidden">
                <Link
                  href={nav.backHref}
                  aria-label="Back"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-white text-text transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-primary/30 focus-visible:outline-none"
                >
                  <ArrowLeft className="size-5" aria-hidden />
                </Link>
                <p className="h5-b text-text">{nav.title}</p>
              </div>
              <Link
                href={nav.backHref}
                className="f1-m mb-6 hidden items-center gap-1.5 text-ts transition-colors hover:text-primary lg:inline-flex"
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                Back
              </Link>
            </>
          ) : (
            <AppLogo className="mb-8 h-8 lg:hidden" />
          )}

          {eyebrow && <p className="b2-m text-primary">{eyebrow}</p>}
          {title && (
            <h1 className={cn('h2-b text-balance text-text', eyebrow && 'mt-3')}>{title}</h1>
          )}
          {subtitle && <div className="b1-r mt-4 text-ts sm:text-lg sm:leading-8">{subtitle}</div>}

          <div className={cn((title || subtitle) && 'mt-6 sm:mt-8')}>{children}</div>

          {footerText && footerLink && (
            <p className="b2-r mt-6 text-center text-ts lg:text-left">
              {footerText}{' '}
              <Link
                href={footerLink.href}
                className="b2-b ml-1 text-primary underline-offset-4 hover:underline sm:text-base"
              >
                {footerLink.label}
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
