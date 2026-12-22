import ShortcutHint from "./ShortcutHint";
import { profile } from "../data/profile";

export default function Credits({ onOpenPalette }) {
  return (
    <footer className="credits">
      <ul className="social-row social-row--center">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="credits-cmd" onClick={onOpenPalette}>
        press <ShortcutHint /> to jump anywhere
      </button>
      <p>Designed & built by {profile.fullName} · © {new Date().getFullYear()}</p>
    </footer>
  );
}
