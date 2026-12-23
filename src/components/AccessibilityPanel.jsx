import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Accessibility, BookOpenText, Contrast, Link2, MousePointer2, PauseCircle, RotateCcw, Rows3, Type, X,
} from "lucide-react";
import { useDisplaySettings } from "../hooks/useDisplaySettings.js";
import ReadingGuide from "./ReadingGuide.jsx";

export const SIZES = [
  // Names start with the visible label, so voice-control users can say "click A plus".
  { value: "normal", label: "A", name: "A, normal text size" },
  { value: "large", label: "A+", name: "A+, large text size" },
  { value: "xlarge", label: "A++", name: "A++, extra large text size" },
];

const TOGGLES = [
  { key: "contrast", icon: Contrast, title: "High contrast", text: "Yellow text on black. Easier for low vision." },
  { key: "font", icon: Type, title: "Easy-to-read font", text: "Clearer letter shapes. Helps with low vision and dyslexia." },
  { key: "spacing", icon: Rows3, title: "More space between lines", text: "Wider spacing between lines, letters and words." },
  { key: "links", icon: Link2, title: "Highlight links", text: "Makes every link and button stand out." },
  { key: "guide", icon: BookOpenText, title: "Reading guide", text: "Dims the screen except the line you are reading." },
  { key: "cursor", icon: MousePointer2, title: "Large cursor", text: "A bigger mouse pointer that is easier to see." },
  { key: "motion", icon: PauseCircle, title: "Stop animations", text: "Turns off all movement on the site." },
];

// "Accessibility" button + side panel (native <dialog>: Esc closes it, focus stays inside,
// focus returns to the button). All choices are saved for the next visit.
export default function AccessibilityPanel() {
  const { settings, set, toggle, reset, changed } = useDisplaySettings();
  const dialogRef = useRef(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" className="a11y-open" aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()}>
        <Accessibility size={16} aria-hidden="true" /> Accessibility
        {changed && <span className="a11y-dot" aria-hidden="true" />}
      </button>

      {settings.guide && <ReadingGuide />}

      <dialog ref={dialogRef} className="a11y-panel" aria-labelledby="a11y-title"
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}>
        <div className="a11y-inner">
          <div className="a11y-head">
            <span className="a11y-head-icon" aria-hidden="true"><Accessibility size={22} /></span>
            <div>
              <h2 id="a11y-title">Accessibility settings</h2>
              <p>Change how the site looks and works for you. Your choices are saved on this device.</p>
            </div>
            <button type="button" className="a11y-close" onClick={close} aria-label="Close accessibility settings">
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="a11y-body">
            <section aria-labelledby="a11y-size">
              <h3 id="a11y-size">Text size</h3>
              <div className="a11y-sizes" role="group" aria-labelledby="a11y-size">
                {SIZES.map((s) => (
                  <button key={s.value} type="button" aria-label={s.name} aria-pressed={settings.size === s.value}
                    onClick={() => set("size", s.value)}>
                    <span aria-hidden="true">{s.label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section aria-labelledby="a11y-listen">
              <h3 id="a11y-listen">Listen</h3>
              <p className="a11y-hint">
                Press <strong>Listen to this page</strong> at the top of any page to hear it read out loud.
                The part being read is highlighted.
              </p>
            </section>

            <section aria-labelledby="a11y-options">
              <h3 id="a11y-options">Display and reading</h3>
              <ul className="a11y-toggles">
                {TOGGLES.map(({ key, icon: Icon, title, text }) => (
                  <li key={key}>
                    <button type="button" role="switch" aria-checked={!!settings[key]} className="a11y-toggle"
                      onClick={() => toggle(key)}>
                      <span className="a11y-toggle-icon" aria-hidden="true"><Icon size={20} /></span>
                      <span className="a11y-toggle-copy">
                        <span className="a11y-toggle-title">{title}</span>
                        <span className="a11y-toggle-text">{text}</span>
                      </span>
                      <span className="a11y-switch" aria-hidden="true"><span /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <div className="a11y-foot">
              <button type="button" className="btn btn-secondary" onClick={reset} disabled={!changed}>
                <RotateCcw size={16} aria-hidden="true" /> Reset all settings
              </button>
              <span className="a11y-links">
                <Link to="/easy-read" onClick={close}>Easy Read version</Link>
                <Link to="/accessibility" onClick={close}>About accessibility on this site</Link>
              </span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
