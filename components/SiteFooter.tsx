import Link from "next/link";
import { portfolio } from "@/lib/data";

export function SiteFooter() {
  const { personal } = portfolio;

  return (
    <footer className="site-footer">
      <div className="footer-cat" aria-hidden="true">
        <svg viewBox="0 0 120 72" width="112" height="68">
          <path d="M18 70c2-18 10-30 22-36l-8-22 18 12c6-3 14-3 20 0l18-12-8 22c12 6 20 18 22 36" fill="#111" />
          <circle cx="48" cy="40" r="3.2" fill="#b5f80f" />
          <circle cx="72" cy="40" r="3.2" fill="#b5f80f" />
          <path d="M54 50c4 4 8 4 12 0" fill="none" stroke="#f5f5f2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-mark">RK</span>
          <span>{personal.name}</span>
        </div>
        <p>{personal.title} — {personal.location}</p>
        <Link prefetch={false} href="/#top">Back to top ↑</Link>
      </div>
    </footer>
  );
}
