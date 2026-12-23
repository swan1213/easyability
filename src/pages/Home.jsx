import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Accessibility, ArrowRight, BookOpen, CalendarCheck, Briefcase, Check, CircleHelp, Compass, GraduationCap,
  HeartHandshake, Laptop, Lock, MessageSquareText, Pause, Play, Sparkles, Store, UserRound, Users,
} from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle.js";
import CountUp from "../components/CountUp.jsx";
import ReadAloud from "../components/ReadAloud.jsx";
import ExplainerVideo, { VIDEO } from "../components/ExplainerVideo.jsx";

const TRUST = [
  { icon: Sparkles, text: "Free to use, no sign-up needed" },
  { icon: Accessibility, text: "Built for screen readers & keyboards" },
  { icon: Compass, text: "Specific to the US & Canada" },
  { icon: MessageSquareText, text: "Plain, jargon-free language" },
];

const PATHS = [
  { tone: "blue", icon: Laptop, img: "remote-braille", alt: "Hands reading a braille display connected to a computer keyboard",
    title: "Remote & online work", tag: "Work from home", text: "Customer support, data entry, virtual assistance, IT and more, with your own setup and no commute.", id: "remote" },
  { tone: "violet", icon: Briefcase, img: "freelance-laptop", alt: "Hands typing on a laptop",
    title: "Freelancing", tag: "Flexible hours", text: "Sell a skill like writing, design or bookkeeping to clients, one project at a time.", id: "freelance" },
  { tone: "amber", icon: Store, img: "business-kitchen", alt: "A woman using a wheelchair preparing baskets in her kitchen",
    title: "Small home business", tag: "Be your own boss", text: "Make and sell products or offer a service, starting small with free mentoring.", id: "business" },
  { tone: "teal", icon: UserRound, img: "employment-colleagues", alt: "Two colleagues working together at a desk with a laptop",
    title: "A job with an employer", tag: "Steady income", text: "Regular employment with accommodations, plus hiring programs like Schedule A.", id: "employment" },
  { tone: "rose", icon: GraduationCap, img: "teaching-video", alt: "A smiling woman waving during a video call",
    title: "Teaching & tutoring", tag: "Share what you know", text: "Tutor a subject, teach a language or ASL, or advise on accessibility.", id: "teaching" },
];

const STEPS = [
  { title: "Book a free call", text: "Tell an advisor about your skills, goals and what helps you work well.", meta: "30 minutes, free" },
  { title: "Choose a direction", text: "Pick one path to try first. You can always change later.", meta: "Your choice" },
  { title: "Build skills & get tools", text: "Free courses, assistive tech, and help from VR or provincial services.", meta: "At your own pace" },
  { title: "Find paid work", text: "Apply, register as a freelancer, or make your first sale.", meta: "Start earning" },
];

const PROGRAMS = ["SSDI", "SSI", "Medicaid Buy-In", "Ticket to Work", "ABLE accounts", "PASS", "CPP Disability", "Canada Disability Benefit", "Disability Tax Credit", "RDSP", "ODSP", "AISH"];

const PROMISE = [
  { icon: Sparkles, title: "Always free", text: "Our guidance costs nothing. Real opportunities never ask you to pay to work." },
  { icon: MessageSquareText, title: "Plain language", text: "Short sentences and clear steps, without legal or technical jargon." },
  { icon: Accessibility, title: "Accessible by design", text: "Text size, high contrast, keyboard and screen-reader support on every page." },
  { icon: BookOpen, title: "Honest & sourced", text: "We link to official agencies so you can check the details yourself." },
  { icon: Lock, title: "Your privacy", text: "You can read every guide without giving us any personal information." },
  { icon: HeartHandshake, title: "No pressure", text: "Go at your own pace. Every step is your decision." },
];

const FAQ = [
  ["Is EarnAbility free?", "Yes. All guides on this site are free to read, and you don’t need an account. Be careful of anyone who asks you to pay to get a job: that is a common scam."],
  ["Will working affect my disability benefits?", <>Usually you can work and keep part of your support. SSDI, SSI, CPP Disability, the Canada Disability Benefit and provincial programs all have rules that let you earn. Read <Link to="/benefits">Benefits &amp; work</Link> and talk to a free benefits counselor before you start.</>],
  ["Do I have to tell an employer about my disability?", <>No. In both countries it is usually your choice. You only need to share enough to get the accommodations you ask for. <Link to="/rights#disclosure">Read our guidance on disclosure</Link>.</>],
  ["I have never had a job. Where do I start?", <>Start with our <Link to="/get-started">5-step guide</Link>. Volunteering, caring for family and school all count as experience, and many remote roles include training.</>],
  ["Who is this site for?", "Adults with any kind of disability, physical, sensory, cognitive, mental health or chronic illness, who live in the United States or Canada and want to earn an income. Families and caregivers are welcome too."],
];

const Eyebrow = ({ children, dark }) => (
  <p className={`eyebrow pill${dark ? " dark" : ""}`}><span className="dot" aria-hidden="true" />{children}</p>
);

// Pause button for the moving list of program names (WCAG 2.2.2: moving content can be paused).
function MarqueePause() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("marquee-paused", paused);
    return () => document.documentElement.classList.remove("marquee-paused");
  }, [paused]);
  return (
    <button type="button" className="marquee-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      {paused ? "Play" : "Pause"} moving list
    </button>
  );
}

// Scroll to the video and put keyboard focus on its play button.
function watchVideo(e) {
  const section = document.getElementById("watch");
  if (!section) return;
  e.preventDefault();
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && document.documentElement.dataset.motion !== "off";
  section.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  const target = document.getElementById("watch-video") || section.querySelector("video");
  target?.focus({ preventScroll: true });
}

export default function Home() {
  usePageTitle();
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-blobs" aria-hidden="true"><span /><span /><span /></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>For people with disabilities in the US &amp; Canada</Eyebrow>
            <h1 id="hero-title">Your skills have value. <span className="highlight">Let’s turn them into income.</span></h1>
            <p className="lead">
              Clear, practical guidance to find work that fits your life, know your rights, keep your benefits
              and build a steady living, step by step and at your own pace.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" to="/book"><CalendarCheck size={19} aria-hidden="true" /> Book a free call</Link>
              <Link className="btn btn-secondary btn-lg" to="/get-started">Start with 5 simple steps</Link>
            </div>
            <a className="hero-watch" href="#watch" onClick={watchVideo}>
              <span className="hero-watch-icon" aria-hidden="true"><Play size={15} fill="currentColor" /></span>
              Watch how it works <span className="hero-watch-time">({VIDEO.duration})</span>
            </a>
            <ul className="microcopy" aria-label="Key facts">
              <li><Check size={16} aria-hidden="true" /> Free 30-minute call</li>
              <li><Check size={16} aria-hidden="true" /> Video, phone or text</li>
              <li><Check size={16} aria-hidden="true" /> No experience needed</li>
            </ul>
            <ReadAloud />
          </div>

          <div className="hero-media">
            <figure className="hero-photo">
              <img src="/images/hero-team.webp" width="1400" height="933" fetchPriority="high"
                alt="Three coworkers discussing a project at an office desk; one uses a wheelchair and prosthetic arms" />
            </figure>
            <div className="float-chip chip-top" aria-hidden="true">
              <span className="chip-icon green"><Check size={16} strokeWidth={3} /></span>
              <span><strong>Accommodation approved</strong><small>Flexible hours, remote days</small></span>
            </div>
            <div className="float-card" aria-hidden="true">
              <div className="progress-label"><span>Your path to income</span><span>2 of 4</span></div>
              <div className="progress-track"><span style={{ width: "50%" }} /></div>
              <ul>
                <li className="done"><Check size={14} strokeWidth={3} /> Strengths listed</li>
                <li className="done"><Check size={14} strokeWidth={3} /> Path chosen</li>
                <li><span className="ring" /> Building skills</li>
              </ul>
            </div>
            <div className="float-chip chip-bottom" aria-hidden="true">
              <span className="chip-icon blue"><Sparkles size={16} /></span>
              <span><strong>3 remote roles</strong><small>match your skills</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="trust-strip">
        <div className="container">
          <ul aria-label="Why people trust EarnAbility">
            {TRUST.map(({ icon: Icon, text }) => (
              <li key={text}><span className="trust-icon"><Icon size={18} aria-hidden="true" /></span> {text}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Promo video */}
      <section className="section video-section" id="watch" aria-labelledby="video-title">
        <div className="container">
          <div className="section-head center" data-reveal>
            <Eyebrow>Watch in 90 seconds</Eyebrow>
            <h2 id="video-title">See how EarnAbility works</h2>
            <p>From your first free call to your first paycheck: what we do, and why it costs you nothing.</p>
          </div>
          <div data-reveal><ExplainerVideo /></div>
        </div>
      </section>

      {/* Mission */}
      <section className="section" aria-labelledby="mission-title">
        <div className="container split-media">
          <div>
            <div className="section-head" data-reveal>
              <Eyebrow>Why we exist</Eyebrow>
              <h2 id="mission-title">The barrier isn’t your ability. It’s everything around it.</h2>
              <p>
                Too many people with disabilities are shut out of work by inaccessible buildings and websites, rigid
                schedules and unfair assumptions. We believe everyone who wants to work deserves a fair chance to earn,
                so we bring the practical answers together in one place.
              </p>
            </div>
            <dl className="stats" data-reveal>
              <div>
                <dt>United States</dt>
                <dd className="stat-num"><CountUp prefix="1 in " end={4} /></dd>
                <dd>adults live with a disability (CDC)</dd>
              </div>
              <div>
                <dt>Canada</dt>
                <dd className="stat-num"><CountUp end={27} suffix="%" /></dd>
                <dd>of people 15+ have a disability (StatCan, 2022)</dd>
              </div>
            </dl>
          </div>
          <figure className="photo-frame" data-reveal>
            <img src="/images/mission-home.webp" width="1100" height="733" loading="lazy"
              alt="A smiling young man in a wheelchair at home, with a woman working in the kitchen behind him" />
            <figcaption className="quote-card">
              <span className="quote-mark" aria-hidden="true">“</span>
              Work should fit your life, not the other way around.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ways to earn */}
      <section className="section section-soft" aria-labelledby="paths-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>Ways to earn</Eyebrow>
            <h2 id="paths-title">Work that suits your life, your way.</h2>
            <p>There’s no single right path, and many people combine more than one. Each guide explains what you need and your first steps.</p>
          </div>
          <ul className="grid-3">
            {PATHS.map(({ tone, icon: Icon, img, alt, title, tag, text, id }, i) => (
              <li className="card photo-card interactive" key={id} data-reveal style={{ "--d": `${i * 70}ms` }}>
                <div className="card-photo">
                  <img src={`/images/${img}.webp`} alt={alt} loading="lazy" width="900" height="600" />
                  <span className="tag">{tag}</span>
                </div>
                <div className="card-body">
                  <span className={`icon-badge tone-${tone}`}><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link className="more stretched" to={`/ways-to-earn#${id}`}>
                    Read the guide<span className="visually-hidden">: {title}</span> <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
            <li className="card card-cta" data-reveal style={{ "--d": "350ms" }}>
              <span className="icon-badge"><CircleHelp size={22} aria-hidden="true" /></span>
              <h3>Not sure which fits?</h3>
              <p>Talk it through with an advisor on a free 30-minute call. We’ll help you find a good starting point.</p>
              <Link className="more" to="/book">Book a free call <ArrowRight size={16} aria-hidden="true" /></Link>
            </li>
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title">From “I want to work” to your first paycheck.</h2>
            <p>Four clear steps you can take at your own speed, with help along the way.</p>
          </div>
          <ol className="step-grid">
            {STEPS.map((s, i) => (
              <li className="card" key={s.title} data-reveal style={{ "--d": `${i * 90}ms` }}>
                <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="meta">{s.meta}</span>
              </li>
            ))}
          </ol>
          <div className="book-strip" data-reveal>
            <span className="icon-badge tone-blue" aria-hidden="true"><CalendarCheck size={24} /></span>
            <div>
              <h3>Start with a free call</h3>
              <p>30 minutes with an advisor, by video, phone or text. No cost, no pressure.</p>
            </div>
            <Link className="btn btn-primary btn-lg" to="/book">Book a free call <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* Benefits band with scrolling program names */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="benefits-title">
        <div className="container">
          <div className="band-dark" data-reveal>
            <div className="band-grid">
              <div>
                <Eyebrow dark>Benefits &amp; work</Eyebrow>
                <h2 id="benefits-title">Work without losing the support you rely on.</h2>
                <p>
                  Fear of losing benefits or health coverage keeps many people from trying to work. In most cases you
                  can earn and keep part of your support, and end up with more money overall.
                </p>
                <Link className="btn btn-light" to="/benefits">How working affects benefits <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
              <ul className="checklist">
                <li>SSDI lets you test work for 9 months with full benefits</li>
                <li>SSI counts only part of what you earn</li>
                <li>Medicaid and Medicare can continue while you work</li>
                <li>The Canada Disability Benefit exempts part of your working income</li>
                <li>Free benefits counseling is available</li>
              </ul>
            </div>
            <MarqueePause />
            <div className="marquee" role="region" aria-label="Programs we explain">
              <ul className="marquee-track">
                {PROGRAMS.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <ul className="marquee-track" aria-hidden="true">
                {PROGRAMS.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="section section-soft" aria-labelledby="community-title">
        <div className="container split-media reverse">
          <figure className="photo-frame tall" data-reveal>
            <img src="/images/community-friends.webp" width="1400" height="933" loading="lazy"
              alt="Friends, two of them using wheelchairs, talking together around an outdoor café table" />
            <div className="photo-badge" aria-hidden="true">
              <span className="chip-icon blue"><Users size={16} /></span>
              <span><strong>Free advisors</strong><small>US &amp; Canada</small></span>
            </div>
          </figure>
          <div data-reveal>
            <Eyebrow>Real support</Eyebrow>
            <h2 id="community-title">You don’t have to figure it out alone.</h2>
            <p className="lead-sm">
              Our advisors help people with disabilities across the United States and Canada find work, start
              businesses and keep their benefits. One free call is all it takes to get started.
            </p>
            <ul className="checklist">
              <li>A real person who listens to your goals</li>
              <li>Advice that fits your state or province</li>
              <li>A simple plan with your next steps</li>
            </ul>
            <Link className="btn btn-primary" to="/book">Book a free call <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="section" aria-labelledby="promise-title">
        <div className="container">
          <div className="section-head center" data-reveal>
            <Eyebrow>Our promise</Eyebrow>
            <h2 id="promise-title">What you can count on from us.</h2>
          </div>
          <ul className="grid-3">
            {PROMISE.map(({ icon: Icon, title, text }, i) => (
              <li className="card promise" key={title} data-reveal style={{ "--d": `${(i % 3) * 80}ms` }}>
                <span className="icon-badge teal"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-soft" aria-labelledby="faq-title">
        <div className="container narrow">
          <div className="section-head center" data-reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title">Common questions</h2>
          </div>
          <div className="faq" data-reveal>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <div><p>{a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA with photo */}
      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-photo" data-reveal>
            <img src="/images/cta-lake.webp" alt="" width="1800" height="900" loading="lazy" />
            <div className="cta-photo-content">
              <h2 id="cta-title">Ready to take the first step?</h2>
              <p>Book a free 30-minute call with an advisor. By video, phone or text, at a time that suits you.</p>
              <div className="hero-actions">
                <Link className="btn btn-light btn-lg" to="/book">Book a free call <ArrowRight size={18} aria-hidden="true" /></Link>
                <Link className="btn btn-ghost btn-lg" to="/get-started">Start the 5-step guide</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
