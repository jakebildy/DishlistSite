const LOGOS = [
  "Riverside Market",
  "Coastal Co‑op",
  "Pinegrove Foods",
  "North End Grocer",
  "Sunday Pantry",
  "Harbour & Vine",
  "Maple Street IGA",
  "Thornbury Fresh",
];

export default function LogoCloud() {
  return (
    <section className="section pb-10 pt-6">
      <div className="container-1200 text-center">
        <p className="text-xs uppercase tracking-[0.18em] text-forest-700/60">
          Trusted by independents, regional chains & co‑ops
        </p>
        <div className="mt-6 overflow-hidden">
          <div className="marquee gap-12 px-4">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-[18px] sm:text-[20px] font-semibold tracking-tight text-forest-700/40"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
