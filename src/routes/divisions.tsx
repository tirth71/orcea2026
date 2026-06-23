import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { DIVISIONS } from "@/lib/site-data";

export const Route = createFileRoute("/divisions")({
  head: () => ({
    meta: [
      { title: "Business Divisions — ORCEA Group" },
      { name: "description", content: "Six specialised divisions covering trade intelligence, consulting, logistics, education, digital marketing and direct exports." },
      { property: "og:title", content: "Business Divisions — ORCEA Group" },
      { property: "og:description", content: "Six specialised divisions, one accountable partner." },
      { property: "og:url", content: "/divisions" },
    ],
    links: [{ rel: "canonical", href: "/divisions" }],
  }),
  component: DivisionsPage,
});

function DivisionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Divisions"
        title={<>Six divisions, <span className="gradient-gold-text">one global partner.</span></>}
        subtitle="Each ORCEA division is a specialist business that can operate independently — or in concert with the others for end-to-end execution."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-8 md:grid-cols-2">
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.05}>
              <div className="card-hover h-full flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 md:p-10 shadow-card">
                <div className="flex items-start gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-card">
                    <d.icon className="h-7 w-7 text-gold" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{d.short}</h3>
                    <p className="text-sm text-secondary font-medium mt-1">{d.tagline}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{d.description}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground">
                  {d.services.map((s) => (
                    <li key={s} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{s}</li>
                  ))}
                </ul>
                <Link to={d.href} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-secondary link-underline self-start">
                  Visit {d.short} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
