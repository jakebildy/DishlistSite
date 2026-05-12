// Repurposed: now the "shopper problem" / market opportunity section.
export default function Personalization() {
  return (
    <section
      id="problem"
      className="section py-20 md:py-28 border-y border-forest-700/10 bg-cream-100/40"
    >
      <div className="container-1200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              The shopper problem
            </span>
            <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
              Nobody knows what's for dinner. They walk your aisles trying to
              figure it out.
            </h2>
            <p className="mt-5 text-forest-800/80 leading-relaxed max-w-lg">
              Most people don't go shopping with a plan. They show up hungry,
              browse, second-guess, and leave with a smaller cart than they
              meant to — or worse, order takeout.
            </p>
            <p className="mt-4 text-forest-800/80 leading-relaxed max-w-lg">
              Dishlist removes the guesswork. The plan is decided before they
              hit your produce section.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <StatCard
                figure="53%"
                headline="of consumers cite meal planning as a pain point"
                source="Progressive Grocer, 2025"
              />
              <StatCard
                figure="2h 32m"
                headline="couples spend per week deciding what to eat"
                source="Seated app survey"
              />
              <StatCard
                figure="20–50%"
                headline="of grocery shoppers make at least one unplanned purchase per trip"
                source="Industry impulse-purchase research"
              />
              <StatCard
                figure="74%"
                headline="of shoppers consult print circulars to find lower-priced specials"
                source="Vericast / Grocery Dive"
              />
              <StatCard
                figure="84%"
                headline="of consumers have seen rising grocery prices — and feel it"
                source="Food Dive, 2024"
                wide
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  figure,
  headline,
  source,
  wide,
}: {
  figure: string;
  headline: string;
  source: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-forest-700/10 bg-white p-5 shadow-soft ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="font-serif-display text-[40px] md:text-[44px] leading-none font-semibold tracking-[-0.02em] text-forest-900">
          {figure}
        </div>
        <span className="rounded-full border border-forest-700/15 bg-cream-100/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-forest-700/70">
          industry data
        </span>
      </div>
      <div className="mt-3 text-[15px] leading-snug tracking-tight text-forest-900">
        {headline}
      </div>
      <div className="mt-3 text-[11px] uppercase tracking-[0.14em] text-forest-700/50">
        Source: {source}
      </div>
    </div>
  );
}
