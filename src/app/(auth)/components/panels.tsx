import type { AuthPanel } from '@/components/AuthWrapper';
import NextDeliveryCard from './NextDeliveryCard';

/** Brand panel for sign-in, password reset and email confirmation. */
export const SIGN_IN_PANEL: AuthPanel = {
  title: 'Your next order is ready to review.',
  description:
    'Your staples pre-fill every week. Change quantities before the cut-off and we handle the rest.',
  children: <NextDeliveryCard />,
};
