import { createFileRoute } from "@tanstack/react-router";
import { Code2, Search, MousePointerClick, Megaphone, Palette, BarChart3 } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";

export const Route = createFileRoute("/digital-marketing")({
  head: () => ({
    meta: [
      { title: "ORCEA Digital Marketing — Growth Agency for Export Brands" },
      { name: "description", content: "Websites, SEO, Google Ads, Meta Ads and lead generation engineered for export, B2B and industrial brands." },
      { property: "og:title", content: "ORCEA Digital Marketing" },
      { property: "og:description", content: "Growth marketing for export, B2B and industrial brands." },
      { property: "og:url", content: "/digital-marketing" },
    ],
    links: [{ rel: "canonical", href: "/digital-marketing" }],
  }),
  component: DigitalPage,
});

const SERVICES = [
  { icon: Code2, t: "Website Development", b: "Conversion-focused websites built for international buyers and procurement audiences." },
  { icon: Search, t: "SEO", b: "Technical, on-page and content SEO targeting high-intent commercial queries." },
  { icon: MousePointerClick, t: "Google Ads", b: "Search and Performance Max campaigns engineered around qualified-lead economics." },
  { icon: Megaphone, t: "Meta Ads", b: "Brand and demand campaigns across Facebook and Instagram for B2C and lead-gen funnels." },
  { icon: Palette, t: "Branding", b: "Identity, messaging and design systems that travel well across markets and languages." },
  { icon: BarChart3, t: "Lead Generation", b: "End-to-end lead engines with CRM, attribution and weekly performance reviews." },
];

const CASES = [
  { c: "Spice Exporter", r: "5.2×", m: "qualified leads in 90 days via Google Ads + SEO" },
  { c: "Logistics SaaS", r: "63%", m: "reduction in CAC after performance-led rebuild" },
  { c: "Agriculture Brand", r: "12M+", m: "impressions across LATAM via Meta brand campaign" },
];

function DigitalPage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA Digital Marketing"
        title={<>Growth marketing for <span className="gradient-gold-text">global brands.</span></>}
        subtitle="Websites, performance media and SEO designed to put your export brand in front of qualified international buyers — and measured on pipeline, not impressions."
      />

      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Services" title="Full-funnel growth, built for export economics." /></Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.05}>
                <div className="card-hover flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/15 text-gold">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-bold">{s.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Case Studies" title="A few of the numbers we've delivered." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {CASES.map((cs, i) => (
              <Reveal key={cs.c} delay={i * 0.08}>
                <div className="rounded-3xl bg-primary text-primary-foreground p-8 shadow-elevated h-full flex flex-col gap-4">
                  <span className="eyebrow-gold">{cs.c}</span>
                  <span className="font-display text-5xl font-bold gradient-gold-text">{cs.r}</span>
                  <p className="text-sm opacity-85">{cs.m}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose max-w-3xl">
          <Reveal><SectionHeading eyebrow="Start a Project" title="Tell us about your growth goals." /></Reveal>
          <div className="mt-10">
            <EmailForm
              subject="Digital marketing project inquiry"
              cta="Request Proposal"
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "company", label: "Company" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "service", label: "Services Interested In", placeholder: "Website, SEO, Google Ads..." },
                { name: "message", label: "Project brief", type: "textarea", required: true, colSpan: 2 },
              ]}
            />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
