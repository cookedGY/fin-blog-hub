import "./musicControls.css";

const widgetSelector =
  ".commonninja_component.pid-b0c8955a-8175-4f9b-9659-f9e64d18ca95";
// Keep the original credit in place, including when the SDK redraws its contents.
const widgetStyles = `
a:is([href*="commoninja.com"], [href*="commonninja.com"]) { position: static !important; }
/* Some versions expose only the vendor controls, not a media element. */
:host([data-compact][data-show-player]) .audio-player-container:not(:has(a:is([href*="commoninja.com"], [href*="commonninja.com"]))) {
  position: fixed !important;
  inset: auto 16px 90px auto !important;
  max-width: calc(100vw - 32px) !important;
  max-height: 65vh;
  overflow: auto;
  z-index: 40;
}
:host([data-compact]:not([data-show-player])) .audio-player-container:not(:has(a:is([href*="commoninja.com"], [href*="commonninja.com"]))) {
  display: none !important;
}
`;

// Keep playback and track selection in the vendor widget. If its markup
// changes, leave the full player visible instead of showing a dead button.
function attachPlaybackButton(shadow: ShadowRoot) {
  const controls = document.createElement("div");
  controls.id = "decodes-controls";
  const toggle = document.createElement("button");
  const mute = document.createElement("button");
  toggle.type = "button";
  toggle.title = "Music controls";
  toggle.setAttribute("aria-label", toggle.title);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "decodes-level");
  mute.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 8h4l6-5v18l-6-5H2z"/>
    <path class="waves" d="M15 7q5 5 0 10l-1.4-1.4q3.6-3.6 0-7.2zM18 4q8 8 0 16l-1.4-1.4q6.6-6.6 0-13.2z"/>
    <path class="cross" d="M15 8l3 3 3-3 1.4 1.4-3 3 3 3-1.4 1.4-3-3-3 3-1.4-1.4 3-3-3-3z"/>
  </svg>`;
  const panel = document.createElement("div");
  panel.id = "decodes-level";
  panel.inert = true;
  mute.type = "button";
  toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 5v11.3A4.8 4.8 0 0 0 6 16c-2.2 0-4 1.35-4 3s1.8 3 4 3 4-1.35 4-3V9l10-2v7.3a4.8 4.8 0 0 0-2-.3c-2.2 0-4 1.35-4 3s1.8 3 4 3 4-1.35 4-3V2Z"/>
  </svg>`;
  const level = document.createElement("input");
  level.type = "range";
  level.setAttribute("aria-label", "Music volume");
  const button = document.createElement("button");
  button.id = "decodes-playback";
  button.type = "button";
  panel.append(button, mute, level);
  controls.append(toggle, panel);
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  const cancelClose = () => clearTimeout(closeTimer);
  const setOpen = (open: boolean) => {
    cancelClose();
    const native = !shadow.querySelector("audio");
    shadow.host.toggleAttribute("data-show-player", open && native);
    panel.inert = !open || native;
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.onclick = () => setOpen(toggle.getAttribute("aria-expanded") !== "true");
  const collapse = () => {
    if (shadow.activeElement || controls.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    setOpen(false);
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer = setTimeout(collapse, 1500);
  };
  // A range commits on release. Keep it open throughout a slow drag.
  const onChange = (event: Event) => {
    if (event.target instanceof HTMLInputElement && event.target.type === "range") closeSoon();
  };
  const onKey = (event: Event) => {
    if (event instanceof KeyboardEvent && event.key === "Escape") collapse();
  };
  controls.addEventListener("keydown", onKey);
  controls.addEventListener("pointerdown", cancelClose);
  controls.addEventListener("focusin", cancelClose);
  controls.addEventListener("change", onChange);
  shadow.host.addEventListener("keydown", onKey);
  shadow.addEventListener("pointerdown", cancelClose);
  shadow.addEventListener("focusin", cancelClose);
  shadow.addEventListener("change", onChange);
  const closeOutside = (event: Event) => {
    const path = event.composedPath();
    if (!path.includes(shadow.host) && !path.includes(controls)) setOpen(false);
  };
  document.addEventListener("pointerdown", closeOutside, true);
  document.addEventListener("focusin", closeOutside, true);
  let lastVolume = 1;
  mute.onclick = () => {
    const audio = shadow.querySelector("audio");
    if (!audio) return;
    if (!audio.volume) {
      audio.volume = lastVolume;
      audio.muted = false;
    } else audio.muted = !audio.muted;
    closeSoon();
  };
  level.oninput = () => {
    const audio = shadow.querySelector("audio");
    if (!audio) return;
    audio.volume = level.valueAsNumber / 100;
    audio.muted = !audio.volume;
  };
  const findControl = () => shadow.querySelector<HTMLButtonElement>(
    '.audio-player-container button:is([aria-label="play" i], [aria-label="pause" i], [title="play" i], [title="pause" i], .play-pause, .play-pause-button)'
  );
  const sync = () => {
    const audio = shadow.querySelector("audio");
    const control = findControl();
    const ready = Boolean(audio?.currentSrc || audio?.src || audio?.querySelector("source[src]"));
    const label = control?.getAttribute("aria-label") || control?.title || "";
    const compact = Boolean(ready || (control && (audio || /^(play|pause)$/i.test(label))));
    shadow.host.toggleAttribute("data-compact", compact);
    if (!compact) {
      setOpen(false);
      controls.remove();
      return;
    }
    if (audio && !toggle.hasAttribute("aria-controls")) {
      toggle.setAttribute("aria-controls", panel.id);
      setOpen(false);
    } else if (!audio && toggle.hasAttribute("aria-controls")) {
      toggle.removeAttribute("aria-controls");
      setOpen(false);
    }
    if (audio?.volume) lastVolume = audio.volume;
    const silent = Boolean(audio && (audio.muted || !audio.volume));
    mute.toggleAttribute("data-muted", silent);
    mute.title = silent ? "Unmute music" : "Mute music";
    mute.setAttribute("aria-label", mute.title);
    if (audio) level.value = String(silent ? 0 : Math.round(audio.volume * 100));
    const playing = audio ? !audio.paused && !audio.ended : /^pause$/i.test(label);
    button.toggleAttribute("data-playing", playing);
    button.title = playing ? "Pause audio" : "Play audio";
    button.setAttribute("aria-label", button.title);
    if (!controls.isConnected) document.body.append(controls);
  };
  button.onclick = () => {
    const control = findControl();
    const audio = shadow.querySelector("audio");
    if (control) control.click();
    else if (audio?.paused) void audio.play().catch(sync);
    else audio?.pause();
    closeSoon();
  };
  const observer = new MutationObserver(sync);
  observer.observe(shadow, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ["src", "aria-label", "title"],
  });
  const events = ["volumechange", "play", "pause", "ended", "loadedmetadata", "emptied"];
  for (const event of events) shadow.addEventListener(event, sync, true);
  sync();
  return () => {
    observer.disconnect();
    shadow.host.removeEventListener("keydown", onKey);
    shadow.removeEventListener("pointerdown", cancelClose);
    shadow.removeEventListener("focusin", cancelClose);
    shadow.removeEventListener("change", onChange);
    for (const event of events) shadow.removeEventListener(event, sync, true);
    document.removeEventListener("pointerdown", closeOutside, true);
    document.removeEventListener("focusin", closeOutside, true);
    setOpen(false);
    controls.remove();
    shadow.host.removeAttribute("data-compact");
  };
}

export function connectAudioWidget() {
  const footer = document.getElementById("music-footer");
  if (!footer || !("adoptedStyleSheets" in ShadowRoot.prototype)) return;

  // A constructed stylesheet survives replacement of the vendor's shadow children.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(widgetStyles);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let detach: (() => void) | undefined;
  let current: ShadowRoot | undefined;
  let attempts = 0;
  const apply = () => {
    clearTimeout(timer);
    const shadow = footer.querySelector(widgetSelector)?.shadowRoot;
    if (current && current !== shadow) {
      detach?.();
      current = undefined;
    }
    if (!shadow) {
      if (++attempts < 120) timer = setTimeout(apply, 500);
      return;
    }
    if (current === shadow) return;
    attempts = 0;
    current = shadow;
    shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sheet];
    const removeControls = attachPlaybackButton(shadow);
    detach = () => {
      removeControls();
      shadow.adoptedStyleSheets = shadow.adoptedStyleSheets.filter(item => item !== sheet);
    };
  };
  const observer = new MutationObserver(apply);
  observer.observe(footer, { childList: true, subtree: true });
  apply();
  return () => {
    observer.disconnect();
    clearTimeout(timer);
    detach?.();
  };
}
