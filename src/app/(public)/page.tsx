import FarmersSection from './components/FarmersSection';
import FoundingSection from './components/FoundingSection';
import FreshProduceSection from './components/FreshProduceSection';
import HeroSection from './components/HeroSection';
import TraceabilitySection from './components/TraceabilitySection';
import ValuePropsSection from './components/ValuePropsSection';

/** Landing page — composed from section components in ./components. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuePropsSection />
      <TraceabilitySection />
      <FreshProduceSection />
      <FarmersSection />
      <FoundingSection />
    </>
  );
}
