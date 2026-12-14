import { useEffect, useState } from "react";
import "./languagePicker.css";
import { Languages } from "lucide-react";
import { useLocation } from "wouter";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

declare global {
  interface Window {
    initDeCodesTranslate?: () => void;
  }
  namespace google.translate {
    class TranslateElement {
      constructor(options: {
        pageLanguage: string; autoDisplay: boolean;
      }, id: string);
    }
  }
}

const isPrivate = (path: string) => /^\/(studio|files)(\/|$)/.test(path);
const savedLanguage = () => document.cookie.match(/(?:^|; *)googtrans=\/[^/]+\/([^;]+)/)?.[1];
let widget: Promise<HTMLSelectElement> | undefined;

// Keep Google's own selector and attribution mounted across dialogs and page changes.
function loadWidget() {
  if (widget) return widget;
  widget = new Promise<HTMLSelectElement>((resolve, reject) => {
    const host = document.getElementById("site-translator")!;
    const script = document.createElement("script");
    const observer = new MutationObserver(() => {
      const select = host.querySelector("select");
      if (!select || select.options.length < 2) return;
      select.setAttribute("aria-label", "Language");
      clearTimeout(timeout);
      observer.disconnect();
      resolve(select);
    });
    const fail = () => {
      clearTimeout(timeout);
      observer.disconnect();
      widget = undefined;
      script.remove();
      host.replaceChildren();
      reject(new Error("Translation unavailable"));
    };
    const timeout = window.setTimeout(fail, 15000);
    observer.observe(host, { childList: true, subtree: true });
    window.initDeCodesTranslate = () => {
      try {
        new window.google!.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, host.id);
      } catch { fail(); }
    };
    script.onerror = fail;
    script.src = "https://translate.google.com/translate_a/element.js?cb=initDeCodesTranslate";
    document.head.append(script);
  });
  return widget;
}

export function SiteTranslation() {
  const [path] = useLocation();
  const privatePage = isPrivate(path);
  useEffect(() => {
    if (privatePage) {
      // Unload the third-party script before entering the editor or file manager.
      if (widget) location.reload();
      return;
    }
    const language = savedLanguage();
    if (!language || language === "en") return;
    let active = true;
    loadWidget().then(select => {
      if (!active) return;
      select.value = language;
      if (select.value) select.dispatchEvent(new Event("change", { bubbles: true }));
    }).catch(() => { /* Opening the picker offers a retry. */ });
    return () => { active = false; };
  }, [path, privatePage]);

  return <>
    <div hidden id="translator-home"><div className="notranslate" id="site-translator" /></div>
    {!privatePage && /^\/(projects\/|case-studies\/|journey$|404$)/.test(path) &&
      <div className="language-floating"><LanguagePicker /></div>}
  </>;
}

function searchText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function languageOption(option: HTMLOptionElement) {
  const code = option.value;
  const label = option.text.trim();
  let native = "";
  try {
    native = new Intl.DisplayNames([code], { type: "language", fallback: "none" }).of(code) ?? "";
  } catch {
    // Some Google language codes are not supported by Intl.
  }
  if (native.toLowerCase() === label.toLowerCase()) native = "";
  return { code, label, native, search: searchText(label + " " + native) };
}

function LanguageList({ select }: { select: HTMLSelectElement }) {
  const [query, setQuery] = useState("");
  const [languages] = useState(() => Array.from(select.options)
    .filter(option => option.value && option.value !== "en" && !option.disabled)
    .map(languageOption));
  const term = searchText(query.trim());
  const results = languages.filter(item => item.search.includes(term) || item.code.toLowerCase() === term);

  function choose(code: string) {
    select.value = code;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  return (
    <div className="language-list">
      <input type="search" aria-label="Search languages" placeholder="Search languages"
        value={query} onChange={event => setQuery(event.target.value)}
        onKeyDown={event => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing && results.length === 1) {
            choose(results[0].code);
          }
        }} />
      <ul aria-label="Languages" key={term}>
        {results.map(({ code, label, native }) => (
          <li key={code}>
            <button type="button" onClick={() => choose(code)}>
              <span>{label}</span>
              {native && <span lang={code} dir="auto">{native}</span>}
            </button>
          </li>
        ))}
      </ul>
      {!results.length && <p role="status">No matches. Try another language name.</p>}
    </div>
  );
}

export default function LanguagePicker() {
  const [path] = useLocation();
  const [open, setOpen] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selector, setSelector] = useState<HTMLSelectElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || !slot) return;
    const host = document.getElementById("site-translator")!;
    const home = document.getElementById("translator-home")!;
    slot.append(host);
    let active = true;
    setFailed(false);
    const close = () => {
      setOpen(false);
      // The journey slides live in a separate same-origin document.
      const frame = document.querySelector<HTMLIFrameElement>('iframe[src="/journey.html"]');
      if (frame) frame.contentWindow?.location.reload();
    };
    host.addEventListener("change", close);
    loadWidget().then(select => {
      if (active) setSelector(select);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
      host.removeEventListener("change", close);
      home.append(host);
    };
  }, [open, slot, attempt]);

  if (isPrivate(path)) return null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="language-trigger" aria-label="Translate this page" title="Translate this page">
          <Languages size={20} aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogContent className="language-dialog notranslate">
        <DialogTitle>Choose a language</DialogTitle>
        <DialogDescription>
          Choose a language to translate this page with Google Translate.
        </DialogDescription>
        {selector && <LanguageList select={selector} />}
        {!selector && !failed && <p role="status">Loading languages…</p>}
        {failed && <>
          <p role="alert">Google Translate is unavailable. You can also use Translate in your browser menu.</p>
          <button className="btn btn-primary" onClick={() => setAttempt(value => value + 1)}>Try again</button>
        </>}
        {savedLanguage() && <button className="btn btn-primary" onClick={() => {
          for (const domain of ["", "; domain=" + location.hostname, "; domain=decodes.space"]) {
            document.cookie = "googtrans=; Max-Age=0; path=/" + domain;
          }
          location.reload();
        }}>English · Show original</button>}
        <div ref={setSlot} />
      </DialogContent>
    </Dialog>
  );
}
