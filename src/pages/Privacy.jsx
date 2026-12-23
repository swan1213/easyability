import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import { CONTACT_EMAIL, SITE_NAME } from "../site.js";

const UPDATED = "December 23, 2026";

export default function Privacy() {
  return (
    <>
      <PageHeader crumb="Privacy policy" title="Privacy policy" eyebrow={`Last updated ${UPDATED}`}>
        How {SITE_NAME} collects, uses and protects your personal information, in plain language.
      </PageHeader>

      <div className="container page-body prose-page">
        <div className="callout">
          <Lock size={20} aria-hidden="true" />
          <div>
            <p><strong>The short version</strong></p>
            <ul>
              <li>You can read every page of this website without telling us anything about yourself.</li>
              <li>We only collect what you choose to give us, to book your call or reply to you.</li>
              <li>We never sell your information, and we don’t show ads.</li>
              <li>You can ask us to see, correct or delete your information at any time.</li>
            </ul>
          </div>
        </div>

        <nav className="toc" aria-labelledby="toc-h">
          <h2 id="toc-h">On this page</h2>
          <ul>
            <li><a href="#collect">What we collect</a></li>
            <li><a href="#use">How we use it</a></li>
            <li><a href="#health">Information about your disability</a></li>
            <li><a href="#share">Who we share it with</a></li>
            <li><a href="#device">Information kept on your device</a></li>
            <li><a href="#keep">How long we keep it, and how we protect it</a></li>
            <li><a href="#rights">Your rights</a></li>
            <li><a href="#contact">Questions or complaints</a></li>
          </ul>
        </nav>

        <section id="collect" aria-labelledby="collect-h">
          <h2 id="collect-h">1. What we collect</h2>
          <p>We only collect information when you choose to give it to us:</p>
          <ul>
            <li><strong>When you book a call:</strong> your name, email address, the time you choose, how you’d like to talk (for example video or phone), your phone number if we need to call you, and anything you write in the booking questions.</li>
            <li><strong>When you email us or use our contact form:</strong> your name, your email or phone number, your message, and anything you tell us about how you like to communicate.</li>
            <li><strong>During your call:</strong> notes your advisor takes about your goals and next steps, so we can help you if you come back.</li>
          </ul>
          <p>
            Like almost every website, our hosting service automatically records basic technical information when you
            visit, such as your IP address, browser type and the pages you open. This is used to keep the site running
            and secure. We do not use advertising or tracking cookies.
          </p>
        </section>

        <section id="use" aria-labelledby="use-h">
          <h2 id="use-h">2. How we use it</h2>
          <ul>
            <li>To book, confirm and hold your call, and to send you reminders.</li>
            <li>To reply to your messages.</li>
            <li>To give you advice and follow up on the next steps you agreed with your advisor.</li>
            <li>To provide the accommodations you ask for, such as captions or an interpreter.</li>
            <li>To improve our service, using only totals that don’t identify anyone.</li>
          </ul>
          <p>We will not use your information for anything else without asking you first.</p>
        </section>

        <section id="health" aria-labelledby="health-h">
          <h2 id="health-h">3. Information about your disability</h2>
          <p>
            You never have to tell us about your disability or your health. If you choose to, we treat it as
            <strong> sensitive information</strong>: we only use it to help you, only the people helping you can see it,
            and we never share it with an employer, a benefits office or anyone else unless you clearly ask us to.
          </p>
        </section>

        <section id="share" aria-labelledby="share-h">
          <h2 id="share-h">4. Who we share it with</h2>
          <p>We do not sell, rent or trade your personal information. We only share it with services that help us run EarnAbility:</p>
          <ul>
            <li><strong>Calendly</strong>, our booking calendar, which stores your booking details. It may set cookies when you open the calendar. See the <a href="https://calendly.com/privacy" rel="noopener">Calendly privacy notice</a>.</li>
            <li><strong>Our video meeting service</strong>, if you choose a video call.</li>
            <li><strong>Our email provider</strong>, to send and receive email.</li>
            <li><strong>Vercel</strong>, which hosts this website.</li>
          </ul>
          <p>
            These services may store information in the United States or Canada. They may only use it to provide
            their service to us. We may also share information if the law requires it, or to protect someone’s safety
            in an emergency.
          </p>
        </section>

        <section id="device" aria-labelledby="device-h">
          <h2 id="device-h">5. Information kept on your device</h2>
          <p>
            If you change the display settings (for example text size or high contrast), your choices are saved in
            your own browser so they stay the same next time. They are never sent to us. To remove them, press
            <strong> Reset all settings</strong> in the Accessibility menu, or clear your browser’s site data.
          </p>
        </section>

        <section id="keep" aria-labelledby="keep-h">
          <h2 id="keep-h">6. How long we keep it, and how we protect it</h2>
          <p>
            We keep your information only as long as we need it to help you, and for up to two years after we last hear
            from you, unless the law requires longer. Then we delete it. Only the people who need it can see it,
            accounts are password protected, and the website uses a secure (HTTPS) connection.
          </p>
        </section>

        <section id="rights" aria-labelledby="rights-h">
          <h2 id="rights-h">7. Your rights</h2>
          <p>Wherever you live in the United States or Canada, you can ask us to:</p>
          <ul>
            <li>show you the personal information we have about you;</li>
            <li>correct anything that is wrong;</li>
            <li>delete your information;</li>
            <li>stop contacting you.</li>
          </ul>
          <p>
            Email us to ask. We will reply within 30 days, free of charge. In Canada, you can also complain to the
            {" "}<a href="https://www.priv.gc.ca/" rel="noopener">Office of the Privacy Commissioner of Canada</a> (or, in
            Quebec, the <a href="https://www.cai.gouv.qc.ca/" rel="noopener">Commission d’accès à l’information</a>).
            In the US, some states give you extra rights; we honor these requests for everyone.
          </p>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">8. Questions or complaints</h2>
          <p>
            Our privacy contact can be reached at <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Privacy question")}`}>{CONTACT_EMAIL}</a>,
            or through our <Link to="/contact">contact page</Link>. If we change this policy, we will update the date at
            the top of this page.
          </p>
        </section>
      </div>
    </>
  );
}
