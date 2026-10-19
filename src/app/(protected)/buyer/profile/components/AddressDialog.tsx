'use client';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import AppButton from '@/components/AppButton';
import AppInput from '@/components/AppInput';
import AppModal from '@/components/AppModal';
import { Switch } from '@/components/ui/switch';
import type { SavedAddress } from '@/lib/profile/useSavedAddresses';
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
      area: address?.area ?? '',
      landmark: address?.landmark ?? '',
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
      description="Riders use the landmark to find you faster."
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
          placeholder="Home, Office, Mum's place…"
          error={errors.label?.message}
          {...form.register('label')}
        />
        <AppInput
          label="Street address"
          placeholder="12 Admiralty Way"
          autoComplete="street-address"
          error={errors.address?.message}
          {...form.register('address')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <AppInput
            label="Area / LGA"
            placeholder="Lekki Phase 1"
            error={errors.area?.message}
            {...form.register('area')}
          />
          <AppInput
            label="Landmark (optional)"
            placeholder="Near Shoprite"
            {...form.register('landmark')}
          />
        </div>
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
