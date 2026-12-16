import Link from "next/link";
import { useId } from "react";

/**
 * Spark Orbit — the Qulixlabs mark.
 * A gold Q ring with a smaller X, whose two right-hand ends carry four-point glints. A teal spark with a comet
 * trail orbits the Q: teal (--color-signal) is the one cool accent and only means "the AI is live".
 *
 * Every instance orbits. When an ancestor has the `first-run` class (see HeroMark), the spark instead laps the
 * ring once, touches the X where the Q's tail crosses it, and a pulse runs down the X so both right-hand ends
 * glow a single time, then it settles into the normal orbit. All motion is CSS in globals.css (`.spark-orbit`)
 * and stops under prefers-reduced-motion.
 *
 * Source: the #qx symbol and .hero-spark markup in landing-prototype/index.html.
 * Keep `public/icon.svg` and `src/app/icon.svg` in sync with these paths.
 */
export function SparkOrbitMark({
  className = "h-8 w-8",
  size = "sm",
  label,
}: {
  className?: string;
  /** "sm" thickens the strokes so the mark holds up at header/favicon sizes. */
  size?: "sm" | "lg";
  /** Accessible name. Without one the mark is decorative. */
  label?: string;
}) {
  // Gradient ids must be unique per instance: a hidden duplicate (e.g. in a closed menu) breaks url(#id) in Chrome.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gold = `qxg-${uid}`;
  const trail = `qxt-${uid}`;
  const sw = size === "sm" ? 6 : 3.2;

  return (
    <svg
      viewBox="4 6 112 112"
      className={`spark-orbit overflow-visible ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      focusable="false"
    >
      <defs>
        <linearGradient id={gold} gradientUnits="userSpaceOnUse" x1="14" y1="16" x2="106" y2="108">
          <stop offset="0" stopColor="#E3C887" />
          <stop offset="0.55" stopColor="#C9A55C" />
          <stop offset="1" stopColor="#A98A45" />
        </linearGradient>
        <linearGradient id={trail} gradientUnits="userSpaceOnUse" x1="38" y1="16" x2="74" y2="46">
          <stop offset="0" style={{ stopColor: "var(--color-signal)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--color-signal-soft)" }} />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <circle cx="44" cy="46" r="30" stroke={`url(#${gold})`} strokeWidth={sw} />
        <path d="M99 63L61 101M61 63L99 101" stroke={`url(#${gold})`} strokeWidth={sw} />
        {/* First-run pulses: down the Q's tail from where the spark touches it, then up to the other end. */}
        <path className="so-pulse so-pa" pathLength={1} d="M65.2 67.2L99 101" />
        <path className="so-pulse so-pb" pathLength={1} d="M80 82L99 63" />
      </g>
      <g fill={`url(#${gold})`}>
        <path className="so-end" d="M99 56Q99.84 62.16 106 63Q99.84 63.84 99 70Q98.16 63.84 92 63Q98.16 62.16 99 56Z" />
        <path className="so-end" d="M99 94Q99.84 100.16 106 101Q99.84 101.84 99 108Q98.16 101.84 92 101Q98.16 100.16 99 94Z" />
      </g>
      <g className="so-spark">
        <path d="M38.8 16.5A30 30 0 0 1 74 46" fill="none" stroke={`url(#${trail})`} strokeWidth="4.5" strokeLinecap="round" />
        <path className="so-star" d="M74 36Q75.2 44.8 84 46Q75.2 47.2 74 56Q72.8 47.2 64 46Q72.8 44.8 74 36Z" />
      </g>
    </svg>
  );
}

/** Small mark for menus and other compact spots. */
export function Monogram({ className = "h-8 w-8" }: { className?: string }) {
  return <SparkOrbitMark className={className} size="sm" />;
}

/** Wordmark: the Spark Orbit mark beside the name. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="Qulixlabs home">
      <SparkOrbitMark className="h-9 w-9 transition-transform duration-500 group-hover:scale-105" size="sm" />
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
