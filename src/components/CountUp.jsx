import { useEffect, useRef, useState } from "react";
import { reduceMotion } from "../hooks/useReveal.js";

// Counts from 0 to `end` when scrolled into view. Screen readers get the final value only.
export default function CountUp({ end, prefix = "", suffix = "", duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    setValue(0);
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        setValue(Math.round(end * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [end, duration]);

  return (
    <span ref={ref}>
      <span className="visually-hidden">{prefix}{end}{suffix}</span>
      <span aria-hidden="true">{prefix}{value}{suffix}</span>
    </span>
  );
}
