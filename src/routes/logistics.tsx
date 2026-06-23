import { createFileRoute } from "@tanstack/react-router";
import { Ship, Plane, FileCheck, Warehouse, Boxes, Globe2 } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";
import portImg from "@/assets/logistics-port.jpg";

export const Route = createFileRoute("/logistics")({
  head: () => ({
    meta: [
      { title: "ORCEA Logistics Solutions — Global Freight & Supply Chain" },
      { name: "description", content: "Sea freight, air freight, customs clearance, warehousing and cargo management for international shippers." },
      { property: "og:title", content: "ORCEA Logistics Solutions" },
      { property: "og:description", content: "Sea, air, customs and warehousing handled by one accountable team." },
      { property: "og:url", content: "/logistics" },
      { property: "og:image", content: "/src/assets/logistics-port.jpg" },
    ],
    links: [{ rel: "canonical", href: "/logistics" }],
  }),
  component: LogisticsPage,
});

const SERVICES = [
  { icon: Ship, t: "Sea Freight", b: "FCL & LCL across all major trade lanes, with rate transparency and lane-level lead times." },
  { icon: Plane, t: "Air Freight", b: "Time-critical and perishable air cargo with priority handling and door-to-door visibility." },
  { icon: FileCheck, t: "Customs Clearance", b: "In-house customs brokers handling export and import filings, classification and compliance." },
  { icon: Warehouse, t: "Warehousing", b: "Origin warehousing, consolidation and reefer storage at strategic gateway ports." },
  { icon: Boxes, t: "Cargo Management", b: "Packing optimisation, palletisation, fumigation, certificates and pre-shipment QC." },
  { icon: Globe2, t: "International Shipping", b: "End-to-end multi-modal shipping with a single accountable team — no broker chains." },
];

const TIMELINE = [
  { t: "Quote", b: "Lane-priced quote with itemised charges within 24 hours." },
  { t: "Booking", b: "Sailing/flight booked with carrier; shipper instructions issued." },
  { t: "Pickup & Pack", b: "Cargo collected, packed and palletised at origin." },
  { t: "Customs Export", b: "Export filing, inspection, EGM and certificates issued." },
  { t: "Transit", b: "Real-time milestone tracking through to destination port." },
  { t: "Customs Import", b: "Destination clearance with our agent network in-country." },
  { t: "Last-Mile", b: "Door delivery, POD, and reconciliation of all charges." },
];

function LogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA Logistics Solutions"
        title={<>Freight that <span className="gradient-gold-text">lands.</span></>}
        subtitle="Sea, air, customs and warehousing — orchestrated by one accountable team with full-cycle visibility and honest lead times."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <img src={portImg} alt="ORCEA logistics — port operations" loading="lazy" width={1600} height={1000}
              className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Services</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Six services. One operations team.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Most freight problems come from broker chains and information loss. ORCEA Logistics consolidates
                every leg under one ops manager so you get a single line of accountability — and predictable lead times.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="container-prose mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05}>
              <div className="card-hover flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-card h-full">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.b}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Shipping Process" title="From quote to delivery — every milestone owned." /></Reveal>
          <div className="mt-14 relative max-w-3xl mx-auto">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-px" />
            {TIMELINE.map((step, i) => (
              <Reveal key={step.t} delay={i * 0.05}>
                <div className={`relative flex gap-5 md:grid md:grid-cols-2 md:gap-12 mb-8 last:mb-0 ${i % 2 === 1 ? "md:[&>div:nth-child(2)]:order-1" : ""}`}>
                  <div className="absolute left-5 -translate-x-1/2 md:left-1/2 grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-display font-bold shadow-card z-10">
                    {i + 1}
                  </div>
                  <div className="hidden md:block" />
                  <div className="ml-14 md:ml-0 rounded-2xl border border-border bg-card p-6 shadow-card">
                    <h3 className="font-display text-lg font-bold">{step.t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose max-w-3xl">
          <Reveal>
            <SectionHeading eyebrow="Get a Quote" title="Request a freight quote." />
          </Reveal>
          <div className="mt-10">
            <EmailForm
              subject="Logistics quote request"
              cta="Request Quote"
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "company", label: "Company" },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "origin", label: "Origin (Port / City)", required: true },
                { name: "destination", label: "Destination (Port / City)", required: true },
                { name: "cargo", label: "Cargo type, weight & volume", type: "textarea", required: true, colSpan: 2 },
              ]}
            />
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
