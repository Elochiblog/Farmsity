import Link from 'next/link';
import { Leaf } from 'lucide-react';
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
  /** Small label above the form title, e.g. "Step 1 of 3" */
  eyebrow?: string;
  footerText?: string;
  footerLink?: { label: string; href: string };
  children: React.ReactNode;
  className?: string;
}

/**
 * Frame for every sign-in / sign-up / OTP screen (Figma: green brand panel + form card on cream).
 * Mobile: compact brand header on top, form below. Desktop: 50/50 split.
 */
export default function AuthWrapper({
  title,
  description,
  points,
  formTitle,
  formSubtitle,
  eyebrow,
  footerText,
  footerLink,
  children,
  className,
}: AuthWrapperProps) {
  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
      <aside className="bg-primary px-5 py-8 text-white sm:px-10 lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
        <AppLogo tone="white" />
        <div className="mt-6 space-y-4 lg:mt-12">
          <h1 className="h2-b">{title}</h1>
          {description && <p className="b1-r max-w-md text-white/75">{description}</p>}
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
          {eyebrow && <p className="eyebrow mb-1 text-ts">{eyebrow}</p>}
          <h2 className="h4-b">{formTitle}</h2>
          {formSubtitle && <p className="b2-r mt-2 text-ts">{formSubtitle}</p>}

          <div className="mt-6">{children}</div>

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
