import { useEffect, useState } from "react";

// Accessibility settings, saved between visits in localStorage ("ea-a11y") and applied as
// attributes on <html> so plain CSS can react to them. index.html applies the saved values
// before React loads, so the page never flashes with the wrong settings.
//
//   size     "normal" | "large" | "xlarge"   -> data-size
//   contrast boolean                          -> data-contrast="high"
//   font     boolean (easy-to-read font)      -> data-font="readable"
//   spacing  boolean (wider text spacing)     -> data-spacing="wide"
//   links    boolean (highlight links)        -> data-links="highlight"
//   motion   boolean (stop animations)        -> data-motion="off"
//   cursor   boolean (large cursor)           -> data-cursor="big"
//   guide    boolean (reading guide)          -> handled by <ReadingGuide />
export const DEFAULTS = {
  size: "normal", contrast: false, font: false, spacing: false, links: false, motion: false, cursor: false, guide: false,
};

const ATTRS = {
  contrast: ["data-contrast", "high"],
  font: ["data-font", "readable"],
  spacing: ["data-spacing", "wide"],
  links: ["data-links", "highlight"],
  motion: ["data-motion", "off"],
  cursor: ["data-cursor", "big"],
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem("ea-a11y") || "{}");
    // Older versions saved text size and contrast separately.
    if (!saved.size && localStorage.getItem("ea-size")) saved.size = localStorage.getItem("ea-size");
    if (saved.contrast === undefined && localStorage.getItem("ea-contrast") === "high") saved.contrast = true;
    return { ...DEFAULTS, ...saved };
  } catch {
    return { ...DEFAULTS };
  }
}

function apply(s) {
  const root = document.documentElement;
  if (s.size === "normal") root.removeAttribute("data-size");
  else root.setAttribute("data-size", s.size);
  for (const [key, [attr, value]] of Object.entries(ATTRS)) {
    if (s[key]) root.setAttribute(attr, value);
    else root.removeAttribute(attr);
  }
}

// One shared store, so the utility bar, the settings panel and the reading guide stay in sync.
let state = typeof window === "undefined" ? { ...DEFAULTS } : load();
const listeners = new Set();

function setState(patch) {
  state = { ...state, ...patch };
  apply(state);
  try { localStorage.setItem("ea-a11y", JSON.stringify(state)); } catch { /* storage unavailable */ }
  listeners.forEach((fn) => fn(state));
}

export function useDisplaySettings() {
  const [s, setS] = useState(state);
  useEffect(() => {
    listeners.add(setS);
    setS(state);
    return () => listeners.delete(setS);
  }, []);
  return {
    settings: s,
    set: (key, value) => setState({ [key]: value }),
    toggle: (key) => setState({ [key]: !state[key] }),
    reset: () => setState({ ...DEFAULTS }),
    changed: Object.keys(DEFAULTS).some((k) => s[k] !== DEFAULTS[k]),
  };
}
