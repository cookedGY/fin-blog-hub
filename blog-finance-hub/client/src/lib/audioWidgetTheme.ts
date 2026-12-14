const widgetSelector =
  ".commonninja_component.pid-b0c8955a-8175-4f9b-9659-f9e64d18ca95";
const styleId = "decodes-audio-theme";

// The vendor renders into an open shadow root; document styles cannot reach it.
// Use its semantic classes, rather than generated styled-component names.
const widgetStyles = `
/* The widget and its attribution belong after #root. Only playback floats. */
:host([data-compact]) {
  display: block !important;
  position: static !important;
  width: auto !important;
  height: auto !important;
  padding: 20px 76px max(24px, env(safe-area-inset-bottom)) !important;
  background: #fff5f8 !important;
  text-align: center;
}
:host([data-compact][data-decodes-theme="dark"]) {
  background: #342631 !important;
}
:host([data-compact]) .audio-player-container {
  display: none !important;
}
#decodes-playback {
  position: fixed;
  inset: auto max(16px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom)) auto;
  z-index: 40;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  padding: 0;
  border: 1px solid #96476040;
  border-radius: 50%;
  background: #f4c3d15e;
  backdrop-filter: blur(14px);
  color: #693546;
  box-shadow: 0 3px 12px #5224370d;
  cursor: pointer;
}
:host([data-decodes-theme="dark"]) #decodes-playback {
  background: #553043dc;
  color: #ffcade;
  border-color: #ffcade66;
}
#decodes-playback:hover { filter: brightness(1.1); }
#decodes-playback:focus-visible { outline: 3px solid currentColor; outline-offset: -6px; }
#decodes-playback::before {
  content: "";
  width: 14px;
  height: 16px;
  background: currentColor;
  transform: translateX(2px);
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
#decodes-playback[data-playing]::before {
  transform: none;
  clip-path: polygon(0 0, 35% 0, 35% 100%, 65% 100%, 65% 0, 100% 0, 100% 100%, 0 100%);
}

:host([data-decodes-theme="dark"]) .audio-player-container {
  background: #20252d !important;
  border-color: #80556e !important;
  box-shadow: 0 8px 28px #0005 !important;
}
:host([data-decodes-theme="dark"]) .audio-list-wrapper {
  background: #302735 !important;
}
:host([data-decodes-theme="dark"]) .audio-player-container :is(p, h5, button) {
  color: #f9eaf2 !important;
}
:host([data-decodes-theme="dark"]) .audio-player-container :is(h4, button.active) {
  color: #ff9acb !important;
}
:host([data-decodes-theme="dark"]) button .svg-element {
  color: inherit !important;
}
:host([data-decodes-theme="dark"]) button svg path {
  fill: currentColor !important;
}
:host([data-decodes-theme="dark"]) .rc-slider-rail {
  background: #80556e !important;
}
:host([data-decodes-theme="dark"]) :is(.rc-slider-track, .rc-slider-handle) {
  background: #ff9acb !important;
}
:host([data-decodes-theme="dark"]) .volume-slider {
  background: #302735 !important;
}
:host([data-decodes-theme="dark"]) input[type="range"] {
  accent-color: #ff9acb;
}
:host([data-decodes-theme="dark"]) .audio-player-container :focus-visible {
  outline: 2px solid #ff9acb !important;
  outline-offset: 3px;
}
`;

// Keep playback and track selection in the vendor widget. If its markup
// changes, leave the full player visible instead of showing a dead button.
function attachPlaybackButton(shadow: ShadowRoot) {
  const button = document.createElement("button");
  button.id = "decodes-playback";
  button.type = "button";
  const findControl = () => shadow.querySelector<HTMLButtonElement>(
    '.audio-player-container button:is([aria-label="play" i], [aria-label="pause" i], [title="play" i], [title="pause" i], .play-pause, .play-pause-button)'
  );
  const sync = () => {
    const audio = shadow.querySelector("audio");
    const control = findControl();
    const label = control?.getAttribute("aria-label") || control?.title;
    const ready = Boolean(audio?.currentSrc || audio?.src || audio?.querySelector("source[src]"));
    const compact = ready || Boolean(control && (audio || /^(play|pause)$/i.test(label || "")));
    shadow.host.toggleAttribute("data-compact", compact);
    if (!compact) {
      button.remove();
      return;
    }
    const playing = audio ? !audio.paused && !audio.ended : label?.toLowerCase() === "pause";
    button.toggleAttribute("data-playing", playing);
    button.title = playing ? "Pause audio" : "Play audio";
    button.setAttribute("aria-label", button.title);
    if (!button.isConnected) shadow.append(button);
  };
  button.onclick = () => {
    const control = findControl();
    const audio = shadow.querySelector("audio");
    if (control) control.click();
    else if (audio?.paused) void audio.play().catch(sync);
    else audio?.pause();
  };
  const observer = new MutationObserver(records => {
    if (records.some(record => record.target !== button)) sync();
  });
  observer.observe(shadow, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ["src", "aria-label", "title"],
  });
  const events = ["play", "pause", "ended", "loadedmetadata", "emptied"];
  for (const event of events) shadow.addEventListener(event, sync, true);
  sync();
  return () => {
    observer.disconnect();
    for (const event of events) shadow.removeEventListener(event, sync, true);
    button.remove();
    shadow.host.removeAttribute("data-compact");
  };
}

export function syncAudioWidgetTheme(theme: "light" | "dark") {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let detach: (() => void) | undefined;
  let attempts = 0;
  const apply = () => {
    const host = document.querySelector(widgetSelector);
    host?.setAttribute("data-decodes-theme", theme);
    const shadow = host?.shadowRoot;
    if (shadow) {
      if (!shadow.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = widgetStyles;
        shadow.append(style);
      }
      detach = attachPlaybackButton(shadow);
    } else if (++attempts < 120) {
      // The deferred SDK loads asynchronously. Stop after a minute if blocked.
      timer = setTimeout(apply, 500);
    }
  };
  apply();
  return () => {
    clearTimeout(timer);
    detach?.();
  };
}
