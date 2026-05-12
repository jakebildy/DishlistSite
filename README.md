# Dishlist for Grocers — Landing Page

A B2B landing page targeted at grocery store decision makers (VPs of Digital,
Loyalty, Merchandising). Sells Dishlist's ML‑powered meal planning platform that
uses retailer SKU + price + promo + loyalty data to lift basket size.

Built with:

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- Zero JS frameworks beyond React; everything is component‑based and
  copy‑paste‑able into another app.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Project layout

```
app/
├── layout.tsx          # Root layout, fonts, metadata
├── page.tsx            # Landing composition
├── globals.css         # Tailwind + custom utilities
└── components/
    ├── Navbar.tsx
    ├── Logo.tsx
    ├── Hero.tsx
    ├── HeroMockup.tsx          # Animated console mockup
    ├── LogoCloud.tsx           # Trusted-by marquee
    ├── ProblemSolution.tsx
    ├── HowItWorks.tsx
    ├── ImpactSection.tsx       # Metrics + custom SVG line chart
    ├── Personalization.tsx
    ├── Integrations.tsx        # Dark integrations section
    ├── ROICalculator.tsx       # Live, interactive
    ├── FAQ.tsx                 # Accordion
    ├── DemoCTA.tsx             # Demo request form
    └── Footer.tsx
```

## Design notes

- **Palette** — `forest` (deep emerald, trust + food) and `ember` (warm
  coral, savings + flyers).
- **Type** — Inter (variable). Display sizes use tight tracking for editorial
  feel.
- **Tone** — buyer‑first: focuses on basket lift, ROI, integrations, and data
  governance. Avoids fluffy AI marketing.
- **Sections in narrative order**:
  1. Hero (value prop + live mockup + headline metrics)
  2. Trusted-by marquee
  3. Problem ↔ Solution
  4. How it works
  5. Impact (with pilot chart)
  6. Personalization (loyalty integration)
  7. Integrations + governance
  8. ROI calculator (interactive sliders)
  9. FAQ
  10. Demo CTA + footer

## Customizing

- Brand colors → `tailwind.config.ts` (`forest`, `ember`, `cream`).
- Hero metrics & copy → `app/components/Hero.tsx`.
- Pilot chart numbers → `app/components/ImpactSection.tsx` (`control` /
  `treat` arrays).
- ROI default assumptions → `app/components/ROICalculator.tsx`.
- Form submission is a stub — wire it up to your CRM in
  `DemoCTA.tsx` `onSubmit`.
