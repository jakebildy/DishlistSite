import { Reveal, RevealStagger, FadeUpItem } from "./Motion";

export default function HowItWorks() {
  return (
    <section id="how" className="section py-20 md:py-28">
      <div className="container-1200">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
            Plug in your data. Print a plan. Watch the cart fill.
          </h2>
          <p className="mt-5 text-forest-800/80 leading-relaxed">
            Dishlist is built specifically for grocery retailers. The output
            isn't yet another app to download. It's a clean, printable handout
            shoppers actually pick up on the way in.
          </p>
        </Reveal>

        <RevealStagger
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5"
          stagger={0.1}
        >
          <FadeUpItem>
            <Step
              num="01"
              title="We connect to your products, prices and deals"
              body="All we need from you is your site with products on it, plus how often your deals change. We take it from there, pulling your real catalog, your real prices, and your current promotions."
              chips={[]}
            />
          </FadeUpItem>
          <FadeUpItem>
            <Step
              num="02"
              title="Generate weekly meal plans"
              body="Dishlist provides real recipes that fit real households and only uses ingredients your store carries this week."
              chips={[]}
            />
          </FadeUpItem>
          <FadeUpItem>
            <Step
              num="03"
              title="Print and hand it out"
              body="Plans go on a rack at the entrance. One page that walks a shopper through the week, with the grocery list already done."
              chips={[]}
            />
          </FadeUpItem>
        </RevealStagger>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <DataLine
            icon={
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
                <path d="M21 12a9 9 0 1 1-9-9" />
                <path d="M21 3v6h-6" />
              </svg>
            }
            label="Refreshed every week with your new flyer"
          />
          <DataLine
            icon={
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
                <path d="M6 9l6-6 6 6" />
                <path d="M12 3v18" />
              </svg>
            }
            label="House-brand &amp; high-margin SKUs weighted to your strategy"
          />
          <DataLine
            icon={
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
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M7 18v2M17 18v2" />
              </svg>
            }
            label="Designed for print first, beautiful on paper, scannable on phone"
          />
        </div>
      </div>
    </section>
  );
}

function Step({
  num,
  title,
  body,
  chips,
}: {
  num: string;
  title: string;
  body: string;
  chips: string[];
}) {
  return (
    <div className="rounded-2xl border border-forest-700/10 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
      <div className="flex items-center justify-between">
        <span className="font-serif-display text-[40px] leading-none font-semibold tracking-[-0.02em] text-forest-700/15">
          {num}
        </span>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700/5 text-forest-700">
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
        </span>
      </div>
      <h3 className="mt-3 font-serif-display text-[22px] leading-tight tracking-[-0.01em] font-semibold text-forest-900">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-forest-800/80">
        {body}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <span
            key={c}
            className="rounded-full bg-cream-100 px-2.5 py-1 text-[11px] tracking-tight text-forest-700/80"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function DataLine({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-dashed border-forest-700/20 bg-cream-100/40 px-4 py-3">
      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-forest-700 text-cream-50">
        {icon}
      </span>
      <span
        className="text-[13.5px] leading-snug text-forest-800"
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  );
}
