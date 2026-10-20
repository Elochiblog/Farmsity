import { Skeleton } from '@/components/ui/skeleton';

/** Placeholder while saved sign-up answers load (one frame on most devices). */
export default function StepSkeleton({ fields = 3 }: { fields?: number }) {
  return (
    <div aria-busy aria-label="Loading" className="space-y-5">
      {Array.from({ length: fields }, (_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-11 w-full" />
        </div>
      ))}
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
