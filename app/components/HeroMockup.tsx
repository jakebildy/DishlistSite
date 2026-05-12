export default function HeroMockup() {
  return (
    <div className="relative">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(closest-side,rgba(27,107,71,0.18),transparent_70%)] blur-2xl"
      />

      {/* second sheet behind, hint of a stack */}
      <div className="absolute inset-0 -z-0 translate-x-3 translate-y-4 rotate-[1.5deg] rounded-[20px] border border-forest-700/10 bg-cream-100 shadow-soft" />
      <div className="absolute inset-0 -z-0 -translate-x-2 translate-y-2 -rotate-[1deg] rounded-[20px] border border-forest-700/10 bg-cream-100 shadow-soft" />

      <div className="relative paper grain rounded-[20px] border border-forest-700/15 shadow-card overflow-hidden">
        {/* Header band */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-forest-700/15 bg-cream-100/60">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-forest-700 text-cream-50">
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
                <path d="M3 11h18" />
                <path d="M5 11a7 7 0 0 1 14 0" />
                <path d="M5 14h14l-1.4 4.2A2 2 0 0 1 15.7 20H8.3a2 2 0 0 1-1.9-1.4L5 14z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
                Your store · weekly handout
              </div>
              <div className="text-[13px] font-semibold tracking-tight text-forest-900">
                Dinner this week — for a family of 4
              </div>
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-end">
            <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
              Plan total
            </div>
            <div className="font-serif-display text-[18px] font-semibold leading-none text-forest-900 tabular-nums">
              $58.42
            </div>
          </div>
        </div>

        {/* Dotted tear divider */}
        <div className="coupon-cut" />

        <div className="grid grid-cols-12 gap-0">
          {/* Left column — the meals */}
          <div className="col-span-12 sm:col-span-7 p-5 border-r border-forest-700/10">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
                  Week of
                </div>
                <div className="font-serif-display text-[22px] font-semibold tracking-tight text-forest-900 leading-tight">
                  May 11 — 17
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-ember-200 bg-ember-50 px-2.5 py-1 text-[10px] font-medium text-ember-700">
                <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                5 dinners · 1 grocery trip
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              <MealRow
                day="Mon"
                name="Sheet-pan lemon chicken &amp; potatoes"
                tags={["Family-friendly", "30 min"]}
                price="11.42"
                deal="Whole chicken on sale"
                color="amber"
              />
              <MealRow
                day="Tue"
                name="One-pot creamy tomato pasta"
                tags={["Vegetarian", "20 min"]}
                price="6.18"
                deal="Pasta 2 for $4"
                color="rose"
              />
              <MealRow
                day="Wed"
                name="Sheet-pan chicken fajitas"
                tags={["Uses Mon's chicken", "25 min"]}
                price="8.74"
                deal="Bell peppers 3/$5"
                color="ember"
              />
              <MealRow
                day="Thu"
                name="Crispy gnocchi with greens"
                tags={["Vegetarian", "20 min"]}
                price="9.05"
                deal="Gnocchi —30%"
                color="forest"
              />
              <MealRow
                day="Fri"
                name="Lentil &amp; coconut curry"
                tags={["Pantry-friendly", "25 min"]}
                price="7.03"
                deal="Red lentils 2 for $5"
                color="rose"
              />
            </ul>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-forest-700/20 bg-cream-100/70 px-4 py-2.5">
              <div className="text-[11px] text-forest-700/80">
                Built from your store's flyer &amp; live pricing.
              </div>
              <div className="font-serif-display text-[14px] font-semibold tabular-nums text-forest-900">
                $58.42
              </div>
            </div>
          </div>

          {/* Right column — the grocery list */}
          <div className="col-span-12 sm:col-span-5 p-5 bg-cream-100/40">
            <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
              Aisle-ordered grocery list
            </div>
            <div className="font-serif-display text-[18px] font-semibold tracking-tight text-forest-900 leading-tight">
              23 items
            </div>

            <ListGroup title="Produce">
              <Item label="Yellow onions" qty="3" />
              <Item label="Bell peppers" qty="3" sale />
              <Item label="Garlic" qty="1 bulb" />
              <Item label="Baby spinach" qty="1 bag" />
              <Item label="Lemons" qty="2" />
            </ListGroup>

            <ListGroup title="Meat &amp; Seafood">
              <Item label="Whole chicken" qty="1" sale />
            </ListGroup>

            <ListGroup title="Pantry">
              <Item label="Pasta" qty="2" sale />
              <Item label="Crushed tomatoes" qty="2" />
              <Item label="Red lentils" qty="2" sale />
              <Item label="Coconut milk" qty="1" />
            </ListGroup>

            <div className="mt-3 rounded-lg border border-forest-700/15 bg-white px-3 py-2.5">
              <div className="flex items-baseline justify-between">
                <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
                  Estimated total
                </div>
                <div className="font-serif-display text-[18px] font-semibold tabular-nums text-forest-900">
                  $58.42
                </div>
              </div>
              <div className="mt-0.5 text-[10px] text-ember-700">
                $12.30 saved with this week's deals
              </div>
            </div>
          </div>
        </div>

        {/* Footer line */}
        <div className="coupon-cut" />
        <div className="flex items-center justify-between px-5 py-2.5 bg-cream-100/60">
          <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
            dishlist.org · printed Mon, May 11
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-forest-700/70">
            <span className="grid h-5 w-5 place-items-center rounded bg-forest-900 text-cream-50">
              <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor">
                <rect x="0" y="0" width="2" height="2" />
                <rect x="3" y="0" width="2" height="2" />
                <rect x="7" y="0" width="2" height="2" />
                <rect x="0" y="3" width="2" height="2" />
                <rect x="4" y="3" width="3" height="2" />
                <rect x="0" y="6" width="3" height="2" />
                <rect x="5" y="6" width="2" height="2" />
                <rect x="7" y="7" width="2" height="2" />
              </svg>
            </span>
            Scan to send to your phone
          </div>
        </div>
      </div>

      {/* floating chip — labels what this is, not a claim */}
      <div className="absolute -bottom-5 left-6 hidden md:flex items-center gap-2 rounded-full border border-forest-700/15 bg-white px-3 py-1.5 shadow-soft">
        <span className="h-2 w-2 rounded-full bg-forest-400" />
        <span className="text-[11px] tracking-tight text-forest-800">
          A real Dishlist meal plan
        </span>
      </div>
      <div className="absolute -top-5 right-6 hidden md:flex items-center gap-2 rounded-full border border-forest-700/15 bg-white px-3 py-1.5 shadow-soft">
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

function MealRow({
  day,
  name,
  tags,
  price,
  deal,
  color,
}: {
  day: string;
  name: string;
  tags: string[];
  price: string;
  deal: string;
  color: "amber" | "rose" | "ember" | "forest";
}) {
  const palettes: Record<typeof color, [string, string]> = {
    amber: ["#FFE8C6", "#9F6A0D"],
    rose: ["#FFE2D1", "#9F360D"],
    ember: ["#FFC09A", "#9F360D"],
    forest: ["#C7E2D2", "#0C3D29"],
  } as const;
  const [bg, fg] = palettes[color];
  return (
    <li className="flex items-start gap-3">
      <div
        className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-lg font-serif-display text-[11px] font-semibold tracking-tight"
        style={{ background: bg, color: fg }}
      >
        {day}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-serif-display text-[15px] font-semibold leading-tight tracking-tight text-forest-900">
          {name}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-cream-100 px-2 py-0.5 text-[10px] tracking-tight text-forest-700/80"
            >
              {t}
            </span>
          ))}
          <span className="rounded-full bg-ember-50 px-2 py-0.5 text-[10px] tracking-tight text-ember-700 ring-1 ring-ember-200">
            {deal}
          </span>
        </div>
      </div>
      <div className="text-right">
        <div className="font-serif-display text-[15px] font-semibold tabular-nums text-forest-900">
          ${price}
        </div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-forest-700/50">
          ingredients
        </div>
      </div>
    </li>
  );
}

function ListGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3">
      <div className="text-[10px] uppercase tracking-[0.16em] text-forest-700/60">
        {title}
      </div>
      <ul className="mt-1.5 space-y-1">{children}</ul>
    </div>
  );
}

function Item({
  label,
  qty,
  sale,
}: {
  label: string;
  qty: string;
  sale?: boolean;
}) {
  return (
    <li className="flex items-center justify-between text-[12px] text-forest-900">
      <span className="flex items-center gap-2">
        <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] border border-forest-700/30 bg-white">
          <span className="block h-1.5 w-1.5 rounded-[1px] bg-forest-700/0" />
        </span>
        <span>{label}</span>
        {sale && (
          <span className="rounded-full bg-ember-50 px-1.5 py-0.5 text-[9px] tracking-tight text-ember-700 ring-1 ring-ember-200">
            sale
          </span>
        )}
      </span>
      <span className="text-forest-700/70 tabular-nums">{qty}</span>
    </li>
  );
}
