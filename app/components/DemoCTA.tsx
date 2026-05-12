// Repurposed: "Contact us" final CTA. Opens mailto:team@dishlist.org.
export default function DemoCTA() {
  return (
    <section
      id="contact"
      className="section py-20 md:py-28 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/4 h-[420px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(27,107,71,0.2),transparent)]" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(242,90,27,0.16),transparent)]" />
      </div>

      <div className="container-1200">
        <div className="rounded-[28px] border border-forest-700/10 bg-white p-8 md:p-14 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow">Contact us</span>
            <h2 className="mt-4 font-serif-display text-[36px] md:text-[52px] leading-[1.02] tracking-[-0.02em] font-semibold text-forest-900">
              See what a Dishlist plan looks like with{" "}
              <span className="italic gradient-text">your products.</span>
            </h2>
            <p className="mt-5 max-w-xl text-forest-800/80 leading-relaxed">
              Send us a sample SKU file and we'll come to the conversation
              with a real Dishlist plan built from your products and this
              week's deals.
            </p>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-forest-800">
              <Tick>A plan built on your real data</Tick>
              <Tick>The basket math, walked through with your team</Tick>
              <Tick>A look at how it prints, racks, and scans</Tick>
              <Tick>No deck. No NDA needed for a first conversation.</Tick>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-forest-700/10 bg-cream-50 p-7 shadow-soft">
              <div className="text-[11px] uppercase tracking-[0.16em] text-forest-700/60">
                Ready when you are
              </div>
              <div className="mt-2 font-serif-display text-[24px] leading-snug tracking-[-0.01em] font-semibold text-forest-900">
                Drop us a line.
              </div>
              <p className="mt-2 text-sm text-forest-800/75">
                Email us and we'll reply with a short note about the data
                we'd need to build a live demo on your catalog.
              </p>

              <a
                href="mailto:team@dishlist.org"
                className="btn-primary mt-5 w-full justify-center text-base py-3.5"
              >
                Contact us
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-forest-700/60">
                <span className="h-1 w-1 rounded-full bg-forest-700/40" />
                <a
                  href="mailto:team@dishlist.org"
                  className="underline underline-offset-2"
                >
                  team@dishlist.org
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-forest-700 text-cream-50">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12l5 5L20 7" />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}
