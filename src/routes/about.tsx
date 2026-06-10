import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Noctis Studio" },
      { name: "description", content: "The story behind Noctis Studio — eight years of cinematic 3D rendering and visual direction." },
      { property: "og:title", content: "About — Noctis Studio" },
      { property: "og:description", content: "Eight years of cinematic 3D rendering and visual direction." },
    ],
  }),
  component: About,
});

function About() {
  useReveal();
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10 lg:pt-20">
        <div className="animate-fade-up max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            ◐ About
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[0.95] tracking-tight">
            An artist in <em className="italic text-primary">the dark</em>,<br />
            looking for light.
          </h1>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.95fr_1.4fr] lg:gap-20">
          <div className="reveal">
            <div className="sticky top-28">
              <div className="relative overflow-hidden rounded-2xl border border-border grain">
                <img
                  src={portrait}
                  alt="Kael Moriartz"
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-6">
                  <p className="font-display text-2xl">Kael Moriartz</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    Independent 3D artist · Berlin
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 rounded-2xl border border-border bg-surface p-6 text-sm">
                {[
                  ["Based", "Berlin, DE"],
                  ["Working since", "2017"],
                  ["Tools", "Houdini · Octane · Cinema 4D"],
                  ["Clients", "Worldwide / remote"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-border/60 pb-3 last:border-0 last:pb-0">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="reveal space-y-6 text-base leading-[1.85] text-foreground/85">
            <p className="font-display text-2xl leading-snug text-foreground lg:text-3xl">
              I treat rendering the way a cinematographer treats light —
              patiently, materially, and never as decoration.
            </p>

            <p>
              I grew up in a town where the most interesting thing you could
              do on a Sunday was watch fog roll off a quarry wall. That kind
              of slow, weighted atmosphere is still what I'm chasing inside
              the render engine. My work sits at the intersection of product
              visualization, set design and worldbuilding — three crafts
              that share one obsession: making something synthetic feel
              undeniably present.
            </p>

            <p>
              For the last eight years I've operated as Noctis Studio, an
              independent practice working with brands, design agencies and
              directors who want their image work to feel built rather than
              dressed. The studio is intentionally small — one artist, a
              handful of long-term collaborators, and a render farm that
              hums quietly in the basement of a warehouse in Neukölln.
            </p>

            <h2 className="pt-6 font-display text-3xl">The practice</h2>
            <p>
              Every commission begins as a single hand-drawn frame. Before
              any geometry is built I'll spend two or three days drawing
              the image at thumbnail scale, looking for the silhouette,
              the mood, the place the eye should land. Only then do the
              tools come out: Houdini for procedural work, Cinema 4D for
              layout, Octane and Redshift for the final pass, and
              Substance for the surfaces that need to lie a little. The
              order matters less than the discipline.
            </p>

            <p>
              I work in long, deliberate sprints — two to six weeks per
              image — and I deliver in print-ready 8K with motion variants
              when needed. Most projects ship with a behind-the-scenes
              breakdown so the client can show their teams how the image
              was actually made.
            </p>

            <h2 className="pt-6 font-display text-3xl">Selected recognition</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "ADC Award · Gold, 2024",
                "Behance Featured · 6 projects",
                "It's Nice That · Profile, 2023",
                "Communication Arts · Annual, 2022",
                "Awwwards SOTD · 3 sites",
                "Lecture · HfG Karlsruhe, 2025",
              ].map((x) => (
                <li key={x} className="rounded-lg border border-border bg-surface/60 px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                  {x}
                </li>
              ))}
            </ul>

            <h2 className="pt-6 font-display text-3xl">Off the clock</h2>
            <p>
              When I'm not rendering I'm usually cycling the canal east of
              the city, collecting reference photos of wet asphalt and
              parking-garage lighting, or quietly losing money to vintage
              camera shops. I read more than I post. I answer email within
              two working days. I'd rather start a project with a phone
              call than a brief.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
