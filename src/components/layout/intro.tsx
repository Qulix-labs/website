"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { capabilities, capabilityHref, contactHref } from "@/content/capabilities";
import { lifecycle } from "@/content/company";
import { primaryNav, site } from "@/content/site";

/**
 * Landing intro, shown once per browser session on the home page.
 *
 * A QX mark draws itself in gold on charcoal, then the whole site assembles in orbit around it:
 *   inner ring  - the six capabilities (links)
 *   middle ring - the AI lifecycle, Discover to Optimize (labels, counter-rotating)
 *   outer ring  - every top-level page plus the assessment call to action (links)
 * Visitors can click any chip to jump straight to that page, or enter the site.
 *
 * State lives on <html data-intro="playing|leaving|done">. A tiny inline script sets "playing" before first paint
 * (home page, first visit only) so the overlay never flashes, and CSS in globals.css handles every animation.
 * Without JS, or for returning visitors, the overlay stays hidden and the site is shown as normal.
 */

const STORAGE_KEY = "qx-intro-seen";

const bootScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("${STORAGE_KEY}")){document.documentElement.dataset.intro="playing"}}catch(e){}`;

type Chip = { label: string; short?: string; href?: string; tag?: string; accent?: boolean };

const inner: Chip[] = capabilities.map((c) => ({ label: c.shortTitle, tag: c.number, href: capabilityHref(c.slug) }));
const middle: Chip[] = lifecycle.map((s, i) => ({ label: s.title, tag: String(i + 1).padStart(2, "0") }));
const outer: Chip[] = [
  { label: "Services", href: "/services" },
  ...primaryNav.map((n) => ({ label: n.label, href: n.href })),
  { label: "Contact", href: "/contact" },
  { label: "Request an AI Assessment", short: "AI Assessment", href: contactHref("ai-auditing"), accent: true },
];

export function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "playing") return;
    html.dataset.intro = "leaving";
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    window.setTimeout(() => {
      html.dataset.intro = "done";
    }, 1100);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "playing") return;

    // Modal behaviour: lock scroll, make the rest of the page inert, trap Escape/Enter.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = rootRef.current;
    const inerted: Element[] = [];
    for (const el of Array.from(document.body.children)) {
      if (el !== root && !el.hasAttribute("inert") && el.tagName !== "SCRIPT") {
        el.setAttribute("inert", "");
        inerted.push(el);
      }
    }
    skipRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);

    // Restore the page once the intro is over (leaving/done), including if it ends by navigation.
    const mo = new MutationObserver(() => {
      if (html.dataset.intro === "playing") return;
      document.body.style.overflow = prevOverflow;
      inerted.forEach((el) => el.removeAttribute("inert"));
      if (html.dataset.intro === "done") mo.disconnect();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });

    return () => {
      document.removeEventListener("keydown", onKey);
      mo.disconnect();
      document.body.style.overflow = prevOverflow;
      inerted.forEach((el) => el.removeAttribute("inert"));
    };
  }, [dismiss]);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      <div
        ref={rootRef}
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to Qulixlabs"
        className="qx-intro fixed inset-0 z-[100] overflow-hidden bg-navy"
      >
        <div aria-hidden="true" className="qx-glow absolute inset-0" />

        <button
          ref={skipRef}
          type="button"
          onClick={dismiss}
          className="qx-fade absolute top-6 right-6 z-20 border-b border-white/30 pb-1 text-[10px] font-semibold tracking-[0.25em] text-white/70 uppercase hover:border-gold hover:text-gold sm:top-8 sm:right-12"
          style={{ "--d": "0.4s" } as React.CSSProperties}
        >
          Skip intro
        </button>

        <div className="absolute inset-0 flex items-center justify-center pb-32 sm:pb-36">
          <div className="qx-stage relative" style={{ "--s": "min(96vw, calc(100dvh - 17rem), 800px)" } as React.CSSProperties}>
            <Ring name="inner" chips={inner} delay={2.1} dur={90} reverse={false} />
            <Ring name="middle" chips={middle} delay={2.6} dur={120} reverse />
            <Ring name="outer" chips={outer} delay={3.1} dur={160} reverse={false} />

            <Mark />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-6 px-6 pb-8 text-center sm:pb-10">
          <div className="qx-fade" style={{ "--d": "4s" } as React.CSSProperties}>
            <p className="text-[10px] font-semibold tracking-[0.4em] text-gold uppercase">Qulixlabs</p>
            <p className="serif-italic mt-2 text-xl text-white/70 sm:text-2xl">{site.tagline}</p>
          </div>
          <button
            ref={enterRef}
            type="button"
            onClick={dismiss}
            className="qx-fade btn-gold pointer-events-auto inline-flex min-h-12 items-center justify-center px-10"
            style={{ "--d": "4.6s" } as React.CSSProperties}
          >
            Enter the site
          </button>
        </div>
      </div>
    </>
  );
}

/** The QX mark: frame, Q ring, Q tail and the crossing stroke draw in sequence, then glow. */
function Mark() {
  return (
    <div className="qx-mark absolute top-1/2 left-1/2 flex h-[calc(var(--s)*0.2)] w-[calc(var(--s)*0.2)] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" role="img" aria-label="Qulixlabs QX mark">
        <rect
          x="14"
          y="14"
          width="72"
          height="72"
          transform="rotate(45 50 50)"
          fill="none"
          stroke="#c5a059"
          strokeOpacity="0.8"
          strokeWidth="1"
          pathLength={1}
          className="qx-draw"
          style={{ "--d": "0s", "--t": "1.6s" } as React.CSSProperties}
        />
        <defs>
          <linearGradient id="qx-intro-gold" gradientUnits="userSpaceOnUse" x1="14" y1="16" x2="106" y2="108">
            <stop offset="0" stopColor="#E3C887" />
            <stop offset="0.55" stopColor="#C9A55C" />
            <stop offset="1" stopColor="#A98A45" />
          </linearGradient>
        </defs>
        {/* Spark Orbit geometry (see components/brand/logo.tsx), fitted inside the diamond frame. */}
        <g transform="translate(12.2 10.9) scale(0.63)" fill="none" stroke="url(#qx-intro-gold)" strokeWidth="6" strokeLinecap="round">
          <circle cx="44" cy="46" r="30" pathLength={1} className="qx-draw" style={{ "--d": "0.5s", "--t": "1.3s" } as React.CSSProperties} />
          <path d="M61 63L99 101" pathLength={1} className="qx-draw" style={{ "--d": "1.2s", "--t": "0.7s" } as React.CSSProperties} />
          <path d="M99 63L61 101" pathLength={1} className="qx-draw" style={{ "--d": "1.5s", "--t": "0.7s" } as React.CSSProperties} />
        </g>
      </svg>
    </div>
  );
}

function Ring({
  name,
  chips,
  delay,
  dur,
  reverse,
}: {
  name: "inner" | "middle" | "outer";
  chips: Chip[];
  delay: number;
  dur: number;
  reverse: boolean;
}) {
  const style = {
    "--delay": `${delay}s`,
    "--dur": `${dur}s`,
    "--dir": reverse ? "reverse" : "normal",
    "--rdir": reverse ? "normal" : "reverse",
  } as React.CSSProperties;
  return (
    <div className="qx-ringwrap" data-ring={name} style={style}>
      <div className="qx-ring qx-spin" aria-hidden={chips.every((c) => !c.href) ? "true" : undefined}>
        {chips.map((chip, i) => (
          <div
            key={chip.label}
            className="qx-slot"
            style={{ "--a": `${(360 / chips.length) * i}deg`, "--i": i } as React.CSSProperties}
          >
            <div className="qx-up">
              <div className="qx-counter qx-spin">
                <ChipView chip={chip} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChipView({ chip }: { chip: Chip }) {
  const cls = `qx-chip ${chip.accent ? "qx-chip-accent" : ""}`;
  const body = (
    <>
      {chip.tag && <span className="qx-chip-tag">{chip.tag}</span>}
      {chip.short ? (
        <>
          <span className="hidden sm:inline">{chip.label}</span>
          <span className="sm:hidden">{chip.short}</span>
        </>
      ) : (
        chip.label
      )}
    </>
  );
  return chip.href ? (
    <Link href={chip.href} className={cls} onClick={() => dismissOnNavigate()}>
      {body}
    </Link>
  ) : (
    <span className={cls}>{body}</span>
  );
}

/** Following a chip leaves the intro for good this session. */
function dismissOnNavigate() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {}
  document.documentElement.dataset.intro = "done";
}
