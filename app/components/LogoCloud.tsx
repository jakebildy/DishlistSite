// Repurposed: "As seen on" — press mentions strip.
export default function LogoCloud() {
  return (
    <section className="section pb-10 pt-2">
      <div className="container-1200">
        <div className="rounded-2xl border border-forest-700/10 bg-white/70 px-6 py-6 md:px-10 md:py-7 shadow-soft">
          <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-forest-700/65">
              <span className="h-px w-8 bg-forest-700/25" />
              As seen on
              <span className="h-px w-8 bg-forest-700/25 md:hidden" />
            </div>

            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-4 md:justify-end">
              <PressLogo
                src="/press/dailyhive.svg"
                alt="Daily Hive"
                className="h-7 md:h-8"
              />
              <span
                aria-hidden="true"
                className="hidden md:block h-6 w-px bg-forest-700/15"
              />
              <PressLogo
                src="/press/curiocity.svg"
                alt="Curiocity"
                className="h-4 md:h-5"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PressLogo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`${className} w-auto object-contain opacity-80 transition hover:opacity-100`}
    />
  );
}
