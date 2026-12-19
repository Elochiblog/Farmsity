import type { AuthPanel } from '@/components/AuthWrapper';
import { siteConfig } from '@/lib/config/site.config';

/** Brand panel for sign-in, password reset and email confirmation (buyers, farmers and the team). */
export const SIGN_IN_PANEL: AuthPanel = {
  title: siteConfig.slogan,
  description: `We're building ${siteConfig.name} to connect ${siteConfig.launchCity} kitchens to the farms that grow their food.`,
};
