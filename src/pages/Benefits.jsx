import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, HandCoins } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

export default function Benefits() {
  return (
    <>
      <PageHeader crumb="Benefits & work" title="Working while on disability benefits" eyebrow="SSDI · SSI · CPP-D · CDB"
        image="benefits-header" alt="A person reading information on a laptop at a small table"
        chip={{ icon: HandCoins, title: "Earn and keep support", text: "Work incentives explained" }}>
        Many people worry that taking a job will make them lose their benefits or health coverage. In most cases you can work, keep some support, and end up with more money overall.
      </PageHeader>
      <div className="container page-body">
        <div className="callout warn">
          <p><strong>Before you start work, talk to a free benefits counselor.</strong> Rules and dollar amounts change every year and depend on your situation. Always report your earnings to the agency that pays your benefits, because unreported income can lead to overpayments you have to pay back.</p>
        </div>

        <div className="book-strip checker-promo">
          <span className="icon-badge tone-teal" aria-hidden="true"><ClipboardCheck size={24} /></span>
          <div>
            <h2 className="h3-like">Will working affect my benefits?</h2>
            <p>Answer 3 quick questions and see what usually happens, in plain language.</p>
          </div>
          <Link className="btn btn-primary" to="/benefits-check">Check in 1 minute <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>

        <nav className="toc" aria-labelledby="toc-title">
          <h2 id="toc-title">On this page</h2>
          <ul>
            <li><Link to="#us">United States</Link></li>
            <li><Link to="#canada">Canada</Link></li>
          </ul>
        </nav>

        <section id="us" className="card country-card wide" aria-labelledby="us-h">
          <span className="country-badge">US</span>
          <h2 id="us-h">United States</h2>
          <p>Social Security has two main disability programs: <strong>SSDI</strong> (based on your past work) and <strong>SSI</strong> (based on financial need). Both have “work incentives”, rules that let you try working without losing everything at once.</p>

          <h3>If you receive SSDI</h3>
          <ul>
            <li><strong>Trial Work Period:</strong> you can test your ability to work for at least 9 months and still receive your full SSDI payment, however much you earn.</li>
            <li><strong>Extended Period of Eligibility:</strong> for 36 months after that, you still get SSDI for any month your earnings fall below a set level.</li>
            <li><strong>Medicare</strong> usually continues for years after you return to work.</li>
          </ul>

          <h3>If you receive SSI</h3>
          <ul>
            <li>SSI does not count the first part of your monthly earnings, then reduces your payment by only about <strong>$1 for every $2</strong> you earn above that. Working almost always means more total income.</li>
            <li><strong>Medicaid</strong> can continue even after your earnings are high enough to stop SSI payments (often called “1619(b)”). Most states also have a <strong>Medicaid Buy-In</strong> program for working people with disabilities.</li>
            <li>A <strong>PASS</strong> (Plan to Achieve Self-Support) lets you set aside income to pay for a work goal, such as training, equipment or starting a business, without it reducing your SSI.</li>
          </ul>

          <h3>Programs that help</h3>
          <ul>
            <li><a href="https://choosework.ssa.gov/">Ticket to Work</a>: free employment support for people aged 18 to 64 who receive SSDI or SSI, including <strong>free benefits counseling (WIPA)</strong>.</li>
            <li><a href="https://www.ablenrc.org/">ABLE accounts</a>: tax-advantaged savings accounts. Money saved in one generally doesn’t count against SSI and Medicaid limits. From 2026, people whose disability began before age 46 can open one.</li>
            <li><strong>Impairment-Related Work Expenses:</strong> costs you pay to work because of your disability (such as special transportation or equipment) can reduce the earnings Social Security counts.</li>
          </ul>
          <p>Official details: <a href="https://www.ssa.gov/redbook/">Social Security’s Red Book</a> (a guide to work incentives).</p>
        </section>

        <section id="canada" className="card country-card wide" aria-labelledby="ca-h">
          <span className="country-badge ca">CA</span>
          <h2 id="ca-h">Canada</h2>

          <h3>Federal programs</h3>
          <ul>
            <li><strong><a href="https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit.html">Canada Disability Benefit</a>:</strong> a monthly payment for low-income people aged 18 to 64 who have been approved for the Disability Tax Credit. Part of your working income is exempt, so you can work and keep receiving it.</li>
            <li><strong>CPP Disability:</strong> you can earn up to a set amount each year without affecting your payments, and you can try returning to work with protections if your disability returns.</li>
            <li><strong><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html">Disability Tax Credit (DTC)</a>:</strong> reduces the income tax you pay. It is also the key to the Canada Disability Benefit and the RDSP, so apply even if your income is low.</li>
            <li><strong>Registered Disability Savings Plan (RDSP):</strong> a long-term savings plan where the government can add grants and bonds to your savings.</li>
            <li><strong>Canada Workers Benefit</strong> includes an extra <strong>disability supplement</strong> for low-income workers who qualify for the DTC.</li>
          </ul>

          <h3>Provincial and territorial programs</h3>
          <p>Each province and territory runs its own disability income support, for example ODSP in Ontario, AISH in Alberta, and PWD assistance in British Columbia. All of them let you keep some of what you earn, and many keep health and drug benefits while you work. Ask your caseworker how earnings are counted before you start.</p>

          <h3>Where to get advice</h3>
          <ul>
            <li>Your provincial disability program caseworker.</li>
            <li>Community legal clinics and disability organizations in your province.</li>
            <li>Free tax clinics (Community Volunteer Income Tax Program) can help you file the forms needed for these benefits.</li>
          </ul>
        </section>
      </div>
      <PageCta title="Ready to try working?" text="Not sure how earning will affect your benefits? Book a free call and we’ll walk you through it."
        primary={{ to: "/book", label: "Book a free call" }} secondary={{ to: "/ways-to-earn", label: "Explore ways to earn" }} />
    </>
  );
}
