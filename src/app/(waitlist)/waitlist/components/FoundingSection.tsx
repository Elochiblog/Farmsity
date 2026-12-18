import Link from 'next/link';
import SectionWrapper from '@/components/SectionWrapper';
import { foundingPeriod } from '../data/waitlist.data';
import JoinButton from './JoinButton';

const forPeriod = foundingPeriod
  ? `for your first ${foundingPeriod}`
  : 'for an introductory period';

/** Founding 100: the launch offer, pointing at the form instead of sign-up. */
export default function FoundingSection() {
  return (
    <SectionWrapper background="page" spacing="md">
      <div className="rounded-app-radius bg-gold-light px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <p className="eyebrow text-gold-dark">Founding 100</p>
        <h2 className="h3-b mt-3 text-balance text-text">Join early, pay less while we grow</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-8 lg:gap-5">
          <li className="flex flex-col rounded-card bg-surface p-5 sm:p-6">
            <h3 className="h6-m text-text">The first 100 restaurants</h3>
            <p className="b2-r mt-2 mb-5 flex-1 text-ts">
              No service fee {forPeriod}. Produce, delivery and VAT are charged as normal.
            </p>
            <JoinButton role="business" className="sm:self-start">
              Claim a restaurant spot
            </JoinButton>
          </li>
          <li className="flex flex-col rounded-card bg-surface p-5 sm:p-6">
            <h3 className="h6-m text-text">The first 100 farmers</h3>
            <p className="b2-r mt-2 mb-5 flex-1 text-ts">
              No commission {forPeriod}. Bring your harvest to your cluster point as usual.
            </p>
            <JoinButton role="farmer" variant="outline" className="border-primary sm:self-start">
              Claim a farmer spot
            </JoinButton>
          </li>
        </ul>
        <p className="f1-r mt-6 text-text">
          <Link href="/terms" className="underline-offset-2 hover:underline">
            Terms and conditions apply.
          </Link>
        </p>
      </div>
    </SectionWrapper>
  );
}
