
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://business-exit-blueprint.vercel.app"),

  title: {
    default: "Business Exit Blueprint | US Small Business Exit Planning Toolkit",
    template: "%s | Business Exit Blueprint",
  },

  description:
    "Explore an educational business exit planning toolkit for US small business owners, including a PDF master guide, Excel readiness workbook, and 15 editable Word templates.",

  applicationName: "Business Exit Blueprint",

  keywords: [
    "business exit planning",
    "small business exit strategy",
    "business exit readiness",
    "business succession planning",
    "business sale preparation",
    "small business owner toolkit",
  ],

  openGraph: {
    title: "Business Exit Blueprint",
    description:
      "Organize your business records and prepare for future exit planning with a practical educational toolkit.",
    url: "https://business-exit-blueprint.vercel.app",
    siteName: "Business Exit Blueprint",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Business Exit Blueprint",
    description:
      "An educational exit planning toolkit for US small business owners.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
