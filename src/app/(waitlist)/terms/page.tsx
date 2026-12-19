import type { Metadata } from 'next';
import { siteConfig } from '@/lib/config/site.config';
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
    title: 'Founding 100',
    body: [
      'We plan to offer the first 100 restaurants and the first 100 farmers an introductory period without our fee. We are still finishing the length of that period and who qualifies. We will publish the full terms before the offer opens, and you can decide then.',
    ],
  },
  {
    title: 'Orders and selling',
    body: [
      'We are not taking orders yet. Terms for kitchens and for farmers will be published here before we open.',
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
