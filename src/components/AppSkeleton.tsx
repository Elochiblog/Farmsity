import { Skeleton } from '@/components/ui/skeleton';

/** Grey pulsing placeholder while browser-saved data loads (basket, addresses, standing orders…). */
export default function AppSkeleton(props: React.ComponentProps<'div'>) {
  return <Skeleton {...props} />;
}
