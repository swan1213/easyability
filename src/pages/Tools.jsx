import { Link } from "react-router-dom";
import { Brain, Ear, Eye, Hand, Headphones, Wallet } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

export default function Tools() {
  return (
    <>
      <PageHeader crumb="Helpful tools" title="Helpful tools and technology" eyebrow="Assistive technology"
        image="tools-header" alt="An audiologist fitting hearing test headphones on a woman"
        chip={{ icon: Headphones, title: "Many tools are free", text: "Built into your devices" }}>
        Assistive technology removes barriers to work. Many of these tools are free or already on your phone or computer.
      </PageHeader>
      <div className="container page-body">
        <div className="callout">
          <p><strong>Start with what you have.</strong> Windows, macOS, Android and iPhone all include accessibility settings. Look for “Accessibility” in your device settings.</p>
        </div>

        <div className="grid-2">
        <section aria-labelledby="vision-h" className="card tool-card">
          <span className="icon-badge tone-blue"><Eye size={24} aria-hidden="true" /></span>
          <h2 id="vision-h">For blind and low-vision users</h2>
          <ul>
            <li><strong>Screen readers</strong> read the screen aloud. <a href="https://www.nvaccess.org/">NVDA</a> is free for Windows. Narrator (Windows), VoiceOver (Apple) and TalkBack (Android) are built in.</li>
            <li><strong>Magnifiers and zoom</strong> are built into all major systems.</li>
            <li><strong>High contrast and large text</strong> settings, like the controls at the top of this site.</li>
            <li><strong><a href="https://www.bemyeyes.com/">Be My Eyes</a></strong>, a free app that connects you with sighted volunteers for visual help.</li>
          </ul>
        </section>

        <section aria-labelledby="mobility-h" className="card tool-card">
          <span className="icon-badge tone-violet"><Hand size={24} aria-hidden="true" /></span>
          <h2 id="mobility-h">For users with limited movement or dexterity</h2>
          <ul>
            <li><strong>Voice control and dictation</strong>: type and control your computer or phone by speaking. Built into Windows, macOS, iOS and Android.</li>
            <li><strong>On-screen keyboards</strong>, <strong>sticky keys</strong> and <strong>switch access</strong> for people who cannot use a standard keyboard.</li>
            <li><strong>Adapted hardware</strong>: trackballs, large-key keyboards, mouth sticks, head or eye-tracking mice.</li>
            <li><strong>Ergonomic setup</strong>: adjustable desks and chairs, and phone stands to reduce strain.</li>
          </ul>
        </section>

        <section aria-labelledby="hearing-h" className="card tool-card">
          <span className="icon-badge tone-teal"><Ear size={24} aria-hidden="true" /></span>
          <h2 id="hearing-h">For deaf and hard-of-hearing users</h2>
          <ul>
            <li><strong>Live captions</strong> in video-call apps and built into Windows, Android and iPhone.</li>
            <li><strong>Speech-to-text apps</strong> that turn conversations into text on your phone.</li>
            <li><strong>Text-based communication</strong>: chat and email are standard in many remote jobs.</li>
            <li><strong>Video Relay Service (VRS)</strong> for phone calls in ASL, free in the US and in Canada (through SRV Canada VRS).</li>
          </ul>
        </section>

        <section aria-labelledby="cog-h" className="card tool-card">
          <span className="icon-badge tone-amber"><Brain size={24} aria-hidden="true" /></span>
          <h2 id="cog-h">For focus, memory, reading and learning</h2>
          <ul>
            <li><strong>Read-aloud tools</strong> (text-to-speech) in browsers and word processors.</li>
            <li><strong>Reminders, calendars and to-do apps</strong> to plan tasks and appointments.</li>
            <li><strong>Spelling and grammar checkers</strong>, and dyslexia-friendly fonts and spacing.</li>
            <li><strong>Focus timers</strong> to break work into short blocks with breaks.</li>
          </ul>
        </section>

        </div>

        <section aria-labelledby="pay-h" className="card pay-card">
          <span className="icon-badge tone-rose"><Wallet size={24} aria-hidden="true" /></span>
          <h2 id="pay-h">Paying for equipment</h2>
          <p>Equipment can be expensive. Ask about:</p>
          <ul>
            <li><strong>US:</strong> your state Vocational Rehabilitation agency, and your state’s Assistive Technology Act program (find it at <a href="https://www.at3center.net/">AT3 Center</a>), which lends, demonstrates and helps fund devices;</li>
            <li><strong>Canada:</strong> provincial programs such as Ontario’s Assistive Devices Program, and organizations such as March of Dimes Canada and CNIB;</li>
            <li>your employer, since equipment is often a reasonable accommodation (<Link to="/rights#adjustments">see your rights</Link>);</li>
            <li>disability organizations and charities that lend or donate equipment;</li>
            <li>refurbished computers and devices, which cost much less.</li>
          </ul>
        </section>
      </div>
      <PageCta title="The right tools open doors." text="Not sure which tools you need for work? Book a free call and we’ll help you find them, often at no cost."
        primary={{ to: "/book", label: "Book a free call" }} secondary={{ to: "/ways-to-earn", label: "Explore ways to earn" }} />
    </>
  );
}
