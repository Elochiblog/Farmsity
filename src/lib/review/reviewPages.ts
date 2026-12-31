import { reviewAs } from './review.config';

export interface ReviewPage {
  title: string;
  href: string;
  /** Still the version from before the website review */
  outdated?: boolean;
}

export interface ReviewGroup {
  title: string;
  description: string;
  pages: ReviewPage[];
}

const asHome = (title: string, to: string) => ({ title, href: reviewAs('household', to) });
const asBusiness = (title: string, to: string) => ({ title, href: reviewAs('business', to) });

/** Every screen, for the review copy's start page. Add new pages here. */
export const reviewGroups: ReviewGroup[] = [
  {
    title: 'Live today',
    description: 'What visitors to farmsity.com can open now.',
    pages: [
      { title: 'Waitlist', href: '/waitlist' },
      { title: 'Privacy policy', href: '/privacy' },
      { title: 'Terms', href: '/terms' },
      { title: 'Founding 100 terms', href: '/founding-terms' },
      { title: 'Farmer terms', href: '/farmer-terms' },
      { title: 'Sign in', href: '/sign-in' },
    ],
  },
  {
    title: 'Public website',
    description: 'Sends visitors to the waitlist until launch.',
    pages: [
      { title: 'Homepage', href: '/' },
      { title: 'How it works', href: '/how-it-works' },
      { title: 'About', href: '/about' },
      { title: 'The farms', href: '/farmers' },
      { title: 'A farm profile', href: '/farmers/mama-toyin-adeyemi' },
    ],
  },
  {
    title: 'Accounts',
    description: 'Fill in the forms with any details. Nothing is saved or sent.',
    pages: [
      { title: 'Get started', href: '/get-started' },
      { title: 'Sign up: home', href: '/sign-up/buyer?type=household' },
      { title: 'Sign up: business', href: '/sign-up/buyer?type=business' },
      { title: 'Sign up: farmer', href: '/sign-up/farmer' },
      { title: 'Forgot password', href: '/forgot-password' },
      { title: 'Choose a new password', href: '/reset-password?token=sample' },
      { title: 'Confirm your email', href: '/verify-email?token=sample' },
    ],
  },
  {
    title: 'Home buyer',
    description: 'The buyer app as a household.',
    pages: [
      asHome('Home', '/buyer'),
      asHome('Shop', '/buyer/browse'),
      asHome('A product', '/buyer/browse/p_1'),
      asHome('Starter basket', '/buyer/starter-basket'),
      asHome('Basket', '/buyer/basket'),
      asHome('Checkout', '/buyer/checkout'),
      asHome('Orders', '/buyer/orders'),
      asHome('An order', '/buyer/orders/FMS-00842'),
      asHome('Confirm a delivery', '/buyer/orders/FMS-00842/confirm'),
      asHome('Account', '/buyer/profile'),
    ],
  },
  {
    title: 'Business buyer',
    description: 'The same app as a restaurant or caterer.',
    pages: [
      asBusiness('Home', '/buyer'),
      asBusiness('Shop', '/buyer/browse'),
      asBusiness('Bulk order', '/buyer/bulk-order'),
      asBusiness('Standing orders', '/buyer/standing-orders'),
      asBusiness('Checkout', '/buyer/checkout'),
      asBusiness('Orders', '/buyer/orders'),
      asBusiness('An order', '/buyer/orders/FMS-V0421'),
      asBusiness('Check a delivery', '/buyer/orders/FMS-V0421/confirm'),
      asBusiness('Billing', '/buyer/billing'),
      asBusiness('An invoice', '/buyer/billing/invoices/INV-001'),
      asBusiness('Account', '/buyer/profile'),
    ],
  },
  {
    title: 'Farmer',
    description: 'What a farmer sees.',
    pages: [
      { title: 'Today', href: '/farmer' },
      { title: 'Orders', href: '/farmer/orders' },
      { title: 'An order request', href: '/farmer/orders/REQ-2841' },
      { title: 'My produce', href: '/farmer/produce' },
      { title: 'Pricing', href: '/farmer/pricing' },
      { title: 'Payouts', href: '/farmer/payouts' },
      { title: 'Settings', href: '/farmer/settings' },
    ],
  },
  {
    title: 'Admin Ops',
    description: "The team's console.",
    pages: [
      { title: 'Operations', href: '/admin' },
      { title: 'Orders', href: '/admin/orders' },
      { title: 'An order', href: '/admin/orders/FMS-00842' },
      { title: 'Farmer verification', href: '/admin/farmers' },
      { title: 'Quality flags', href: '/admin/quality-flags' },
      { title: 'Users', href: '/admin/users' },
      { title: 'Waitlist', href: '/admin/waitlist' },
      { title: 'Catalogue', href: '/admin/catalogue' },
      { title: 'Deliveries', href: '/admin/deliveries' },
      { title: 'Payouts', href: '/admin/payouts' },
      { title: 'Fees & pricing', href: '/admin/pricing' },
      { title: 'Settings', href: '/admin/settings' },
    ],
  },
];
