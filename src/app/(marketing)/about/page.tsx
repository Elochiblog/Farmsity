import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

export const metadata: Metadata = { title: "About Farmsity" };

export default function Page() {
  return (
    <div className="container-site py-12">
      <PlaceholderPage
        title="About Farmsity"
        phase="Phase 1 (marketing site)"
        description="Public marketing page. See the design brief for section content."
      />
    </div>
  );
}
