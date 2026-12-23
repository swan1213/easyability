import { useId } from "react";

// The two arcs from the EarnAbility logo: orange over the top (rising sun, opportunity)
// and blue underneath (support). Drawn around the "A" of "Ability".
export function Swoosh({ className = "wm-swoosh" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`o-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f9c03c" />
          <stop offset="1" stopColor="#f08a1c" />
        </linearGradient>
        <linearGradient id={`b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a9df0" />
          <stop offset="1" stopColor="#1f6fd1" />
        </linearGradient>
      </defs>
      <path className="sw-o" d="M28 11.9 A44 44 0 0 1 91.3 65 A62 62 0 0 0 28 11.9 Z" fill={`url(#o-${id})`} />
      <path className="sw-b" d="M7.5 61.4 A44 44 0 0 0 72 88.1 A90 90 0 0 1 7.5 61.4 Z" fill={`url(#b-${id})`} />
    </svg>
  );
}

// Small symbol (an "A" inside the two arcs) for the booking card, popup and favicon.
// Same drawing as public/favicon.svg.
export default function LogoMark({ className = "logo-mark" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`mo-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f9c03c" />
          <stop offset="1" stopColor="#f08a1c" />
        </linearGradient>
        <linearGradient id={`mb-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a9df0" />
          <stop offset="1" stopColor="#1f6fd1" />
        </linearGradient>
      </defs>
      <path className="sw-o" d="M28 11.9 A44 44 0 0 1 91.3 65 A62 62 0 0 0 28 11.9 Z" fill={`url(#mo-${id})`} />
      <path className="sw-b" d="M7.5 61.4 A44 44 0 0 0 72 88.1 A90 90 0 0 1 7.5 61.4 Z" fill={`url(#mb-${id})`} />
      <path className="lm-a" fillRule="evenodd" fill="#1b2a5e"
        d="M43 22 H57 L80 80 H65.5 L61.6 69.5 H38.4 L34.5 80 H20 Z M42.6 58 H57.4 L50 37.5 Z" />
    </svg>
  );
}
