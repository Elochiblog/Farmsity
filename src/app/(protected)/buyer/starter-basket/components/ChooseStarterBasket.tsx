'use client';

import { useRouter } from 'next/navigation';
import { useBasket } from '@/lib/basket/useBasket';
import { useHouseholdPlan } from '@/lib/household/useHouseholdPlan';
import StarterBasketPicker from '../../components/StarterBasketPicker';

/** Fills the basket with the chosen starter basket and goes to checkout. */
export default function ChooseStarterBasket({ userId }: { userId: string }) {
  const router = useRouter();
  const replace = useBasket((s) => s.replace);
  const { hydrated, plan, setPlan } = useHouseholdPlan(userId);
  return (
    <StarterBasketPicker
      key={hydrated ? 'ready' : 'loading'}
      defaultId={plan.basketId}
      onContinue={(basket) => {
        replace(basket.lines);
        setPlan({ basketId: basket.id });
        router.push('/buyer/checkout');
      }}
    />
  );
}
