// Repurposed: annotated breakdown of a Dishlist meal plan.
export default function ProblemSolution() {
  return (
    <section
      id="product"
      className="section py-20 md:py-28 border-y border-forest-700/10 bg-gradient-to-b from-cream-50 to-cream-100/40"
    >
      <div className="container-1200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow">The meal plan</span>
            <h2 className="mt-4 font-serif-display text-[34px] md:text-[46px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
              One page. Five dinners. A grocery list that maps to your store.
            </h2>
            <p className="mt-5 text-forest-800/80 leading-relaxed">
              Every Dishlist plan is built from <em>your</em> products,{" "}
              <em>your</em> prices and <em>this week's</em> deals. It looks like
              something a thoughtful neighbor wrote — not an ad.
            </p>

            <ul className="mt-8 space-y-4">
              <Bullet
                num="A"
                title="A real weekly menu"
                copy="Five dinners that share ingredients on purpose — so chicken on Monday becomes fajitas on Wednesday and there's nothing left in the back of the fridge."
              />
              <Bullet
                num="B"
                title="Real prices, real deals"
                copy="The plan only uses items you actually carry. When something's on sale, it's flagged. The total at the bottom is what they'll see at the register."
              />
              <Bullet
                num="C"
                title="An aisle-ordered grocery list"
                copy="Produce together, then meat, then pantry. Items they already have at home? Easy to check off. Nothing missing, nothing extra."
              />
              <Bullet
                num="D"
                title="A QR to take it home"
                copy="The printed page is the moment of decision. The QR lets them save the recipes, check the list off in the aisles, and bring it next week."
              />
            </ul>
          </div>

          <div className="lg:col-span-7">
            <AnnotatedPlan />
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({
  num,
  title,
  copy,
}: {
  num: string;
  title: string;
  copy: string;
}) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-forest-700 font-serif-display text-[12px] font-semibold text-cream-50">
        {num}
      </span>
      <div>
        <div className="font-serif-display text-[18px] font-semibold tracking-[-0.01em] text-forest-900">
          {title}
        </div>
        <p className="mt-1 text-[14.5px] leading-relaxed text-forest-800/80">
          {copy}
        </p>
      </div>
    </li>
  );
}

function AnnotatedPlan() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(closest-side,rgba(27,107,71,0.14),transparent_70%)] blur-2xl"
      />

      <div className="relative paper grain rounded-[20px] border border-forest-700/15 shadow-card overflow-hidden">
        {/* Top stamp */}
        <div className="flex items-center justify-between px-6 pt-6 pb-3">
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-[0.2em] text-forest-700/55">
              Dinner this week
            </div>
            <div className="font-serif-display text-[26px] font-semibold tracking-[-0.01em] text-forest-900 leading-tight">
              Monday → Friday
            </div>
            <div className="mt-1 text-[11px] text-forest-700/70">
              For a family of 4 · ~30 min weeknights
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.2em] text-forest-700/55">
              Plan total
            </div>
            <div className="font-serif-display text-[26px] font-semibold tracking-[-0.01em] text-forest-900 leading-tight">
              $58.42
            </div>
            <div className="text-[11px] text-ember-700">$12.30 saved</div>
          </div>
        </div>

        <div className="tick-divider mx-6" />

        {/* Annotation A — meals */}
        <div className="relative px-6 pt-5">
          <PinLabel side="left" letter="A">
            real weekly menu
          </PinLabel>
          <div className="space-y-3">
            <Recipe
              day="Mon"
              name="Sheet-pan lemon chicken &amp; potatoes"
              note="Cook once · serves 4"
              price="11.42"
            />
            <Recipe
              day="Tue"
              name="One-pot creamy tomato pasta"
              note="Vegetarian · 20 min"
              price="6.18"
            />
            <Recipe
              day="Wed"
              name="Sheet-pan chicken fajitas"
              note="Uses Mon's leftover chicken"
              price="8.74"
            />
            <Recipe
              day="Thu"
              name="Crispy gnocchi with greens"
              note="Vegetarian · 20 min"
              price="9.05"
            />
            <Recipe
              day="Fri"
              name="Lentil &amp; coconut curry"
              note="Pantry-friendly · 25 min"
              price="7.03"
            />
          </div>
        </div>

        <div className="tick-divider mx-6 mt-6" />

        {/* Annotation B — deals */}
        <div className="relative px-6 pt-5 pb-2">
          <PinLabel side="left" letter="B">
            this week's deals
          </PinLabel>
          <div className="flex flex-wrap gap-2">
            <Tag>Whole chicken — on sale</Tag>
            <Tag>Pasta 2 for $4</Tag>
            <Tag>Bell peppers 3/$5</Tag>
            <Tag>Gnocchi −30%</Tag>
            <Tag>Red lentils 2/$5</Tag>
          </div>
        </div>

        <div className="tick-divider mx-6 mt-5" />

        {/* Annotation C — list */}
        <div className="relative px-6 pt-5 pb-5">
          <PinLabel side="left" letter="C">
            aisle-ordered list
          </PinLabel>
          <div className="grid grid-cols-3 gap-5 text-[12.5px]">
            <ListBlock
              title="Produce"
              items={[
                "Yellow onions ×3",
                "Bell peppers ×3",
                "Garlic 1 bulb",
                "Baby spinach 1 bag",
                "Lemons ×2",
                "Cilantro 1 bunch",
              ]}
            />
            <ListBlock
              title="Meat"
              items={[
                "Whole chicken ×1",
                "Chicken thighs 1 lb",
              ]}
            />
            <ListBlock
              title="Pantry"
              items={[
                "Pasta ×2",
                "Crushed tomatoes ×2",
                "Red lentils ×2",
                "Coconut milk ×1",
                "Gnocchi ×1",
                "Olive oil",
              ]}
            />
          </div>
        </div>

        <div className="coupon-cut mx-6" />

        {/* Annotation D — QR */}
        <div className="relative flex items-center justify-between px-6 py-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-forest-700/55">
            dishlist.org · printed Mon, May 11
          </div>
          <div className="relative flex items-center gap-2">
            <PinLabel side="right" letter="D">
              save to phone
            </PinLabel>
            <div className="grid h-12 w-12 place-items-center rounded-md bg-forest-900 p-1.5">
              <QR />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PinLabel({
  side,
  letter,
  children,
}: {
  side: "left" | "right";
  letter: string;
  children: React.ReactNode;
}) {
  const left = side === "left";
  return (
    <span
      className={`absolute top-1/2 ${
        left ? "right-full mr-3" : "left-full ml-3"
      } -translate-y-1/2 hidden xl:flex items-center gap-2`}
      style={{ whiteSpace: "nowrap" }}
    >
      {!left && (
        <span className="h-px w-7 bg-forest-700/30" />
      )}
      <span className="grid h-6 w-6 place-items-center rounded-full bg-forest-900 text-cream-50 font-serif-display text-[10px] font-semibold">
        {letter}
      </span>
      <span className="text-[11px] uppercase tracking-[0.16em] text-forest-700/70">
        {children}
      </span>
      {left && <span className="h-px w-7 bg-forest-700/30" />}
    </span>
  );
}

function Recipe({
  day,
  name,
  note,
  price,
}: {
  day: string;
  name: string;
  note: string;
  price: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-9 w-9 flex-none place-items-center rounded-md border border-forest-700/15 bg-cream-100 font-serif-display text-[11px] font-semibold tracking-tight text-forest-800">
        {day}
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="font-serif-display text-[15.5px] font-semibold tracking-[-0.01em] text-forest-900 leading-tight"
          dangerouslySetInnerHTML={{ __html: name }}
        />
        <div className="text-[11.5px] text-forest-700/70">{note}</div>
      </div>
      <div className="font-serif-display text-[15px] font-semibold tabular-nums text-forest-900">
        ${price}
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-ember-200 bg-ember-50 px-2.5 py-1 text-[11.5px] tracking-tight text-ember-700">
      {children}
    </span>
  );
}

function ListBlock({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-forest-700/55">
        {title}
      </div>
      <ul className="mt-1.5 space-y-1 text-forest-900">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-2">
            <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] border border-forest-700/30 bg-white" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function QR() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="#FBF8F3">
      {[
        [0, 0, 7, 7],
        [17, 0, 7, 7],
        [0, 17, 7, 7],
      ].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#FBF8F3" />
          <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} fill="#0C3D29" />
          <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} fill="#FBF8F3" />
        </g>
      ))}
      {/* random-looking modules */}
      {[
        [9, 1],
        [10, 2],
        [11, 1],
        [12, 3],
        [13, 1],
        [9, 4],
        [10, 5],
        [12, 5],
        [1, 9],
        [3, 9],
        [5, 9],
        [9, 9],
        [11, 9],
        [13, 9],
        [15, 9],
        [17, 9],
        [19, 9],
        [21, 9],
        [9, 11],
        [11, 11],
        [13, 11],
        [10, 13],
        [12, 13],
        [14, 13],
        [16, 13],
        [9, 15],
        [11, 15],
        [13, 15],
        [17, 17],
        [19, 17],
        [21, 17],
        [18, 19],
        [20, 19],
        [17, 21],
        [19, 21],
        [21, 21],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill="#FBF8F3" />
      ))}
    </svg>
  );
}
