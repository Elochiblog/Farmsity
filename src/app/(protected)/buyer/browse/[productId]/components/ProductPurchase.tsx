'use client';

import { useState } from 'react';
import { ArrowRight, Check, ShoppingBasket } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppQuantityStepper from '@/components/AppQuantityStepper';
import { useToast } from '@/components/ToastProvider';
import { useBasket } from '@/lib/basket/useBasket';
import { formatNaira } from '@/lib/utils';

/** Quantity stepper + "Add N to Basket · ₦total" + "Go to Basket". */
export default function ProductPurchase({
  productId,
  name,
  unit,
  priceKobo,
  farmerName,
  disabled,
}: {
  productId: string;
  name: string;
  unit: string;
  priceKobo: number;
  farmerName?: string;
  disabled?: boolean;
}) {
  const [qty, setQty] = useState(1);
  const inBasket = useBasket((s) => s.lines.find((l) => l.productId === productId)?.quantity ?? 0);
  const add = useBasket((s) => s.add);
  const { showSuccess } = useToast();

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <AppQuantityStepper
          value={qty}
          onChange={setQty}
          min={1}
          max={50}
          className="h-14 shrink-0 px-2 [&_button]:size-9"
        />
        <AppButton
          size="lg"
          disabled={disabled}
          startIcon={<ShoppingBasket />}
          aria-label={`Add ${qty} ${unit} of ${name} to basket, ${formatNaira(priceKobo * qty)}`}
          onClick={() => {
            add(productId, qty);
            showSuccess(
              `${qty} ${unit} ${name} added to basket`,
              farmerName ? `From ${farmerName}` : undefined,
            );
            setQty(1);
          }}
          className="h-14 min-w-0 flex-1 px-4 text-center leading-tight whitespace-normal"
        >
          <span>
            Add {qty}
            <span className="hidden min-[400px]:inline"> to Basket</span> ·{' '}
            <span className="num">{formatNaira(priceKobo * qty)}</span>
          </span>
        </AppButton>
      </div>

      <AppButton
        variant="secondary"
        size="lg"
        fullWidth
        href="/buyer/basket"
        startIcon={inBasket > 0 ? <Check /> : undefined}
        endIcon={<ArrowRight />}
        className="h-12"
      >
        {inBasket > 0 ? `${inBasket} ${unit} in basket · Go to Basket` : 'Go to Basket'}
      </AppButton>
    </div>
  );
}
