import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Package, Globe2 } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { PRODUCTS } from "@/lib/site-data";
import productsImg from "@/assets/exports-products.jpg";

export const Route = createFileRoute("/exports")({
  head: () => ({
    meta: [
      { title: "ORCEA Export Import Division — Agricultural & Industrial Products" },
      { name: "description", content: "Direct-from-source exporters of spices, pulses, grains, fresh produce, dehydrated foods and oil seeds to 50+ countries." },
      { property: "og:title", content: "ORCEA Export Import Division" },
      { property: "og:description", content: "Spices, pulses, grains, fresh produce and dehydrated foods exported worldwide." },
      { property: "og:url", content: "/exports" },
      { property: "og:image", content: "/src/assets/exports-products.jpg" },
    ],
    links: [{ rel: "canonical", href: "/exports" }],
  }),
  component: ExportsPage,
});

function ExportsPage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA Export Import Division"
        title={<>Direct-from-source exports, <span className="gradient-gold-text">worldwide.</span></>}
        subtitle="Spices, pulses, grains, fresh produce, dehydrated foods and oil seeds — sourced from FPO clusters, processed to international standards, shipped to 50+ countries."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <img src={productsImg} alt="ORCEA export products" loading="lazy" width={1600} height={1000}
              className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Product Categories</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Eight categories. One quality standard.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Every shipment is graded, packed and certified to the destination market's requirements —
                whether that means EU MRL compliance, USDA documentation or GCC halal certification.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {PRODUCTS.map((p) => (
                  <Link key={p.slug} to="/exports/$slug" params={{ slug: p.slug }}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm font-medium hover:border-secondary transition">
                    <Package className="h-4 w-4 text-gold" /> {p.name}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Product Catalogue" title="Explore our export catalogue." /></Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.04}>
                <Link to="/exports/$slug" params={{ slug: p.slug }}
                  className="card-hover group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-card">
                  <span className="eyebrow">{p.category}</span>
                  <h3 className="font-display text-lg font-bold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">{p.description}</p>
                  <div className="flex items-center gap-2 text-xs text-secondary font-semibold pt-2 border-t border-border">
                    <Globe2 className="h-3.5 w-3.5" /> {p.markets.split("·")[0]}…
                    <ArrowRight className="ml-auto h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
