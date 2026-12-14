import { navigate, usePathname, type BrowserLocationHook } from "wouter/use-browser-location";
import "./pageTransitions.css";

const effects = ["keyhole", "petals", "layers"] as const;
type Effect = typeof effects[number];
let remaining: Effect[] = [];
let previous: Effect | undefined;

function nextEffect() {
  if (!remaining.length) remaining = [...effects];
  const choices = remaining.filter(effect => effect !== previous);
  previous = choices[Math.floor(Math.random() * choices.length)];
  remaining.splice(remaining.indexOf(previous), 1);
  return previous;
}

let active: ViewTransition | undefined;
const navigateWithMotion: typeof navigate = (to, options) => {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches ||
      new URL(to, location.href).pathname === location.pathname) {
    navigate(to, options);
    return;
  }

  active?.skipTransition();
  const root = document.documentElement;
  root.dataset.motion = nextEffect();
  const transition = document.startViewTransition(() => navigate(to, options));
  active = transition;
  transition.finished.finally(() => {
    if (active === transition) {
      delete root.dataset.motion;
      active = undefined;
    }
  });
};

export const usePageLocation: BrowserLocationHook = options => [
  usePathname(options), navigateWithMotion,
];
