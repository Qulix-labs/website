import Link from "next/link";

/**
 * QX monogram — the approved Qulixlabs logo.
 * The Q's tail continues as one stroke of the X; the crossing stroke is metallic gold.
 * Keep `public/icon.svg` and `src/app/icon.svg` in sync with these paths.
 */
export function Monogram({ className = "h-8 w-8", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const base = tone === "light" ? "#FFFFFF" : "#080808";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="15" cy="16" r="10.5" fill="none" stroke={base} strokeWidth="3" />
      <path d="M19.5 20.5 L35 36" stroke={base} strokeWidth="3" strokeLinecap="square" />
      <path d="M35 21 L20.5 35.5" stroke="#C5A059" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

/** Lumina mark: a 32px square outline rotated 45° with the monogram held upright inside. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-4 ${className}`} aria-label="Qulixlabs home">
      <span className="flex h-8 w-8 rotate-45 items-center justify-center border border-gold/70 transition-colors group-hover:border-gold">
        <Monogram tone={tone} className="h-4 w-4 -rotate-45" />
      </span>
      <span
        className={`font-display text-[0.8rem] font-normal tracking-[0.25em] uppercase ${
          tone === "light" ? "text-white" : "text-navy"
        }`}
      >
        Qulixlabs
      </span>
    </Link>
  );
}
