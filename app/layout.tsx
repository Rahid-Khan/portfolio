import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { origin, portfolio } from "@/lib/data";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const { personal } = portfolio;
const title = `${personal.name} | ${personal.title}`;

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

export const viewport: Viewport = { themeColor: "#101716" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="container footer-inner">
            <Link prefetch={false} href="/">{personal.name}</Link>
            <span>{personal.location}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
