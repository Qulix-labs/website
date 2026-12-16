"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Wraps the hero's Spark Orbit mark and adds `first-run` once, on the visit where the landing intro plays.
 *
 * The intro's boot script sets <html data-intro="playing"> before first paint (see components/layout/intro.tsx).
 * We wait until the intro starts leaving, so the first lap happens in view rather than behind the overlay.
 * Returning visitors never see "playing", so their mark just orbits.
 */
export function HeroMark({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [firstRun, setFirstRun] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "playing") return;
    const mo = new MutationObserver(() => {
      if (html.dataset.intro === "playing") return;
      setFirstRun(true);
      mo.disconnect();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    return () => mo.disconnect();
  }, []);

  return <div className={`${className} ${firstRun ? "first-run" : ""}`}>{children}</div>;
}
