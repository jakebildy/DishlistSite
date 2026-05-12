// Repurposed: "Why it grows basket size" — mechanisms backed by industry data.
export default function ImpactSection() {
  return (
    <section id="why" className="section py-20 md:py-28">
      <div className="container-1200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow">Why it grows basket size</span>
            <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
              A meal plan isn't a coupon. It's a reason to buy{" "}
              <em className="italic">every</em> ingredient.
            </h2>
            <p className="mt-5 text-forest-800/80 leading-relaxed max-w-2xl">
              We believe Dishlist lifts basket size — and there's good evidence
              for why. Below are the four mechanisms it leans on, each tied to
              the industry data behind it.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          <Mechanism
            num="01"
            title="A whole meal is a bigger purchase than a single item."
            body="When someone adds chicken thighs to their cart, they buy chicken thighs. When someone commits to fajitas, they buy chicken, peppers, tortillas, sour cream, lime, and rice. Shoppable-recipe platforms already do this online — Jow's shoppable recipes place an average of 70% of the products in the cart at checkout."
            citation="Grocery Dive — Jow / Kroger partnership coverage"
          />
          <Mechanism
            num="02"
            title="People who walk in with a list buy more confidently."
            body="20–50% of grocery shoppers make at least one unplanned purchase per trip, and impulse items can account for up to 62% of total store revenue. A printed plan converts wandering into a checklist — which closes the basket on purpose, not by accident."
            citation="Industry impulse-purchase research"
          />
          <Mechanism
            num="03"
            title="Shoppers already use printed circulars to plan."
            body="74% of shoppers consult their print circular for lower-priced specials, and 66% study circulars and promotions before they shop. Dishlist meets shoppers in the format they already trust — and turns deals into dinners."
            citation="Vericast; Grocery Dive"
          />
          <Mechanism
            num="04"
            title="Personalization is what shoppers expect now."
            body="71% of consumers expect personalized interactions, and 76% are frustrated when they don't get them. A weekly plan tuned to budget, household, and the deals running at their store is exactly the kind of help shoppers say they want."
            citation="McKinsey, 'Next in Personalization 2021'"
          />
        </div>

        <div className="mt-10 rounded-2xl border border-forest-700/10 bg-white p-6 md:p-8 shadow-soft">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-[11px] uppercase tracking-[0.16em] text-forest-700/60">
                The hypothesis
              </div>
              <p className="mt-2 font-serif-display text-[20px] md:text-[22px] leading-snug tracking-[-0.01em] text-forest-900">
                If the average US household already spends about{" "}
                <span className="text-ember-700">$170 a week</span> on
                groceries, even a small lift on a recurring trip is real money
                — multiplied across every store, every week.
              </p>
              <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-forest-700/45">
                Source: FMI, U.S. Grocery Shopper Trends 2025
              </div>
            </div>
            <a href="#book" className="btn-primary self-start md:self-auto">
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
        </div>
      </div>
    </section>
  );
}

function Mechanism({
  num,
  title,
  body,
  citation,
}: {
  num: string;
  title: string;
  body: string;
  citation: string;
}) {
  return (
    <div className="rounded-2xl border border-forest-700/10 bg-white p-6 md:p-7 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="font-serif-display text-[14px] tracking-[-0.01em] text-forest-700/55">
          Mechanism {num}
        </span>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-forest-700/5 text-forest-700">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12l5 5L20 7" />
          </svg>
        </span>
      </div>
      <h3 className="mt-3 font-serif-display text-[20px] md:text-[22px] leading-tight tracking-[-0.01em] font-semibold text-forest-900">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-forest-800/85">
        {body}
      </p>
      <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-forest-700/55">
        <span className="h-1 w-1 rounded-full bg-forest-700/40" />
        Source: {citation}
      </div>
    </div>
  );
}
