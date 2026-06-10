import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Noctis Studio" },
      { name: "description", content: "Usage rights, payment terms, revisions and the operating principles for Noctis Studio commissions." },
      { property: "og:title", content: "Terms & Conditions — Noctis Studio" },
      { property: "og:description", content: "Usage rights, payment terms, revisions and operating principles." },
    ],
  }),
  component: Terms,
});

const sections = [
  {
    n: "01",
    title: "Scope of work",
    body: [
      "Each commission begins with a written brief co-authored by the client and the studio. The brief defines the deliverables, the number of frames, the resolution, the licensed territories and the agreed completion window. Work that falls outside the signed brief is treated as a change request and quoted separately.",
      "The studio reserves the right to decline projects that conflict with its existing client roster, with its values, or with the realistic capacity of a one-artist practice. Declined briefs are returned with a written explanation within five working days.",
    ],
  },
  {
    n: "02",
    title: "Payment terms",
    body: [
      "All projects are invoiced in three stages: 40% on signature of the brief, 30% on delivery of the first internal review, and 30% on delivery of the final master files. Invoices are payable within 14 calendar days via bank transfer in EUR, USD or GBP. Late payments accrue interest at the statutory rate plus 4%, calculated daily from the due date.",
      "Project costs are quoted as net figures and exclude any applicable VAT, withholding tax or local sales tax. Where the client's jurisdiction requires tax to be withheld at source, the contract value is grossed up so that the studio receives the agreed net amount.",
    ],
  },
  {
    n: "03",
    title: "Revisions",
    body: [
      "Every commission includes two structured rounds of revisions, scheduled at clearly defined moments in the production timeline. Revisions are intended to refine the agreed direction — not to redirect the project. Requests that introduce new geometry, new compositions, new lighting concepts or new deliverables are treated as additional scope.",
      "Additional revision rounds are available at an hourly rate published in the project brief. The studio will always provide a written estimate before any out-of-scope work begins.",
    ],
  },
  {
    n: "04",
    title: "Usage rights",
    body: [
      "Unless otherwise agreed in writing, the client receives a worldwide, non-exclusive license to use the delivered renders for the purposes described in the brief, for a period of 24 months from the date of final delivery. Renewal of the license is available at 30% of the original project fee.",
      "Exclusive rights, buy-out arrangements and broadcast licenses are quoted separately. All third-party assets used in production (HDRIs, scan libraries, fonts) remain subject to their respective vendor licenses, which the studio is responsible for clearing.",
    ],
  },
  {
    n: "05",
    title: "Credit & promotion",
    body: [
      "The studio retains the right to display delivered work in its portfolio, on social media and in award submissions twelve months after the project's public release, unless an NDA explicitly prohibits this. Where a release date is delayed beyond 12 months, the studio may publish work-in-progress imagery with the client's written consent.",
      "Credit is appreciated but not required on every public touchpoint. When credit is provided, the studio is to be named as 'Noctis Studio' with a link to noctis.studio where the medium allows.",
    ],
  },
  {
    n: "06",
    title: "Confidentiality",
    body: [
      "All briefs, assets, references and communications shared during a commission are treated as confidential and are stored on encrypted, EU-hosted infrastructure. The studio is happy to sign client-supplied NDAs prior to the brief, or to operate under the standard NDA available on request.",
    ],
  },
  {
    n: "07",
    title: "Cancellation",
    body: [
      "Either party may cancel a project at any time with written notice. Work completed up to the date of cancellation is invoiced pro-rata and remains the property of the studio until the corresponding invoice is settled in full. Cancellations initiated within seven days of a scheduled delivery are subject to a 25% restocking fee covering production slots that cannot be re-sold.",
    ],
  },
  {
    n: "08",
    title: "Limitation of liability",
    body: [
      "The studio's total liability under any commission is capped at the total fees paid for that commission. The studio is not liable for indirect, consequential or reputational damages arising from the use, publication or modification of the delivered files by the client or by third parties acting on the client's behalf.",
    ],
  },
];

function Terms() {
  useReveal();
  return (
    <section className="relative">
      <div className="mx-auto max-w-5xl px-6 pt-12 lg:px-10 lg:pt-20">
        <div className="animate-fade-up">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
            ◓ Document — v2.4 · Updated June 2026
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[0.95] tracking-tight">
            Terms <em className="italic text-primary">&</em> Conditions
          </h1>
        </div>

        <div className="reveal mt-12 rounded-2xl border border-border bg-surface/60 p-8 text-base leading-[1.85] text-foreground/85 lg:p-12">
          <p className="font-display text-xl leading-snug text-foreground lg:text-2xl">
            These terms describe how Noctis Studio takes on, produces and
            delivers commissioned 3D rendering work. They exist so that
            every collaboration starts from the same understanding of
            scope, money, ownership and time — the four conversations
            that quietly shape every creative project.
          </p>
          <p className="mt-6">
            By signing a project brief, accepting a written quote or
            paying a deposit invoice, the client confirms they have read
            and agreed to the conditions set out below. Bespoke terms can
            be negotiated in writing and, where they conflict with this
            document, the bespoke terms prevail.
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-16">
          {sections.map((s) => (
            <article key={s.n} className="reveal grid gap-6 border-t border-border pt-10 lg:grid-cols-[140px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
                  Section {s.n}
                </p>
                <h2 className="mt-2 font-display text-2xl lg:text-3xl">{s.title}</h2>
              </div>
              <div className="space-y-5 text-base leading-[1.85] text-foreground/85">
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-20 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-sm text-foreground/80">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
            Questions?
          </p>
          <p className="mt-3 max-w-2xl">
            Anything unclear, anything you want to negotiate, anything you
            think is missing — write to studio@noctis.studio. Real replies,
            from a real person, usually inside two working days.
          </p>
        </div>
      </div>
    </section>
  );
}
