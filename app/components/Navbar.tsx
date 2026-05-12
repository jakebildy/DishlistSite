"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#problem", label: "The problem" },
  { href: "#product", label: "The meal plan" },
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why it works" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? "border-b border-forest-700/10 shadow-soft"
          : "border-b border-forest-700/5"
      }`}
    >
      <div className="container-1200 flex items-center justify-between px-6 py-3 md:px-10 lg:px-14">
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

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-forest-800/80 transition hover:text-forest-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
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
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden rounded-full border border-forest-700/15 bg-white p-2 text-forest-800"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6l-12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-forest-700/10 bg-white">
          <div className="container-1200 px-6 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-forest-800 hover:bg-cream-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href="mailto:team@dishlist.org"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Contact us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
