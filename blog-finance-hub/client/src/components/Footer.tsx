import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import Sankofa from "./Sankofa";

export default function Footer() {
  const [location] = useLocation();
  const SectionLink = location === "/" ? "a" : Link;
  const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });

  return (
    <footer className="site-footer">
      <div className="footer-links">
        <div className="footer-signature">
          <Link href="/" className="footer-logo notranslate" onClick={toTop}>
            <Sankofa className="footer-emblem" decorative />
            <span>DeCodes Life<small>by Dekena Wade</small></span>
          </Link>
          <p>Decoding life one spreadsheet, passport stamp, and plot twist at a time.</p>
        </div>
        <nav aria-label="Explore">
          <h2>Explore</h2>
          <Link href="/portfolio" onClick={toTop}>About Me &amp; Portfolio</Link>
          <Link href="/speaking" onClick={toTop}>Speaking</Link>
          <SectionLink href="/#latest">Articles</SectionLink>
        </nav>
        <nav aria-label="Connect">
          <h2>Connect</h2>
          <a href="https://www.linkedin.com/in/dekenawade" target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <a href="https://twitter.com/dekenawade" target="_blank" rel="noopener noreferrer">
            X / Twitter <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <Link href="/contact" onClick={toTop}>Contact</Link>
        </nav>
      </div>
      <div className="footer-credits">
        <span>© {new Date().getFullYear()} DeCodes Life</span>
        <span>Built with love, bubble tea, and Google Sheets.</span>
        <span>All opinions are my own.</span>
      </div>
    </footer>
  );
}
