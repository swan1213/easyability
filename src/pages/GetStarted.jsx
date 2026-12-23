import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import PageCta from "../components/PageCta.jsx";

export default function GetStarted() {
  return (
    <>
      <PageHeader crumb="Get started" title="Get started in 5 steps" eyebrow="Your step-by-step plan"
        image="start-header" alt="A young woman with glasses working at a computer at her desk"
        chip={{ icon: Rocket, title: "5 simple steps", text: "At your own pace" }}>
        A simple plan to go from “I want to work” to your first income. Go at your own pace. It’s fine to take weeks over each step.
      </PageHeader>
      <div className="container page-body">
        <ol className="steps">
          <li>
            <h2 className="h3-like">Know your strengths</h2>
            <p>Everyone has skills, even if they have never had a paid job. Write a list, or ask a friend or family member to help you.</p>
            <ul>
              <li><strong>Skills:</strong> languages, computer use, cooking, sewing, math, organizing, listening, drawing, repairing things.</li>
              <li><strong>Experience:</strong> school, training, volunteering, caring for family, helping at a family business.</li>
              <li><strong>Qualities:</strong> patient, reliable, careful, creative, good with people.</li>
            </ul>
            <p>Also note what you need in order to work well, for example breaks, working from home, or particular software. This is not a weakness. It is useful information.</p>
          </li>
          <li>
            <h2 className="h3-like">Choose a direction</h2>
            <p>Compare your list with the <Link to="/ways-to-earn">ways to earn</Link>. Pick <strong>one</strong> path to try first. You can change later. Trying something is the best way to learn what suits you.</p>
          </li>
          <li>
            <h2 className="h3-like">Build your skills</h2>
            <p>Many good courses are free and online, and many work with screen readers and captions. Focus on the skills your chosen path needs.</p>
            <ul>
              <li>Digital basics: typing, email, documents, spreadsheets, video calls.</li>
              <li>A job skill: for example bookkeeping, design or customer service.</li>
              <li>Business basics, if you plan to sell: pricing, record-keeping, marketing.</li>
            </ul>
            <p><Link to="/resources#learning">Find free learning resources</Link>.</p>
          </li>
          <li>
            <h2 className="h3-like">Get the right tools and support</h2>
            <p>The right equipment and technology can remove barriers. Many useful tools are free or already built into phones and computers.</p>
            <p><Link to="/tools">See helpful tools</Link>. In the US, your state <strong>Vocational Rehabilitation (VR)</strong> agency can provide job counseling, training and equipment for free. In Canada, contact your provincial employment services.</p>
            <p>If you receive disability benefits, also <Link to="/benefits">check how working affects them</Link> and talk to a benefits counselor.</p>
          </li>
          <li>
            <h2 className="h3-like">Find your first paid work</h2>
            <ul>
              <li>Prepare a short résumé or a simple description of what you offer.</li>
              <li>Tell everyone you know what you are looking for. Many first jobs and clients come from personal contacts.</li>
              <li>Apply to jobs, register on a freelance site, or make your first sale.</li>
              <li>Expect some “no” answers. That is normal for everyone. Keep going and ask for feedback.</li>
              <li><strong>Never pay money to get a job.</strong> <Link to="/resources#scams">Learn to spot scams</Link>.</li>
            </ul>
          </li>
        </ol>

        <section aria-labelledby="cv-h">
          <h2 id="cv-h">Writing a simple résumé</h2>
          <p>A résumé tells employers or clients who you are. Keep it to one or two pages.</p>
          <ul className="checklist">
            <li>Your name and how to contact you (phone, email)</li>
            <li>One or two sentences about you and the work you want</li>
            <li>Your skills, the most relevant ones first</li>
            <li>Work, volunteering or other experience, most recent first</li>
            <li>Education and training, including online courses</li>
          </ul>
          <p>You do not have to mention your disability on your résumé. <Link to="/rights#disclosure">Read about choosing whether to tell</Link>.</p>
        </section>

        <section aria-labelledby="interview-h" className="split-section">
          <div>
          <h2 id="interview-h">Preparing for an interview</h2>
          <ul className="checklist">
            <li>You can ask for accommodations for the interview itself, for example an accessible room, extra time, an ASL or LSQ interpreter, or a video interview.</li>
            <li>In the US and Canada, employers generally may not ask whether you have a disability during the interview. They may ask whether you can do the job’s essential tasks.</li>
            <li>Practice answering common questions out loud: “Tell me about yourself”, “Why do you want this job?”, “What are your strengths?”</li>
            <li>Prepare one or two examples of times you solved a problem. Living with a disability often builds strong problem-solving skills.</li>
            <li>Prepare a question to ask them, such as “What does a typical day look like?”</li>
          </ul>
          </div>
          <figure className="photo-frame">
            <img src="/images/start-interview.webp" alt="A woman interviewing a job candidate across an office desk" width="1200" height="800" loading="lazy" />
          </figure>
        </section>

        <section aria-labelledby="wellbeing-h">
          <h2 id="wellbeing-h">Look after yourself</h2>
          <p>Looking for work can be tiring, especially when facing unfair treatment. Set small goals, rest when you need to, and connect with others. Peer groups, disability organizations and Centers for Independent Living can offer encouragement as well as practical help.</p>
        </section>
      </div>
      <PageCta title="You’ve got a plan. Let’s keep going." text="Book a free call and an advisor will help you turn these steps into a plan that fits you."
        primary={{ to: "/book", label: "Book a free call" }} secondary={{ to: "/ways-to-earn", label: "Explore ways to earn" }} />
    </>
  );
}
