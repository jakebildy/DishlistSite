// Repurposed: "Where the meal plan lives" — placement scenarios in-store.
export default function Integrations() {
  return (
    <section
      id="placement"
      className="section py-20 md:py-28 bg-forest-900 text-cream-50 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute -top-32 left-1/3 h-[420px] w-[420px] rounded-full bg-ember-500/25 blur-3xl" />

      <div className="container-1200 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/20 bg-cream-50/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-cream-50/80">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-300" />
              Where it lives
            </span>
            <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold">
              The meal plan goes everywhere a shopper is already paying attention.
            </h2>
            <p className="mt-5 text-cream-50/80 leading-relaxed max-w-2xl">
              Dishlist is print-first, but the same plan flows naturally into
              the formats your store already runs. You decide where it shows up
              — we make sure it looks great in every one.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Channel
            title="The rack at the entrance"
            body="A weekly stack at the front of the store, like a free local paper. Pick one up, push the cart, follow the list."
            icon={
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18l-2 13H5L3 6z" />
                <path d="M8 10v5M12 10v5M16 10v5" />
              </svg>
            }
          />
          <Channel
            title="Inside the weekly flyer"
            body="Slip a Dishlist page inside the circular shoppers already trust. The deals stop being a list and start being dinner."
            icon={
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 7h8M8 11h8M8 15h5" />
              </svg>
            }
          />
          <Channel
            title="Handed off at the register"
            body="A natural moment: 'here's next week's plan.' Builds a return trip with one printed page."
            icon={
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16v6H4z" />
                <path d="M4 10v10h16V10" />
                <path d="M9 14h6" />
              </svg>
            }
          />
          <Channel
            title="QR to phone or app"
            body="Scan to save the recipes, check off the list in the aisles, and get next week's plan delivered automatically."
            icon={
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <path d="M14 14h3v3h-3zM18 18h3v3h-3z" />
              </svg>
            }
          />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Footnote
            stat="80%+"
            body="of shoppers frequently check circulars for weekly grocery deals."
            source="Vericast"
          />
          <Footnote
            stat="71%"
            body="of households plan some evening meals in advance — they want the plan, they just don't have one."
            source="NPD Group"
          />
          <Footnote
            stat="13%"
            body="annual growth in refrigerated private-label foods — exactly what a Dishlist plan can showcase."
            source="Empower, 2025"
          />
        </div>
      </div>
    </section>
  );
}

function Channel({
  title,
  body,
  icon,
}: {
  title: string;
  body: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-cream-50/15 bg-cream-50/[0.04] p-5">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-ember-500/15 text-ember-200">
        {icon}
      </div>
      <h3 className="mt-4 font-serif-display text-[19px] leading-tight tracking-[-0.01em] font-semibold text-cream-50">
        {title}
      </h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-cream-50/80">
        {body}
      </p>
    </div>
  );
}

function Footnote({
  stat,
  body,
  source,
}: {
  stat: string;
  body: string;
  source: string;
}) {
  return (
    <div className="rounded-2xl border border-cream-50/15 bg-cream-50/[0.03] p-5">
      <div className="font-serif-display text-[34px] leading-none font-semibold tracking-[-0.02em] text-cream-50">
        {stat}
      </div>
      <p className="mt-3 text-[13.5px] leading-snug text-cream-50/85">{body}</p>
      <div className="mt-3 text-[10.5px] uppercase tracking-[0.16em] text-cream-50/55">
        Source: {source}
      </div>
    </div>
  );
}
