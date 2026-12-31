import type { Metadata } from 'next';
import { foundingCopy, siteConfig } from '@/lib/config/site.config';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms',
  alternates: { canonical: '/terms' },
};

/** Waitlist stage only. TODO before launch: buyer terms, farmer terms and the Founding 100 terms. */
const sections: LegalSection[] = [
  {
    title: 'The waitlist',
    body: [
      'Joining is free and does not commit you to anything. It does not guarantee a delivery, an order or a place as a supplier.',
    ],
  },
  {
    title: siteConfig.founding.name,
    body: [
      `We plan to offer ${foundingCopy.who} an introductory period without our fee. The offer has its own terms at farmsity.com/founding-terms.`,
    ],
  },
  {
    title: 'Orders and selling',
    body: [
      'We are not taking orders yet. Farms that sell with us agree to the farmer terms at farmsity.com/farmer-terms. Terms for kitchens will be published here before we open.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="19 December 2026"
      summary={`${siteConfig.name} is run by ${siteConfig.legalName}. We have not opened yet. These short terms cover the waitlist.`}
      sections={sections}
    />
  );
}
