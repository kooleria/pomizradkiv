import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Поміж рядків — нетворкінг для підприємців у Києві",
  description:
    "Офлайн-семінар і нетворкінг для solopreneurs, підприємців та експертів. Київ, липень 2026. AI-матчинг, 60 учасників, 3 кола знайомств.",
  keywords: [
    "нетворкінг Київ",
    "підприємці захід",
    "solopreneur",
    "бізнес-нетворк",
    "Поміж рядків",
  ],
  openGraph: {
    title: "Поміж рядків — нетворкінг для підприємців у Києві",
    description:
      "Офлайн-семінар і нетворкінг. Київ, липень 2026. AI-матчинг, 60 учасників.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Поміж рядків — нетворкінг для підприємців",
    description: "Київ · Липень 2026 · AI-матчинг · 60 учасників",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
