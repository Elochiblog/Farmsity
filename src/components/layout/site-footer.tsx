import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Platform",
    links: [
      ["Browse Produce", "/buyer/browse"],
      ["AI Meal Planner", "/buyer/planner"],
      ["How It Works", "/how-it-works"],
      ["Our Farmers", "/farmers"],
    ],
  },
  {
    title: "For Business",
    links: [
      ["Caterer Sign Up", "/sign-up/buyer?type=vendor"],
      ["Standing Orders", "/how-it-works#vendors"],
      ["Bulk Pricing", "/how-it-works#vendors"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Farmsity", "/about"],
      ["Join as a Farmer", "/sign-up/farmer"],
      ["Contact", `mailto:${siteConfig.support.email}`],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-soil text-white">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="space-y-3">
          <Logo tone="white" />
          <p className="max-w-xs text-white/60 b2-r">
            Farm to doorstep across Nigeria. Starting in {siteConfig.launchCity} — connecting
            verified smallholder farmers directly to households and food businesses.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title} className="space-y-3">
            <h2 className="b2-b">{c.title}</h2>
            <ul className="space-y-2">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white/60 transition-colors b2-r hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-white/50 f1-r sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} Agritech · Lagos, Nigeria · Expanding
            nationwide
          </p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
