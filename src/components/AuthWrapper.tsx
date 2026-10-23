import Link from 'next/link';
import { ArrowLeft, Leaf, type LucideIcon } from 'lucide-react';
import AppLogo from '@/components/AppLogo';
import { cn } from '@/lib/utils';

export interface AuthWrapperProps {
  /** Left (green) brand panel */
  title: React.ReactNode;
  description?: React.ReactNode;
  points?: string[];
  /** Right (form card) */
  formTitle: string;
  formSubtitle?: React.ReactNode;
  /** Small pill above the form title, e.g. "Farmer registration" */
  badge?: { label: string; icon?: LucideIcon };
  /** Multi-step forms: "Step 1 of 3" + progress bar under the title */
  step?: { current: number; total: number };
  footerText?: string;
  footerLink?: { label: string; href: string };
  /** Quiet link under the card content, e.g. "← Back to path selection" */
  backLink?: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
}

/**
 * Frame for every sign-in / sign-up / OTP screen (Figma: green brand panel + form card on cream).
 * Mobile: compact brand header (logo + headline) on top, form below. Desktop: 50/50 split.
 */
export default function AuthWrapper({
  title,
  description,
  points,
  formTitle,
  formSubtitle,
  badge,
  step,
  footerText,
  footerLink,
  backLink,
  children,
  className,
}: AuthWrapperProps) {
  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
      <aside className="bg-primary px-5 py-6 text-white sm:px-10 sm:py-8 lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
        <AppLogo tone="inverse" />
        <div className="mt-5 space-y-4 sm:mt-6 lg:mt-12">
          <h1 className="h2-b">{title}</h1>
          {/* Phones: logo + headline only, so the form starts near the top */}
          {description && (
            <p className="b1-r hidden max-w-md text-white/75 sm:block">{description}</p>
          )}
          {points && (
            <ul className="hidden space-y-3 pt-4 lg:block">
              {points.map((p) => (
                <li key={p} className="b2-r flex items-start gap-3 text-white/85">
                  <span
                    aria-hidden
                    className="mt-px inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15"
                  >
                    <Leaf className="size-3 text-white" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      <main
        className={cn(
          'flex items-start justify-center bg-cream px-4 py-8 sm:px-8 lg:items-center',
          className,
        )}
      >
        <div className="w-full max-w-md rounded-app-radius bg-white p-5 shadow-lg min-[360px]:p-6 sm:p-8">
          {badge && (
            <p className="f1-b mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-light px-2.5 py-1 tracking-wide text-primary uppercase">
              {badge.icon && <badge.icon className="size-3.5" aria-hidden />}
              {badge.label}
            </p>
          )}
          <h2 className="h4-b">{formTitle}</h2>
          {step && (
            <div className="mt-2 flex items-center gap-3">
              <p className="f1-m shrink-0 text-ts">
                Step <span className="num">{step.current}</span> of{' '}
                <span className="num">{step.total}</span>
              </p>
              <div aria-hidden className="flex max-w-40 flex-1 gap-1.5">
                {Array.from({ length: step.total }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-1.5 flex-1 rounded-full transition-colors duration-300',
                      i < step.current ? 'bg-primary' : 'bg-muted',
                    )}
                  />
                ))}
              </div>
            </div>
          )}
          {formSubtitle && <p className="b2-r mt-2 text-ts">{formSubtitle}</p>}

          <div className="mt-6">{children}</div>

          {backLink && (
            <p className="mt-5 text-center">
              <Link
                href={backLink.href}
                className="f1-m inline-flex items-center gap-1 text-ts underline underline-offset-4 transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" aria-hidden />
                {backLink.label}
              </Link>
            </p>
          )}

          {footerText && footerLink && (
            <p className="b2-r mt-6 text-center text-ts">
              {footerText}{' '}
              <Link href={footerLink.href} className="font-bold text-primary hover:underline">
                {footerLink.label}
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
