/** Visual summaries shown on case study pages. Plain HTML: readable, selectable and accessible. */

const ORDER_FLOW = [
  { where: "Browser", title: "Cart", detail: "Sends only product IDs and quantities, never prices." },
  { where: "POST /api/checkout", title: "Re-price on the server", detail: "Prices, stock and shipping recalculated from the CMS." },
  { where: "Stripe", title: "Hosted checkout", detail: "Card or Pix; card data never touches the site." },
  { where: "POST /api/webhooks/stripe", title: "Verify and dedupe", detail: "Stripe signature checked; order ID derived from the session." },
  { where: "Sanity", title: "One transaction", detail: "Order saved and stock decremented, all or nothing." },
  { where: "Afterwards", title: "Refresh and notify", detail: "Product pages revalidated; customer and owner emailed." },
];

export function OrderFlow() {
  return (
    <figure className="rounded-xl border border-line bg-surface p-6 sm:p-8">
      <figcaption className="text-sm font-semibold uppercase tracking-widest text-muted">How an order flows</figcaption>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ORDER_FLOW.map((step, index) => (
          <li key={step.title} className="relative rounded-lg border border-line bg-paper p-4">
            <p className="font-mono text-xs text-accent">
              {String(index + 1).padStart(2, "0")} · {step.where}
            </p>
            <p className="mt-1 font-semibold">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function SpeedupStat() {
  return (
    <figure className="rounded-xl border border-line bg-surface p-6 sm:p-8">
      <figcaption className="text-sm font-semibold uppercase tracking-widest text-muted">Load time of the table</figcaption>
      <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-6">
        <p>
          <span className="block text-sm text-muted">Before</span>
          <span className="font-serif text-5xl text-muted line-through decoration-2 sm:text-6xl">17s</span>
        </p>
        <span aria-hidden="true" className="pb-3 text-3xl text-accent">→</span>
        <p>
          <span className="block text-sm text-muted">After</span>
          <span className="font-serif text-5xl text-accent sm:text-6xl">1.7s</span>
        </p>
        <p className="pb-2 font-serif text-2xl">10× faster</p>
      </div>
    </figure>
  );
}

export const caseFigures = {
  "order-flow": OrderFlow,
  speedup: SpeedupStat,
} as const;

export type CaseFigure = keyof typeof caseFigures;
