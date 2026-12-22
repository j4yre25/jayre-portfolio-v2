import { Link } from "react-router-dom";
import BlurText from "./reactbits/BlurText/BlurText";

// "01 — about" style header with an optional "view all →" link on the right.
export default function SectionHeader({ number, title, linkTo, linkHref, linkLabel }) {
  return (
    <div className="section-header">
      <span className="section-number">{number} —</span>
      <div className="section-title" role="heading" aria-level={2}>
        <BlurText text={title} animateBy="letters" delay={40} stepDuration={0.3} blur={8} distance={18} direction="bottom" />
      </div>
      <span className="section-line" />
      {linkTo && (
        <Link to={linkTo} className="section-aside">
          {linkLabel} →
        </Link>
      )}
      {linkHref && (
        <a href={linkHref} target="_blank" rel="noopener noreferrer" className="section-aside">
          {linkLabel} ↗
        </a>
      )}
    </div>
  );
}
