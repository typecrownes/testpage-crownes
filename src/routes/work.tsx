import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import r1 from "@/assets/render-1.jpg";
import r2 from "@/assets/render-2.jpg";
import r3 from "@/assets/render-3.jpg";
import r4 from "@/assets/render-4.jpg";
import r5 from "@/assets/render-5.jpg";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Noctis Studio" },
      { name: "description", content: "A curated archive of 3D renders, product visuals and worldbuilding stills." },
      { property: "og:title", content: "Work — Noctis Studio" },
      { property: "og:description", content: "Selected 3D rendering work and visual experiments." },
    ],
  }),
  component: Work,
});

const landscape = [r1, r2, r4, r5, r1, r2, r4, r5, r1, r2];
const portrait = [r3, r5, r1, r3, r5, r1, r3, r5, r1, r3];

const titles = [
  "Chromasoft", "Volume IX", "Prism Drift", "Aurum", "Halcyon",
  "Nordlys", "Obscura", "Kintsu", "Monolith", "Vesper",
  "Atelier 9", "Parallax", "Forme", "Vantra", "Echo",
  "Mirror Study", "Glass Body", "Soft Metal", "Field Notes", "Endgrain",
];

type Item = { src: string; orient: "h" | "v"; title: string; year: string };

const items: Item[] = [];
for (let i = 0; i < 10; i++) {
  items.push({ src: landscape[i], orient: "h", title: titles[i * 2], year: `202${4 + (i % 2)}` });
  items.push({ src: portrait[i], orient: "v", title: titles[i * 2 + 1], year: `202${4 + (i % 2)}` });
}

function Tile({ item, idx }: { item: Item; idx: number }) {
  const aspect = item.orient === "h" ? "aspect-[4/3]" : "aspect-[3/4]";
  return (
    <figure className={`reveal group relative overflow-hidden rounded-xl border border-border bg-surface ${aspect} mb-6 break-inside-avoid`}>
      <img
        src={item.src}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-primary">
              {String(idx + 1).padStart(2, "0")} · {item.year}
            </p>
            <h3 className="mt-1 font-display text-xl lg:text-2xl">{item.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">View project</p>
          </div>
          <ArrowUpRight className="h-6 w-6 text-primary transition-transform duration-500 group-hover:rotate-12" />
        </div>
      </figcaption>
    </figure>
  );
}

function Work() {
  useReveal();
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10 lg:pt-20">
        <div className="animate-fade-up max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            ◍ Archive — 020 frames
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[0.95] tracking-tight">
            Work, <em className="italic text-primary">unfiltered</em>.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            A rolling archive of commissioned and personal renders. Ten
            horizontal frames, ten vertical — alternating because rhythm
            matters as much as the images themselves.
          </p>
        </div>

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <Tile key={i} item={it} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
