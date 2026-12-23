import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle, CalendarCheck, CheckCircle2, Ear, Mail, MessageSquareText, Phone, Send,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import CrisisHelp from "../components/CrisisHelp.jsx";
import { CONTACT_EMAIL, CONTACT_FORM_ENDPOINT, PHONE_NUMBER, TEXT_NUMBER } from "../site.js";

const TOPICS = ["A question about work", "Benefits and work", "Help booking a call", "A problem with the website", "Something else"];
const REPLY = [
  { value: "Email", hint: "We write back by email" },
  { value: "Phone call", hint: "We call you (relay calls welcome)" },
  { value: "Text message", hint: "We text you" },
];
const EMPTY = { name: "", email: "", phone: "", reply: "Email", topic: TOPICS[0], message: "", needs: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please tell us your name.";
  if (v.reply === "Email" && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Please enter your email address, like name@example.com.";
  if (v.reply !== "Email" && v.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter your phone number, with area code.";
  if (!v.message.trim()) e.message = "Please write your message.";
  return e;
}

const tel = (n) => `+${n.replace(/\D/g, "")}`;

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | failed
  const summaryRef = useRef(null);
  const doneRef = useRef(null);
  const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) { setTimeout(() => summaryRef.current?.focus(), 0); return; }

    if (!CONTACT_FORM_ENDPOINT) {
      // No form service yet: open the visitor's email app with everything filled in.
      const body = [
        values.message.trim(), "",
        `Name: ${values.name.trim()}`,
        `Please reply by: ${values.reply}`,
        values.email && `Email: ${values.email.trim()}`,
        values.phone && `Phone: ${values.phone.trim()}`,
        values.needs.trim() && `What helps me communicate: ${values.needs.trim()}`,
      ].filter(Boolean).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(values.topic)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      setTimeout(() => doneRef.current?.focus(), 0);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // Formspree: "_subject" sets the email subject; "email" becomes the reply-to address,
        // so it is only sent when filled in (an empty one is rejected).
        body: JSON.stringify({
          _subject: `EarnAbility website: ${values.topic}`,
          name: values.name.trim(),
          ...(values.email.trim() && { email: values.email.trim() }),
          ...(values.phone.trim() && { phone: values.phone.trim() }),
          "reply by": values.reply,
          topic: values.topic,
          message: values.message.trim(),
          ...(values.needs.trim() && { "what helps me communicate": values.needs.trim() }),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setTimeout(() => doneRef.current?.focus(), 0);
    } catch {
      setStatus("failed");
    }
  }

  const err = (f) => errors[f] && (
    <span className="error" id={`${f}-error`}><AlertCircle size={16} aria-hidden="true" /> {errors[f]}</span>
  );
  const describedBy = (f, hint) => [hint, errors[f] && `${f}-error`].filter(Boolean).join(" ") || undefined;
  const errorList = Object.entries(errors);
  const needsPhone = values.reply !== "Email";

  const done = status === "sent" || status === "mailto";

  return (
    <>
      <PageHeader crumb="Contact us" title="Contact us" eyebrow="We’re here to help"
        image="community-friends" alt="Friends, two of them using wheelchairs, talking together around an outdoor café table"
        chip={{ icon: MessageSquareText, title: "Your way", text: "Call, text, email or a message" }}>
        Ask us anything about work, benefits or this website. Reach us the way that works best for you. We reply
        within 1 to 2 business days.
      </PageHeader>

      <div className="container page-body">
        <section aria-labelledby="ways-h" className="contact-section">
          <h2 id="ways-h">Ways to reach us</h2>
          <div className="contact-ways">
            <Link className="card interactive contact-way" to="/book">
              <span className="icon-badge tone-blue" aria-hidden="true"><CalendarCheck size={24} /></span>
              <span>
                <strong>Book a free call</strong>
                <span>30 minutes with an advisor, by video or phone</span>
              </span>
            </Link>
            <a className="card interactive contact-way" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="icon-badge tone-amber" aria-hidden="true"><Mail size={24} /></span>
              <span>
                <strong>Email us</strong>
                <span>{CONTACT_EMAIL}</span>
              </span>
            </a>
            {PHONE_NUMBER && (
              <a className="card interactive contact-way" href={`tel:${tel(PHONE_NUMBER)}`}>
                <span className="icon-badge tone-teal" aria-hidden="true"><Phone size={24} /></span>
                <span>
                  <strong>Call us</strong>
                  <span>{PHONE_NUMBER} (relay calls welcome)</span>
                </span>
              </a>
            )}
            {TEXT_NUMBER && (
              <a className="card interactive contact-way" href={`sms:${tel(TEXT_NUMBER)}`}>
                <span className="icon-badge tone-violet" aria-hidden="true"><MessageSquareText size={24} /></span>
                <span>
                  <strong>Text us</strong>
                  <span>{TEXT_NUMBER}</span>
                </span>
              </a>
            )}
          </div>
          <p className="contact-relay">
            <Ear size={18} aria-hidden="true" />
            <span>
              Deaf, hard of hearing or speech disability? Write to us, or ask for a call with live captions or an ASL
              interpreter. In the US you can call through relay by dialing <strong>711</strong>.
            </span>
          </p>
        </section>

        <section aria-labelledby="form-h" className="contact-section">
          <div className="form-card contact-form-card">
            {done ? (
              <div className="form-success" ref={doneRef} tabIndex={-1} role="status">
                <span className="icon-badge tone-teal"><CheckCircle2 size={32} aria-hidden="true" /></span>
                {status === "sent" ? (
                  <>
                    <h2 id="form-h">Thank you, {values.name.trim().split(" ")[0]}. We got your message.</h2>
                    <p>We’ll reply by <strong>{values.reply.toLowerCase()}</strong> within 1 to 2 business days.</p>
                  </>
                ) : (
                  <>
                    <h2 id="form-h">Your email app should now be open</h2>
                    <p>
                      Your message is ready in a new email. Press <strong>Send</strong> there to reach us. If nothing
                      opened, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                    </p>
                  </>
                )}
                <button type="button" className="btn btn-secondary" onClick={() => { setValues(EMPTY); setStatus("idle"); }}>
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate aria-labelledby="form-h">
                <h2 id="form-h">Send us a message</h2>
                <p className="form-intro">All fields are needed unless they say “optional”. Take as long as you like: there is no time limit.</p>

                {errorList.length > 0 && (
                  <div className="form-status error" ref={summaryRef} tabIndex={-1} role="alert">
                    <p style={{ margin: "0 0 .4rem" }}>Please fix {errorList.length === 1 ? "this" : "these"}:</p>
                    <ul style={{ margin: 0 }}>
                      {errorList.map(([f, m]) => <li key={f}><a href={`#c-${f}`} style={{ color: "inherit" }}>{m}</a></li>)}
                    </ul>
                  </div>
                )}
                {status === "failed" && (
                  <div className="form-status error" role="alert">
                    Sorry, your message didn’t send. Please try again, or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                  </div>
                )}

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">Your name</label>
                    <input id="c-name" autoComplete="name" value={values.name} onChange={set("name")}
                      aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
                    {err("name")}
                  </div>
                  <div className="field">
                    <label htmlFor="c-topic">What is it about?</label>
                    <select id="c-topic" value={values.topic} onChange={set("topic")}>
                      {TOPICS.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>

                  <fieldset className="field full">
                    <legend>How should we reply?</legend>
                    <div className="option-grid three">
                      {REPLY.map(({ value, hint }) => (
                        <label className="option" key={value}>
                          <input type="radio" name="reply" value={value} checked={values.reply === value} onChange={set("reply")} />
                          <span className="option-title">{value}</span>
                          <span className="option-hint">{hint}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="field">
                    <label htmlFor="c-email">Your email{needsPhone && " (optional)"}</label>
                    <input id="c-email" type="email" autoComplete="email" value={values.email} onChange={set("email")}
                      aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
                    {err("email")}
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">Your phone number{!needsPhone && " (optional)"}</label>
                    <input id="c-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")}
                      aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} />
                    {err("phone")}
                  </div>

                  <div className="field full">
                    <label htmlFor="c-message">Your message</label>
                    <span className="hint" id="c-message-hint">Write as much or as little as you like. Short is fine.</span>
                    <textarea id="c-message" value={values.message} onChange={set("message")}
                      aria-invalid={!!errors.message} aria-describedby={describedBy("message", "c-message-hint")} />
                    {err("message")}
                  </div>

                  <div className="field full">
                    <label htmlFor="c-needs">Anything that helps you communicate? (optional)</label>
                    <span className="hint" id="c-needs-hint">For example: plain language, captions, an ASL interpreter, extra time, or a support person on the call.</span>
                    <input id="c-needs" value={values.needs} onChange={set("needs")} aria-describedby="c-needs-hint" />
                  </div>
                </div>

                <button className="btn btn-primary btn-lg contact-submit" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : <>Send message <Send size={18} aria-hidden="true" /></>}
                </button>
                <p className="form-privacy">
                  We only use your details to reply to you. Read our <Link to="/privacy">privacy policy</Link>.
                </p>
              </form>
            )}
          </div>
        </section>

        <CrisisHelp />
      </div>
    </>
  );
}
