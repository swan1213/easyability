import { Link } from "react-router-dom";
import { CalendarCheck, Ear, Mail, MessageSquareText, Phone } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import CrisisHelp from "../components/CrisisHelp.jsx";
import { CONTACT_EMAIL, PHONE_NUMBER, TEXT_NUMBER } from "../site.js";

const tel = (n) => `+${n.replace(/\D/g, "")}`;

export default function Contact() {
  return (
    <>
      <PageHeader crumb="Contact us" title="Contact us" eyebrow="We’re here to help"
        image="community-friends" alt="Friends, two of them using wheelchairs, talking together around an outdoor café table"
        chip={{ icon: MessageSquareText, title: "Your way", text: "Call, text, email or book a call" }}>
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

        <CrisisHelp />
      </div>
    </>
  );
}
