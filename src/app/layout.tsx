
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const BASE_URL = "https://business-exit-blueprint-git-staging-download-tests-akash-039b.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Venture Exit Pro | US Small Business Exit Planning Toolkit",
    template: "%s | Venture Exit Pro",
  },

  description:
    "Explore an educational business exit planning toolkit for US small business owners, including a PDF master guide, Excel readiness workbook, and 15 editable Word templates.",

  applicationName: "Venture Exit Pro",

  keywords: [
    "business exit planning",
    "small business exit strategy",
    "business exit readiness",
    "business succession planning",
    "business sale preparation",
    "small business owner toolkit",
  ],

  openGraph: {
    title: "Venture Exit Pro",
    description:
      "Organize your business records and prepare for future exit planning with a practical educational toolkit.",
    url: BASE_URL,
    siteName: "Venture Exit Pro",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Venture Exit Pro",
    description:
      "An educational exit planning toolkit for US small business owners.",
  },

  robots: {
    index: false,
    follow: false,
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
