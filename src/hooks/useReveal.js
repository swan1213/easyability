import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// True when the visitor's device asks for less motion, or they chose "Stop animations".
const reduceMotion = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.getAttribute("data-motion") === "off");

// Fades/slides in every element with a data-reveal attribute as it scrolls into view.
// Content is only hidden once JavaScript has added "reveal-ready" to <html>, so the page
// is never blank without JS, and nothing animates for people who prefer reduced motion.
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-ready");
    // Inner pages: animate each content block without tagging them all by hand.
    document.querySelectorAll(
      ".page-body section > *, .page-body > .callout, .page-body > .toc, .page-body > .split > *, .page-body > .law-grid > *, .page-body > .grid-2 > *"
    ).forEach((el, i) => {
      if (!el.closest("[data-reveal]")) {
        el.setAttribute("data-reveal", "");
        el.style.setProperty("--d", `${(i % 3) * 60}ms`);
      }
    });
    const items = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

export { reduceMotion };
