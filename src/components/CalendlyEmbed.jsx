import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Check, CheckCircle2, Clock, ExternalLink, Video, X } from "lucide-react";
import { CONTACT_EMAIL, SITE_NAME } from "../site.js";
import LogoMark from "./LogoMark.jsx";

// Booking card + Calendly in a popup window (native <dialog>: Esc closes it, focus stays inside).
// - Calendly's own header (photo, name, event title) is hidden inside the popup.
// - When someone books, the popup closes and a thank-you message replaces the card.
export default function CalendlyEmbed({ url }) {
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const doneRef = useRef(null);
  const [opened, setOpened] = useState(false); // load Calendly only after the first click
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    function onMessage(e) {
      if (e.origin !== "https://calendly.com" || e.data?.event !== "calendly.event_scheduled") return;
      setBooked(true);
      // Let the visitor see Calendly's confirmation for a moment, then close the popup.
      setTimeout(() => {
        dialogRef.current?.close();
        setTimeout(() => doneRef.current?.focus(), 0);
      }, 2500);
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  function open() {
    setOpened(true);
    dialogRef.current?.showModal();
    document.documentElement.classList.add("modal-open");
  }
  function onClose() {
    document.documentElement.classList.remove("modal-open");
    if (!booked) openerRef.current?.focus();
  }

  const host = typeof window !== "undefined" ? window.location.host : "";
  const src = `${url}?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=1b2a5e&text_color=0f1b3d`
    + `&embed_type=Inline&embed_domain=${encodeURIComponent(host)}`;

  return (
    <>
      {booked ? (
        <div className="form-success" ref={doneRef} tabIndex={-1} role="status">
          <span className="icon-badge teal"><CheckCircle2 size={32} aria-hidden="true" /></span>
          <h2>You’re booked in!</h2>
          <p>Thank you. We’ve sent a confirmation email with the details of your free call. We look forward to talking with you.</p>
          <Link className="btn btn-primary" to="/ways-to-earn">Explore ways to earn while you wait</Link>
        </div>
      ) : (
        <div className="booking-card">
          <LogoMark className="logo-mark booking-mark" />
          <h2>Book your free call</h2>
          <p className="cal-meta">
            <span><Clock size={15} aria-hidden="true" /> 30 minutes</span>
            <span><Video size={15} aria-hidden="true" /> Video, phone or text</span>
            <span>with an {SITE_NAME} advisor</span>
          </p>
          <ul className="booking-points">
            <li><Check size={18} aria-hidden="true" /> Always free</li>
            <li><Check size={18} aria-hidden="true" /> One-to-one with a real advisor</li>
            <li><Check size={18} aria-hidden="true" /> Confirmation by email right away</li>
          </ul>
          <button ref={openerRef} type="button" className="btn btn-primary btn-lg booking-open" onClick={open}>
            <CalendarCheck size={20} aria-hidden="true" /> Choose a day &amp; time
          </button>
          <p className="book-note">
            Can’t use the calendar?&nbsp;
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Please book a free call for me")}`}>Email us and we’ll book it for you</a>
          </p>
          <p className="book-note">
            Prefer a full page?&nbsp;
            <a href={url} target="_blank" rel="noopener noreferrer">
              Open the calendar in a new tab <ExternalLink size={13} aria-hidden="true" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      )}

      <dialog ref={dialogRef} className="cal-dialog" aria-labelledby="cal-dialog-title" onClose={onClose}
        onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close(); }}>
        <div className="cal-dialog-inner">
          <div className="cal-dialog-head">
            <LogoMark className="logo-mark cal-dialog-mark" />
            <div>
              <h2 id="cal-dialog-title">Choose a day &amp; time</h2>
              <p>Free 30-minute call with an {SITE_NAME} advisor</p>
            </div>
            <button type="button" className="cal-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close calendar">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="cal-dialog-body">
            {opened && (
              <iframe className="cal-dialog-frame" src={src} title="Calendar: choose a day and time for your free call" />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
