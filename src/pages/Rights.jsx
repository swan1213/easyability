import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

const ADJUSTMENTS = [
  ["Physical access", "Ramps, accessible restrooms, a desk at the right height, a parking space near the door, a workspace on the ground floor."],
  ["Technology", "Screen readers, magnifiers, speech-to-text, adapted keyboards or mouse, captions on video calls."],
  ["Time and place", "Flexible hours, extra breaks, part-time work, working from home some or all days, time off for treatment."],
  ["Communication and tasks", "Written instructions, an ASL or LSQ interpreter, a quiet space, swapping some tasks with coworkers."],
];

export default function Rights() {
  return (
    <>
      <PageHeader crumb="Your rights" title="Your rights at work" eyebrow="ADA & Canadian human rights law"
        image="rights-header" alt="Two women having a friendly conversation at a table in a bright office"
        chip={{ icon: Scale, title: "The law is on your side", text: "US & Canada" }}>
        In the United States and Canada, the law protects you from disability discrimination at work. Here is what that means and what to do when it doesn’t happen.
      </PageHeader>
      <div className="container page-body">
        <div className="callout warn">
          <p><strong>This is general information, not legal advice.</strong> Rules also differ by state and province. For help with your situation, contact the organizations listed under <Link to="#unfair">“If you are treated unfairly”</Link>.</p>
        </div>

        <div className="law-grid">
        <section id="us-law" className="card country-card" aria-labelledby="us-h">
          <span className="country-badge">US</span>
          <h2 id="us-h">In the United States</h2>
          <p>The <strong>Americans with Disabilities Act (ADA)</strong> makes disability discrimination in employment illegal for employers with <strong>15 or more employees</strong>, including state and local governments. Many state laws cover smaller employers too. Federal agencies and federal contractors are covered by the <strong>Rehabilitation Act</strong>.</p>
          <p>Under the ADA, an employer must not:</p>
          <ul>
            <li>refuse to hire, promote or train you because of your disability, if you can do the essential parts of the job with or without a reasonable accommodation;</li>
            <li>pay you less or treat you worse because of your disability;</li>
            <li>ask about your disability or medical history <strong>before making a job offer</strong>;</li>
            <li>refuse a reasonable accommodation, unless it would cause “undue hardship” (major difficulty or expense);</li>
            <li>punish you for asserting your rights or making a complaint.</li>
          </ul>
          <p>The <a href="https://www.eeoc.gov/">U.S. Equal Employment Opportunity Commission (EEOC)</a> enforces these rules.</p>
        </section>

        <section id="canada-law" className="card country-card" aria-labelledby="ca-h">
          <span className="country-badge ca">CA</span>
          <h2 id="ca-h">In Canada</h2>
          <p>Every province and territory has a <strong>human rights code</strong> that bans disability discrimination at work. It covers most employers. Federally regulated employers (such as banks, airlines, telecom companies and the federal government) are covered by the <strong>Canadian Human Rights Act</strong> and the <strong>Accessible Canada Act</strong>.</p>
          <p>Employers have a legal <strong>duty to accommodate</strong> employees with disabilities up to the point of <strong>undue hardship</strong>. That is a high standard: the employer must show real evidence, such as serious cost or health and safety risks, not just inconvenience.</p>
          <p>Human rights codes also generally prevent employers from asking about disabilities in job ads, application forms and interviews, except about your ability to do the job’s essential duties.</p>
        </section>

        </div>

        <section aria-labelledby="discrim-h">
          <h2 id="discrim-h">What is discrimination?</h2>
          <p>Disability discrimination means being treated unfairly because of your disability. Examples include:</p>
          <ul>
            <li>being refused a job or interview because of your disability, when you could do the job;</li>
            <li>being paid less than others for the same work;</li>
            <li>being refused an accommodation you need;</li>
            <li>being bullied, mocked or harassed;</li>
            <li>being fired, or passed over for promotion or training, because of your disability.</li>
          </ul>
          <p>None of this is your fault. Discrimination comes from other people’s attitudes and from barriers, not from you.</p>
        </section>

        <section id="adjustments" aria-labelledby="adj-h">
          <h2 id="adj-h">Reasonable accommodations</h2>
          <p>An accommodation is a change to the job or workplace that lets you do your work as well as others. Many accommodations cost little or nothing.</p>
          <ul className="cards">
            {ADJUSTMENTS.map(([t, d]) => (
              <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
          <h3>How to ask</h3>
          <ol>
            <li>Tell your employer you need a change at work because of a medical condition. You don’t have to use legal words, and you don’t have to share your diagnosis.</li>
            <li>Ask in writing (email is fine), and keep a copy.</li>
            <li>Suggest a solution if you have one. Your employer may ask for a note from a health professional confirming that you need it.</li>
            <li>Work with your employer to find something that works. If the answer is no, ask for the reason in writing.</li>
          </ol>
          <div className="callout">
            <p><strong>Free expert help:</strong> The <a href="https://askjan.org/">Job Accommodation Network (JAN)</a> gives free, confidential advice on accommodations for almost any condition. It is a US service, but its ideas are useful anywhere.</p>
          </div>
        </section>

        <section id="disclosure" aria-labelledby="disc-h">
          <h2 id="disc-h">Should I tell an employer about my disability?</h2>
          <p>It is <strong>your choice</strong>. In both countries you usually don’t have to disclose a disability. You only need to share enough information to get the accommodation you are asking for.</p>
          <details>
            <summary>Reasons people choose to tell</summary>
            <div><ul>
              <li>To get accommodations for the interview or the job.</li>
              <li>To apply through disability hiring programs, such as Schedule A for US federal jobs.</li>
              <li>Because the disability is visible, and they prefer to talk about it on their own terms.</li>
              <li>To be open, and to explain gaps in their work history.</li>
            </ul></div>
          </details>
          <details>
            <summary>Reasons people choose not to tell, or to wait</summary>
            <div><ul>
              <li>They don’t need any accommodations.</li>
              <li>They worry about unfair treatment during hiring.</li>
              <li>They prefer to tell later, after an offer or after showing their skills.</li>
            </ul></div>
          </details>
          <details>
            <summary>If you decide to tell: how to say it</summary>
            <div>
              <p>Keep it short and positive, and focus on what you <em>can</em> do and what helps. For example:</p>
              <blockquote><p>“I have a visual impairment. I use screen-reading software, which lets me work fully with documents and email. I’d just need it installed on my work computer.”</p></blockquote>
            </div>
          </details>
        </section>

        <section id="unfair" aria-labelledby="unfair-h">
          <h2 id="unfair-h">If you are treated unfairly</h2>
          <ol className="steps">
            <li><h3>Write it down</h3><p>Note dates, what happened, what was said, and who was there. Keep emails, letters and messages.</p></li>
            <li><h3>Raise it at work</h3><p>If you feel safe doing so, talk to your manager or human resources, or make a written complaint. If you have a union, contact your union representative.</p></li>
            <li><h3>Get free advice</h3>
              <p><strong>US:</strong> your state’s <a href="https://www.ndrn.org/about/ndrn-member-agencies/">Protection and Advocacy agency</a> (free legal help for people with disabilities), or a local legal aid office.</p>
              <p><strong>Canada:</strong> your provincial or territorial human rights commission or legal support center, or a community legal clinic.</p>
            </li>
            <li><h3>File a complaint, and act quickly</h3>
              <p><strong>US:</strong> file a charge with the <a href="https://www.eeoc.gov/how-file-charge-employment-discrimination">EEOC</a>, usually within <strong>180 days</strong> of the discrimination (300 days in many states that have their own fair employment agency).</p>
              <p><strong>Canada:</strong> file with your provincial or territorial human rights commission or tribunal, or with the <a href="https://www.chrc-ccdp.gc.ca/">Canadian Human Rights Commission</a> if your employer is federally regulated. Time limits are often <strong>one year</strong>, and sometimes shorter.</p>
            </li>
          </ol>
        </section>
      </div>
      <PageCta title="Know your rights. Use them with confidence." text="Have a question about accommodations or unfair treatment? Book a free call and talk it through with us."
        primary={{ to: "/book", label: "Book a free call" }} secondary={{ to: "/benefits", label: "Benefits & work" }} />
    </>
  );
}
