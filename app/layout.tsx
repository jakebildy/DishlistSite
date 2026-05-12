import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Dishlist for Grocers: Printed meal plans built from your real prices",
  description:
    "Dishlist turns your store's products, weekly deals and prices into printed in-store meal plans with full grocery lists. Help shoppers answer 'what's for dinner' and fill their cart on the way there.",
  metadataBase: new URL("https://dishlist.org"),
  openGraph: {
    title: "Dishlist for Grocers",
    description:
      "Printed in-store meal plans built from your real products, deals and prices. Designed to grow basket size.",
    type: "website",
    siteName: "Dishlist for Grocers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dishlist for Grocers",
    description:
      "Printed in-store meal plans built from your real products, deals and prices.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Kumbh+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream-50 text-forest-900 antialiased">
        {children}
      </body>
    </html>
  );
}
