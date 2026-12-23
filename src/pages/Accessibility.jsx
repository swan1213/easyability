import { Link } from "react-router-dom";
import { Accessibility as AccessibilityIcon, Brain, Ear, Eye, Hand, Mail, MessageSquareText } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";
import { CONTACT_EMAIL, PHONE_NUMBER } from "../site.js";

export default function Accessibility() {
  return (
    <>
      <PageHeader crumb="Accessibility" title="Accessibility" eyebrow="Built for everyone"
        image="tools-header" alt="An audiologist fitting hearing test headphones on a woman"
        chip={{ icon: AccessibilityIcon, title: "Your way", text: "Change the site to suit you" }}>
        EarnAbility is made for people with every kind of disability. Here is how the site works for you, and how to
        reach us if something doesn’t.
      </PageHeader>

      <div className="container page-body">
        <div className="callout">
          <AccessibilityIcon size={20} aria-hidden="true" />
          <p>
            <strong>Change the site to suit you.</strong> Press the <strong>Accessibility</strong> button at the very top
            of any page. Your choices are saved on your device for your next visit.
          </p>
        </div>

        <div className="grid-2">
          <section aria-labelledby="see-h" className="card tool-card">
            <span className="icon-badge tone-blue"><Eye size={24} aria-hidden="true" /></span>
            <h2 id="see-h">If you are blind or have low vision</h2>
            <ul>
              <li>Built to work with screen readers such as JAWS, NVDA, Narrator, VoiceOver and TalkBack.</li>
              <li><strong>Text size</strong>: three sizes, and the layout adjusts when you zoom in.</li>
              <li><strong>High contrast</strong>: yellow text on black.</li>
              <li><strong>Easy-to-read font</strong> and <strong>large cursor</strong>.</li>
              <li><strong>Listen to this page</strong>: every page can be read out loud.</li>
              <li>Every photo has a text description.</li>
            </ul>
          </section>

          <section aria-labelledby="hear-h" className="card tool-card">
            <span className="icon-badge tone-teal"><Ear size={24} aria-hidden="true" /></span>
            <h2 id="hear-h">If you are deaf or hard of hearing</h2>
            <ul>
              <li>The site has no sound you need to hear. Everything is in writing.</li>
              <li>Your free call can be a <strong>text chat</strong> instead of talking.</li>
              <li>Video calls can have <strong>live captions</strong>.</li>
              <li>We welcome <strong>ASL interpreters</strong> and relay services (in the US, dial <strong>711</strong>; in Canada, use VRS or IP Relay).</li>
            </ul>
          </section>

          <section aria-labelledby="move-h" className="card tool-card">
            <span className="icon-badge tone-violet"><Hand size={24} aria-hidden="true" /></span>
            <h2 id="move-h">If you have limited movement</h2>
            <ul>
              <li>Everything works with a <strong>keyboard only</strong>. Press Tab to move, Enter to choose, Esc to close.</li>
              <li>A <strong>“Skip to main content”</strong> link appears when you first press Tab.</li>
              <li>Built to work with voice control (Voice Access, Voice Control, Dragon) and switch devices.</li>
              <li>Large buttons that are easy to press, and no time limits.</li>
            </ul>
          </section>

          <section aria-labelledby="think-h" className="card tool-card">
            <span className="icon-badge tone-amber"><Brain size={24} aria-hidden="true" /></span>
            <h2 id="think-h">If you have a learning, cognitive or mental health disability</h2>
            <ul>
              <li>Plain language, short sentences and clear steps.</li>
              <li><strong>Reading guide</strong>: dims everything except the line you are reading.</li>
              <li><strong>More space between lines</strong> and an <strong>easy-to-read font</strong> (helpful for dyslexia).</li>
              <li><strong>Stop animations</strong>: turns off all movement. Nothing on the site flashes.</li>
              <li>The same menu on every page, and no pop-ups you didn’t ask for.</li>
              <li>An <Link to="/easy-read"><strong>Easy Read</strong> version</Link> with easy words and pictures.</li>
              <li>A <Link to="/benefits-check">benefits checker</Link> that answers one big worry in plain language.</li>
            </ul>
          </section>
        </div>

        <section aria-labelledby="other-h">
          <h2 id="other-h">Can’t use the booking calendar?</h2>
          <p>
            Our booking calendar is provided by Calendly. If it doesn’t work well with your device or assistive
            technology, we’ll book the call for you.
            {PHONE_NUMBER && <> You can also call or text us at <a href={`tel:+${PHONE_NUMBER.replace(/\D/g, "")}`}>{PHONE_NUMBER}</a>.</>}
          </p>
          <div className="contact-ways">
            <a className="card interactive contact-way" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Please book a free call for me")}`}>
              <span className="icon-badge tone-blue" aria-hidden="true"><Mail size={22} /></span>
              <span>
                <strong>Email us</strong>
                <span>{CONTACT_EMAIL}</span>
                <small>Tell us a few days and times that suit you, and how you’d like to talk.</small>
              </span>
            </a>
            <div className="card contact-way">
              <span className="icon-badge tone-teal" aria-hidden="true"><MessageSquareText size={22} /></span>
              <span>
                <strong>Tell us what you need</strong>
                <span>Video, phone, text chat, ASL interpreter, captions, extra time or breaks.</span>
                <small>Just mention it in your email or in the notes when you book.</small>
              </span>
            </div>
          </div>
        </section>

        <section aria-labelledby="standard-h">
          <h2 id="standard-h">Our standard</h2>
          <p>
            We aim to meet the <strong>Web Content Accessibility Guidelines (WCAG) 2.2, level AA</strong>, the standard
            used in the United States (ADA) and Canada (Accessible Canada Act, AODA). We build and check the site for
            keyboards, screen readers and zoom.
          </p>
          <p>
            <strong>Known limits:</strong> the booking calendar is run by another company (Calendly), so we can’t fully
            control how it works. Links to other websites lead to pages we don’t control.
          </p>
        </section>

        <section aria-labelledby="feedback-h">
          <h2 id="feedback-h">Tell us about a problem</h2>
          <p>
            If any part of this site is hard for you to use, please tell us. We take every message seriously and will
            fix what we can. Email <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Accessibility problem on the website")}`}>{CONTACT_EMAIL}</a> and
            tell us the page and what happened, or use our <Link to="/contact">contact form</Link>. You can also{" "}
            <Link to="/book">book a free call</Link> and tell us there.
          </p>
        </section>
      </div>

      <PageCta />
    </>
  );
}
