import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Closing photo banner used at the end of pages.
export default function PageCta({
  image = "cta-path",
  title = "Let’s talk about your next step.",
  text = "Book a free 30-minute call with an advisor. By video, phone or text, at a time that suits you.",
  primary = { to: "/book", label: "Book a free call" },
  secondary = { to: "/get-started", label: "Start the 5-step guide" },
  position = "50% 50%",
}) {
  return (
    <section className="section page-cta" aria-label={title}>
      <div className="container">
        <div className="cta-photo" data-reveal>
          <img src={`/images/${image}.webp`} alt="" width="1800" height="900" loading="lazy" style={{ objectPosition: position }} />
          <div className="cta-photo-content">
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="hero-actions">
              <Link className="btn btn-light btn-lg" to={primary.to}>{primary.label} <ArrowRight size={18} aria-hidden="true" /></Link>
              {secondary && <Link className="btn btn-ghost btn-lg" to={secondary.to}>{secondary.label}</Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
