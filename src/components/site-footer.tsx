import { Link } from "@tanstack/react-router";
import { ArrowUp, Instagram, Linkedin, Twitter, Palette } from "lucide-react";

const socials = [
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Palette, label: "ArtStation", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-sm bg-primary text-primary-foreground font-display text-2xl font-bold">
                N
              </span>
              <span className="font-display text-2xl tracking-tight">
                Noctis<span className="text-primary">.</span>Studio
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Cinematic 3D rendering and visual direction for brands that
              refuse to look like everyone else.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Navigate
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/work", label: "Work" },
                { to: "/about", label: "About" },
                { to: "/terms", label: "Terms" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover-underline text-foreground/80 hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="group inline-flex items-center gap-3 text-foreground/80 transition-colors hover:text-primary"
                  >
                    <s.icon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
                    <span className="hover-underline">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Noctis Studio. Crafted in the dark.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-3 rounded-full border border-border bg-background/40 px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-500 hover:border-primary hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
