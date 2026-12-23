// Title and description of every page, used for:
//   - the browser tab title and the meta description (src/hooks/usePageTitle.js)
//   - social share cards (Open Graph / X) when a page is shared
//   - sitemap.xml, generated at build time (vite.config.js)
// Keep titles under ~60 characters and descriptions under ~155, so search results don't cut them off.
// Plain JavaScript (no JSX) so vite.config.js can import it too.

export const SITE_NAME = "EarnAbility";
export const DEFAULT_TITLE = "EarnAbility — Work and earn a living with a disability";
export const DEFAULT_DESCRIPTION =
  "Free guidance and a free 1-to-1 call to help people with disabilities in the United States and Canada find work, keep their benefits and earn a living.";

export const PAGE_META = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    priority: "1.0",
  },
  "/book": {
    title: "Book a free call",
    description: "Book a free 30-minute call with an EarnAbility advisor by video, phone or text. We’ll help you find work that fits your life.",
    priority: "0.9",
  },
  "/ways-to-earn": {
    title: "Ways to earn",
    description: "Seven realistic ways for people with disabilities to earn: remote work, freelancing, a small business, a job with an employer, teaching and more.",
    priority: "0.8",
  },
  "/get-started": {
    title: "Get started in 5 steps",
    description: "A simple 5-step plan to go from “I want to work” to your first paycheck, with tips for interviews and asking for accommodations.",
    priority: "0.8",
  },
  "/rights": {
    title: "Your rights at work",
    description: "Your rights at work in the US (ADA) and Canada (human rights codes): accommodations, disclosure, and what to do if you’re treated unfairly.",
    priority: "0.7",
  },
  "/benefits": {
    title: "Working on disability benefits",
    description: "How to work and keep your support: SSDI, SSI, Ticket to Work and ABLE accounts in the US; CPP-D and the Canada Disability Benefit in Canada.",
    priority: "0.7",
  },
  "/tools": {
    title: "Helpful tools and technology",
    description: "Free and low-cost assistive technology for work: screen readers, voice control, captions, focus tools and more, for every kind of disability.",
    priority: "0.6",
  },
  "/resources": {
    title: "Resources and safety",
    description: "Trusted US and Canadian organizations for jobs, benefits and legal help, free learning, and how to spot work-from-home job scams.",
    priority: "0.6",
  },
  "/benefits-check": {
    title: "Will working affect my benefits?",
    description: "Answer 3 quick questions to see, in plain language, what usually happens to SSDI, SSI, CPP-D or provincial benefits when you start working.",
    priority: "0.8",
  },
  "/contact": {
    title: "Contact us",
    description: "Contact EarnAbility by email, message form or a free call. Relay calls, captions and ASL interpreters welcome. We reply within 1 to 2 business days.",
    priority: "0.6",
  },
  "/easy-read": {
    title: "Easy Read",
    description: "EarnAbility in Easy Read: easy words and pictures about free help to find work for people with disabilities in the US and Canada.",
    priority: "0.6",
  },
  "/privacy": {
    title: "Privacy policy",
    description: "How EarnAbility collects, uses and protects your personal information. We never sell your data and you can ask us to delete it at any time.",
    priority: "0.3",
  },
  "/accessibility": {
    title: "Accessibility",
    description: "How EarnAbility works for blind, deaf, limited-movement and cognitive disabilities, and other ways to reach us if something doesn’t work.",
    priority: "0.4",
  },
};
