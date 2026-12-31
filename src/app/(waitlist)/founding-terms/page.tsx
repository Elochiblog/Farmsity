import type { Metadata } from 'next';
import { foundingCopy, foundingPeriod, siteConfig } from '@/lib/config/site.config';
import LegalPage, { type LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: `${siteConfig.founding.name} terms`,
  description: `The ${siteConfig.founding.name} offer for ${foundingCopy.who}.`,
};

const { farmers, restaurants } = siteConfig.founding;
const period = foundingPeriod ?? 'an introductory period';

/**
 * The Founding 100 offer's own short terms (the review: give it a page before it is promoted).
 * Only what is decided is stated as fact. TODO before launch: the period, and how places are counted.
 */
const sections: LegalSection[] = [
  {
    title: 'The offer',
    items: [
      `${foundingCopy.restaurants} accepted to order on ${siteConfig.name} pay no service fee for ${period}.`,
      `${foundingCopy.farmers} accepted to sell on ${siteConfig.name} pay no commission for ${period}.`,
      'Produce, delivery and any VAT are charged as normal. The offer changes our fee only.',
    ],
  },
  {
    title: 'Who it is for',
    body: [
      `Places are for restaurants and other food businesses, and for farms: ${restaurants} businesses and ${farmers} farms in all. Every farm is visited by our team before it can sell, at no cost to the farmer. Restaurants need a delivery address in an area we serve.`,
      'One place per business. A restaurant with several branches has one place, covering all of them.',
    ],
  },
  {
    title: 'Still to be confirmed',
    body: [
      foundingPeriod
        ? 'How places are counted will be published here before the offer opens.'
        : 'The length of the introductory period and how places are counted will be published here before the offer opens. You can decide then whether to take part.',
    ],
  },
  {
    title: 'Joining the waitlist',
    body: [
      'Joining the waitlist is free and does not by itself secure a place. We will tell you by email or WhatsApp if your place is confirmed.',
    ],
  },
];

export default function FoundingTermsPage() {
  return (
    <LegalPage
      title={`${siteConfig.founding.name} terms`}
      updated="31 December 2026"
      summary={`The ${siteConfig.founding.name} is our launch offer for ${foundingCopy.who}. ${siteConfig.name} is run by ${siteConfig.legalName}.`}
      sections={sections}
    />
  );
}
