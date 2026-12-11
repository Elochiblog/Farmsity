import AppSkeleton from '@/components/AppSkeleton';

/** Placeholder while saved sign-up answers load (one frame on most devices). */
export default function StepSkeleton({ fields = 3 }: { fields?: number }) {
  return (
    <div aria-busy aria-label="Loading" className="space-y-5">
      {Array.from({ length: fields }, (_, i) => (
        <div key={i} className="space-y-2">
          <AppSkeleton className="h-4 w-28" />
          <AppSkeleton className="h-13 w-full rounded-xl" />
        </div>
      ))}
      <AppSkeleton className="h-13 w-full rounded-xl" />
    </div>
  );
}
