import { useState } from "react";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import FadeIn from "./FadeIn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import ShinyText from "./reactbits/ShinyText/ShinyText";
import { profile, recommendations } from "../data/profile";
import { useTheme } from "../theme";
import { copyText } from "../utils/clipboard";

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Contact() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (await copyText(profile.email)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="contact" className="section">
      <SectionHeader number="06" title="kind words" />
      <div className="recs">
        {recommendations.map((r, i) => (
          <FadeIn key={r.name} delay={i * 100}>
            <figure className="rec-card">
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                <span className="avatar-initials" aria-hidden="true">{initials(r.name)}</span>
                <span>
                  <strong>{r.name}</strong>
                  <span className="rec-role">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>

      <div className="section-spacer" />
      <SectionHeader number="07" title="say hello" />
      <Reveal className="contact-block">
        <h3 className="contact-title">
          <ShinyText
            key={theme}
            text="Let's build something."
            color={theme === "light" ? "#23273a" : "#d6dbea"}
            shineColor={theme === "light" ? "#e11d48" : "#ff4d5e"}
            speed={3}
            delay={1.5}
            glow={theme === "light" ? 0 : 0.3}
          />
        </h3>
        <p className="contact-desc">
          I'm open to freelance work, internships and full-time roles. My inbox is always open.
        </p>
        <div className="email-box">
          <span className="email-text">{profile.email}</span>
          <button type="button" className="email-copy" onClick={onCopy} aria-live="polite">
            {copied ? <CheckRoundedIcon fontSize="inherit" /> : <ContentCopyRoundedIcon fontSize="inherit" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <a href={`mailto:${profile.email}`} className="btn-link-accent contact-mailto">
          or open your mail app →
        </a>
      </Reveal>
    </section>
  );
}
