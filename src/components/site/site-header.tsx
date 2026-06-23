import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { DIVISIONS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Divisions", to: "/divisions", mega: true },
  { label: "Blog", to: "/blog" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-card"
          : "bg-transparent",
      )}
    >
      <div className="container-prose flex h-18 items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="ORCEA Group home">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-primary text-primary-foreground font-display text-lg font-bold tracking-tight shadow-card">
            O
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-foreground">ORCEA</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Group
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) =>
            link.mega ? (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  to={link.to}
                  className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition"
                  activeProps={{ className: "text-secondary" }}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {megaOpen && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                    <div className="w-[640px] rounded-2xl border border-border bg-popover p-4 shadow-elevated grid grid-cols-2 gap-1">
                      {DIVISIONS.map((d) => (
                        <Link
                          key={d.slug}
                          to={d.href}
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-accent transition"
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition">
                            <d.icon className="h-5 w-5" />
                          </span>
                          <span className="flex flex-col">
                            <span className="text-sm font-semibold text-foreground">{d.short}</span>
                            <span className="text-xs text-muted-foreground line-clamp-2">{d.tagline}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-md px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition"
                activeProps={{ className: "text-secondary" }}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Globe className="h-3.5 w-3.5" /> 50+ Countries
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-card hover:bg-primary/90 transition"
          >
            Book Consultation
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden grid h-10 w-10 place-items-center rounded-md text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-18 bottom-0 z-40 bg-background border-t border-border overflow-y-auto transition-all duration-300",
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none",
        )}
      >
        <div className="container-prose py-6 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
              activeProps={{ className: "bg-accent text-secondary" }}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 border-t border-border pt-4 grid grid-cols-2 gap-2">
            {DIVISIONS.map((d) => (
              <Link
                key={d.slug}
                to={d.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-3 text-xs font-medium text-foreground"
              >
                <d.icon className="h-4 w-4 text-secondary" />
                {d.short}
              </Link>
            ))}
          </div>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex justify-center rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
