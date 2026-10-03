import Link from "next/link";
import { ArrowRight, CircleCheck, ShieldCheck, Truck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FarmerCard, IconTile, ProduceCard, SectionHeader } from "@/components/shared";
import { HeroRotator } from "@/features/marketing/components/hero-rotator";
import { audienceColumns } from "@/features/marketing/data";
import { farmerById, farmers, products } from "@/mocks/data";

const stats = [
  ["3,800+", "Households served"],
  ["89", "Verified farmers"],
  ["96%", "Fulfilment rate"],
];

const trust = [
  { icon: ShieldCheck, label: "Every farmer verified" },
  { icon: Award, label: "Quality guaranteed on every order" },
  { icon: Truck, label: "Same-day harvest-to-door delivery" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-primary">
        <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
          <div className="space-y-8">
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 tracking-wider text-white uppercase f2-b">
              Starting in Lagos · Nigeria-wide mission
            </p>
            <HeroRotator />
            <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="num h4-b text-white">{value}</dd>
                  <dd className="text-white/70 f1-r">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* Replace with a real farmer photo (brand: no stock imagery) */}
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-panel bg-primary-dark lg:block">
            <div className="absolute inset-x-5 bottom-5 rounded-card bg-white/95 p-4">
              <p className="b2-b">Mama Toyin Adeyemi</p>
              <p className="text-text-secondary f1-r">Abeokuta, Ogun State · Tomatoes & peppers</p>
            </div>
          </div>
        </div>
        <div className="bg-soil">
          <ul className="container-site flex flex-col gap-2 py-3 sm:flex-row sm:justify-center sm:gap-10">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-white/85 f1-m">
                <Icon className="size-4 text-leaf-light" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY FARMSITY — three equal audiences */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-site space-y-10">
          <SectionHeader
            align="center"
            eyebrow="Why Farmsity"
            title="Built for everyone in the food chain"
            description="Farmsity serves three groups equally — farmers who grow, vendors who cook, and households who eat. Starting in Lagos, on a mission to transform Nigeria's food value chain."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {audienceColumns.map((col) => (
              <article
                key={col.eyebrow}
                className="flex flex-col gap-4 rounded-card bg-white p-6 shadow-card"
              >
                <IconTile icon={col.icon} />
                <div className="space-y-1">
                  <p className="eyebrow text-primary">{col.eyebrow}</p>
                  <h3 className="h6-b">{col.title}</h3>
                </div>
                <ul className="flex-1 space-y-2.5">
                  {col.points.map((p) => (
                    <li key={p} className="flex gap-2 text-text-secondary b2-r">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" asChild className="self-start">
                  <Link href={col.cta.href}>
                    {col.cta.label}
                    <ArrowRight />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FRESH FROM THE FARM */}
      <section className="py-16 lg:py-24">
        <div className="container-site space-y-8">
          <SectionHeader
            eyebrow="Picked this morning"
            title="Fresh from the farm"
            action={
              <Button variant="outline" size="sm" asChild>
                <Link href="/buyer/browse">
                  View all <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <ProduceCard
                key={p.id}
                product={p}
                farmer={farmerById(p.farmerId)}
                variant="marketing"
              />
            ))}
          </div>
        </div>
      </section>

      {/* FARMERS */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-site space-y-8">
          <SectionHeader
            eyebrow="Our farmers"
            title="You know who grew your food"
            action={
              <Button variant="outline" size="sm" asChild>
                <Link href="/farmers">
                  Meet them all <ArrowRight />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {farmers.slice(0, 2).map((f) => (
              <FarmerCard key={f.id} farmer={f} href={`/farmers/${f.slug}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
