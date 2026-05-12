export default function Footer() {
  return (
    <footer className="section pt-12 pb-10 border-t border-forest-700/10 bg-cream-50">
      <div className="container-1200 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <a href="#top" className="flex items-center gap-2 text-forest-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/dishlist-wordmark.svg"
              alt="Dishlist"
              className="h-7 w-auto mix-blend-multiply"
            />
            <span className="rounded-full border border-forest-700/15 bg-white/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-forest-700">
              for Grocers
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm text-forest-800/75">
            Printed in-store meal plans built from your real products, deals
            and prices. Designed to answer the dinner question, and grow the
            basket while it's at it.
          </p>
        </div>

        <Col title="Site">
          <FLink href="#problem">The problem</FLink>
          <FLink href="#product">The meal plan</FLink>
          <FLink href="#how">How it works</FLink>
          <FLink href="#why">Why it works</FLink>
        </Col>
        <Col title="More">
          <FLink href="#placement">Where it lives</FLink>
          <FLink href="#faq">FAQ</FLink>
          <FLink href="mailto:team@dishlist.org">Contact us</FLink>
        </Col>
        <Col title="Sources">
          <FLink href="https://www.fmi.org/our-research/food-industry-facts">
            FMI shopper trends
          </FLink>
          <FLink href="https://progressivegrocer.com/just-time-meal-planning-impacts-food-retail-strategy-0">
            Progressive Grocer
          </FLink>
          <FLink href="https://www.grocerydive.com/news/kroger-jow-shoppable-recipes-grocery-ecommerce-profitability/706931/">
            Grocery Dive
          </FLink>
        </Col>
      </div>

      <div className="container-1200 mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-forest-700/10 pt-6 text-xs text-forest-800/60">
        <span>© {new Date().getFullYear()} Dishlist. All rights reserved.</span>
        <span>
          Industry statistics throughout this site are cited inline from their
          original sources.
        </span>
      </div>
    </footer>
  );
}

function Col({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.16em] text-forest-700/60">
        {title}
      </div>
      <ul className="mt-3 space-y-2">{children}</ul>
    </div>
  );
}

function FLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        className="text-sm text-forest-800/85 hover:text-forest-900"
      >
        {children}
      </a>
    </li>
  );
}
