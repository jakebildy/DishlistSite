"use client";

import { useMemo, useState } from "react";

export default function ROICalculator() {
  const [stores, setStores] = useState(24);
  const [trips, setTrips] = useState(120000); // weekly trips per banner
  const [basket, setBasket] = useState(78); // avg basket $
  const [adoption, setAdoption] = useState(28); // % loyalty adopting
  const [lift, setLift] = useState(14); // % basket lift among adopters

  const result = useMemo(() => {
    const adoptingTrips = trips * (adoption / 100);
    const liftPerBasket = basket * (lift / 100);
    const weekly = adoptingTrips * liftPerBasket;
    const annual = weekly * 52;
    return { weekly, annual, liftPerBasket };
  }, [trips, basket, adoption, lift]);

  return (
    <section id="roi" className="section py-20 md:py-28">
      <div className="container-1200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow">ROI</span>
            <h2 className="mt-4 font-display text-[34px] md:text-[44px] leading-[1.05] tracking-tightest font-semibold text-forest-900">
              Model your lift in 60 seconds.
            </h2>
            <p className="mt-5 text-forest-800/80 leading-relaxed">
              Drag the sliders. We'll show your incremental basket revenue at
              the assumptions we typically see in pilots. Your CFO can poke
              holes — we'll bring the data.
            </p>
            <div className="mt-8 rounded-2xl border border-forest-700/10 bg-cream-50 p-5">
              <div className="text-[11px] uppercase tracking-[0.16em] text-forest-700/60">
                What we typically see
              </div>
              <ul className="mt-3 space-y-2 text-sm text-forest-800">
                <li>• Adoption: <span className="font-medium">22–38%</span> of active loyalty members in 90 days</li>
                <li>• Lift among adopters: <span className="font-medium">+12–22%</span> basket size</li>
                <li>• Trips: <span className="font-medium">+1.6–3.1</span> incremental visits/month</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-forest-700/10 bg-white p-6 md:p-8 shadow-card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Slider
                  label="Stores in banner"
                  value={stores}
                  setValue={setStores}
                  min={1}
                  max={300}
                  format={(v) => `${v}`}
                />
                <Slider
                  label="Weekly trips (banner)"
                  value={trips}
                  setValue={setTrips}
                  min={5000}
                  max={1500000}
                  step={5000}
                  format={(v) =>
                    v >= 1_000_000
                      ? `${(v / 1_000_000).toFixed(1)}M`
                      : `${(v / 1000).toFixed(0)}k`
                  }
                />
                <Slider
                  label="Avg. basket size"
                  value={basket}
                  setValue={setBasket}
                  min={20}
                  max={250}
                  format={(v) => `$${v}`}
                />
                <Slider
                  label="Loyalty adoption (%)"
                  value={adoption}
                  setValue={setAdoption}
                  min={5}
                  max={80}
                  format={(v) => `${v}%`}
                />
                <Slider
                  label="Basket lift among adopters (%)"
                  value={lift}
                  setValue={setLift}
                  min={2}
                  max={40}
                  format={(v) => `+${v}%`}
                  className="sm:col-span-2"
                />
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Out
                  label="Lift per basket"
                  value={`+$${result.liftPerBasket.toFixed(2)}`}
                  tone="forest"
                />
                <Out
                  label="Incremental / week"
                  value={fmtUSD(result.weekly)}
                  tone="forest"
                />
                <Out
                  label="Incremental / year"
                  value={fmtUSD(result.annual)}
                  tone="ember"
                  big
                />
              </div>

              <p className="mt-4 text-[11px] text-forest-700/60">
                Illustrative — actual results depend on category mix, promo
                strategy and shopper composition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function fmtUSD(v: number) {
  if (v >= 1_000_000_000)
    return `$${(v / 1_000_000_000).toFixed(2)}B`;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `$${(v / 1_000).toFixed(0)}k`;
  return `$${v.toFixed(0)}`;
}

function Slider({
  label,
  value,
  setValue,
  min,
  max,
  step = 1,
  format,
  className = "",
}: {
  label: string;
  value: number;
  setValue: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  format: (v: number) => string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <div className="flex items-baseline justify-between">
        <span className="text-xs uppercase tracking-[0.14em] text-forest-700/60">
          {label}
        </span>
        <span className="text-sm font-semibold tabular-nums text-forest-900">
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="mt-2 w-full accent-forest-700"
      />
    </label>
  );
}

function Out({
  label,
  value,
  tone,
  big,
}: {
  label: string;
  value: string;
  tone: "forest" | "ember";
  big?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        tone === "ember"
          ? "border-ember-200 bg-ember-50"
          : "border-forest-700/10 bg-cream-50"
      }`}
    >
      <div className="text-[11px] uppercase tracking-[0.14em] text-forest-700/60">
        {label}
      </div>
      <div
        className={`mt-2 font-display font-semibold tracking-tightest tabular-nums ${
          big ? "text-[40px] leading-none" : "text-[26px] leading-none"
        } ${tone === "ember" ? "text-ember-700" : "text-forest-800"}`}
      >
        {value}
      </div>
    </div>
  );
}
