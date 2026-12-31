import AppPill from '@/components/AppPill';

export default function FarmersHero() {
  return (
    <section className="bg-cream">
      <div className="container-site flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
        <AppPill tone="secondary" caps>
          The farms
        </AppPill>
        <h1 className="h1-b mt-4 max-w-4xl text-balance text-text">Meet the farms</h1>
        <p className="b1-r mt-5 max-w-xl text-pretty text-ts">
          Every farm is visited by our team before it can sell, crop and livestock farms alike.
          Profiles go live as each farm agrees to be featured. These are examples.
        </p>
      </div>
    </section>
  );
}
