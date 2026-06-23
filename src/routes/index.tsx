import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Quote, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-trade.jpg";
import aboutImg from "@/assets/about-team.jpg";
import { DIVISIONS, WHY_CHOOSE, STATS, COUNTRIES, TESTIMONIALS } from "@/lib/site-data";
import { Reveal, Counter, SectionHeading } from "@/components/site/primitives";
import { ContactCTA } from "@/components/site/page-hero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORCEA Group — One Group. Multiple Business Solutions." },
      { name: "description", content: "ORCEA Group delivers world-class services across international trade, business consulting, logistics, professional education, digital marketing and global exports." },
      { property: "og:title", content: "ORCEA Group — One Group. Multiple Business Solutions." },
      { property: "og:description", content: "World-class services across international trade, consulting, logistics, education, marketing and exports." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-primary text-primary-foreground -mt-18 pt-18">
        <img
          src={heroImg}
          alt="ORCEA Group global trade — container ship at sunset"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
        <div className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(900px 500px at 80% 30%, rgba(212,175,55,.25), transparent)" }}
        />
        <div className="container-prose relative z-10 py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl flex flex-col gap-6"
          >
            <span className="eyebrow-gold">
              <Sparkles className="h-3.5 w-3.5" /> ORCEA Group · Est. 2014
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.02] text-balance-heading">
              One Group.<br />
              <span className="gradient-gold-text">Multiple Business Solutions.</span>
            </h1>
            <p className="text-base md:text-xl leading-relaxed opacity-85 max-w-2xl">
              ORCEA Group delivers world-class services across international trade,
              business consulting, logistics, professional education, digital marketing
              and global exports.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/divisions"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground shadow-gold hover:bg-gold/90 transition"
              >
                Explore Businesses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-white/10 transition"
              >
                Book Consultation
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm opacity-80">
              {["50+ Countries", "1000+ Students", "500+ Projects", "10+ Years"].map((s) => (
                <span key={s} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold" /> {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <img
              src={aboutImg}
              alt="ORCEA leadership team"
              loading="lazy"
              width={1600}
              height={1100}
              className="rounded-3xl shadow-elevated w-full h-auto object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">About ORCEA Group</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight text-balance-heading">
                A single ecosystem for global business — built across six specialised divisions.
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Trade, intelligence, consulting, logistics, marketing and education — orchestrated by one
                accountable team. ORCEA gives founders and enterprises an unfair advantage when entering or
                scaling international markets.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {["Global Trade", "Business Education", "Consulting", "Logistics", "Marketing", "Exports"].map((t) => (
                  <div key={t} className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm font-medium text-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {t}
                  </div>
                ))}
              </div>
              <Link to="/about" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary link-underline self-start">
                Read the ORCEA story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal>
            <SectionHeading
              eyebrow="Business Divisions"
              title="Six divisions. One global partner."
              subtitle="Every ORCEA division operates as a specialist business in its own right — and integrates seamlessly with the others when you need end-to-end execution."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.06}>
                <Link
                  to={d.href}
                  className="card-hover group flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-7 shadow-card"
                >
                  <span className="grid h-13 w-13 place-items-center rounded-xl bg-primary text-primary-foreground"
                    style={{ height: 52, width: 52 }}>
                    <d.icon className="h-6 w-6 text-gold" />
                  </span>
                  <div className="flex flex-col gap-2 flex-1">
                    <h3 className="font-display text-xl font-bold text-foreground">{d.short}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{d.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary group-hover:gap-2.5 transition-all">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal>
            <SectionHeading
              eyebrow="Why ORCEA"
              title="Why leading exporters and enterprises choose ORCEA."
              subtitle="The combination of global expertise, sector depth and accountable execution that mid-market businesses rarely get from a single partner."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-primary text-primary-foreground py-20 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(700px 350px at 20% 50%, rgba(212,175,55,.25), transparent)" }} />
        <div className="container-prose relative grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 text-center">
          {STATS.map((s) => (
            <Reveal key={s.label}>
              <div className="flex flex-col gap-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-gold">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-xs md:text-sm uppercase tracking-wider opacity-75">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal>
            <SectionHeading
              eyebrow="Success Stories"
              title="Trusted by exporters, importers and founders worldwide."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <Quote className="h-7 w-7 text-gold" />
                  <blockquote className="text-base text-foreground leading-relaxed flex-1">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="border-t border-border pt-4">
                    <div className="font-display text-base font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal>
            <SectionHeading
              eyebrow="Global Presence"
              title="Operating across continents, serving 50+ countries."
              subtitle="ORCEA's network of consultants, buyers, agents and logistics partners spans the world's most active trade corridors."
            />
          </Reveal>
          <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {COUNTRIES.map((c) => (
              <span key={c} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-card">
                <span className="h-2 w-2 rounded-full bg-gold" /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
