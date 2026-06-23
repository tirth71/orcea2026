import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { DIVISIONS } from "@/lib/site-data";
import { SITE } from "@/lib/site-meta";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-prose py-16 md:py-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-gold text-gold-foreground font-display text-lg font-bold">
              O
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-bold">ORCEA</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] opacity-70">
                Group
              </span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed opacity-75 max-w-sm">
            {SITE.description}
          </p>
          <div className="flex gap-2 pt-2">
            {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-md border border-white/15 hover:border-gold hover:text-gold transition"
                aria-label="Social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Divisions
          </h4>
          <ul className="space-y-2.5 text-sm">
            {DIVISIONS.map((d) => (
              <li key={d.slug}>
                <Link to={d.href} className="opacity-80 hover:opacity-100 hover:text-gold transition">
                  {d.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Company
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="opacity-80 hover:opacity-100">About</Link></li>
            <li><Link to="/divisions" className="opacity-80 hover:opacity-100">All Divisions</Link></li>
            <li><Link to="/blog" className="opacity-80 hover:opacity-100">Blog</Link></li>
            <li><Link to="/gallery" className="opacity-80 hover:opacity-100">Gallery</Link></li>
            <li><Link to="/contact" className="opacity-80 hover:opacity-100">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Get in Touch
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span className="opacity-85">{SITE.address}</span></li>
            <li className="flex gap-2.5"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={`tel:${SITE.phone}`} className="opacity-85 hover:opacity-100">{SITE.phone}</a></li>
            <li className="flex gap-2.5"><Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={`mailto:${SITE.email}`} className="opacity-85 hover:opacity-100">{SITE.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <p>© {new Date().getFullYear()} ORCEA Group. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
