export default function HeroMockup() {
  return (
    <div className="relative">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(closest-side,rgba(27,107,71,0.18),transparent_70%)] blur-2xl"
      />

      {/* second sheet behind: page 2 peeking out */}
      <div
        className="absolute right-[-18px] top-[36px] -z-0 w-[88%] rotate-[4deg] rounded-[12px] border border-forest-700/15 bg-white shadow-soft overflow-hidden hidden sm:block"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/mealplan/page-2.png"
          alt=""
          className="block w-full h-auto"
        />
      </div>

      {/* main sheet: page 1 */}
      <div className="relative -rotate-[1.2deg] rounded-[14px] border border-forest-700/15 bg-white shadow-card overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/mealplan/page-1.png"
          alt="A real Dishlist printed meal plan — Easy Weeknight Italian Dinners, 7 days, 2 servings"
          className="block w-full h-auto"
        />
      </div>

      {/* floating chip — labels what this is */}
      <div className="absolute -bottom-5 left-6 hidden md:flex items-center gap-2 rounded-full border border-forest-700/15 bg-white px-3 py-1.5 shadow-soft z-10">
        <span className="h-2 w-2 rounded-full bg-forest-400" />
        <span className="text-[11px] tracking-tight text-forest-800">
          A real Dishlist meal plan
        </span>
      </div>
      <div className="absolute -top-5 right-12 hidden md:flex items-center gap-2 rounded-full border border-forest-700/15 bg-white px-3 py-1.5 shadow-soft z-10">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F25A1B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7h13M16 3l4 4-4 4M21 17H8M8 13l-4 4 4 4" />
        </svg>
        <span className="text-[11px] tracking-tight text-forest-800">
          Regenerated weekly
        </span>
      </div>
    </div>
  );
}
