import { Link } from "react-router-dom";
import {
  BadgeDollarSign, CalendarCheck, HandCoins, HandHeart, Laptop, Mail, Phone, Scale, ShieldAlert, Smile, Users,
} from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle.js";
import ReadAloud from "../components/ReadAloud.jsx";
import CrisisHelp from "../components/CrisisHelp.jsx";
import { CONTACT_EMAIL } from "../site.js";

// Easy Read: short sentences, one idea per line, a picture next to each idea.
const BLOCKS = [
  { icon: Smile, tone: "amber", title: "What is EarnAbility?", lines: [
    "EarnAbility helps people with disabilities.",
    "We help you find work.",
    "We help you earn money.",
  ] },
  { icon: Users, tone: "blue", title: "Who is it for?", lines: [
    "It is for people with any disability.",
    "You must live in the United States or Canada.",
    "You do not need any work experience.",
  ] },
  { icon: HandCoins, tone: "teal", title: "It is free", lines: [
    "Our help is free.",
    "You never pay us.",
    "You should never pay anyone to get a job.",
  ] },
  { icon: CalendarCheck, tone: "violet", title: "Talk to us for free", lines: [
    "You can talk to one of our helpers.",
    "The talk is 30 minutes long.",
    "You can talk on a video call or on the phone.",
    "You can bring someone to help you.",
  ] },
  { icon: Laptop, tone: "blue", title: "Kinds of work", lines: [
    "You can work from home on a computer.",
    "You can work for a company.",
    "You can start your own small business.",
    "We help you choose what is right for you.",
  ] },
  { icon: Scale, tone: "amber", title: "Your rights", lines: [
    "The law protects you at work.",
    "Your boss must help you do your job. This is called an accommodation.",
    "You do not have to tell your boss about your disability.",
  ] },
  { icon: BadgeDollarSign, tone: "teal", title: "Your benefits", lines: [
    "Do you get disability money from the government?",
    "Most of the time, you can work and still keep some of it.",
    "We can help you check what happens to your money.",
  ] },
  { icon: ShieldAlert, tone: "rose", title: "Stay safe", lines: [
    "Some people lie about jobs to take your money.",
    "A real job never asks you to pay money first.",
    "If you are not sure, ask us.",
  ] },
];

export default function EasyRead() {
  usePageTitle("Easy Read");
  return (
    <div className="easy-read">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li aria-current="page">Easy Read</li>
          </ol>
        </nav>

        <header className="er-header">
          <span className="icon-badge tone-amber er-pic" aria-hidden="true"><HandHeart size={44} /></span>
          <div>
            <h1>EarnAbility in Easy Read</h1>
            <p>This page uses easy words and pictures.</p>
            <p>You can ask someone to read it with you.</p>
            <ReadAloud />
          </div>
        </header>

        <ol className="er-list">
          {BLOCKS.map(({ icon: Icon, tone, title, lines }) => (
            <li key={title} className="er-item">
              <span className={`icon-badge tone-${tone} er-pic`} aria-hidden="true"><Icon size={44} /></span>
              <div>
                <h2>{title}</h2>
                {lines.map((l) => <p key={l}>{l}</p>)}
              </div>
            </li>
          ))}
        </ol>

        <section className="er-item er-cta" aria-labelledby="er-book">
          <span className="icon-badge tone-blue er-pic" aria-hidden="true"><CalendarCheck size={44} /></span>
          <div>
            <h2 id="er-book">How to talk to us</h2>
            <p>Press the big button.</p>
            <p>Choose a day and a time.</p>
            <Link className="btn btn-primary btn-lg" to="/book">Book a free call</Link>
            <p className="er-or"><Mail size={24} aria-hidden="true" /> Or send an email to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p className="er-or"><Phone size={24} aria-hidden="true" /> Or <Link to="/contact">send us a message</Link></p>
          </div>
        </section>

        <CrisisHelp />
      </div>
    </div>
  );
}
