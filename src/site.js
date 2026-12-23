// Site-wide settings. Change the name here and it updates everywhere.
export { SITE_NAME } from "./pageMeta.js";

// The site's public address, with no slash at the end. Set it in the .env file (VITE_SITE_URL).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");
export const SITE_TAGLINE =
  "Free, practical guidance so that people with disabilities in the United States and Canada can work and earn a living.";

// Main menu (the logo links to the home page).
export const NAV_LINKS = [
  { to: "/ways-to-earn", label: "Ways to earn" },
  { to: "/get-started", label: "Get started" },
  { to: "/rights", label: "Your rights" },
  { to: "/benefits", label: "Benefits & work" },
  { to: "/tools", label: "Tools" },
  { to: "/resources", label: "Resources" },
];

// The main goal of the site: get people to book a free call.
export const BOOK_LINK = { to: "/book", label: "Book a free call" };

// Booking requests (JSON POST): method, day, time, name, email, phone, timeZone.
// Leave empty until you have one (for example a Formspree form): nothing is sent.
export const BOOKING_ENDPOINT = "";

// Optional: a Calendly or Cal.com booking link, e.g. "https://calendly.com/your-team/free-call".
// When set, the Book page shows that live calendar instead of the request form.
export const SCHEDULING_URL = "https://calendly.com/earnabilityfund/30min";

// Email for people who can't use the booking calendar, and for accessibility feedback.
export const CONTACT_EMAIL = "support@earnabilityfund.org";

// Optional phone and text (SMS) numbers. Leave "" until you have them: they only appear on the
// site once filled in. Write them the way people should see them, e.g. "1-800-555-0123".
export const PHONE_NUMBER = "1-619-923-4494";
export const TEXT_NUMBER = "1-619-923-4494";

// Contact form (JSON POST: name, email, phone, reply, topic, message, needs), for example a
// Formspree form URL. Leave "" and the form opens the visitor's email app with the message filled in.
export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/mqpbgnne";
