import { createFileRoute } from "@tanstack/react-router";
import { Calendar, GraduationCap, PlayCircle, FileText, Award, Infinity, Users } from "lucide-react";
import { PageHero, ContactCTA } from "@/components/site/page-hero";
import { Reveal, SectionHeading } from "@/components/site/primitives";
import { EmailForm } from "@/components/site/email-form";
import { COURSES } from "@/lib/site-data";
import academyImg from "@/assets/academy-class.jpg";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "ORCEA International Academy — Import Export Training" },
      { name: "description", content: "Live & recorded import export courses, mentorship and certification — from beginner to executive-level global trade strategy." },
      { property: "og:title", content: "ORCEA International Academy" },
      { property: "og:description", content: "Live & recorded import export courses, mentorship and certification." },
      { property: "og:url", content: "/academy" },
      { property: "og:image", content: "/src/assets/academy-class.jpg" },
    ],
    links: [{ rel: "canonical", href: "/academy" }],
  }),
  component: AcademyPage,
});

const FEATURES = [
  { icon: PlayCircle, t: "Live Classes" },
  { icon: FileText, t: "Recorded Sessions" },
  { icon: GraduationCap, t: "Study Materials" },
  { icon: Award, t: "Certificate" },
  { icon: Infinity, t: "Lifetime Access" },
  { icon: Users, t: "Mentorship" },
];

function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="ORCEA International Academy"
        title={<>Become a <span className="gradient-gold-text">successful</span> Import Export professional.</>}
        subtitle="Industry-led training programs that take you from fundamentals to first shipment — and beyond, into building a real export business."
      />

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <img src={academyImg} alt="ORCEA training session" loading="lazy" width={1600} height={1000}
              className="rounded-3xl shadow-elevated w-full h-auto object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Why ORCEA Academy</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Built by exporters, taught by practitioners.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Every course module is taken from real ORCEA case work — actual buyers, actual documentation,
                actual shipments. You don't learn theory; you learn what works on Monday morning.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {FEATURES.map((f) => (
                  <div key={f.t} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium">
                    <f.icon className="h-4 w-4 text-secondary" /> {f.t}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-prose">
          <Reveal><SectionHeading eyebrow="Programs" title="Pick the program that matches your stage." /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="card-hover flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-card">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary">{c.level}</span>
                  <h3 className="font-display text-xl font-bold leading-tight">{c.name}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p className="flex justify-between"><span>Duration</span><span className="text-foreground font-medium">{c.duration}</span></p>
                    <p className="flex justify-between"><span>Format</span><span className="text-foreground font-medium">{c.price}</span></p>
                  </div>
                  <button className="mt-auto inline-flex justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition">
                    Enquire
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="container-prose grid gap-12 lg:grid-cols-2 items-start">
          <Reveal>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Batch Schedule</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Online & offline batches every month.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Choose live online cohorts that run evenings (IST), or join our offline batches at the ORCEA
                Mumbai campus. Custom corporate cohorts available.
              </p>
              <ul className="mt-2 space-y-3">
                {[
                  { d: "Jul 2026", t: "Beginner Cohort", m: "Online · 8 weeks" },
                  { d: "Jul 2026", t: "Agriculture Export", m: "Online · 10 weeks" },
                  { d: "Aug 2026", t: "Advanced Export Program", m: "Hybrid · 12 weeks" },
                  { d: "Aug 2026", t: "Documentation Mastery", m: "Self-paced" },
                ].map((b) => (
                  <li key={b.t} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary/10 text-secondary">
                      <Calendar className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">{b.t}</div>
                      <div className="text-xs text-muted-foreground">{b.m}</div>
                    </div>
                    <span className="text-xs font-semibold text-secondary">{b.d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Course Inquiry</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Talk to a course counsellor.
              </h2>
              <EmailForm
                subject="Academy course inquiry"
                cta="Request Callback"
                fields={[
                  { name: "name", label: "Full Name", required: true, colSpan: 1 },
                  { name: "phone", label: "Phone", type: "tel", required: true, colSpan: 1 },
                  { name: "email", label: "Email", type: "email", required: true, colSpan: 2 },
                  { name: "program", label: "Program of Interest", colSpan: 2, placeholder: "e.g. Advanced Export Program" },
                  { name: "message", label: "Anything else?", type: "textarea", colSpan: 2 },
                ]}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
