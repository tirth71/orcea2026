import { createFileRoute } from "@tanstack/react-router";
import { Database, Search, Users, TrendingUp, FileBarChart, Building2 } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";

export const Route = createFileRoute("/trade-intelligence")({
  head: () => ({
    meta: [
      { title: "ORCEA Trade Intelligence — Export Import Data & Research" },
      { name: "description", content: "Verified export-import data, buyer databases, competitor analysis and trade reports across 80+ countries." },
      { property: "og:title", content: "ORCEA Trade Intelligence" },
      { property: "og:description", content: "Verified trade data, buyer discovery and market research." },
      { property: "og:url", content: "/trade-intelligence" },
    ],
    links: [{ rel: "canonical", href: "/trade-intelligence" }],
  }),
  component: TradePage,
});

const SERVICES = [
  { icon: Database, t: "Export Import Data", b: "Shipment-level customs data with HS code, buyer, supplier, port and value." },
  { icon: Search, t: "Buyer Search", b: "Verified buyer databases for your product category and target markets." },
  { icon: Users, t: "Competitor Analysis", b: "Who's shipping what, where, at what price — broken down by quarter." },
  { icon: FileBarChart, t: "Market Research", b: "Tariff, regulation and demand reports compiled for your specific opportunity." },
];

const INDUSTRIES = ["Agriculture", "Textile", "Chemicals", "Food Products", "Engineering", "Pharma"];

function TradePage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA Trade Intelligence"
        title={<>The trade data <span className="gradient-gold-text">exporters move on.</span></>}
        subtitle="Verified shipment data, buyer discovery, competitor analysis and custom market research across 80+ countries — delivered as dashboards, exports, or briefings."
      />

      <section className="section-pad bg-background">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Services" title="Intelligence built for export decisions." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06}>
                <div className="card-hover flex gap-5 rounded-2xl border border-border bg-card p-7 shadow-card h-full">
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary"
                    style={{ height: 52, width: 52 }}>
                    <s.icon className="h-6 w-6" />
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
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Industries Covered</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Deep verticals, not generic dashboards.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our analysts know each category — the HS codes, the major buyers, the seasonality and the
                regulatory friction — so the data you get is already filtered for the deal you're actually working on.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {INDUSTRIES.map((i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5 text-sm font-medium">
                    <Building2 className="h-3.5 w-3.5 text-gold" /> {i}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-7 shadow-elevated">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Sample · Spice Exports (HS 0904)</span>
                <span className="text-secondary">Last 12 months</span>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { c: "United States", v: 92 },
                  { c: "UAE", v: 78 },
                  { c: "United Kingdom", v: 64 },
                  { c: "Germany", v: 49 },
                  { c: "Saudi Arabia", v: 41 },
                ].map((r) => (
                  <div key={r.c}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">{r.c}</span>
                      <span className="text-muted-foreground">{r.v}%</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-secondary to-gold" style={{ width: `${r.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-gold" /> Sample visualisation · actual reports are HS-coded and shipment-level.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Request a Report" title="Tell us your product and target markets." />
          </Reveal>
          <div className="mt-10">
            <EmailForm
              subject="Trade Intelligence report request"
              cta="Request Sample Report"
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "company", label: "Company" },
                { name: "email", label: "Work Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "product", label: "Product / HS Code", required: true, colSpan: 2 },
                { name: "markets", label: "Target Markets", placeholder: "e.g. USA, UK, UAE", colSpan: 2 },
                { name: "message", label: "Scope notes", type: "textarea", colSpan: 2 },
              ]}
            />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
