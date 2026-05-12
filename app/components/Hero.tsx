import HeroMockup from "./HeroMockup";

export default function Hero() {
  return (
    <section
      id="top"
      className="section pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24 overflow-hidden"
    >
      {/* ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(27,107,71,0.18),transparent)]" />
        <div className="absolute top-44 right-[-160px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(242,90,27,0.18),transparent)]" />
        <div className="absolute inset-0 bg-grid-light bg-[size:38px_38px] opacity-[0.35] [mask-image:radial-gradient(closest-side,black,transparent_70%)]" />
      </div>

      <div className="container-1200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            A new shelf-talker for grocery
          </span>

          <h1 className="mt-5 font-serif-display text-[44px] sm:text-[56px] md:text-[64px] leading-[1.0] tracking-[-0.02em] font-semibold text-forest-900">
            Give your shoppers{" "}
            <span className="italic gradient-text">dinner.</span>{" "}
            Take home a bigger basket.
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-forest-800/80">
            Dishlist prints in-store meal plans built from your real products,
            weekly deals and prices — each one a full week of dinners with the
            grocery list already done. Shoppers grab the page, walk the aisles,
            and fill their cart.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#book" className="btn-primary">
              Book a meeting
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#product" className="btn-secondary">
              See a sample plan
            </a>
          </div>

          <AsSeenOnStrip />

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <Stat
              value="$170"
              label="avg. US household grocery spend / week"
              source="FMI, 2025"
            />
            <Stat
              value="53%"
              label="of shoppers say meal planning is a pain point"
              source="Progressive Grocer"
            />
            <Stat
              value="2h 32m"
              label="couples spend deciding 'what to eat' per week"
              source="Seated app survey"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}

function AsSeenOnStrip() {
  return (
    <div className="mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full border border-forest-700/10 bg-white/80 pl-4 pr-5 py-2 shadow-soft">
      <span className="text-[10px] uppercase tracking-[0.22em] text-forest-700/65">
        As seen on
      </span>
      <span aria-hidden="true" className="h-4 w-px bg-forest-700/15" />
      <DailyHiveWordmark />
      <span aria-hidden="true" className="h-4 w-px bg-forest-700/15" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/press/curiocity.svg"
        alt="Curiocity"
        className="h-[14px] w-auto opacity-90"
      />
    </div>
  );
}

function DailyHiveWordmark() {
  return (
    <span
      aria-label="Daily Hive"
      className="select-none leading-none tracking-[-0.04em] text-[18px] font-black"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      <span style={{ color: "#0A1F45" }}>Daily</span>
      <span style={{ color: "#19C6DE" }}>Hive</span>
    </span>
  );
}

function Stat({
  value,
  label,
  source,
}: {
  value: string;
  label: string;
  source: string;
}) {
  return (
    <div>
      <div className="font-serif-display text-[28px] md:text-[32px] font-semibold tracking-tight text-forest-900">
        {value}
      </div>
      <div className="mt-1 text-[11px] leading-snug text-forest-700/80">
        {label}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-forest-700/45">
        {source}
      </div>
    </div>
  );
}
