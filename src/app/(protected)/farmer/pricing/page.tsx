import type { Metadata } from 'next';
import { foundingCopy, siteConfig } from '@/lib/config/site.config';
import { COMMISSION_LABEL, FARM_GATE_RATE_LABEL, FOUNDING_FARMERS_UNTIL } from '@/lib/farmer/money';
import FarmerPageHeader from '../components/FarmerPageHeader';
import MoneyBreakdown from '../components/MoneyBreakdown';
import { formatNaira } from '@/lib/utils';

export const metadata: Metadata = { title: 'How pricing works' };

const EXAMPLE_ORDER_KOBO = 5_360_000;

const SECTIONS = [
  {
    title: 'You set your price',
    text: `Your weekly price per kg, crate or bag is what kitchens see, plus a small haulage charge that pays for the truck to ${siteConfig.launchCity}.`,
  },
  {
    title: `${siteConfig.name} commission: ${COMMISSION_LABEL}`,
    text: `A fixed ${COMMISSION_LABEL} of each order. It is shown as an amount before you accept, and taken from your payout. It pays for buyers, collection and on-time payment.`,
  },
  {
    title: `${siteConfig.founding.name}: ${foundingCopy.farmers.toLowerCase()}`,
    text: `You pay no commission until ${FOUNDING_FARMERS_UNTIL}. After that, ${COMMISSION_LABEL} applies.`,
  },
  {
    title: 'Changes to the rate',
    text: 'We tell you at least 30 days before any change, in the app and on WhatsApp.',
  },
  {
    title: 'Getting your harvest to us',
    text: `Bring produce to your cluster point at no charge. Farm-gate collection is optional, at ${FARM_GATE_RATE_LABEL}, shown on its own line.`,
  },
];

/** What a farmer pays and receives, in plain words, with a worked example. */
export default function FarmerPricingPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <FarmerPageHeader title="How pricing works" backHref="/farmer/payouts" bell={false} />
      <ul className="space-y-4 sm:space-y-5">
        {SECTIONS.map((s) => (
          <li key={s.title} className="rounded-card border bg-surface p-5 sm:p-7">
            <h2 className="b1-b text-lg text-text sm:text-xl">{s.title}</h2>
            <p className="b1-r mt-2 text-ts">{s.text}</p>
          </li>
        ))}
      </ul>
      <section
        aria-labelledby="example"
        className="rounded-card bg-primary-light p-5 sm:px-7 sm:py-6"
      >
        <h2 id="example" className="b1-m text-primary">
          Example: a {formatNaira(EXAMPLE_ORDER_KOBO)} order
        </h2>
        <MoneyBreakdown
          orderKobo={EXAMPLE_ORDER_KOBO}
          showRate
          divided={false}
          className="mt-2 space-y-1.5"
        />
      </section>
    </div>
  );
}
