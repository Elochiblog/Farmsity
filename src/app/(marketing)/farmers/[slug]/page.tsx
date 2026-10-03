import { notFound } from "next/navigation";
import { FarmerCard } from "@/components/shared";
import { farmers } from "@/mocks/data";

export function generateStaticParams() {
  return farmers.map((f) => ({ slug: f.slug }));
}

export default async function FarmerProfilePage({ params }: PageProps<"/farmers/[slug]">) {
  const { slug } = await params;
  const farmer = farmers.find((f) => f.slug === slug);
  if (!farmer) notFound();
  return (
    <div className="container-site max-w-3xl py-12">
      <FarmerCard farmer={farmer} />
    </div>
  );
}
