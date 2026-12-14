export default function Sankofa({ className, decorative = false }: { className: string; decorative?: boolean }) {
  return (
    <svg viewBox="0 0 160 160" className={className} role={decorative ? undefined : "img"} aria-hidden={decorative}
      aria-label={decorative ? undefined : "Sankofa bird stepping forward with its head turned back to retrieve an egg"}>
      <circle cx="80" cy="80" r="76" fill="none" stroke="currentColor" opacity=".35" />
      <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeDasharray="1 6" />
      <g stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M77 104l-14 23h15m11-23 12 19h16" />
        <path d="M48 88Q23 81 23 60q20 4 33 19M49 94Q27 96 20 82l24 3" />
        <path d="M108 93C151 49 107 16 75 41" strokeWidth="12" />
      </g>
      <g fill="currentColor">
        <path d="M35 80Q63 63 87 69Q113 78 126 65Q118 109 85 112Q52 113 35 80Z" />
        <ellipse cx="73" cy="42" rx="16" ry="12" />
        <path d="M63 39L42 53L65 49Z" />
      </g>
      <circle cx="68" cy="40" r="2.7" fill="var(--sankofa-gold)" />
      <ellipse cx="45" cy="60" rx="7" ry="9" fill="var(--sankofa-gold)" />
      <path d="M51 82Q76 66 100 89Q85 112 51 82ZM65 83l22 7"
        fill="none" stroke="var(--sankofa-gold)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
