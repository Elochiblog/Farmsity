import type { AuthPanel } from '@/components/AuthWrapper';
import type { AccountType } from '@/types/auth.types';

/**
 * Buyer sign-up, one place for the order, URLs and copy (used by the page and the wizard):
 *   1 phone → verify → account type → 2 kitchen setup (business, staples included) / home
 *   (→ waitlist if we don't deliver there) → 3 starter basket (home) → account created.
 *   Kitchens' step 3 is checking their first order in the app.
 * `?type=business` (from the homepage) pre-selects the account type.
 */
export type BuyerStep = 'phone' | 'verify' | 'type' | 'details' | 'waitlist' | 'staples';

const PARAM: Record<BuyerStep, string | undefined> = {
  phone: undefined,
  verify: 'verify',
  type: '2',
  details: '3',
  waitlist: 'waitlist',
  staples: '4',
};

export function parseBuyerStep(sp: Record<string, string | string[] | undefined>) {
  const step =
    (Object.keys(PARAM) as BuyerStep[]).find((k) => PARAM[k] && PARAM[k] === sp.step) ?? 'phone';
  const type: AccountType | undefined =
    sp.type === 'business' ? 'business' : sp.type === 'household' ? 'household' : undefined;
  return { step, type };
}

export function buyerStepUrl(step: BuyerStep, type?: AccountType) {
  const params = new URLSearchParams();
  if (PARAM[step]) params.set('step', PARAM[step]);
  if (type) params.set('type', type);
  const qs = params.toString();
  return qs ? `/sign-up/buyer?${qs}` : '/sign-up/buyer';
}

const PANEL_START: AuthPanel = {
  title: 'One account for your kitchen or your home.',
  description:
    'Businesses get weekly orders, invoices with VAT and team members. Homes get simple baskets on set days.',
};

const KITCHEN: StepMeta = {
  eyebrow: 'Step 2 of 3 · kitchen details · about 3 minutes',
  title: 'Set up your kitchen',
  subtitle: 'Your account manager will call to confirm before your first order.',
  panel: {
    title: 'Set your kitchen up once.',
    description:
      'We plan the van route from your address, and every weekly order pre-fills from your staples. Change quantities any time before the cut-off.',
  },
  back: 'type',
};

const HOME: StepMeta = {
  eyebrow: 'Step 2 of 3 · your home',
  title: 'Tell us about your home',
  panel: {
    title: 'Fresh produce for your home.',
    description:
      'Baskets from named farms on Wednesday or Saturday, with the delivery cost shown before you pay.',
  },
  back: 'type',
};

interface StepMeta {
  eyebrow: string;
  title: string;
  subtitle?: string;
  panel: AuthPanel;
  back: BuyerStep | 'start';
}

export function buyerStepMeta(step: BuyerStep, type: AccountType | undefined): StepMeta {
  const business = type === 'business';
  switch (step) {
    case 'phone':
      return {
        eyebrow: 'Step 1 of 3 · your phone',
        title: "What's your phone number?",
        subtitle: "We'll send a 6-digit code by SMS. Use the number we can always reach you on.",
        panel: PANEL_START,
        back: 'start',
      };
    case 'verify':
      return {
        eyebrow: 'Step 1 of 3 · verify',
        title: 'Enter the code',
        panel: PANEL_START,
        back: 'phone',
      };
    case 'type':
      return {
        eyebrow: 'Step 1 of 3 · account type',
        title: 'Who are you ordering for?',
        subtitle: 'This sets up your account. You can add more people later.',
        panel: PANEL_START,
        back: 'phone',
      };
    case 'details':
      return business ? KITCHEN : HOME;
    case 'waitlist':
      return {
        eyebrow: 'Step 2 of 3',
        title: 'Where should we deliver?',
        panel: {
          title: 'We are growing area by area.',
          description:
            'Deliveries run on set van routes, so we open new areas once enough kitchens and homes nearby have signed up.',
        },
        back: 'details',
      };
    case 'staples':
      return business
        ? KITCHEN
        : {
            eyebrow: 'Step 3 of 3 · starter basket',
            title: 'Choose a starter basket',
            subtitle:
              'Sized for a home of three to four. Change anything in your basket before you pay.',
            panel: {
              title: 'Your first basket, from named farms.',
              description:
                'We fill it with what was picked that week. You see the delivery cost before you pay.',
            },
            back: 'details',
          };
  }
}
