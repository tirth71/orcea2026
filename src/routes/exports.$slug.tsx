import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Package, Boxes, Globe2 } from "lucide-react";
import { ContactCTA } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { PRODUCTS } from "@/lib/site-data";
import productsImg from "@/assets/exports-products.jpg";

export const Route = createFileRoute("/exports/$slug")({
  head: ({ params }) => {
    const p = PRODUCTS.find((x) => x.slug === params.slug);
    const title = p ? `${p.name} — ORCEA Exports` : "Product — ORCEA Exports";
    const desc = p?.description ?? "Premium export products from ORCEA Group.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: `/exports/${params.slug}` },
        { property: "og:type", content: "product" },
        { property: "og:image", content: "/src/assets/exports-products.jpg" },
      ],
      links: [{ rel: "canonical", href: `/exports/${params.slug}` }],
    };
  },
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  notFoundComponent: () => (
    <div className="min-h-[60vh] grid place-items-center text-center px-4">
      <div>
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <Link to="/exports" className="mt-4 inline-flex items-center gap-2 text-secondary font-semibold link-underline">
          <ArrowLeft className="h-4 w-4" /> Back to exports
        </Link>
      </div>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-b from-surface to-background border-b border-border">
        <div className="container-prose pt-12 pb-16 md:pt-16 md:pb-20">
          <Link to="/exports" className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary link-underline">
            <ArrowLeft className="h-4 w-4" /> Back to exports
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-2 items-start">
            <Reveal>
              <img src={productsImg} alt={product.name} loading="lazy" width={1600} height={1000}
                className="rounded-3xl shadow-elevated w-full h-auto object-cover aspect-[4/3]" />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex flex-col gap-5">
                <span className="eyebrow">{product.category}</span>
                <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight">{product.name}</h1>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                <dl className="mt-2 grid gap-3">
                  {[
                    { Icon: Boxes, k: "Packaging", v: product.packaging },
                    { Icon: Globe2, k: "Export Markets", v: product.markets },
                    { Icon: Package, k: "Category", v: product.category },
                  ].map(({ Icon, k, v }) => (
                    <div key={k} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                      <Icon className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{k}</dt>
                        <dd className="mt-0.5 text-sm text-foreground">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <Link to="/contact" className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition self-start">
                  Request a Quote
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose">
          <h2 className="font-display text-2xl md:text-3xl font-bold">Related products</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to="/exports/$slug" params={{ slug: p.slug }}
                className="card-hover flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-card">
                <span className="eyebrow">{p.category}</span>
                <h3 className="font-display text-lg font-bold">{p.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3">{p.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
