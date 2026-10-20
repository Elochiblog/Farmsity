'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import { Switch } from '@/components/ui/switch';
import type { SavedAddress } from '@/lib/profile/useSavedAddresses';
import { ADDRESS_HINT, LANDMARK_HINT } from '@/lib/constants';
import { addressSchema, type AddressValues } from '@/lib/validations/profile.schema';

/** Add / edit a saved address. Pass `address` to edit (enables Delete). */
export default function AddressDialog({
  open,
  onOpenChange,
  address,
  onSave,
  onDelete,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  address?: SavedAddress;
  onSave: (values: AddressValues) => void;
  onDelete?: () => void;
}) {
  const form = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    values: {
      label: address?.label ?? '',
      address: address?.address ?? '',
      landmark: address?.landmark ?? '',
      instructions: address?.instructions ?? '',
      primary: address?.primary ?? false,
    },
  });
  const { errors } = form.formState;
  const submit = form.handleSubmit((v) => {
    onSave(v);
    onOpenChange(false);
  });

  return (
    <AppModal
      open={open}
      onOpenChange={onOpenChange}
      title={address ? 'Edit address' : 'Add an address'}
      description="Riders use the landmark and instructions to find you faster."
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:items-center">
          {address && onDelete && (
            <AppButton
              variant="ghost"
              startIcon={<Trash2 />}
              onClick={() => {
                onDelete();
                onOpenChange(false);
              }}
              className="text-error hover:bg-error-light hover:text-error sm:mr-auto"
            >
              Delete
            </AppButton>
          )}
          <AppButton variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </AppButton>
          <AppButton onClick={submit}>{address ? 'Save address' : 'Add address'}</AppButton>
        </div>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <AppInput
          label="Label"
          hint="For example Home, Office or Mum's place."
          error={errors.label?.message}
          {...form.register('label')}
        />
        <AppInput
          label="Full address"
          hint={ADDRESS_HINT}
          autoComplete="street-address"
          error={errors.address?.message}
          {...form.register('address')}
        />
        <AppInput label="Landmark (optional)" hint={LANDMARK_HINT} {...form.register('landmark')} />
        <AppInput
          label="Delivery instructions (optional)"
          hint="For example, call on arrival or use the side gate. Added to your checkout note."
          error={errors.instructions?.message}
          {...form.register('instructions')}
        />
        <Controller
          control={form.control}
          name="primary"
          render={({ field }) => (
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-btn-radius border px-4 py-3">
              <span>
                <span className="b2-b block text-text">Primary address</span>
                <span className="f1-r block text-ts">Suggested first at checkout</span>
              </span>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={address?.primary}
                aria-label="Primary address"
              />
            </label>
          )}
        />
        <button type="submit" hidden />
      </form>
    </AppModal>
  );
}
