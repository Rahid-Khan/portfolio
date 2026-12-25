import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { origin, portfolio } from "@/lib/data";
import "./globals.css";

const sans = Space_Grotesk({ variable: "--font-sans", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const { personal } = portfolio;
const title = `${personal.name} — AI & ML Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: title, template: `%s | ${personal.name}` },
  description: personal.summary,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: personal.summary,
    type: "website",
    url: "/",
    siteName: personal.name,
    locale: "en_US",
  },
  twitter: { card: "summary", title, description: personal.summary },
};

export const viewport: Viewport = { themeColor: "#f5f5f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
