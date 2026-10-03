"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { phoneFormSchema, type PhoneFormValues } from "../schemas";

/** Phone (+234) entry → sends OTP → /verify. Shared by sign-in and both sign-up paths. */
export function PhoneForm({
  submitLabel = "Continue",
  next,
}: {
  submitLabel?: string;
  next: string;
}) {
  const router = useRouter();
  const form = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: { phone: "" },
  });

  const onSubmit = form.handleSubmit(async () => {
    // TODO(Phase 2): call auth API to send OTP (Termii / Twilio Verify)
    router.push(`/verify?next=${encodeURIComponent(next)}`);
  });

  const error = form.formState.errors.phone;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field data-invalid={!!error}>
        <FieldLabel htmlFor="phone">Phone number</FieldLabel>
        <div className="flex gap-2">
          <span className="inline-flex h-11 items-center rounded-input border bg-neutral-50 px-3 text-text-secondary b2-s">
            +234
          </span>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="801 000 0000"
            aria-invalid={!!error}
            {...form.register("phone")}
          />
        </div>
        <FieldError>{error?.message}</FieldError>
      </Field>
      <Button type="submit" size="lg" fullWidth disabled={form.formState.isSubmitting}>
        {submitLabel}
        <ArrowRight />
      </Button>
    </form>
  );
}
