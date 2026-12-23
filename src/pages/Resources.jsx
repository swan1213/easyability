import { ArrowUpRight, LifeBuoy } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

const LinkList = ({ items }) => (
  <ul className="link-cards">
    {items.map(([href, name, desc]) => (
      <li key={href} className="card interactive link-card">
        <a className="stretched" href={href}>{name}<span className="visually-hidden"> (external site)</span></a>
        <ArrowUpRight className="link-arrow" size={18} aria-hidden="true" />
        <p>{desc.charAt(0).toUpperCase() + desc.slice(1)}</p>
      </li>
    ))}
  </ul>
);

const US = [
  ["https://rsa.ed.gov/about/states", "State Vocational Rehabilitation (VR) agencies", "free job training, education, equipment and job placement for people with disabilities. Find your state’s agency."],
  ["https://choosework.ssa.gov/", "Ticket to Work", "free employment support and benefits counseling for people on SSDI or SSI."],
  ["https://askjan.org/", "Job Accommodation Network (JAN)", "free advice on workplace accommodations and self-employment."],
  ["https://www.careeronestop.org/", "CareerOneStop", "find your local American Job Center for free job search help."],
  ["https://www.usajobs.gov/help/working-in-government/unique-hiring-paths/individuals-with-disabilities/", "USAJOBS: Schedule A", "a faster hiring path into federal jobs for people with disabilities."],
  ["https://www.ndrn.org/about/ndrn-member-agencies/", "Protection and Advocacy agencies", "free legal help in every state."],
  ["https://www.sba.gov/", "U.S. Small Business Administration", "guides, loans and local Small Business Development Centers."],
  ["https://www.score.org/", "SCORE", "free mentoring from experienced business owners."],
];

const CANADA = [
  ["https://www.jobbank.gc.ca/", "Job Bank", "the Government of Canada’s job search site."],
  ["https://www.canada.ca/en/employment-social-development/programs/opportunities-fund-disability.html", "Opportunities Fund for Persons with Disabilities", "federal funding for programs that help people with disabilities prepare for and find work."],
  ["https://www.canada.ca/en/services/benefits/disability.html", "Disability benefits (Canada.ca)", "federal benefits, credits and savings plans."],
  ["https://www.chrc-ccdp.gc.ca/", "Canadian Human Rights Commission", "complaints about federally regulated employers."],
  ["https://www.bdc.ca/", "Business Development Bank of Canada (BDC)", "financing and advice for small businesses."],
  ["https://www.communityfuturescanada.ca/", "Community Futures", "small-business loans and coaching in rural communities. Some offer programs for entrepreneurs with disabilities."],
];

export default function Resources() {
  return (
    <>
      <PageHeader crumb="Resources" title="Resources and safety" eyebrow="Help in the US & Canada"
        image="resources-header" alt="An advisor talking with a colleague at a desk in a modern office"
        chip={{ icon: LifeBuoy, title: "Free help is out there", text: "Agencies, courses & more" }}>
        Where to find help in the United States and Canada, where to learn, and how to protect yourself from scams.
      </PageHeader>
      <div className="container page-body">
        <section id="us" aria-labelledby="us-h">
          <h2 id="us-h">United States</h2>
          <LinkList items={US} />
          <p>Also look for your local <strong>Center for Independent Living</strong>, a nonprofit run by people with disabilities that offers peer support and skills training.</p>
        </section>

        <section id="canada" aria-labelledby="ca-h">
          <h2 id="ca-h">Canada</h2>
          <LinkList items={CANADA} />
          <p>Each province and territory also runs <strong>employment services</strong> with support for job seekers with disabilities. Search for “employment services” with the name of your province, or ask your disability support caseworker.</p>
        </section>

        <section id="learning" aria-labelledby="learn-h">
          <h2 id="learn-h">Free learning</h2>
          <ul>
            <li><a href="https://edu.gcfglobal.org/">GCFGlobal</a>: free lessons on computers, email, the internet, Office and job search.</li>
            <li><a href="https://www.khanacademy.org/">Khan Academy</a>: free courses in math, economics, computing and more.</li>
            <li><a href="https://www.coursera.org/">Coursera</a> and <a href="https://www.edx.org/">edX</a>: university and professional courses. Many can be studied for free, and financial aid is available for certificates.</li>
            <li><a href="https://grow.google/">Grow with Google</a>: digital skills and career certificates.</li>
            <li>Your public library: free computer access, classes, and often free access to online learning platforms with your library card.</li>
            <li>Your state VR agency (US) or provincial employment services (Canada) may pay for training or college.</li>
          </ul>
          <p>Check that a course has captions or transcripts, and works with your assistive technology, before you sign up.</p>
        </section>

        <section id="scams" aria-labelledby="scams-h">
          <h2 id="scams-h">How to spot job and business scams</h2>
          <p>Scammers target people looking for work-from-home jobs. Be careful if you see any of these warning signs:</p>
          <div className="callout warn">
            <ul>
              <li>You are asked to <strong>pay a fee</strong> for training, equipment, registration or a “starter kit” before you can work.</li>
              <li>The pay is <strong>much higher</strong> than normal for easy work (“Earn $500 a day from home!”).</li>
              <li>You get a job offer <strong>without an interview</strong>, or the “interview” is only by text chat.</li>
              <li>They ask for your <strong>bank login, passwords</strong>, or your Social Security or Social Insurance Number before a real job offer.</li>
              <li>They send you a check or money and ask you to <strong>send some back</strong>, buy gift cards, or forward money to someone else.</li>
              <li>They pressure you to <strong>decide quickly</strong>.</li>
              <li>“Recruit others” schemes where you earn mainly by signing up other people.</li>
            </ul>
          </div>
          <h3>Stay safe</h3>
          <ul className="checklist">
            <li>Search the company’s name with the word “scam” or “reviews” before replying.</li>
            <li>Never pay to get a job.</li>
            <li>On freelance platforms, keep communication and payments <em>on the platform</em>.</li>
            <li>Ask a trusted person for a second opinion if something feels wrong.</li>
          </ul>
          <h3>Report a scam</h3>
          <ul>
            <li><strong>US:</strong> <a href="https://reportfraud.ftc.gov/">Federal Trade Commission (ReportFraud.ftc.gov)</a></li>
            <li><strong>Canada:</strong> <a href="https://antifraudcentre-centreantifraude.ca/">Canadian Anti-Fraud Centre</a></li>
          </ul>
        </section>
      </div>
      <PageCta />
    </>
  );
}
