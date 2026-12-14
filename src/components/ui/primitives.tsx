import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

type Tone = "light" | "mist" | "dark";

const toneClasses: Record<Tone, string> = {
  light: "bg-navy",
  mist: "bg-mist",
  dark: "bg-navy-800 text-muted-dark",
};

export function Section({
  tone = "light",
  className = "",
  children,
  ...rest
}: { tone?: Tone; className?: string; children: ReactNode } & Omit<ComponentProps<"section">, "className">) {
  return (
    <section className={`py-20 sm:py-28 ${toneClasses[tone]} ${className}`} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  id,
  as: As = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
}) {
  const dark = tone === "dark";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-5 text-gold">{eyebrow}</p>}
      <As id={id} className="text-headline text-white">
        {title}
      </As>
      {description && (
        <p className={`serif-italic mt-6 text-xl leading-relaxed sm:text-2xl ${dark ? "text-muted-dark" : "text-slate"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "accent" | "ghost-dark";

const buttonClasses: Record<ButtonVariant, string> = {
  primary: "btn-gold",
  secondary: "btn-ghost",
  accent: "btn-gold",
  "ghost-dark": "btn-ghost",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  arrow = false,
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 px-8 ${buttonClasses[variant]} ${className}`}
    >
      {children}
      {arrow && <Arrow className="transition-transform duration-500 group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-4 w-4 ${className}`} aria-hidden="true" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase hover:text-white"
    >
      {children}
      <Arrow className="transition-transform duration-500 group-hover:translate-x-0.5" />
    </Link>
  );
}

const badgeTone = {
  available: "bg-gold/10 text-gold ring-gold/30",
  experimental: "bg-gold-soft/10 text-gold-soft ring-gold-soft/25",
  research: "bg-white/5 text-white/70 ring-white/15",
  neutral: "bg-white/[0.03] text-muted-dark ring-white/10",
} as const;

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: keyof typeof badgeTone }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center self-start px-2.5 py-0.5 font-sans text-[0.6rem] font-semibold tracking-[0.2em] uppercase ring-1 ring-inset ${badgeTone[tone]}`}
    >
      {label}
    </span>
  );
}
