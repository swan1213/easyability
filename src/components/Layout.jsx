import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight, BookOpenText, CalendarCheck, Contrast, MapPin, Menu, X } from "lucide-react";
import CrisisHelp from "./CrisisHelp.jsx";
import { useDisplaySettings } from "../hooks/useDisplaySettings.js";
import AccessibilityPanel, { SIZES } from "./AccessibilityPanel.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { Swoosh } from "./LogoMark.jsx";
import { BOOK_LINK, CONTACT_EMAIL, PHONE_NUMBER, NAV_LINKS, SITE_NAME, SITE_TAGLINE } from "../site.js";


export function Logo() {
  return (
    <Link className="logo" to="/" aria-label={`${SITE_NAME} home`}>
      <span className="wordmark" aria-hidden="true">
        Earn<span className="wm-a"><Swoosh /><span className="wm-a-letter">A</span></span>bility
      </span>
    </Link>
  );
}

function UtilityBar() {
  const { settings, set, toggle } = useDisplaySettings();
  return (
    <div className="util-bar" role="region" aria-label="Site tools">
      <div className="container">
        <span className="util-left">
          <span className="region"><MapPin size={14} aria-hidden="true" /> Serving the United States &amp; Canada</span>
          <Link className="util-easy" to="/easy-read"><BookOpenText size={14} aria-hidden="true" /> Easy Read</Link>
        </span>
        <div className="util-controls" role="region" aria-label="Display settings">
          <div className="util-group" role="group" aria-label="Text size">
            <span aria-hidden="true">Text size</span>
            {SIZES.map((s) => (
              <button key={s.value} type="button" aria-label={s.name}
                aria-pressed={settings.size === s.value} onClick={() => set("size", s.value)}>
                {s.label}
              </button>
            ))}
          </div>
          <button type="button" className="util-contrast" aria-pressed={settings.contrast} onClick={() => toggle("contrast")}>
            <Contrast size={14} aria-hidden="true" /> High contrast
          </button>
          <AccessibilityPanel />
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <Logo />
        <button ref={toggleRef} className="nav-toggle" type="button" aria-label="Menu"
          aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav id="main-nav" className={`main-nav${open ? " open" : ""}`} aria-label="Main">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to}><NavLink to={l.to}>{l.label}</NavLink></li>
            ))}
            <li className="mobile-only"><NavLink to="/easy-read">Easy Read</NavLink></li>
            <li className="mobile-cta">
              <Link className="btn btn-primary" to={BOOK_LINK.to}>{BOOK_LINK.label}</Link>
            </li>
          </ul>
        </nav>
        <Link className="btn btn-primary btn-sm header-cta" to={BOOK_LINK.to}>
          <CalendarCheck size={16} aria-hidden="true" /> {BOOK_LINK.label}
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{SITE_TAGLINE}</p>
          </div>
          <nav aria-labelledby="footer-guides">
            <h2 id="footer-guides">Guides</h2>
            <ul>
              <li><Link to="/ways-to-earn">Ways to earn</Link></li>
              <li><Link to="/get-started">Get started in 5 steps</Link></li>
              <li><Link to="/tools">Helpful tools</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="footer-rights">
            <h2 id="footer-rights">Rights &amp; benefits</h2>
            <ul>
              <li><Link to="/rights">Your rights at work</Link></li>
              <li><Link to="/benefits">Working on benefits</Link></li>
              <li><Link to="/benefits-check">Benefits checker</Link></li>
              <li><Link to="/resources#scams">Avoid job scams</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="footer-connect">
            <h2 id="footer-connect">Connect</h2>
            <ul>
              <li><Link to="/book">Book a free call</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
              <li><Link to="/easy-read">Easy Read</Link></li>
              <li><Link to="/accessibility">Accessibility</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              {PHONE_NUMBER && <li><a href={`tel:+${PHONE_NUMBER.replace(/\D/g, "")}`}>{PHONE_NUMBER}</a></li>}
            </ul>
          </nav>
        </div>
        <CrisisHelp compact />
        <div className="footer-bottom">
          <p>
            General information for the United States and Canada, not legal or financial advice. Rules differ by
            state and province and change over time. This site aims to meet WCAG 2.2 level AA.
          </p>
          <p>© {new Date().getFullYear()} {SITE_NAME} · <Link to="/privacy">Privacy policy</Link></p>
        </div>
      </div>
    </footer>
  );
}

// After navigation: go to the #section if there is one; otherwise go to the top and move
// focus to the page's main heading, so screen-reader users hear that the page changed.
function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current && !hash) { first.current = false; return; }
    first.current = false;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView();
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      const h1 = document.querySelector("main h1");
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    }
  }, [pathname, hash]);
}

// Always-visible "Book a free call" bar on phones (hidden on the booking page itself).
function MobileBookBar() {
  const { pathname } = useLocation();
  if (pathname === BOOK_LINK.to) return null;
  return (
    <aside className="mobile-book-bar" aria-label="Book a free call">
      <Link className="btn btn-primary" to={BOOK_LINK.to}>
        <CalendarCheck size={18} aria-hidden="true" /> {BOOK_LINK.label}
      </Link>
    </aside>
  );
}

export default function Layout() {
  useRouteFocus();
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <UtilityBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
