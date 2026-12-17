'use client';

import { useTransition } from 'react';
import { authApi } from '@/lib/api/auth.api';
import { finishLogout } from '@/lib/auth/actions';
import { useBasket } from '@/lib/basket/useBasket';
import { usePlacedOrders } from '@/lib/orders/usePlacedOrders';
import { useProfileEdits } from '@/lib/profile/useProfileEdits';
import { useSavedAddresses } from '@/lib/profile/useSavedAddresses';

/**
 * Log out: revoke the session in the API (a copied cookie stops working too), wipe this device's
 * per-session data (basket, demo orders, addresses, profile edits) so the next person on a shared
 * phone starts clean, then clear the cookies and go to sign-in.
 */
export function useLogout() {
  const [pending, start] = useTransition();
  const run = () =>
    start(async () => {
      await authApi.logout().catch(() => undefined); // already signed out in the API: carry on
      useBasket.getState().clear();
      usePlacedOrders.persist.clearStorage();
      usePlacedOrders.setState({ orders: [] });
      useSavedAddresses.persist.clearStorage();
      useProfileEdits.persist.clearStorage();
      useProfileEdits.setState({ byUser: {} });
      await finishLogout();
    });
  return { logout: run, pending };
}
