import { createFileRoute } from "@tanstack/react-router";
import { Compass, Target, Sparkles, Heart, Award, Eye } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import aboutImg from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ORCEA Group — Our Story, Vision & Leadership" },
      { name: "description", content: "ORCEA Group is a multi-division business ecosystem. Learn about our story, vision, mission and the team building global trade infrastructure." },
      { property: "og:title", content: "About ORCEA Group" },
      { property: "og:description", content: "Our story, vision, mission and leadership team." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Award, t: "Integrity", b: "Honest counsel, honest pricing and audit-ready documentation in every engagement." },
  { icon: Sparkles, t: "Excellence", b: "World-class standards across training, intelligence, consulting and operations." },
  { icon: Eye, t: "Innovation", b: "We invest in technology, data and process to give clients a measurable edge." },
  { icon: Target, t: "Growth", b: "Our mandate is to compound our clients' growth — measured in market share, not slides." },
  { icon: Compass, t: "Transparency", b: "Open dashboards, clear scopes and shared KPIs from week one." },
  { icon: Heart, t: "Partnership", b: "We engage as long-term partners, not vendors. Outcomes over hours." },
];

const LEADERS = [
  { name: "Founder & Group CEO", role: "Strategy & International Markets",
    bio: "Two decades across export operations, market entry consulting and trade education across 30+ countries." },
  { name: "Director, Academy", role: "Curriculum & Mentorship",
    bio: "Built training programs that have certified 1000+ export professionals across India, GCC and Africa." },
  { name: "Director, Logistics", role: "Operations & Compliance",
    bio: "Customs broker by training; runs ORCEA's freight and warehousing operations end-to-end." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ORCEA Group"
        title={<>Built for businesses that want to grow <span className="gradient-gold-text">across borders.</span></>}
        subtitle="A multi-division business ecosystem combining trade, education, consulting, logistics, marketing and exports under a single accountable brand."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <img src={aboutImg} alt="ORCEA leadership" loading="lazy" width={1600} height={1100}
              className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6">
              <span className="eyebrow">Our Story</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight text-balance-heading">
                A decade of international trade — distilled into six specialised divisions.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ORCEA began with a single conviction: small and mid-market businesses deserve the same caliber of
                international expertise that Fortune 500s buy from global consulting firms — without the price tag
                or the disconnected handoffs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, ORCEA is a six-division ecosystem trusted by exporters, importers, founders and institutions
                across 50+ countries. From the first classroom session to the final container loaded onto a ship,
                we operate as one team accountable for the whole journey.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose grid gap-8 md:grid-cols-2">
          {[
            { t: "Vision", b: "To become a globally recognised business ecosystem — the default partner for ambitious cross-border growth." },
            { t: "Mission", b: "Helping businesses and individuals grow internationally with the people, playbooks and infrastructure they need to win." },
          ].map((card) => (
            <Reveal key={card.t}>
              <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-12 shadow-elevated relative overflow-hidden">
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: "radial-gradient(500px 250px at 100% 0%, rgba(212,175,55,.45), transparent)" }} />
                <span className="relative eyebrow-gold">{card.t}</span>
                <p className="relative mt-5 font-display text-2xl md:text-3xl font-semibold leading-snug text-balance-heading">
                  {card.b}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Core Values" title="The principles behind every engagement." /></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.05}>
                <div className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-card h-full">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gold/15 text-gold">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{v.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{v.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Leadership" title="The team building ORCEA Group." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {LEADERS.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.08}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <div className="aspect-square rounded-xl bg-gradient-to-br from-primary to-secondary" />
                  <div>
                    <h3 className="font-display text-lg font-bold">{l.name}</h3>
                    <p className="text-xs uppercase tracking-wider text-secondary mt-1">{l.role}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{l.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
