import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function ProjectNav() {
  return (
    <nav aria-label="Site" className="flex flex-wrap items-center justify-between gap-3 text-sm mb-8" style={{ color: "var(--jade)" }}>
      <Link href="/portfolio" className="inline-flex items-center gap-2 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Portfolio
      </Link>
      <Link href="/archive" className="hover:underline">Archive</Link>
    </nav>
  );
}
