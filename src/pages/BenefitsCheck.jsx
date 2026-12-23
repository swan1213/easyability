import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, CalendarCheck, CheckCircle2, ClipboardCheck, Info, RotateCcw } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";

// Plain-language guidance only, no dollar amounts (they change every year). Keep in step with Benefits.jsx.
const PROGRAMS = {
  US: [
    { id: "ssdi", label: "SSDI", hint: "Social Security Disability Insurance" },
    { id: "ssi", label: "SSI", hint: "Supplemental Security Income" },
    { id: "medicaid", label: "Medicaid or Medicare", hint: "Health coverage" },
    { id: "state", label: "Other state help", hint: "For example housing or food support" },
    { id: "unsure-us", label: "I’m not sure", hint: "That’s fine. We’ll show the basics" },
  ],
  CA: [
    { id: "cppd", label: "CPP Disability", hint: "Canada Pension Plan disability benefit" },
    { id: "provincial", label: "Provincial disability support", hint: "For example ODSP, AISH or PWD" },
    { id: "cdb", label: "Canada Disability Benefit", hint: "Monthly federal payment" },
    { id: "dtc", label: "Disability Tax Credit or RDSP", hint: "Tax credit or savings plan" },
    { id: "unsure-ca", label: "I’m not sure", hint: "That’s fine. We’ll show the basics" },
  ],
};

const WORK = [
  { id: "job", label: "A job with an employer", hint: "Part-time or full-time" },
  { id: "self", label: "My own work or business", hint: "Freelancing, selling, a small business" },
  { id: "unsure", label: "Not sure yet", hint: "Still deciding" },
];

const RESULTS = {
  ssdi: {
    title: "SSDI: you can test working for 9 months",
    good: [
      "The Trial Work Period lets you work for at least 9 months (they don’t have to be in a row) and keep your full SSDI payment, however much you earn.",
      "For 36 months after that, SSDI is still paid for any month your earnings are below a set level.",
      "If you have to stop working because of your disability, there is a fast way to restart your benefits.",
      "Medicare usually continues for years after you go back to work.",
    ],
    watch: "Tell Social Security when you start work and report your earnings every month.",
    link: { href: "https://www.ssa.gov/redbook/", label: "Social Security Red Book" },
  },
  ssi: {
    title: "SSI: working almost always means more money",
    good: [
      "SSI doesn’t count the first part of your monthly earnings.",
      "After that, your SSI goes down by only about $1 for every $2 you earn, so your total income goes up.",
      "Medicaid can continue even when you earn enough to stop SSI payments (often called “1619(b)”).",
      "An ABLE account or a PASS plan can let you save for your goals without losing SSI.",
    ],
    watch: "Report your earnings to Social Security by the 6th of each month.",
    link: { href: "https://www.ssa.gov/redbook/", label: "Social Security Red Book" },
  },
  medicaid: {
    title: "Health coverage: you can usually keep it",
    good: [
      "Medicare usually continues for years after someone on SSDI goes back to work.",
      "Medicaid can often continue for people on SSI who start earning more.",
      "Most states have a Medicaid Buy-In for working people with disabilities.",
    ],
    watch: "Ask your state Medicaid office about the Medicaid Buy-In before your earnings go up.",
    link: { href: "https://choosework.ssa.gov/", label: "Ticket to Work (free benefits counseling)" },
  },
  state: {
    title: "Other state help: rules differ by program",
    good: [
      "Programs like housing and food support usually count part of your income, not all of it.",
      "Your total money often still goes up when you work.",
    ],
    watch: "Tell each program when your income changes, and ask how earnings are counted.",
    link: { href: "https://choosework.ssa.gov/", label: "Ticket to Work (free benefits counseling)" },
  },
  "unsure-us": {
    title: "Not sure which benefits you get?",
    good: [
      "Look at a letter from Social Security: it will say SSDI (“Social Security disability benefits”) or SSI (“Supplemental Security Income”). Some people get both.",
      "In most cases, people on either program can work and still keep some support.",
      "Ticket to Work offers free, private benefits counseling (called WIPA) to help you check.",
    ],
    watch: "Don’t guess: book a call and we’ll help you find out.",
    link: { href: "https://choosework.ssa.gov/", label: "Ticket to Work" },
  },
  cppd: {
    title: "CPP Disability: you can earn some money and keep your benefit",
    good: [
      "You can earn up to a set amount each year without telling Service Canada and without it affecting your payment.",
      "If you earn more, you can still try working, with protections if you have to stop.",
      "If you stop working because your disability returns, there is a fast way to restart your benefit.",
    ],
    watch: "If you earn more than the yearly amount, tell Service Canada.",
    link: { href: "https://www.canada.ca/en/services/benefits/publicpensions/cpp/cpp-disability-benefit.html", label: "CPP Disability on Canada.ca" },
  },
  provincial: {
    title: "Provincial support: you can keep part of what you earn",
    good: [
      "Every province and territory lets you keep some of your earnings.",
      "Many keep your health and drug benefits while you work.",
    ],
    watch: "Ask your caseworker how earnings are counted before you start, and report your income each month.",
    link: null,
  },
  cdb: {
    title: "Canada Disability Benefit: part of your work income is not counted",
    good: [
      "Part of your working income is exempt, so you can work and keep receiving it.",
      "It is based on your income from your tax return, so keep filing your taxes every year.",
    ],
    watch: "File your income tax return every year, even if your income is low.",
    link: { href: "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html", label: "Canada Disability Benefit on Canada.ca" },
  },
  dtc: {
    title: "Disability Tax Credit and RDSP: working doesn’t take these away",
    good: [
      "The Disability Tax Credit lowers the tax you pay on what you earn.",
      "Low-income workers who qualify for it may also get the Canada Workers Benefit disability supplement.",
      "You can keep saving in an RDSP while you work.",
    ],
    watch: "File your taxes every year to get the credits.",
    link: { href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html", label: "Disability Tax Credit on Canada.ca" },
  },
  "unsure-ca": {
    title: "Not sure which benefits you get?",
    good: [
      "Check your letters or your My Service Canada Account for CPP Disability, and your provincial program letters for ODSP, AISH, PWD and others.",
      "In most cases, people on these programs can work and keep part of their support.",
    ],
    watch: "Don’t guess: book a call and we’ll help you find out.",
    link: null,
  },
};

const SELF_EMPLOYED = {
  US: "If you work for yourself, Social Security looks at your profit after expenses, and also at how much time and effort you put in. Keep simple records of what you earn and spend.",
  CA: "If you work for yourself, benefits programs usually look at your profit after expenses. Keep simple records of what you earn and spend.",
};

export default function BenefitsCheck() {
  const [country, setCountry] = useState("");
  const [programs, setPrograms] = useState([]);
  const [work, setWork] = useState("");
  const [error, setError] = useState("");
  const [shown, setShown] = useState(false);
  const resultsRef = useRef(null);
  const errorRef = useRef(null);

  const toggle = (id) => {
    setShown(false);
    setPrograms((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  function onSubmit(e) {
    e.preventDefault();
    const missing = !country ? "Please choose where you live." : !programs.length ? "Please choose at least one benefit, or “I’m not sure”." : !work ? "Please choose what kind of work you’re thinking about." : "";
    setError(missing);
    if (missing) { setTimeout(() => errorRef.current?.focus(), 0); return; }
    setShown(true);
    setTimeout(() => resultsRef.current?.focus(), 0);
  }

  function reset() {
    setCountry(""); setPrograms([]); setWork(""); setShown(false); setError("");
    setTimeout(() => document.getElementById("bc-country-us")?.focus(), 0);
  }

  return (
    <>
      <PageHeader crumb="Benefits checker" title="Will working affect my benefits?" eyebrow="Takes 1 minute"
        image="benefits-header" alt="A person reading information on a laptop at a small table"
        chip={{ icon: ClipboardCheck, title: "3 quick questions", text: "Plain-language answers" }}>
        Answer 3 quick questions to see, in plain language, what usually happens to your benefits when you start
        earning. We don’t save your answers.
      </PageHeader>

      <div className="container page-body">
        <form className="form-card checker" onSubmit={onSubmit} noValidate aria-labelledby="bc-title">
          <h2 id="bc-title">Your situation</h2>

          {error && (
            <div className="form-status error" ref={errorRef} tabIndex={-1} role="alert">
              <AlertCircle size={18} aria-hidden="true" style={{ verticalAlign: "-3px", marginRight: ".35rem" }} />{error}
            </div>
          )}

          <fieldset className="field book-step">
            <legend><span className="step-num" aria-hidden="true">1</span> Where do you live?</legend>
            <div className="option-grid two">
              {[["US", "United States"], ["CA", "Canada"]].map(([code, name]) => (
                <label className="option" key={code}>
                  <input id={`bc-country-${code.toLowerCase()}`} type="radio" name="country" value={code} checked={country === code}
                    onChange={() => { setCountry(code); setPrograms([]); setShown(false); }} />
                  <span className="option-title">{name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {country && (
            <fieldset className="field book-step">
              <legend><span className="step-num" aria-hidden="true">2</span> Which benefits do you get now?</legend>
              <span className="hint">Choose all that apply.</span>
              <div className="option-grid two">
                {PROGRAMS[country].map(({ id, label, hint }) => (
                  <label className="option" key={id}>
                    <input type="checkbox" checked={programs.includes(id)} onChange={() => toggle(id)} />
                    <span className="option-title">{label}</span>
                    <span className="option-hint">{hint}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {country && (
            <fieldset className="field book-step">
              <legend><span className="step-num" aria-hidden="true">3</span> What kind of work are you thinking about?</legend>
              <div className="option-grid three">
                {WORK.map(({ id, label, hint }) => (
                  <label className="option" key={id}>
                    <input type="radio" name="work" value={id} checked={work === id} onChange={() => { setWork(id); setShown(false); }} />
                    <span className="option-title">{label}</span>
                    <span className="option-hint">{hint}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <button type="submit" className="btn btn-primary btn-lg">See what usually happens <ArrowRight size={18} aria-hidden="true" /></button>
        </form>

        {shown && (
          <section className="checker-results" aria-labelledby="bc-results" ref={resultsRef} tabIndex={-1}>
            <h2 id="bc-results">What usually happens when you start working</h2>
            <div className="callout">
              <Info size={20} aria-hidden="true" />
              <p>This is general information, not advice for your exact situation. Rules and amounts change every year.</p>
            </div>

            {programs.map((id) => {
              const r = RESULTS[id];
              return (
                <article className="card checker-card" key={id} aria-labelledby={`r-${id}`}>
                  <h3 id={`r-${id}`}>{r.title}</h3>
                  <ul className="check-list">
                    {r.good.map((g) => <li key={g}><CheckCircle2 size={18} aria-hidden="true" /> <span>{g}</span></li>)}
                  </ul>
                  <p className="checker-watch"><strong>Remember:</strong> {r.watch}</p>
                  {r.link && <p className="checker-link">Official information: <a href={r.link.href} rel="noopener">{r.link.label}</a></p>}
                </article>
              );
            })}

            {work === "self" && (
              <article className="card checker-card" aria-labelledby="r-self">
                <h3 id="r-self">Working for yourself</h3>
                <p>{SELF_EMPLOYED[country]}</p>
              </article>
            )}

            <div className="book-strip checker-book">
              <span className="icon-badge tone-blue" aria-hidden="true"><CalendarCheck size={24} /></span>
              <div>
                <h3>Check your exact situation for free</h3>
                <p>An advisor can go through your benefits with you on a free 30-minute call.</p>
              </div>
              <Link className="btn btn-primary btn-lg" to="/book">Book a free call <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>

            <p className="checker-more">
              <button type="button" className="btn btn-secondary" onClick={reset}><RotateCcw size={17} aria-hidden="true" /> Start again</button>
              <Link to="/benefits">Read the full benefits guide</Link>
            </p>
          </section>
        )}
      </div>
    </>
  );
}
