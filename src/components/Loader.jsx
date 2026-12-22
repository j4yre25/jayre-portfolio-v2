import { useEffect, useState } from "react";
import "../styles/loader.css";

const TITLE = "INITIALIZING";
const SUBTITLE = "PORTFOLIO WEB-SITE";

// Glitchy, comic-style splash shown while fonts and the profile photo load.
export default function Loader({ leaving, progress }) {
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const done = () => alive && setFontReady(true);
    // Show the lettering once Bangers is in, or after a short fallback.
    document.fonts?.load('100px "Bangers"').then(done, done);
    const t = window.setTimeout(done, 1200);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className={`loader ${leaving ? "is-leaving" : ""} ${fontReady ? "is-ready" : ""}`} role="status" aria-live="polite">
      <span className="sr-only">Initializing portfolio website, {progress}% loaded</span>
      <div className="loader-halftone" aria-hidden="true" />

      <div className="loader-logo" aria-hidden="true">
        <svg className="loader-title" viewBox="0 0 1000 330">
          <defs>
            <path id="loader-arc" d="M 50 275 Q 475 105 900 275" />
            <pattern id="loader-dots" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="4.5" cy="4.5" r="2.1" fill="#ff2bd6" />
            </pattern>
            <linearGradient id="loader-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1a1040" />
              <stop offset="1" stopColor="#07051a" />
            </linearGradient>
          </defs>

          {/* Extruded depth */}
          <g className="loader-layer loader-depth">
            <text textLength="840" lengthAdjust="spacingAndGlyphs">
              <textPath href="#loader-arc" startOffset="50%" textAnchor="middle">{TITLE}</textPath>
            </text>
          </g>
          {/* Color-split ghosts */}
          <g className="loader-layer loader-cyan">
            <text textLength="840" lengthAdjust="spacingAndGlyphs">
              <textPath href="#loader-arc" startOffset="50%" textAnchor="middle">{TITLE}</textPath>
            </text>
          </g>
          <g className="loader-layer loader-magenta">
            <text textLength="840" lengthAdjust="spacingAndGlyphs">
              <textPath href="#loader-arc" startOffset="50%" textAnchor="middle">{TITLE}</textPath>
            </text>
          </g>
          {/* Main lettering with halftone dots */}
          <g className="loader-layer loader-main">
            <text textLength="840" lengthAdjust="spacingAndGlyphs">
              <textPath href="#loader-arc" startOffset="50%" textAnchor="middle">{TITLE}</textPath>
            </text>
          </g>
          <g className="loader-layer loader-dots">
            <text textLength="840" lengthAdjust="spacingAndGlyphs">
              <textPath href="#loader-arc" startOffset="50%" textAnchor="middle">{TITLE}</textPath>
            </text>
          </g>
        </svg>

        <div className="loader-sub">
          <span className="loader-streak" />
          <span className="loader-sub-text" data-text={SUBTITLE}>{SUBTITLE}</span>
        </div>
      </div>

      <div className="loader-progress" aria-hidden="true">
        <span className="loader-bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </span>
        <span className="loader-pct">{String(progress).padStart(3, "0")}%</span>
      </div>
    </div>
  );
}
