import type { Metadata } from 'next';
import { foundingCopy, siteConfig } from '@/lib/config/site.config';
import { COMMISSION_LABEL } from '@/lib/farmer/money';
import LegalPage, { type LegalSection } from '../components/LegalPage';

/**
 * Farmer terms: with checkout, the only place the commission is shown (bible 2.1). Linked from the
 * farmer application's tick box. Kept out of search until the founders approve the text.
 * TODO before launch: collection (M12), payout day and the price rule (M47).
 */
export const metadata: Metadata = {
  title: 'Farmer terms',
  robots: { index: false, follow: false },
};

const sections: LegalSection[] = [
  {
    title: 'Before you sell',
    body: [
      `Our team visits every farm before it can sell on ${siteConfig.name}. The visit costs you nothing. We check how you grow or raise, harvest and store, and how much you can supply each week. You can sell once the visit is approved.`,
    ],
  },
  {
    title: 'Our commission',
    items: [
      `${siteConfig.name} keeps ${COMMISSION_LABEL} of the produce value of each order you fill. It is shown on its own line on every payout.`,
      `${foundingCopy.farmers} pay no commission ${foundingCopy.forPeriod} (see the ${siteConfig.founding.name} terms).`,
      'We give you 30 days’ notice before any change to the commission takes effect.',
    ],
  },
  {
    title: 'Orders and payouts',
    items: [
      'You can accept or decline each order request.',
      'We pay you by bank transfer to the account in your name, after the delivery is confirmed. The payout day will be set out here before we open.',
      'If a buyer reports a quality problem with an order, the payout for that order is held until we have looked into it.',
    ],
  },
  {
    title: 'Still to be confirmed',
    body: [
      'How produce is collected from your farm and how weekly prices are set will be added here before we open. We will tell you before they apply to you.',
    ],
  },
  {
    title: 'Leaving or being removed',
    body: [
      'You can stop selling at any time by telling us. We may remove a farm after serious or repeated quality problems; we record the reason and tell you why.',
    ],
  },
];

export default function FarmerTermsPage() {
  return (
    <LegalPage
      title="Farmer terms"
      updated="31 December 2026"
      summary={`These terms cover selling on ${siteConfig.name}. ${siteConfig.name} is run by ${siteConfig.legalName}.`}
      sections={sections}
    />
  );
}
