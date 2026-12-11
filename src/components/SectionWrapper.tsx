import AppButton, { type AppButtonProps } from '@/components/AppButton';
import AppPill from '@/components/AppPill';
import { cn } from '@/lib/utils';

export interface SectionWrapperProps {
  /** Small label above the title, e.g. "WHY FARMSITY" */
  header?: string;
  /** pill → label in a pill · eyebrow → plain green caps text (homepage style) */
  headerStyle?: 'pill' | 'eyebrow';
  /** Section title size: md = H3 (default) · lg = H2 */
  titleSize?: 'md' | 'lg';
  /** Section title */
  subheader?: React.ReactNode;
  description?: React.ReactNode;
  /**
   * wide   → title left, CTA right (CTA moves under the content on mobile)
   * narrow → title left, CTA under the content
   * center → everything centred
   */
  displayType?: 'wide' | 'narrow' | 'center';
  /** Text alignment on phones (wide/narrow switch to left-aligned from `md`) */
  mobileAlign?: 'left' | 'center';
  /** Background from the brand palette */
  background?: 'white' | 'page' | 'cream' | 'muted' | 'primary' | 'soil';
  /** Vertical padding */
  spacing?: 'sm' | 'md' | 'lg';
  cta?: AppButtonProps & { label: string };
  id?: string;
  as?: 'section' | 'div';
  children?: React.ReactNode;
  className?: string;
  textBlockClassName?: string;
}

const BACKGROUND = {
  white: 'bg-surface',
  page: 'bg-background',
  cream: 'bg-cream',
  muted: 'bg-muted',
  primary: 'bg-primary text-white',
  soil: 'bg-soil text-white',
};
const SPACING = { sm: 'py-10 lg:py-14', md: 'py-14 lg:py-20', lg: 'py-16 lg:py-24' };

/**
 * Building block for every landing/public page section:
 * full-width background → centred container → header (pill, title, description, CTA) → content.
 */
export default function SectionWrapper({
  header,
  headerStyle = 'pill',
  titleSize = 'md',
  subheader,
  description,
  displayType = 'wide',
  mobileAlign = 'left',
  background = 'white',
  spacing = 'lg',
  cta,
  id,
  as: Tag = 'section',
  children,
  className,
  textBlockClassName,
}: SectionWrapperProps) {
  const dark = background === 'primary' || background === 'soil';
  const centered = displayType === 'center';
  const mobileCenter = mobileAlign === 'center' || centered;
  const hasHeading = header || subheader || description;
  const { label: ctaLabel, ...ctaProps } = cta ?? { label: '' };
  const ctaButton = cta && (
    <AppButton variant="outline" {...ctaProps}>
      {ctaLabel}
    </AppButton>
  );

  return (
    <Tag id={id} className={cn('w-full', BACKGROUND[background], SPACING[spacing])}>
      <div className={cn('container-site flex flex-col gap-8 lg:gap-10', className)}>
        {(hasHeading || cta) && (
          <div
            className={cn(
              'flex flex-col gap-4',
              displayType === 'wide' && 'md:flex-row md:items-end md:justify-between',
              mobileCenter ? 'items-center text-center' : 'items-start text-left',
              !centered && 'md:items-start md:text-left',
              displayType === 'wide' && 'md:items-end',
            )}
          >
            {hasHeading && (
              <div
                className={cn(
                  'flex max-w-2xl flex-col gap-3',
                  mobileCenter && 'items-center',
                  !centered && 'md:items-start',
                  textBlockClassName,
                )}
              >
                {header &&
                  (headerStyle === 'eyebrow' ? (
                    <p className={cn('eyebrow', dark ? 'text-secondary' : 'text-primary')}>
                      {header}
                    </p>
                  ) : (
                    <AppPill tone={dark ? 'outline' : 'secondary'} caps>
                      {header}
                    </AppPill>
                  ))}
                {subheader && (
                  <h2 className={cn('text-balance', titleSize === 'lg' ? 'h2-b' : 'h3-b')}>
                    {subheader}
                  </h2>
                )}
                {description && (
                  <div className={cn('b1-r', dark ? 'text-white/75' : 'text-ts')}>
                    {description}
                  </div>
                )}
              </div>
            )}
            {cta && displayType === 'wide' && (
              <div className="hidden shrink-0 md:flex">{ctaButton}</div>
            )}
          </div>
        )}

        {children && <div className="w-full">{children}</div>}

        {cta && (
          <div
            className={cn(
              'flex',
              displayType === 'wide' && 'md:hidden',
              mobileCenter ? 'justify-center' : 'justify-start',
              centered && 'md:justify-center',
              !centered && 'md:justify-start',
            )}
          >
            {ctaButton}
          </div>
        )}
      </div>
    </Tag>
  );
}
