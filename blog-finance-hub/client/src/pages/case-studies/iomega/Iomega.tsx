import { Helmet } from "react-helmet";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import NotFound from "@/pages/NotFound";
import CompetitorAnalysis from "./CompetitorAnalysis";
import LeverageAnalysis from "./LeverageAnalysis";
import LiquidityAnalysis from "./LiquidityAnalysis";
import Overview from "./Overview";
import RawData from "./RawData";
import RDComparison from "./RDComparison";
import SurvivalAnalysis from "./SurvivalAnalysis";
import "./iomega.css";

const sections = [
  { path: "/", label: "Overview", component: Overview },
  { path: "/liquidity", label: "Liquidity", component: LiquidityAnalysis },
  { path: "/leverage", label: "Leverage", component: LeverageAnalysis },
  { path: "/competitors", label: "Competitors", component: CompetitorAnalysis },
  { path: "/rd-comparison", label: "R&D Analysis", component: RDComparison },
  { path: "/survival-analysis", label: "Survival Analysis", component: SurvivalAnalysis },
  { path: "/data", label: "Raw Data", component: RawData },
];

export default function Iomega() {
  const [location] = useLocation();
  const currentPath = location.replace(/\/$/, "") || "/";
  const activeSection = sections.find(({ path }) => path === currentPath);
  const Section = activeSection?.component;

  return (
    <div className="iomega-report min-h-screen">
      <Helmet>
        <title>{activeSection ? `${activeSection.label} | Iomega Financial Analysis | DeCodes Life` : "Page Not Found | Iomega Financial Analysis"}</title>
        <meta name="description" content="Iomega Corporation financial analysis, 1995–2007, covering liquidity, leverage, R&D investment, and competitors." />
      </Helmet>
      <header className="border-b bg-background">
        <div className="container space-y-4 py-5">
          <Link href="~/portfolio" className="text-sm underline underline-offset-4">
            Back to portfolio
          </Link>
          <Link href="~/archive" className="ml-5 text-sm underline underline-offset-4">Archive</Link>
          <nav aria-label="Iomega analysis sections" className="flex flex-wrap gap-2">
            {sections.map(({ path, label }) => (
              <Link
                key={path}
                href={path}
                aria-current={currentPath === path ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium",
                  currentPath === path ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {Section ? (
        <main className="container py-8">
          <Section />
        </main>
      ) : <NotFound />}
    </div>
  );
}
