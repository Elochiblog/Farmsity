import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * PLACEHOLDER mark based on logo concept 01 "The Joined Path".
 * Swap the <svg> for the final exported logo — this is the only file to change.
 */
export function LogoMark({
  className,
  tone = "brand",
}: {
  className?: string;
  tone?: "brand" | "white" | "mono";
}) {
  const stroke =
    tone === "white" ? "#fff" : tone === "mono" ? "currentColor" : "var(--primary-base)";
  const dot = tone === "brand" ? "var(--gold)" : stroke;
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-7 shrink-0", className)}>
      <path
        d="M9 28V14c0-5 3.5-8.5 9-8.5h7"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M9 17h9" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
      <circle cx="23" cy="17" r="2.6" fill={dot} />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  tone?: "brand" | "white" | "mono";
  href?: string | null;
  showWordmark?: boolean;
}

export function Logo({ className, tone = "brand", href = "/", showWordmark = true }: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark tone={tone} />
      {showWordmark && (
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            tone === "white" ? "text-white" : "text-foreground",
          )}
        >
          {siteConfig.name}
        </span>
      )}
    </span>
  );
  return href ? (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className="rounded-md focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
