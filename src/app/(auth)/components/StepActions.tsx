import { ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';
import { cn } from '@/lib/utils';

/** Full-width primary button at the bottom of every auth form (Back lives in the page header). */
export default function StepActions({
  submitLabel = 'Continue',
  submitIcon = <ArrowRight />,
  loading,
  disabled,
  className,
}: {
  submitLabel?: string;
  submitIcon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <AppButton
      type="submit"
      size="lg"
      fullWidth
      loading={loading}
      disabled={disabled}
      endIcon={submitIcon}
      className={cn('h-13 rounded-xl text-base sm:text-lg', className)}
    >
      {submitLabel}
    </AppButton>
  );
}
