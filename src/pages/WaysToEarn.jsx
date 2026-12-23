import { Link } from "react-router-dom";
import { Briefcase, GraduationCap, Laptop, Lightbulb, Palette, Store, UserRound, Users } from "lucide-react";
import { Compass } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

// Each income path. Add a new object here to add a new section and table-of-contents entry.
const PATHWAYS = [
  {
    id: "remote", img: "remote-braille", alt: "Hands reading a braille display connected to a computer keyboard", tone: "blue", icon: Laptop, title: "Remote and online work",
    intro: "Working from home removes some of the biggest barriers: daily travel, buildings that are hard to get into, and fixed office routines. You can use the chair, desk, software and breaks that suit your body.",
    facts: [
      ["Example jobs", "Customer support by chat or email, data entry, virtual assistant, online research, transcription, content moderation, bookkeeping, IT support, software testing."],
      ["You need", "A computer or smartphone, a reliable internet connection, and basic digital skills. Many roles train you."],
      ["Good fit if", "Travel is difficult, you need a controlled environment, or you need flexible hours."],
    ],
    steps: [
      <>Learn basic computer and typing skills if you don’t have them (see <Link to="/resources#learning">free courses</Link>).</>,
      "Make a simple one-page résumé that lists your skills and any work, study or volunteering.",
      "Search job sites for “remote” or “work from home” roles. In Canada, try Job Bank. In the US, try CareerOneStop and USAJOBS (many federal jobs are remote).",
      <>Watch out for fake job offers. <Link to="/resources#scams">Learn to spot scams</Link>.</>,
    ],
  },
  {
    id: "freelance", img: "freelance-laptop", alt: "Hands typing on a laptop", tone: "violet", icon: Briefcase, title: "Freelancing",
    intro: "As a freelancer you work for yourself and sell a skill to many clients. You choose your projects and your hours, which helps if your energy or health changes from day to day.",
    facts: [
      ["Example services", "Writing and editing, translation, graphic design, social media management, web design, video editing, bookkeeping, voice-over."],
      ["You need", "One skill people will pay for, a few examples of your work (a “portfolio”), and a way to receive payment."],
      ["Good fit if", "You want control over your workload and schedule."],
    ],
    steps: [
      <>Pick <strong>one</strong> service to start with, the one you are most confident in.</>,
      "Create 3 to 5 sample pieces of work. Free or low-cost work for a local charity counts.",
      "Create a profile on a freelance marketplace, or tell friends and local businesses what you offer.",
      <>Agree the price, deadline and what is included <em>in writing</em> before you start.</>,
    ],
    tip: "Start with small projects to build reviews. Raise your prices as you gain experience.",
  },
  {
    id: "business", img: "business-kitchen", alt: "A woman using a wheelchair preparing baskets in her kitchen", tone: "amber", icon: Store, title: "Small home business",
    intro: "Many people earn by making or selling something, or by offering a service from home. You can start small with little money and grow over time.",
    facts: [
      ["Examples", "Handmade crafts, sewing and tailoring, baking and cooking, phone and electronics repair, beauty services, plant growing, reselling goods online, small shop or kiosk."],
      ["You need", "A product or service, a small amount of starting money (sometimes available as a grant or microloan), and a way to reach customers."],
      ["Good fit if", "You have a practical skill or hobby, and you like being your own boss."],
    ],
    steps: [
      "Write down what you will sell, who will buy it, and roughly what it costs you to make.",
      <>Set a price that covers your costs <em>and</em> pays you for your time.</>,
      "Test it: sell to friends, neighbors or a local market before spending more money.",
      "Use free tools to sell: messaging apps, social media pages, local online marketplaces.",
      <>Get free help: in the US, <a href="https://www.score.org/">SCORE</a> mentors and Small Business Development Centers; your state VR agency may also fund a self-employment plan. In Canada, try <a href="https://www.communityfuturescanada.ca/">Community Futures</a> and the <a href="https://www.bdc.ca/">BDC</a>.</>,
      "Register your business if required, and keep records of income and costs for taxes (IRS in the US, CRA in Canada). Self-employed people usually need to set money aside for tax.",
      <>Before you start, check how self-employment income affects your <Link to="/benefits">disability benefits</Link>.</>,
    ],
  },
  {
    id: "employment", img: "employment-colleagues", alt: "Two colleagues working together at a desk with a laptop", tone: "teal", icon: UserRound, title: "A job with an employer",
    intro: <>A regular job can bring a steady income, colleagues and benefits. In both the US and Canada, employers must provide <strong>reasonable accommodations</strong> so you can do the job. Many large employers and governments run programs to hire people with disabilities.</>,
    facts: [
      ["Examples", "Office and administration, customer service, IT, retail, manufacturing, hospitality, government, banks, nonprofits."],
      ["You need", "A résumé, interview practice, and knowledge of the accommodations that help you work well."],
      ["Good fit if", "You want stability, a team and on-the-job training."],
    ],
    steps: [
      <>Look for employers that welcome applicants with disabilities. In the US, federal jobs can be filled through <a href="https://www.usajobs.gov/help/working-in-government/unique-hiring-paths/individuals-with-disabilities/">Schedule A</a>, a faster hiring path for people with disabilities. The Government of Canada and many provinces also run hiring programs.</>,
      <>Get free job support: your state <strong>Vocational Rehabilitation (VR)</strong> agency in the US, or provincial employment services in Canada. <Link to="/resources">Find them on our Resources page</Link>.</>,
      <>Think about which accommodations you need, for example a ramp, screen-reading software, flexible hours or a quiet space. <Link to="/rights#adjustments">See examples</Link>.</>,
      <>Decide whether and when to tell the employer about your disability. <Link to="/rights#disclosure">Read our guidance</Link>.</>,
    ],
  },
  {
    id: "teaching", img: "teaching-video", alt: "A smiling woman waving during a video call", tone: "rose", icon: GraduationCap, title: "Teaching and tutoring",
    intro: "If you know a subject, a language, music or a craft, you can teach it in person or online. Lived experience is also valuable: some people train organizations in disability awareness and accessibility.",
    facts: [
      ["Examples", "School-subject tutoring, language lessons, music lessons, sign language teaching, accessibility consulting and testing."],
      ["You need", "Knowledge of your subject, patience, and a video-call app for online lessons."],
    ],
  },
  {
    id: "creative", img: "creative-artist", alt: "An older man in a power wheelchair sketching on a drawing board outdoors", tone: "violet", icon: Palette, title: "Creative and content work",
    intro: "Art, photography, writing, music and video can earn income through commissions, selling prints or digital products, or creating online content. Income usually grows slowly, so many people combine this with another path.",
  },
  {
    id: "cooperative", img: "coop-shop", alt: "A man using a wheelchair arranging goods at a busy market stall", tone: "amber", icon: Users, title: "Cooperatives and social enterprises",
    intro: "A cooperative is a business owned and run by its members. Groups of people with disabilities sometimes join together to share tools, buy materials more cheaply and sell more. Social enterprises are businesses with a social mission, and many hire people with disabilities on purpose. Ask local disability organizations whether such groups exist near you.",
  },
];

const QUESTIONS = [
  ["What am I good at, or what do people ask me for help with?", ""],
  ["What do I enjoy?", "You are more likely to keep going with work you like."],
  ["How much energy do I have, and does it change?", "If it varies, flexible paths like freelancing may suit you."],
  ["Can I travel easily?", "If not, start with remote or home-based work."],
  ["Do I need a steady income now?", "A job may come first, with a side business later."],
  ["Do I receive disability benefits?", "Check how earnings affect them first. Most programs let you keep part of your income."],
  ["What equipment do I already have?", "A smartphone alone is enough for some work."],
];

function Pathway({ p, index }) {
  return (
    <section id={p.id} className={`pathway pathway-split${index % 2 ? " flip" : ""}`} aria-labelledby={`${p.id}-h`}>
      <figure className="pathway-photo">
        <img src={`/images/${p.img}.webp`} alt={p.alt} loading="lazy" width="1000" height="750" />
        <span className="pathway-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </figure>
      <div className="pathway-main">
      <div className="pathway-head">
        <span className={`icon-badge tone-${p.tone}`}><p.icon size={24} aria-hidden="true" /></span>
        <h2 id={`${p.id}-h`}>{p.title}</h2>
      </div>
      <p>{p.intro}</p>
      {p.facts && (
        <dl>
          {p.facts.map(([term, def]) => (
            <div key={term} style={{ display: "contents" }}><dt>{term}</dt><dd>{def}</dd></div>
          ))}
        </dl>
      )}
      {p.steps && (
        <>
          <h3>First steps</h3>
          <ol>{p.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        </>
      )}
      {p.tip && <div className="callout"><Lightbulb size={20} aria-hidden="true" /><p><strong>Tip:</strong> {p.tip}</p></div>}
      </div>
    </section>
  );
}

export default function WaysToEarn() {
  return (
    <>
      <PageHeader crumb="Ways to earn" title="Ways to earn a living" eyebrow="7 paths to income"
        image="ways-header" alt="Two colleagues collaborating on a project at a laptop in a bright office"
        chip={{ icon: Compass, title: "Find your fit", text: "Remote, freelance, business & more" }}>
        Different paths suit different people. Read what each one involves, what you need, and how to take the first step.
      </PageHeader>
      <div className="container page-body">
        <nav className="toc" aria-labelledby="toc-title">
          <h2 id="toc-title">On this page</h2>
          <ul>
            {PATHWAYS.map((p) => <li key={p.id}><Link to={`#${p.id}`}>{p.title}</Link></li>)}
            <li><Link to="#choosing">How to choose</Link></li>
          </ul>
        </nav>

        {PATHWAYS.map((p, i) => <Pathway key={p.id} p={p} index={i} />)}

        <section id="choosing" aria-labelledby="choosing-h">
          <h2 id="choosing-h">How to choose the right path</h2>
          <p>Ask yourself these questions. There are no wrong answers.</p>
          <ul>
            {QUESTIONS.map(([q, a]) => <li key={q}><strong>{q}</strong> {a}</li>)}
          </ul>
          <p>When you are ready, follow our <Link to="/get-started">5-step Get started guide</Link>.</p>
        </section>
      </div>
      <PageCta title="Found a path that fits?" text="Book a free call and an advisor will help you choose a path and plan your first steps."
        primary={{ to: "/book", label: "Book a free call" }} secondary={{ to: "/get-started", label: "Start the 5-step guide" }} />
    </>
  );
}
