import { HeartPulse } from "lucide-react";

// Shown on the Contact page and Easy Read page, and as a short line in the footer.
export default function CrisisHelp({ compact = false }) {
  if (compact) {
    return (
      <p className="crisis-line">
        <HeartPulse size={18} aria-hidden="true" />
        <span>
          <strong>Need to talk to someone now?</strong> In the US or Canada, call or text{" "}
          <a href="tel:988">988</a>, any time, free. In an emergency, call <a href="tel:911">911</a>.
        </span>
      </p>
    );
  }
  return (
    <aside className="crisis-box" aria-labelledby="crisis-h">
      <span className="icon-badge tone-rose" aria-hidden="true"><HeartPulse size={24} /></span>
      <div>
        <h2 id="crisis-h">Need to talk to someone right now?</h2>
        <p>
          We are not a crisis service, but these free lines are open 24 hours a day, 7 days a week, in the United States
          and Canada:
        </p>
        <ul>
          <li><strong>Call or text <a href="tel:988">988</a></strong>: the Suicide and Crisis Lifeline. You can also talk about stress, worry or feeling alone.</li>
          <li><strong>Deaf or hard of hearing (US)</strong>: use <strong>988</strong> by videophone in ASL, or by text.</li>
          <li><strong>Deaf or hard of hearing (Canada)</strong>: text <strong>988</strong>.</li>
          <li><strong>In an emergency</strong>, or if you are in danger, call <a href="tel:911">911</a>.</li>
        </ul>
      </div>
    </aside>
  );
}
