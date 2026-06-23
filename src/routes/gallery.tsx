import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import hero from "@/assets/hero-trade.jpg";
import academy from "@/assets/academy-class.jpg";
import port from "@/assets/logistics-port.jpg";
import products from "@/assets/exports-products.jpg";
import team from "@/assets/about-team.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Inside ORCEA Group" },
      { name: "description", content: "A look inside ORCEA — training sessions, export products, logistics operations, business events and corporate meetings." },
      { property: "og:title", content: "Gallery — ORCEA Group" },
      { property: "og:description", content: "A look inside ORCEA Group operations." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const ITEMS = [
  { src: hero, caption: "Global Trade Operations", category: "Trade", span: "lg:col-span-2 lg:row-span-2" },
  { src: academy, caption: "Academy Training Session", category: "Education", span: "" },
  { src: products, caption: "Export Product Sourcing", category: "Exports", span: "" },
  { src: port, caption: "Port & Logistics Operations", category: "Logistics", span: "lg:col-span-2" },
  { src: team, caption: "Corporate Strategy Meeting", category: "Leadership", span: "" },
  { src: academy, caption: "Corporate Workshops", category: "Education", span: "" },
  { src: products, caption: "Quality Control & Packaging", category: "Exports", span: "" },
  { src: port, caption: "International Shipping", category: "Logistics", span: "" },
];

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={<>A look <span className="gradient-gold-text">inside ORCEA.</span></>}
        subtitle="Training sessions, export operations, logistics, business events — moments from the work that makes ORCEA, ORCEA."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-4 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px]">
          {ITEMS.map((it, i) => (
            <Reveal key={i} delay={i * 0.04} className={it.span}>
              <figure className="group relative h-full overflow-hidden rounded-2xl shadow-card">
                <img src={it.src} alt={it.caption} loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent opacity-80" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{it.category}</span>
                  <p className="mt-1 font-display text-lg font-bold">{it.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
