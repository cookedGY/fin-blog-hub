import { useState } from "react";
import { Globe } from "lucide-react";
import Sankofa from "./Sankofa";
import "./opening.css";

export default function Opening() {
  const [visible, setVisible] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!visible) return null;
  return (
    <div className="site-opening" aria-hidden="true"
      onAnimationEnd={event => {
        if (event.currentTarget === event.target) setVisible(false);
      }}>
      <div className="opening-mark">
        <span className="opening-ring" />
        <Globe className="opening-globe" strokeWidth={1} />
        <svg className="opening-lock" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
          <path d="M19 34V20a13 13 0 0 1 26 0v10" />
          <rect x="12" y="30" width="40" height="29" rx="8" />
          <circle cx="32" cy="42" r="3" fill="currentColor" stroke="none" />
          <path d="M32 42v6" />
        </svg>
        <Sankofa className="opening-bird" decorative />
      </div>
      <div className="opening-brand">De<i>Codes</i> Life</div>
      <div className="opening-caption">Decoding…</div>
    </div>
  );
}
