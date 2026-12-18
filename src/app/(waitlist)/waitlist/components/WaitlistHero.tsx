import { valueProps } from '@/app/(public)/data/landing.data';
import { JOIN_ID } from '@/lib/waitlist/useWaitlistRole';
import { hero } from '../data/waitlist.data';
import WaitlistForm from './WaitlistForm';

/** Above the fold: the promise on the left, the form on the right (under the promise on phones). */
export default function WaitlistHero() {
  return (
    <section className="bg-primary-dark text-white">
      <div className="container-site grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="b2-m inline-flex items-center gap-2 rounded-full border border-secondary/60 px-3.5 py-1.5 tracking-wide text-white uppercase">
            <span className="size-2 animate-pulse rounded-full bg-gold" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1 className="h1-b mt-5 max-w-2xl tracking-tight text-balance lg:text-[3.5rem]">
            {hero.title}
          </h1>
          <p className="b1-r mt-5 max-w-xl text-white/85 sm:text-lg sm:leading-8">{hero.body}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:max-w-2xl">
            {valueProps.map((v) => (
              <li key={v.title} className="flex gap-3 sm:flex-col sm:gap-2.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <v.icon className="size-5 text-gold" aria-hidden />
                </span>
                <div>
                  <p className="b1-b">{v.title}</p>
                  <p className="b2-r mt-0.5 text-white/75">{v.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          id={JOIN_ID}
          className="scroll-mt-24 rounded-app-radius bg-surface p-5 text-text shadow-xl sm:p-7"
        >
          <h2 className="h5-b">Join the waitlist</h2>
          <p className="b2-r mt-1 mb-6 text-ts">
            Be first in line when we open. It takes 30 seconds.
          </p>
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
