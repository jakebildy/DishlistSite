// Repurposed: side-by-side look at a real two-page Dishlist meal plan.
import { Reveal } from "./Motion";

export default function ProblemSolution() {
  return (
    <section
      id="product"
      className="section py-20 md:py-28 border-y border-forest-700/10 bg-gradient-to-b from-cream-50 to-cream-100/40"
    >
      <div className="container-1200">
        <Reveal className="max-w-3xl">
          <span className="eyebrow">The meal plan</span>
          <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
            One page. A week of dinners. A grocery list that already balances.
          </h2>
          <p className="mt-5 max-w-2xl text-forest-800/80 leading-relaxed">
            Below is an actual Dishlist plan, front and back. Front is the week
            of dinners. Back is the complete shopping list, with photos of the
            real products and the prices from your store.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Page 1 */}
          <Reveal className="lg:col-span-6" delay={0.05}>
            <PageFrame
              src="/mealplan/page-1.png"
              alt="Page one of a Dishlist meal plan: seven dinners for the week with QR codes for each recipe"
              tilt="-0.8deg"
              labelLeft="Front"
              labelRight="Dinners"
            />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Pin
                label="Day-by-day"
                body="Seven recipes laid out Day 1 → Day 7, with cook time."
              />
              <Pin
                label="Photo + scan"
                body="Each recipe carries a thumbnail and a unique QR. Scan to bring the recipe home."
              />
              <Pin
                label="Real plan total"
                body={
                  <>
                    <span className="font-serif-display text-forest-900 text-[15px] font-semibold tabular-nums">
                      $138.22
                    </span>
                    , 7 days, 2 servings, printed right under the title.
                  </>
                }
              />
            </div>
          </Reveal>

          {/* Page 2 */}
          <Reveal className="lg:col-span-6" delay={0.15}>
            <PageFrame
              src="/mealplan/page-2.png"
              alt="Page two of a Dishlist meal plan: the complete shopping list with product photos, quantities and prices"
              tilt="0.8deg"
              labelLeft="Back"
              labelRight="Shopping list"
            />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Pin
                label="Real products"
                body="Every line is a SKU your store actually carries, not a generic ingredient."
              />
              <Pin
                label="Photo + price + quantity"
                body="Shoppers see the exact pack they're looking for in the aisle."
              />
              <Pin
                label="One trip"
                body="Items are grouped so a single walk through your store fills the whole week."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PageFrame({
  src,
  alt,
  tilt,
  labelLeft,
  labelRight,
}: {
  src: string;
  alt: string;
  tilt: string;
  labelLeft: string;
  labelRight: string;
}) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[28px] bg-[radial-gradient(closest-side,rgba(27,107,71,0.10),transparent_70%)] blur-2xl"
      />
      <div
        className="relative rounded-[14px] border border-forest-700/15 bg-white shadow-card overflow-hidden"
        style={{ transform: `rotate(${tilt})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block w-full h-auto" />
      </div>

      {/* corner labels */}
      <span className="absolute -top-3 left-4 rounded-full border border-forest-700/15 bg-white px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-forest-700 shadow-soft">
        {labelLeft}
      </span>
      <span className="absolute -top-3 right-4 rounded-full border border-forest-700/15 bg-forest-900 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-cream-50 shadow-soft">
        {labelRight}
      </span>
    </div>
  );
}

function Pin({ label, body }: { label: string; body: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-forest-700/10 bg-white p-4 shadow-soft">
      <div className="text-[10px] uppercase tracking-[0.18em] text-forest-700/60">
        {label}
      </div>
      <p className="mt-2 text-[13.5px] leading-snug text-forest-800/90">
        {body}
      </p>
    </div>
  );
}
