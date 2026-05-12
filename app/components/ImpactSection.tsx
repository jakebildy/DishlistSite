// Repurposed: "Why it grows basket size" — focused entirely on the basket lift
// that comes from helping shoppers figure out what to eat.
import { Reveal, RevealStagger, FadeUpItem } from "./Motion";

export default function ImpactSection() {
  return (
    <section id="why" className="section py-20 md:py-28">
      <div className="container-1200">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">Why it grows basket size</span>
          <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
            Decide the meal for the shopper, and the basket fills itself.
          </h2>
          <p className="mt-5 text-forest-800/80 leading-relaxed max-w-2xl">
            The biggest shift isn't the price. It's the decision. The moment
            a shopper commits to a meal, they stop buying single items and
            start buying a list. Every credible study of this pattern shows
            the same direction: bigger baskets when a real meal is the unit
            of purchase.
          </p>
        </Reveal>

        <RevealStagger
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5"
          delay={0.05}
          stagger={0.09}
        >
          <FadeUpItem>
            <BigStat
              figure="+30%"
              headline="lift in average basket size"
              body="When consumers add full-meal recipes directly to their carts, retailers see roughly a 30% increase in average basket size. Recipe-driven shopping encourages buying complementary ingredients in a single trip."
              source="MikMak / SideChef"
              tone="dark"
            />
          </FadeUpItem>
          <FadeUpItem>
            <BigStat
              figure="70%"
              headline="of the cart, filled by the meal"
              body="Jow's shoppable recipes (the meal-planner Kroger partnered with) place an average of 70% of the products in the customer's cart at checkout. The meal is the basket."
              source="Grocery Dive, on Jow + Kroger"
            />
          </FadeUpItem>
          <FadeUpItem>
            <BigStat
              figure="+31%"
              headline="vs. shoppers without recipes"
              body="RecipeToTable users averaged a $118 basket versus $90 for online shoppers who didn't use the service. An order of ingredients beats an order of items."
              source="SideChef"
            />
          </FadeUpItem>
          <FadeUpItem>
            <BigStat
              figure="+20%"
              headline="conversion vs. plain search"
              body="Instacart reports orders linked to recipe content convert 20% better than standard search-driven purchases. People who arrive with a meal in mind close the cart faster."
              source="Instacart"
            />
          </FadeUpItem>
        </RevealStagger>

        <Reveal
          delay={0.05}
          className="mt-10 rounded-2xl border border-forest-700/10 bg-white p-6 md:p-8 shadow-soft"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-[11px] uppercase tracking-[0.16em] text-forest-700/60">
                The pattern
              </div>
              <p className="mt-2 font-serif-display text-[20px] md:text-[22px] leading-snug tracking-[-0.01em] text-forest-900">
                When the unit of purchase shifts from{" "}
                <span className="text-ember-700">item</span> to{" "}
                <span className="text-ember-700">meal</span>, every credible
                study points in the same direction: <em>bigger basket.</em>
              </p>
            </div>
            <a
              href="mailto:team@dishlist.org"
              className="btn-primary self-start md:self-auto"
            >
              Walk through the math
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BigStat({
  figure,
  headline,
  body,
  source,
  tone = "light",
}: {
  figure: string;
  headline: string;
  body: string;
  source: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`rounded-2xl p-6 md:p-7 shadow-soft ${
        dark
          ? "bg-forest-900 text-cream-50 border border-forest-900"
          : "border border-forest-700/10 bg-white"
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <div
          className={`font-serif-display text-[64px] md:text-[80px] leading-none font-semibold tracking-[-0.03em] ${
            dark ? "text-ember-300" : "text-forest-900"
          }`}
        >
          {figure}
        </div>
        <div
          className={`text-right text-[13px] font-medium uppercase tracking-[0.14em] max-w-[55%] ${
            dark ? "text-cream-50/85" : "text-forest-700/70"
          }`}
        >
          {headline}
        </div>
      </div>
      <p
        className={`mt-5 text-[14.5px] leading-relaxed ${
          dark ? "text-cream-50/85" : "text-forest-800/85"
        }`}
      >
        {body}
      </p>
      <div
        className={`mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] ${
          dark ? "text-cream-50/55" : "text-forest-700/55"
        }`}
      >
        <span
          className={`h-1 w-1 rounded-full ${
            dark ? "bg-cream-50/40" : "bg-forest-700/40"
          }`}
        />
        Source: {source}
      </div>
    </div>
  );
}
