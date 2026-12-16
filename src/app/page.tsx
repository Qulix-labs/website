import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroMark } from "@/components/brand/hero-mark";
import { SparkOrbitMark } from "@/components/brand/logo";
import { TubeBackground } from "@/components/sections/tube-background";
import {
  CapabilityCard,
  CtaBand,
  EngagementPath,
  FeatureGrid,
  NumberedSteps,
  defaultCta,
} from "@/components/sections/blocks";
import { Arrow, ButtonLink, Container, Section, SectionHeading, StatusBadge, TextLink } from "@/components/ui/primitives";
import { capabilities, contactHref } from "@/content/capabilities";
import { differentiators, lifecycle, technologyAreas } from "@/content/company";
import { productFocusAreas, products, productStatusLabel } from "@/content/products";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ path: "/" });

const audienceStrip = ["Startups", "Small & medium businesses", "Mid-sized companies", "Enterprises", "Public sector & nonprofits"];

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero: three-part single screen (header above, hero core, technical footer) over an interactive canvas */}
      <section className="relative isolate flex min-h-[calc(100dvh-4.5rem)] flex-col overflow-hidden bg-navy">
        <TubeBackground />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#080808_100%)]" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-12">
          <HeroMark className="reveal-up mb-8">
            <SparkOrbitMark size="lg" label="Qulixlabs QX monogram" className="h-[clamp(88px,16vmin,152px)] w-[clamp(88px,16vmin,152px)]" />
          </HeroMark>
          <p className="eyebrow reveal-up text-gold" style={{ "--d": "0.15s" } as CSSProperties}>
            {site.tagline}
          </p>
          <h1 className="reveal-up mt-8 text-display text-white" style={{ "--d": "0.3s" } as CSSProperties}>
            Engineering Intelligence.
            <br />
            <span className="serif-italic font-extralight text-gold-soft">Automating the Future.</span>
          </h1>
          <p
            className="serif-italic reveal-up mt-10 max-w-2xl text-xl leading-relaxed text-white/70 sm:text-2xl"
            style={{ "--d": "0.45s" } as CSSProperties}
          >
            Qulixlabs helps organizations unlock the power of AI through comprehensive AI auditing, intelligent workflow
            automation, custom AI product development, enterprise modernization, and next-generation technology solutions.
          </p>
          <div className="reveal-up mt-12 flex flex-col items-center gap-4 sm:flex-row" style={{ "--d": "0.6s" } as CSSProperties}>
            <ButtonLink href="/services" variant="accent" arrow>
              Explore Our Capabilities
            </ButtonLink>
            <Link href={contactHref()} className="group inline-flex items-center gap-4 px-2 py-2 text-[11px] font-semibold tracking-[0.2em] text-white uppercase hover:text-gold">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-gold/60">
                <Arrow className="h-4 w-4" />
              </span>
              Discuss Your AI Project
            </Link>
          </div>
        </div>

        {/* Technical footer */}
        <div
          className="reveal-up relative flex flex-col gap-6 px-6 pb-8 sm:px-12 md:flex-row md:items-end md:justify-between"
          style={{ "--d": "0.8s" } as CSSProperties}
        >
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.3em] text-gold uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              Sensory engine active
            </p>
            <p className="mt-3 max-w-xs text-[10px] leading-relaxed tracking-[0.2em] text-white/40 uppercase">
              Move your cursor to bend the light. Click to shift the palette.
            </p>
          </div>
          <ul className="flex items-center gap-12 text-[10px] font-semibold tracking-[0.25em] text-white/60 uppercase">
            {[
              { label: "Approach", href: "/approach" },
              { label: "Products", href: "/products" },
              { label: "Insights", href: "/insights" },
            ].map((l) => (
              <li key={l.href} className="flex items-center gap-12 first:before:hidden before:hidden md:before:block md:before:h-px md:before:w-12 md:before:bg-white/15">
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" aria-label="All capabilities" className="text-gold hover:text-white">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="border-y border-white/5 bg-navy">
        <Container className="py-6">
          <p className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] tracking-[0.2em] text-muted-dark uppercase">
            <span className="eyebrow text-gold">Built for</span>
            {audienceStrip.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </p>
        </Container>
      </div>

      {/* 2 — What We Do */}
      <Section tone="light" aria-labelledby="what-we-do">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="what-we-do"
            eyebrow="What we do"
            title="Six capabilities. One AI lifecycle."
            description={`${site.coreMessage.join(" ")} We cover the full journey, from first assessment to production systems that keep improving.`}
          />
          <div className="shrink-0">
            <TextLink href="/services">View all capabilities</TextLink>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.slug} className="reveal">
              <CapabilityCard capability={c} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 3 — Our Approach */}
      <Section tone="mist" aria-labelledby="approach">
        <SectionHeading
          id="approach"
          eyebrow="Our approach"
          title="From AI Potential to Business Impact."
          description="Each engagement follows a clear lifecycle, so decisions rest on evidence and every phase delivers something you can use."
        />
        <div className="mt-14">
          <NumberedSteps steps={lifecycle} />
        </div>
        <div className="mt-8">
          <TextLink href="/approach">How we work</TextLink>
        </div>
      </Section>

      {/* 3b — Entry point: AI Audit */}
      <Section tone="dark" aria-labelledby="start-with-audit">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="start-with-audit"
            tone="dark"
            eyebrow="Where to begin"
            title="Start with an AI Audit."
            description="Most organizations don't yet know which processes are worth automating or which AI investments make sense. An assessment answers that first, and each step after it builds on what you've already proven."
          />
          <div className="shrink-0">
            <ButtonLink href={contactHref("ai-auditing")} variant="accent" arrow>
              Request an AI Assessment
            </ButtonLink>
          </div>
        </div>
        <div className="mt-14">
          <EngagementPath tone="dark" />
        </div>
      </Section>

      {/* 4 — AI Products */}
      <Section tone="light" aria-labelledby="products">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="products"
            eyebrow="AI products"
            title="Innovating Beyond Services."
            description="Alongside client work, Qulixlabs is developing its own AI products. Here's what we're exploring. Nothing below has launched yet."
          />
          <div className="shrink-0">
            <TextLink href="/products">Product initiatives</TextLink>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug} className="reveal">
              <Link href={`/products/${p.slug}`} className="flex h-full flex-col rounded-none border border-line p-6 hover:border-cyan-ink/50">
                <StatusBadge label={productStatusLabel[p.status]} tone={p.status === "available" ? "available" : "neutral"} />
                <h3 className="mt-5 text-lg font-normal">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed">{p.summary}</p>
              </Link>
            </li>
          ))}
          {productFocusAreas.slice(0, 4).map((area) => (
            <li key={area.title} className="reveal flex flex-col rounded-none border border-dashed border-white/15 p-6">
              <StatusBadge label="Exploring" />
              <h3 className="mt-5 text-lg font-normal">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{area.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5 — Technology Expertise */}
      <Section tone="mist" aria-labelledby="technology">
        <SectionHeading
          id="technology"
          eyebrow="Technology expertise"
          title="Built on Modern Intelligence."
          description="We choose technology to fit the problem, working across these areas without tying you to any one vendor."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-none border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {technologyAreas.map((t, i) => (
            <li key={t.title} className="reveal bg-navy p-6 sm:p-7">
              <span className="font-mono text-xs text-cyan-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-base font-normal">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{t.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6 — Why Qulixlabs */}
      <Section tone="light" aria-labelledby="why">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading id="why" eyebrow="Why Qulixlabs" title="Engineering Expertise Meets Intelligent Innovation." />
            </div>
          </div>
          <div className="lg:col-span-8">
            <FeatureGrid items={differentiators} columns={2} />
          </div>
        </div>
      </Section>

      {/* 7 — Final CTA */}
      <CtaBand {...defaultCta} secondary={{ label: "Request an AI Assessment", href: contactHref("ai-auditing") }} />
    </>
  );
}
