import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ButtonVariant =
  'primary' | 'secondary' | 'outline' | 'gold' | 'inverse' | 'ghost' | 'link' | 'danger';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';

export interface AppButtonProps extends Omit<React.ComponentProps<'button'>, 'children'> {
  /** With `href`: "_blank" opens a new tab (WhatsApp, external sites) */
  target?: '_blank';
  children?: React.ReactNode;
  /** primary = solid green · secondary = light green · outline · gold = accent CTA · inverse = on dark/green bg */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Renders a Next.js <Link> styled as a button */
  href?: string;
  loading?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const VARIANT_MAP = {
  primary: 'default',
  secondary: 'secondary',
  outline: 'outline',
  gold: 'gold',
  inverse: 'inverse',
  ghost: 'ghost',
  link: 'link',
  danger: 'destructive',
} as const;

/** The one button used across Farmsity. Wraps the shadcn <Button>. */
export default function AppButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  loading = false,
  startIcon,
  endIcon,
  fullWidth,
  disabled,
  className,
  type = 'button',
  ...props
}: AppButtonProps) {
  const content = (
    <>
      {loading ? <Loader2 className="animate-spin" aria-hidden /> : startIcon}
      {children}
      {!loading && endIcon}
    </>
  );
  const shared = {
    variant: VARIANT_MAP[variant],
    size: size === 'md' ? ('default' as const) : size,
    fullWidth,
    className: cn(className),
  };

  if (href && !disabled) {
    return (
      <Button asChild {...shared}>
        <Link
          href={href}
          aria-label={props['aria-label']}
          target={props.target}
          // New tabs never get a handle back to this page
          rel={props.target === '_blank' ? 'noopener noreferrer' : undefined}
        >
          {content}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...shared}
      {...props}
    >
      {content}
    </Button>
  );
}
