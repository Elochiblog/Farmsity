import { ArrowLeft, ArrowRight } from 'lucide-react';
import AppButton from '@/components/AppButton';

/** Bottom of a sign-up step: "Back" + primary submit (submit only on the first step). */
export default function StepActions({
  submitLabel = 'Continue',
  submitIcon = <ArrowRight />,
  onBack,
  loading,
}: {
  submitLabel?: string;
  submitIcon?: React.ReactNode;
  onBack?: () => void;
  loading?: boolean;
}) {
  const submit = (
    <AppButton type="submit" size="lg" fullWidth loading={loading} endIcon={submitIcon}>
      {submitLabel}
    </AppButton>
  );
  if (!onBack) return <div className="pt-1">{submit}</div>;
  return (
    // Narrow phones: full-width submit with Back under it; side by side from 400px
    <div className="flex flex-col-reverse gap-3 pt-1 min-[400px]:grid min-[400px]:grid-cols-[auto_minmax(0,1fr)]">
      <AppButton
        type="button"
        variant="secondary"
        size="lg"
        onClick={onBack}
        startIcon={<ArrowLeft />}
        disabled={loading}
      >
        Back
      </AppButton>
      {submit}
    </div>
  );
}
