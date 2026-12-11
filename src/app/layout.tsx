import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { profile } from "@/data/portfolio";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const title = `${profile.name} | ${profile.title}`;
const description = "Hiral Waghela’s portfolio, featuring experience in recruitment coordination, HR administration, client relationships, and business operations.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website", locale: "en_IN" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
