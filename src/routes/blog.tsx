import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/primitives";
import { BLOG_POSTS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — ORCEA Group Insights on Trade, Logistics & Growth" },
      { name: "description", content: "Long-form insights on export business, trade policy, logistics and digital growth — written by the ORCEA team." },
      { property: "og:title", content: "ORCEA Group Blog" },
      { property: "og:description", content: "Insights on global trade, logistics and business growth." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const CATEGORIES = ["All", "Export News", "Trade Updates", "Business Growth", "Logistics", "Digital Marketing"];

function BlogPage() {
  const [cat, setCat] = useState("All");
  const posts = cat === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === cat);

  return (
    <>
      <PageHero
        eyebrow="ORCEA Insights"
        title={<>Field notes from <span className="gradient-gold-text">global trade.</span></>}
        subtitle="Practical, opinionated writing on export business, trade policy, logistics and digital growth — by the team in the room."
      />

      <section className="section-pad bg-background">
        <div className="container-prose">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  cat === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-secondary",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <article className="card-hover h-full flex flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <div className="aspect-[16/10] rounded-xl bg-gradient-to-br from-primary via-secondary to-gold/60" />
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><Tag className="h-3.5 w-3.5" />{p.category}</span>
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{p.date}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                    Read article <ArrowRight className="h-4 w-4" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
