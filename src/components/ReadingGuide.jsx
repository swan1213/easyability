import { useEffect, useState } from "react";

// Reading guide: dims the screen except a band around the pointer (or finger), so it's easier
// to keep your place in the text. Purely visual: hidden from screen readers, never blocks clicks.
export default function ReadingGuide() {
  const [y, setY] = useState(null);

  useEffect(() => {
    const move = (e) => setY(e.clientY);
    const touch = (e) => e.touches[0] && setY(e.touches[0].clientY);
    // Keyboard users: follow the focused element.
    const focus = (e) => {
      const r = e.target?.getBoundingClientRect?.();
      if (r) setY(r.top + r.height / 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchmove", touch, { passive: true });
    window.addEventListener("focusin", focus);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("touchmove", touch);
      window.removeEventListener("focusin", focus);
    };
  }, []);

  if (y === null) return null;
  const band = 44; // half the height of the clear band, in px
  return (
    <div className="reading-guide" aria-hidden="true">
      <div className="rg-shade" style={{ top: 0, height: Math.max(0, y - band) }} />
      <div className="rg-line" style={{ top: y + band }} />
      <div className="rg-shade" style={{ top: y + band, bottom: 0 }} />
    </div>
  );
}
