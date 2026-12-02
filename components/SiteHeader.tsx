/* eslint-disable @next/next/no-html-link-for-pages -- Native fragment navigation replaces an existing hash. */
import Link from "next/link";
import { portfolio } from "@/lib/data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link prefetch={false} className="brand" href="/" aria-label="Rahid Khan home">
          <span className="monogram" aria-hidden="true">RK</span>
          <span className="brand-name">{portfolio.personal.name}</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="/#projects">Work</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
          <a className="nav-resume" href={portfolio.resume.pdfUrl}>Résumé</a>
        </nav>
      </div>
    </header>
  );
}
