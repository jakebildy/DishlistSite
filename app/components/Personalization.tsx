// Repurposed: "The shopper problem" — focused on three things:
// (1) shoppers decide what to eat in-store / same day
// (2) they want grocery stores to help them
// (3) when a real meal helps them, the basket grows
import { Reveal, RevealStagger, FadeUpItem } from "./Motion";

export default function Personalization() {
  return (
    <section
      id="problem"
      className="section py-20 md:py-28 border-y border-forest-700/10 bg-cream-100/40"
    >
      <div className="container-1200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              The shopper problem
            </span>
            <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
              Most shoppers are still figuring out dinner while they're in your
              aisles.
            </h2>
            <p className="mt-5 text-forest-800/80 leading-relaxed max-w-lg">
              They don't walk in with a plan. They walk in hungry, decide on
              the fly, and leave with a smaller, less confident cart. Almost
              half would buy from a grocery store that just told them what to
              make for the week.
            </p>
            <p className="mt-4 text-forest-800/80 leading-relaxed max-w-lg">
              Dishlist hands them the answer the moment they walk in.
            </p>
          </Reveal>

          <RevealStagger
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            delay={0.1}
            stagger={0.09}
          >
            <FadeUpItem className="sm:col-span-2">
              <StatCard
                figure="85%"
                headline="of shoppers decide what they're going to eat the same day they eat it."
                source="Acosta / Technomic, reported in Food Industry Executive"
                tone="dark"
              />
            </FadeUpItem>
            <FadeUpItem>
              <StatCard
                figure="44%"
                headline="would regularly buy from a grocery store that could help them with meal planning."
                source="Deloitte"
              />
            </FadeUpItem>
            <FadeUpItem>
              <StatCard
                figure="+30%"
                headline="lift in basket size when shoppers add a full-meal recipe to cart instead of single items."
                source="MikMak / SideChef"
              />
            </FadeUpItem>
          </RevealStagger>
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
  tone = "light",
}: {
  figure: string;
  headline: string;
  source: string;
  wide?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`rounded-2xl p-6 shadow-soft ${
        wide ? "sm:col-span-2" : ""
      } ${
        dark
          ? "bg-forest-900 text-cream-50 border border-forest-900"
          : "border border-forest-700/10 bg-white"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div
          className={`font-serif-display text-[56px] md:text-[64px] leading-none font-semibold tracking-[-0.025em] ${
            dark ? "text-ember-300" : "text-forest-900"
          }`}
        >
          {figure}
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] ${
            dark
              ? "border border-cream-50/20 bg-cream-50/[0.04] text-cream-50/70"
              : "border border-forest-700/15 bg-cream-100/70 text-forest-700/70"
          }`}
        >
          industry data
        </span>
      </div>
      <div
        className={`mt-4 text-[17px] leading-snug tracking-[-0.01em] ${
          dark ? "text-cream-50" : "text-forest-900"
        }`}
      >
        {headline}
      </div>
      <div
        className={`mt-3 text-[11px] uppercase tracking-[0.14em] ${
          dark ? "text-cream-50/50" : "text-forest-700/50"
        }`}
      >
        Source: {source}
      </div>
    </div>
  );
}
