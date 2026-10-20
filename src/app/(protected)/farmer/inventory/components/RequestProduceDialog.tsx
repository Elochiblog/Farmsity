'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import AppSelect from '@/components/AppSelect';

const UNITS = ['kg', 'bunch', 'basket', 'crate', 'piece', 'hand'] as const;

const requestSchema = z.object({
  name: z.string().trim().min(2, 'Enter the produce name').max(40),
  unit: z.enum(UNITS),
  price: z
    .string()
    .trim()
    .refine((v) => {
      const n = Number(v.replace(/[,\s]/g, ''));
      return Number.isFinite(n) && n >= 50 && n <= 500_000;
    }, 'Enter a price between ₦50 and ₦500,000'),
});
type RequestValues = z.infer<typeof requestSchema>;

/** New produce goes to the field team for a quality check before buyers can see it. */
export default function RequestProduceDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (r: { name: string; unit: string; priceKobo: number }) => void;
}) {
  const form = useForm<RequestValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: { name: '', unit: 'kg', price: '' },
  });
  const { errors } = form.formState;
  const close = () => {
    form.reset();
    onOpenChange(false);
  };
  const submit = form.handleSubmit((v) => {
    onSubmit({
      name: v.name,
      unit: v.unit,
      priceKobo: Math.round(Number(v.price.replace(/[,\s]/g, '')) * 100),
    });
    close();
  });

  return (
    <AppModal
      open={open}
      onOpenChange={(o) => (o ? onOpenChange(true) : close())}
      title="Request new produce"
      description="Our field team checks new produce within 24 hours, then it goes live for buyers."
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <AppButton variant="outline" onClick={close}>
            Cancel
          </AppButton>
          <AppButton onClick={submit}>Send for review</AppButton>
        </div>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <AppInput
          label="Produce"
          hint="For example, Garden egg or Ugu."
          error={errors.name?.message}
          {...form.register('name')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <AppSelect label="Sold per" options={UNITS} {...form.register('unit')} />
          <AppInput
            label="Price per unit"
            startAddon="₦"
            inputMode="decimal"
            error={errors.price?.message}
            {...form.register('price')}
          />
        </div>
      </form>
    </AppModal>
  );
}
