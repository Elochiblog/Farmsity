'use client';

import { useEffect, useRef } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, Copy, History } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppCheckboxChips from '@/components/AppCheckboxChips';
import AppInput from '@/components/AppInput';
import AppProduceQuantityList from '@/components/AppProduceQuantityList';
import { Switch } from '@/components/ui/switch';
import { toLines, useBulkOrder } from '@/lib/business/useBulkOrder';
import { WEEKDAYS } from '@/lib/business/useStandingOrders';
import { businessOrders, farmerById, getOrder, products } from '@/lib/data/mock.data';
import { formatNaira } from '@/lib/utils';
import { standingOrderSchema, type StandingOrderValues } from '@/lib/validations/business.schema';

const ROWS = products.map((p) => ({ product: p, farmer: farmerById(p.farmerId) }));
const LAST_ORDER = getOrder(businessOrders[0].id);

/** Create / edit a standing order inline (Figma "New Standing Order" card). */
export default function StandingOrderForm({
  initial,
  discount,
  onCancel,
  onSave,
}: {
  /** Omit to create a new one */
  initial?: StandingOrderValues;
  /** Plan bulk discount (0.1 = 10%) for the price estimate */
  discount: number;
  onCancel: () => void;
  onSave: (values: StandingOrderValues) => void;
}) {
  const editing = !!initial;
  const nameRef = useRef<HTMLInputElement | null>(null);
  const bulk = useBulkOrder((s) => s.quantities);
  const form = useForm<StandingOrderValues>({
    resolver: zodResolver(standingOrderSchema),
    defaultValues: initial ?? { name: '', days: [], lines: [], active: true },
  });
  const { errors, isSubmitted } = form.formState;
  const lines = useWatch({ control: form.control, name: 'lines' });
  const quantities = Object.fromEntries(lines.map((l) => [l.productId, l.quantity]));
  const subtotal = lines.reduce(
    (sum, l) => sum + (products.find((p) => p.id === l.productId)?.priceKobo ?? 0) * l.quantity,
    0,
  );
  const estimate = Math.round(subtotal * (1 - discount));
  const { ref: registerNameRef, ...nameField } = form.register('name');

  useEffect(() => {
    nameRef.current?.focus({ preventScroll: true });
    nameRef.current?.closest('form')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, []);

  const setLines = (next: StandingOrderValues['lines']) =>
    form.setValue('lines', next, { shouldDirty: true, shouldValidate: isSubmitted });
  const bulkLines = toLines(bulk);

  return (
    <form
      onSubmit={form.handleSubmit(onSave)}
      noValidate
      aria-label={editing ? 'Edit standing order' : 'New standing order'}
      className="scroll-mt-24 space-y-5 rounded-card border-2 border-primary bg-surface p-4 shadow-xs sm:p-6"
    >
      <h2 className="h6-b text-text">{editing ? 'Edit Standing Order' : 'New Standing Order'}</h2>

      <AppInput
        label="Order name"
        hint={editing ? undefined : 'For example, Friday Event Prep.'}
        error={errors.name?.message}
        {...nameField}
        ref={(el) => {
          registerNameRef(el);
          nameRef.current = el;
        }}
      />

      <Controller
        control={form.control}
        name="days"
        render={({ field }) => (
          <AppCheckboxChips
            label="Delivery days"
            options={WEEKDAYS}
            value={field.value}
            onChange={field.onChange}
            error={errors.days?.message}
          />
        )}
      />

      <fieldset className="space-y-2">
        <legend className="b2-b mb-1.5 text-text">Produce</legend>
        <div className="flex flex-wrap gap-2">
          {bulkLines.length > 0 && (
            <AppButton
              type="button"
              variant="secondary"
              size="sm"
              startIcon={<Copy />}
              onClick={() => setLines(bulkLines)}
            >
              Copy from Bulk Order ({bulkLines.length})
            </AppButton>
          )}
          {LAST_ORDER && (
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              startIcon={<History />}
              onClick={() => setLines(LAST_ORDER.lines)}
            >
              Copy last order #{LAST_ORDER.id}
            </AppButton>
          )}
        </div>
        <p className="f1-r text-ts">Or set quantities below.</p>
        <AppProduceQuantityList
          compact
          rows={ROWS}
          quantities={quantities}
          onChange={(productId, quantity) =>
            setLines(
              quantity > 0
                ? quantities[productId]
                  ? lines.map((l) => (l.productId === productId ? { ...l, quantity } : l))
                  : [...lines, { productId, quantity }]
                : lines.filter((l) => l.productId !== productId),
            )
          }
          className="max-h-80 overflow-y-auto"
        />
        {errors.lines?.message && (
          <p role="alert" className="f1-m text-error">
            {errors.lines.message}
          </p>
        )}
      </fieldset>

      {editing && (
        <Controller
          control={form.control}
          name="active"
          render={({ field }) => (
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-btn-radius border px-4 py-3">
              <span>
                <span className="b2-b block text-text">Active</span>
                <span className="f1-r block text-ts">
                  Pause to skip deliveries until you turn it back on
                </span>
              </span>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </label>
          )}
        />
      )}

      <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="b2-r text-ts" aria-live="polite">
          {lines.length > 0 ? (
            <>
              Estimated <span className="num font-bold text-text">{formatNaira(estimate)}</span> per
              delivery
            </>
          ) : (
            'No items yet'
          )}
        </p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <AppButton variant="secondary" onClick={onCancel}>
            Cancel
          </AppButton>
          <AppButton type="submit" startIcon={<CircleCheck />}>
            {editing ? 'Save changes' : 'Create Standing Order'}
          </AppButton>
        </div>
      </div>
    </form>
  );
}
