import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <section className={cn("relative gradient-hero-bg text-primary-foreground overflow-hidden", className)}>
      <div className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(800px 400px at 90% 10%, rgba(212,175,55,.25), transparent), radial-gradient(700px 400px at 10% 90%, rgba(21,101,192,.25), transparent)",
        }}
      />
      <div className="container-prose pt-32 pb-20 md:pt-40 md:pb-28 relative">
        <div className={cn("flex flex-col gap-5 max-w-3xl", align === "center" && "mx-auto items-center text-center")}>
          {eyebrow && <span className="eyebrow-gold">{eyebrow}</span>}
          <h1 className="text-balance-heading font-display text-4xl md:text-6xl font-bold leading-[1.05]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base md:text-lg leading-relaxed opacity-85 max-w-2xl">{subtitle}</p>
          )}
          {children && <div className="pt-3 flex flex-wrap gap-3 justify-center">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function CTAButton({
  to,
  variant = "primary",
  children,
  external,
}: {
  to: string;
  variant?: "primary" | "gold" | "outline";
  children: ReactNode;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition shadow-card",
    variant === "primary" && "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    variant === "gold" && "bg-gold text-gold-foreground hover:bg-gold/90 shadow-gold",
    variant === "outline" && "border border-white/30 text-primary-foreground hover:bg-white/10 shadow-none",
  );
  if (external) {
    return <a href={to} className={cls}>{children}</a>;
  }
  return <Link to={to} className={cls}>{children}</Link>;
}

export function ContactCTA() {
  return (
    <section className="section-pad bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(900px 400px at 50% 0%, rgba(212,175,55,.35), transparent)" }}
      />
      <div className="container-prose relative text-center max-w-3xl mx-auto flex flex-col items-center gap-6">
        <span className="eyebrow-gold">Let's build together</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-balance-heading">
          Let's Build Global Success Together
        </h2>
        <p className="text-base md:text-lg opacity-80 max-w-2xl">
          Whether you're entering a new market, launching an export brand or scaling a global supply chain — ORCEA delivers the team, the playbook and the network.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <CTAButton to="/contact" variant="gold">Contact Us</CTAButton>
          <CTAButton to="/contact" variant="outline">Schedule Meeting</CTAButton>
        </div>
      </div>
    </section>
  );
}
