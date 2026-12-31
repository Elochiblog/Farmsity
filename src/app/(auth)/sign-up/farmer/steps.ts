import type { AuthPanel } from '@/components/AuthWrapper';

/** Farmer sign-up: 1 your account → 2 your farm → application sent. */
export type FarmerStep = 'account' | 'farm' | 'done';

const PARAM: Record<FarmerStep, string | undefined> = {
  account: undefined,
  farm: '2',
  done: 'done',
};

export function parseFarmerStep(sp: Record<string, string | string[] | undefined>): FarmerStep {
  return (
    (Object.keys(PARAM) as FarmerStep[]).find((k) => PARAM[k] && PARAM[k] === sp.step) ?? 'account'
  );
}

export const farmerStepUrl = (step: FarmerStep) =>
  PARAM[step] ? `/sign-up/farmer?step=${PARAM[step]}` : '/sign-up/farmer';

/**
 * Only what is decided (the review): collection, payout day and the price rule are added once
 * decisions M12 and M47 are made.
 */
const PANEL_START: AuthPanel = {
  title: 'Sell to Lagos restaurants, every week.',
  description: 'Our team visits your farm first, at no cost to you.',
  points: [
    'Restaurants and caterers order every week',
    'Crop, poultry, egg and fish farms welcome',
    'No bank details needed to apply',
  ],
};

/** Farm form + Application sent (Figma) */
const PANEL_APPLICATION: AuthPanel = {
  title: 'Sell your harvest to Lagos kitchens',
  description:
    'Steady weekly orders from restaurants and food businesses. Our team visits your farm first, at no cost to you.',
};

export function farmerStepMeta(step: FarmerStep): {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  panel: AuthPanel;
  back: FarmerStep | 'start';
} {
  switch (step) {
    case 'account':
      return {
        eyebrow: 'Step 1 of 2 · your account',
        title: 'Create your account',
        subtitle: "You'll sign in with your email and password to track your application.",
        panel: PANEL_START,
        back: 'start',
      };
    case 'farm':
      return {
        eyebrow: 'Farmer application',
        title: 'Tell us about your farm',
        panel: PANEL_APPLICATION,
        back: 'account',
      };
    case 'done':
      return { eyebrow: 'Farmer application', panel: PANEL_APPLICATION, back: 'start' };
  }
}
