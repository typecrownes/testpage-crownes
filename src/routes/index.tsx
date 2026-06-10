import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import r1 from "@/assets/render-1.jpg";
import r2 from "@/assets/render-2.jpg";
import r3 from "@/assets/render-3.jpg";
import r4 from "@/assets/render-4.jpg";
import r5 from "@/assets/render-5.jpg";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noctis Studio — 3D Rendering Artist Portfolio" },
      { name: "description", content: "Cinematic 3D rendering, product visualization and motion direction for premium brands." },
      { property: "og:title", content: "Noctis Studio — 3D Rendering Artist" },
      { property: "og:description", content: "Cinematic 3D rendering, product visualization and motion direction." },
    ],
  }),
  component: Home,
});

const slides = [
  { src: r1, title: "Chromasoft", tag: "Material Study · 2025" },
  { src: r2, title: "Volume IX", tag: "Architectural · 2025" },
  { src: r3, title: "Cania Parfum", tag: "Product · 2024" },
  { src: r4, title: "Prism Drift", tag: "Worldbuild · 2024" },
  { src: r5, title: "Aurum", tag: "Sculpture · 2025" },
];

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-12 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pt-20 lg:pb-32">
        <div className="flex flex-col justify-center animate-fade-up">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            ◍ Available — Q3 / Q4 2026
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,6.5rem)] font-light leading-[0.95] tracking-tight">
            Light, <em className="font-normal italic text-primary">surface</em>,<br />
            and the space<br />
            in between.
          </h1>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            I'm a 3D rendering artist building cinematic stills, product
            visuals and worldbuilding sequences for brands that treat the
            image as an object — not an afterthought.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/work"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-500 hover:scale-[1.03]"
            >
              View the work
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="hover-underline text-sm uppercase tracking-[0.18em] text-foreground/70 hover:text-foreground"
            >
              About the artist
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-10 border-t border-border pt-8">
            {[
              ["120+", "Commissions"],
              ["08", "Years rendering"],
              ["24", "Awards & features"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl">{n}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-in-slow">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/30 via-transparent to-primary/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border grain">
            <img
              src={portrait}
              alt="Portrait"
              width={1024}
              height={1280}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
                  Artist
                </p>
                <p className="mt-1 font-display text-2xl">Kael Moriartz</p>
              </div>
              <span className="rounded-full border border-foreground/30 bg-background/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                Berlin · Remote
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Carousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="reveal flex items-end justify-between gap-6 pb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              ◐ Featured
            </p>
            <h2 className="mt-3 font-display text-4xl lg:text-6xl">
              Selected frames
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
            A rotating cut of recent commissions. Each frame is one image
            from a larger sequence.
          </p>
        </div>

        <div className="reveal relative h-[60vh] min-h-[420px] overflow-hidden rounded-2xl border border-border bg-surface [perspective:1600px]">
          {slides.map((s, idx) => {
            const active = idx === i;
            return (
              <div
                key={s.title}
                className="absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active
                    ? "rotateY(0deg) scale(1)"
                    : `rotateY(${idx > i ? 12 : -12}deg) scale(0.96)`,
                }}
              >
                <img
                  src={s.src}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                      {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-3xl lg:text-5xl">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.tag}</p>
                  </div>
                  <ArrowUpRight className="hidden h-10 w-10 text-primary md:block" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === i ? "w-12 bg-primary" : "w-6 bg-border hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const clients = [
    "Vantra", "Halcyon", "Nordlys", "Obscura", "Forme",
    "Atelier 9", "Kintsu", "Monolith", "Parallax", "Vesper",
  ];
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="reveal flex items-end justify-between gap-6 pb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              ◑ Trusted by
            </p>
            <h2 className="mt-3 font-display text-4xl lg:text-6xl">Clients</h2>
          </div>
        </div>

        <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 md:grid-cols-5">
          {clients.map((c, i) => (
            <div
              key={c}
              className="group relative aspect-square bg-surface transition-colors duration-500 hover:bg-surface-2"
            >
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center gap-2 text-center transition-all duration-500 group-hover:-translate-y-1">
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-border font-display text-base text-foreground/70 transition-colors group-hover:border-primary group-hover:text-primary">
                    {c[0]}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors group-hover:text-foreground">
                    {c}
                  </span>
                </div>
              </div>
              <span className="absolute left-3 top-3 font-mono text-[9px] text-muted-foreground/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <Carousel />
      <Clients />
    </>
  );
}
