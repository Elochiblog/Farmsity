import { siteConfig } from '@/lib/config/site.config';
import JoinButton from './JoinButton';

/** Last push at the bottom of the page. */
export default function FinalCtaSection() {
  return (
    <section className="bg-primary-dark text-white">
      <div className="container-site flex flex-col items-center py-14 text-center lg:py-20">
        <h2 className="h2-b max-w-2xl text-balance">Be first in line when we open in your area</h2>
        <p className="b1-r mt-4 max-w-xl text-white/80 sm:text-lg">
          Fresh produce from named, verified farms, delivered across {siteConfig.launchCity}.
        </p>
        <JoinButton variant="gold" size="lg" className="mt-8 sm:h-14 sm:px-8 sm:text-lg" />
      </div>
    </section>
  );
}
