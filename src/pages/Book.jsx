import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle, CalendarCheck, CalendarDays, CheckCircle2, Clock, Ear, MessageSquareText, Phone, ShieldCheck, Video,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import CalendlyEmbed from "../components/CalendlyEmbed.jsx";
import { BOOKING_ENDPOINT, SCHEDULING_URL } from "../site.js";

const METHODS = [
  { value: "Video call", icon: Video, hint: "Zoom or Google Meet, captions on" },
  { value: "Phone call", icon: Phone, hint: "We call you, relay welcome" },
  { value: "Text chat", icon: MessageSquareText, hint: "Type instead of talk" },
];

const TIMES = [
  { value: "Morning", hint: "9 am – 12 pm" },
  { value: "Afternoon", hint: "12 – 4 pm" },
  { value: "Evening", hint: "4 – 7 pm" },
];

// Fixed-date public holidays in the US and Canada (MM-DD): no calls on these days.
const HOLIDAYS = ["01-01", "07-01", "07-04", "12-25", "12-26"];

// The next 10 working days, starting tomorrow.
function nextWeekdays(count = 10) {
  const days = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    const md = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (wd !== 0 && wd !== 6 && !HOLIDAYS.includes(md)) days.push(new Date(d));
  }
  return days;
}
const fmt = (d, opts) => d.toLocaleDateString("en-US", opts);

const EMPTY = { method: "", day: "", time: "", name: "", email: "", phone: "" };

function validate(v) {
  const e = {};
  if (!v.method) e.method = "Choose how you’d like to meet.";
  if (!v.day) e.day = "Choose a day.";
  if (!v.time) e.time = "Choose a time of day.";
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (v.method === "Phone call" && !v.phone.trim()) e.phone = "Enter a phone number so we can call you.";
  return e;
}

const STEPS_INFO = [
  "We listen to your goals, skills and what helps you work well",
  "We suggest income paths that fit your life",
  "We explain how earning affects your benefits",
  "You leave with a simple plan and your next 3 steps",
];

export default function Book() {
  const days = useMemo(() => nextWeekdays(), []);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const timeZone = useMemo(() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop().replace(/_/g, " "); } catch { return ""; }
  }, []);

  const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }
    setStatus("sending");
    try {
      const payload = { ...values, timeZone };
      if (BOOKING_ENDPOINT) {
        const res = await fetch(BOOKING_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else {
        // No endpoint configured yet (see BOOKING_ENDPOINT in src/site.js): nothing is sent.
        console.info("Booking request (not sent, no BOOKING_ENDPOINT set):", payload);
      }
      setStatus("sent");
      setTimeout(() => successRef.current?.focus(), 0);
    } catch {
      setStatus("failed");
    }
  }

  const err = (field) => errors[field] && (
    <span className="error" id={`${field}-error`}><AlertCircle size={16} aria-hidden="true" /> {errors[field]}</span>
  );
  const describedBy = (field) => (errors[field] ? `${field}-error` : undefined);
  const errorList = Object.entries(errors);
  const chosenDay = values.day ? fmt(new Date(`${values.day}T12:00`), { weekday: "long", month: "long", day: "numeric" }) : "";

  const form = status === "sent" ? (
    <div className="form-success" ref={successRef} tabIndex={-1} role="status">
      <span className="icon-badge teal"><CheckCircle2 size={32} aria-hidden="true" /></span>
      <h2>You’re booked in, {values.name.trim().split(" ")[0]}!</h2>
      <p>
        Your free <strong>{values.method.toLowerCase()}</strong> request is for <strong>{chosenDay}</strong>, in the{" "}
        <strong>{values.time.toLowerCase()}</strong>. We’ll email <strong>{values.email}</strong> within one business day
        to confirm the exact time.
      </p>
      <Link className="btn btn-primary" to="/ways-to-earn">Explore ways to earn while you wait</Link>
    </div>
  ) : SCHEDULING_URL ? (
    <CalendlyEmbed url={SCHEDULING_URL} />
  ) : (
    <form onSubmit={onSubmit} noValidate aria-labelledby="book-title">
      <h2 id="book-title" style={{ fontSize: "1.5em" }}>Book your free call</h2>
      <p style={{ color: "var(--muted)" }}>4 quick steps. Takes about a minute.</p>

      {errorList.length > 0 && (
        <div className="form-status error" ref={summaryRef} tabIndex={-1} role="alert">
          <p style={{ margin: "0 0 .4rem" }}>Please fix {errorList.length === 1 ? "this" : "these"}:</p>
          <ul style={{ margin: 0 }}>
            {errorList.map(([f, m]) => <li key={f}><a href={`#${f}`} style={{ color: "inherit" }}>{m}</a></li>)}
          </ul>
        </div>
      )}
      {status === "failed" && (
        <div className="form-status error" role="alert">Sorry, something went wrong. Please try again, or email us instead.</div>
      )}

      <fieldset className="field book-step" aria-describedby={describedBy("method")}>
        <legend><span className="step-num" aria-hidden="true">1</span> How would you like to meet?</legend>
        <div className="option-grid three">
          {METHODS.map(({ value, icon: Icon, hint }, i) => (
            <label className="option" key={value}>
              <input type="radio" name="method" id={i === 0 ? "method" : undefined} value={value}
                checked={values.method === value} onChange={set("method")} />
              <Icon size={22} aria-hidden="true" />
              <span className="option-title">{value}</span>
              <span className="option-hint">{hint}</span>
            </label>
          ))}
        </div>
        {err("method")}
      </fieldset>

      <fieldset className="field book-step" aria-describedby={describedBy("day")}>
        <legend><span className="step-num" aria-hidden="true">2</span> Pick a day</legend>
        <div className="day-grid">
          {days.map((d, i) => {
            const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            return (
              <label className="option day" key={iso}>
                <input type="radio" name="day" id={i === 0 ? "day" : undefined} value={iso}
                  checked={values.day === iso} onChange={set("day")}
                  aria-label={fmt(d, { weekday: "long", month: "long", day: "numeric" })} />
                <span className="day-name" aria-hidden="true">{fmt(d, { weekday: "short" })}</span>
                <span className="day-num" aria-hidden="true">{d.getDate()}</span>
                <span className="day-month" aria-hidden="true">{fmt(d, { month: "short" })}</span>
              </label>
            );
          })}
        </div>
        {err("day")}
      </fieldset>

      <fieldset className="field book-step" aria-describedby={describedBy("time")}>
        <legend><span className="step-num" aria-hidden="true">3</span> Pick a time</legend>
        <span className="hint">In your local time{timeZone ? ` (${timeZone})` : ""}.</span>
        <div className="option-grid three">
          {TIMES.map(({ value, hint }, i) => (
            <label className="option" key={value}>
              <input type="radio" name="time" id={i === 0 ? "time" : undefined} value={value}
                checked={values.time === value} onChange={set("time")} />
              <Clock size={20} aria-hidden="true" />
              <span className="option-title">{value}</span>
              <span className="option-hint">{hint}</span>
            </label>
          ))}
        </div>
        {err("time")}
      </fieldset>

      <fieldset className="field book-step">
        <legend><span className="step-num" aria-hidden="true">4</span> Your details</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" autoComplete="name" value={values.name} onChange={set("name")}
              aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
            {err("name")}
          </div>
          <div className="field">
            <label htmlFor="email">Your email</label>
            <input id="email" type="email" autoComplete="email" value={values.email} onChange={set("email")}
              aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
            {err("email")}
          </div>
          {values.method === "Phone call" && (
            <div className="field full">
              <label htmlFor="phone">Your phone number</label>
              <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")}
                aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} />
              {err("phone")}
            </div>
          )}
        </div>
      </fieldset>

      <button className="btn btn-primary btn-lg book-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : <>Book my free call <CalendarCheck size={19} aria-hidden="true" /></>}
      </button>
      <p className="book-note">
        Free &nbsp;·&nbsp; 30 minutes &nbsp;·&nbsp; We confirm by email within 1 business day
      </p>
    </form>
  );

  return (
    <>
      <PageHeader crumb="Book a free call" title="Talk to an advisor, free" eyebrow="Free 30-minute call"
        image="teaching-video" alt="A smiling woman waving to someone during a video call"
        chip={{ icon: CalendarDays, title: "1-to-1 call", text: "Video, phone or text" }}>
        Book a free, friendly call with an EarnAbility advisor. Together we’ll find a way for you to earn that fits
        your skills, your health and your life.
      </PageHeader>

      <div className="container page-body">
        <div className="form-card book-card">{form}</div>

        <section className="book-info" aria-labelledby="call-title">
          <h2 id="call-title">What happens on the call</h2>
          <ol className="book-steps">
            {STEPS_INFO.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <div className="book-callouts">
            <div className="callout">
              <Ear size={20} aria-hidden="true" />
              <p><strong>Need an accommodation?</strong> ASL interpreters, live captions, relay services, extra time and breaks are all welcome. Just tell us in the notes when you book.</p>
            </div>
            <div className="callout warn">
              <ShieldCheck size={20} aria-hidden="true" />
              <p>The call is <strong>always free</strong>. We will never ask for money, bank details, or your Social Security or Social Insurance Number.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
