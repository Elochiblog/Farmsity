'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import AppButton, { type AppButtonProps } from '@/components/AppButton';
import { JOIN_ID, useWaitlistRole } from '@/lib/waitlist/useWaitlistRole';
import type { WaitlistRole } from '@/lib/validations/waitlist.schema';

/**
 * Scrolls to the form and puts the cursor in it, picking `role` there when given. On pages without
 * the form (Privacy, Terms) it opens /waitlist instead.
 */
export default function JoinButton({
  role,
  children = 'Join the waitlist',
  ...props
}: Omit<AppButtonProps, 'href' | 'onClick' | 'children'> & {
  role?: WaitlistRole;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const pick = useWaitlistRole((s) => s.pick);
  return (
    <AppButton
      endIcon={<ArrowRight />}
      onClick={() => {
        if (role) pick(role);
        const form = document.getElementById(JOIN_ID);
        if (!form) {
          router.push(role ? `/waitlist?as=${role}` : '/waitlist');
          return;
        }
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        form.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
        form.querySelector<HTMLInputElement>('input[name="firstName"]')?.focus({
          preventScroll: true,
        });
      }}
      {...props}
    >
      {children}
    </AppButton>
  );
}
