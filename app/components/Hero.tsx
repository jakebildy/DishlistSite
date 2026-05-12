import HeroMockup from "./HeroMockup";
import { HeroIntro, HeroItem, FadeIn, Reveal } from "./Motion";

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
        <HeroIntro className="lg:col-span-6">
          <HeroItem>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
              A new shelf-talker for grocery
            </span>
          </HeroItem>

          <HeroItem>
            <h1 className="mt-5 font-serif-display text-[44px] sm:text-[56px] md:text-[64px] leading-[1.0] tracking-[-0.02em] font-semibold text-forest-900">
              Give your shoppers{" "}
              <span className="italic gradient-text">dinner.</span>{" "}
              Take home a bigger basket.
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-forest-800/80">
              Dishlist prints in-store meal plans built from your real
              products, weekly deals and prices. Each one is a full week of
              dinners with the grocery list already done. Shoppers grab the
              page, walk the aisles, and fill their cart.
            </p>
          </HeroItem>

          <HeroItem>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="mailto:team@dishlist.org" className="btn-primary">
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
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#product" className="btn-secondary">
                See a sample plan
              </a>
            </div>
          </HeroItem>

          <HeroItem>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <Stat
                value="85%"
                label="of shoppers decide what to eat the same day"
                source="Acosta / Technomic"
              />
              <Stat
                value="44%"
                label="would regularly buy from a store that helps with meal planning"
                source="Deloitte"
              />
              <Stat
                value="+30%"
                label="basket size when shoppers add a full-meal recipe to cart"
                source="MikMak / SideChef"
              />
            </div>
          </HeroItem>
        </HeroIntro>

        <FadeIn delay={0.2} duration={0.9} className="lg:col-span-6">
          <HeroMockup />
        </FadeIn>
      </div>

      <Reveal delay={0.1} className="container-1200 mt-16 md:mt-20">
        <AsSeenOnStrip />
      </Reveal>
    </section>
  );
}

function AsSeenOnStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
      <span className="text-[10px] uppercase tracking-[0.22em] text-forest-700/55">
        As seen on
      </span>
      <DailyHiveWordmark />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/press/curiocity.svg"
        alt="Curiocity"
        className="h-[15px] w-auto opacity-80"
      />
    </div>
  );
}

function DailyHiveWordmark() {
  return (
    <span
      aria-label="Daily Hive"
      className="select-none leading-none tracking-[-0.04em] text-[18px] font-black"
      style={{ fontFamily: '"Kumbh Sans", system-ui, sans-serif' }}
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
