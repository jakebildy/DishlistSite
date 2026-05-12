"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What exactly does a Dishlist plan look like?",
    a: "One sheet of paper — front and back if you'd like — with a week of dinners, the ingredients you need, the deals you're running this week, and a per-meal cost. It's designed to look like something a thoughtful neighbor wrote, not a marketing ad. The shopper grabs it on the way in and walks the aisles with it.",
  },
  {
    q: "Why printed? Isn't everything moving digital?",
    a: "Print is still where most US grocery shoppers actually plan: industry research consistently shows roughly 8 in 10 shoppers check circulars for weekly grocery deals, and about 74% consult their print circular for lower-priced specials. We meet shoppers in the format they already use — and the same plan flows to a phone via QR for anyone who'd rather have it digitally.",
  },
  {
    q: "How does it use our real prices and deals?",
    a: "We ingest your SKU catalog, weekly flyer, and live pricing — plus, optionally, loyalty offers. Dishlist only ever uses ingredients you actually carry, and prefers items that are on sale this week. Plans regenerate every week with your new flyer.",
  },
  {
    q: "Is this proven to lift basket size?",
    a: "We won't fabricate a number for you. The mechanism behind it is well documented though: shoppable recipe platforms in online grocery already fill the cart with the full ingredient list of a meal (Jow's shoppable recipes place an average of 70% of products in the cart at checkout, for example), and a printed in-store version of the same idea is designed to do the equivalent in person. We'd love to scope a measured pilot with you.",
  },
  {
    q: "What do you need from us to run a pilot?",
    a: "Three things: a SKU file, your weekly pricing / promo feed, and a destination for the plans (a rack at the entrance, a slot in the flyer, or a register hand-off). Loyalty data is optional but helps with personalization. Standard CSV / JSON works.",
  },
  {
    q: "Will it push shoppers toward only the cheapest items?",
    a: "No. The optimizer respects margin and merchandising guardrails you set per category. You can weight house brands, fresh, and high-velocity SKUs to steer the plan toward your strategy — Dishlist isn't trying to shrink the basket, it's trying to fill it.",
  },
  {
    q: "Where does shopper data live?",
    a: "Dishlist is purpose-built for retailer deployments. Loyalty data is processed under your DPA, hashed at ingest, and never used to train cross-retailer models. Your shopper graph stays yours.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section py-20 md:py-28 border-t border-forest-700/10"
    >
      <div className="container-1200 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-4 font-serif-display text-[34px] md:text-[44px] leading-[1.05] tracking-[-0.02em] font-semibold text-forest-900">
            The questions buyers ask us first.
          </h2>
          <p className="mt-5 text-forest-800/80 leading-relaxed">
            Don't see your question? Bring it to the meeting. We keep these
            conversations concrete — and we don't make things up.
          </p>
        </div>
        <div className="lg:col-span-8 divide-y divide-forest-700/10 rounded-3xl border border-forest-700/10 bg-white">
          {FAQS.map((f, i) => (
            <FaqRow key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqRow({
  q,
  a,
  defaultOpen,
}: {
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="block w-full px-5 py-5 text-left"
      aria-expanded={open}
    >
      <div className="flex items-start justify-between gap-6">
        <span className="font-serif-display text-[17px] font-semibold tracking-[-0.01em] text-forest-900">
          {q}
        </span>
        <span
          className={`grid h-7 w-7 flex-none place-items-center rounded-full border border-forest-700/15 transition ${
            open ? "rotate-45 bg-forest-700 text-cream-50" : "bg-white text-forest-700"
          }`}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </div>
      <div
        className={`grid transition-all duration-300 ${
          open ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[14.5px] leading-relaxed text-forest-800/80 max-w-2xl">
            {a}
          </p>
        </div>
      </div>
    </button>
  );
}
