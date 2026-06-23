import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";
import { SITE } from "@/lib/site-meta";
import { FAQS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ORCEA Group — Let's Build Global Success Together" },
      { name: "description", content: "Talk to ORCEA Group about trade, training, consulting, logistics, marketing or exports. We respond within one business day." },
      { property: "og:title", content: "Contact ORCEA Group" },
      { property: "og:description", content: "Talk to ORCEA Group — we respond within one business day." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: ContactPage,
});

const CHANNELS = [
  { icon: Phone, t: "Phone", v: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: Mail, t: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MessageCircle, t: "WhatsApp", v: "Chat with us", href: `https://wa.me/${SITE.whatsapp}` },
  { icon: MapPin, t: "Office", v: SITE.address },
];

function ContactPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's build <span className="gradient-gold-text">global success</span> together.</>}
        subtitle="Tell us what you're working on — exports, training, consulting, logistics or marketing. We respond within one business day."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-5 items-start">
          <Reveal className="lg:col-span-2">
            <div className="flex flex-col gap-6">
              <h2 className="font-display text-2xl md:text-3xl font-bold">Reach the right team.</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pick the channel that suits you — or send a message and we'll route it to the right division.
              </p>
              <div className="flex flex-col gap-3 mt-2">
                {CHANNELS.map((c) => {
                  const inner = (
                    <div className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card hover:border-secondary transition">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                        <c.icon className="h-5 w-5 text-gold" />
                      </span>
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.t}</div>
                        <div className="mt-1 text-sm font-medium text-foreground">{c.v}</div>
                      </div>
                    </div>
                  );
                  return c.href ? <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener">{inner}</a> : <div key={c.t}>{inner}</div>;
                })}
              </div>
              <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-gold" /> Mon–Sat · 09:30 – 19:00 IST
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <EmailForm
              subject="Contact form — ORCEA website"
              cta="Send Message"
              fields={[
                { name: "name", label: "Full Name", required: true, colSpan: 1 },
                { name: "company", label: "Company", colSpan: 1 },
                { name: "email", label: "Email", type: "email", required: true, colSpan: 1 },
                { name: "phone", label: "Phone", type: "tel", colSpan: 1 },
                { name: "message", label: "How can we help?", type: "textarea", required: true, colSpan: 2 },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-prose pb-16 pt-4">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-border shadow-elevated aspect-[16/7]">
              <iframe
                title="ORCEA Group office location"
                src="https://www.google.com/maps?q=Bandra+Kurla+Complex,+Mumbai&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose max-w-3xl">
          <Reveal><SectionHeading eyebrow="FAQ" title="Frequently asked questions." /></Reveal>
          <div className="mt-12 flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left rounded-2xl border border-border bg-card p-6 shadow-card transition"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-foreground">{f.q}</h3>
                    <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary/10 text-secondary text-lg transition", open === i && "rotate-45")}>+</span>
                  </div>
                  <div className={cn("grid transition-all duration-300", open === i ? "grid-rows-[1fr] mt-3 opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="overflow-hidden">
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
