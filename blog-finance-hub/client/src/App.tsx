import { SiteTranslation } from "./components/LanguagePicker";
import Opening from "./components/Opening";
import SankofaCollection from "./pages/SankofaCollection";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";
import FlowerAnimation from "@/components/FlowerAnimation";
import InteractiveCursor from "@/components/InteractiveCursor";
import NotFound from "@/pages/NotFound";
import { usePageLocation } from "./lib/pageTransitions";
import { lazy, Suspense } from "react";
import { Route, Switch, Router as BrowserRouter, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import Projects from "./pages/Projects";
import Archive from "./pages/Archive";
import FileManager from "./pages/FileManager";
import Portfolio from "./pages/Portfolio";
import Speaking from "./pages/Speaking";
import Contact from "./pages/Contact";
import RAGAssistant from "./pages/projects/RAGAssistant";
import AnomalyDetection from "./pages/projects/AnomalyDetection";
import LLMEvaluation from "./pages/projects/LLMEvaluation";
import RiskTracker from "./pages/projects/RiskTracker";
import WorkflowObservability from "./pages/projects/WorkflowObservability";
const Studio = lazy(() => import("./pages/Studio"));
const Iomega = lazy(() => import("./pages/case-studies/iomega/Iomega"));

function IomegaRoute() {
  return (
    <Suspense fallback={<p role="status" className="container py-12">Loading Iomega analysis…</p>}>
      <Iomega />
    </Suspense>
  );
}

function StudioRoute() {
  return <Suspense fallback={<p role="status" className="container py-12">Loading Studio…</p>}><Studio /></Suspense>;
}
// Preserve the standalone journey and its slide controls without unloading the music.
function Journey() {
  const [, navigate] = useLocation();
  return (
    <iframe title="My learning journey" src="/journey.html" className="w-full h-dvh block border-0"
      onLoad={({ currentTarget }) => {
        currentTarget.contentDocument?.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach(link => {
          link.onclick = event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            navigate(link.pathname + link.hash);
          };
        });
      }}
    />
  );
}

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/studio/:mode/published/:id" component={StudioRoute} />
      <Route path="/studio" component={StudioRoute} />
      <Route path="/case-studies/iomega" nest component={IomegaRoute} />
      <Route path="/sankofa" component={SankofaCollection} />
      <Route path="/journey" component={Journey} />
      <Route path="/projects" component={Projects} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/speaking" component={Speaking} />
      <Route path="/contact" component={Contact} />
      <Route path="/archive" component={Archive} />
      <Route path="/files" component={FileManager} />
      <Route path="/post/:slug" component={BlogPost} />
      <Route path="/projects/rag" component={RAGAssistant} />
      <Route path="/projects/anomaly" component={AnomalyDetection} />
      <Route path="/projects/llm-evaluation" component={LLMEvaluation} />
      <Route path="/projects/risk-tracker" component={RiskTracker} />
      <Route path="/projects/workflow-observability" component={WorkflowObservability} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Opening />
          <Toaster />
          <BrowserRouter hook={usePageLocation}><SiteTranslation /><Router /></BrowserRouter>
          <FlowerAnimation />
          <InteractiveCursor />
          <Analytics />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
