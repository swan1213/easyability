import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle.js";
import ReadAloud from "./ReadAloud.jsx";

// Top section for inner pages: breadcrumb, heading, intro and (optionally) a framed photo
// with a floating info chip. Also sets the browser tab title.
//   image: file name in /public/images without extension
//   chip:  { icon: LucideIcon, title, text } shown floating over the photo (decorative)
export default function PageHeader({ crumb, title, children, image, alt = "", eyebrow, chip, tone = "brand" }) {
  usePageTitle(crumb);
  const ChipIcon = chip?.icon;
  return (
    <div className={`page-header${image ? " has-photo" : ""}`}>
      <div className="hero-blobs" aria-hidden="true"><span /><span /><span /></div>
      <div className="container page-header-grid">
        <div className="page-header-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">{crumb}</li>
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow pill"><span className="dot" aria-hidden="true" />{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="page-intro">{children}</p>
          <ReadAloud />
        </div>
        {image && (
          <div className={`page-header-media tone-${tone}`}>
            <figure className="hero-photo">
              <img src={`/images/${image}.webp`} alt={alt} width="1200" height="900" fetchPriority="high" />
            </figure>
            {chip && (
              <div className="float-chip chip-header" aria-hidden="true">
                <span className="chip-icon blue"><ChipIcon size={16} /></span>
                <span><strong>{chip.title}</strong><small>{chip.text}</small></span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
