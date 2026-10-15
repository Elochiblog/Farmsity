import CtaSection from './components/CtaSection';
import FarmersSection from './components/FarmersSection';
import FreshProduceSection from './components/FreshProduceSection';
import HeroSection from './components/HeroSection';
import TestimonialsSection from './components/TestimonialsSection';
import WhyFarmsitySection from './components/WhyFarmsitySection';

/** Landing page — composed from section components in ./components. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyFarmsitySection />
      <FreshProduceSection />
      <FarmersSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
