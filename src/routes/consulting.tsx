import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Globe2, FileCheck, TrendingUp, MessageSquare, Compass, Target, Rocket } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: "ORCEA Global Consulting — International Business Strategy" },
      { name: "description", content: "Export setup, market entry strategy and international expansion consulting from a team that has shipped across 50+ countries." },
      { property: "og:title", content: "ORCEA Global Consulting" },
      { property: "og:description", content: "Export setup, market entry and international expansion consulting." },
      { property: "og:url", content: "/consulting" },
    ],
    links: [{ rel: "canonical", href: "/consulting" }],
  }),
  component: ConsultingPage,
});

const SERVICES = [
  { icon: Briefcase, t: "Export Setup", b: "IEC code, AD code, RCMC, GST and category-specific licenses — handled end-to-end." },
  { icon: Globe2, t: "Market Entry Strategy", b: "Country, channel and pricing strategy backed by real shipment data, not assumptions." },
  { icon: TrendingUp, t: "Business Expansion", b: "Scale plan for adding new markets, products or fulfilment models without breaking ops." },
  { icon: FileCheck, t: "Documentation Guidance", b: "Commercial invoices, packing lists, certificates of origin, LCs — done correctly the first time." },
];

const PROCESS = [
  { icon: MessageSquare, t: "Consultation", b: "Discovery session with senior consultants to scope opportunity and constraints." },
  { icon: Compass, t: "Research", b: "Data-led validation of markets, buyers, regulations and competitive landscape." },
  { icon: Target, t: "Strategy", b: "Written go-to-market plan with milestones, KPIs and an owner for each workstream." },
  { icon: Rocket, t: "Implementation", b: "We execute alongside your team — licensing, sourcing, buyer outreach, first shipment." },
];

function ConsultingPage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA Global Consulting"
        title={<>International strategy, <span className="gradient-gold-text">delivered.</span></>}
        subtitle="From a clean export setup to a multi-country expansion plan — senior consultants who have actually shipped, not just advised."
      />

      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Services" title="Where we make the biggest impact." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.05}>
                <div className="card-hover flex gap-5 rounded-2xl border border-border bg-card p-7 shadow-card h-full">
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"
                    style={{ height: 52, width: 52 }}>
                    <s.icon className="h-6 w-6 text-gold" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{s.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Our Process" title="A four-step engagement, every time." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08}>
                <div className="relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <span className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-gold text-gold-foreground font-display text-base font-bold shadow-gold">
                    {i + 1}
                  </span>
                  <p.icon className="h-7 w-7 text-secondary" />
                  <h3 className="font-display text-lg font-bold">{p.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Start an Engagement" title="Book a consulting call." />
          </Reveal>
          <div className="mt-10">
            <EmailForm
              subject="Consulting engagement inquiry"
              cta="Request Consulting Call"
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "company", label: "Company", required: true },
                { name: "email", label: "Work Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "goal", label: "What are you trying to achieve?", type: "textarea", required: true, colSpan: 2 },
              ]}
            />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
