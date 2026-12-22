import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import FadeIn from "./FadeIn";
import AsciiPortrait from "./AsciiPortrait";
import SplitText from "./reactbits/SplitText/SplitText";
import DecryptedText from "./reactbits/DecryptedText/DecryptedText";
import RotatingText from "./reactbits/RotatingText/RotatingText";
import Magnet from "./reactbits/Magnet/Magnet";
import { profile } from "../data/profile";

export default function Intro() {
  return (
    <section id="intro">
      <div className="intro-portrait">
        <AsciiPortrait src={profile.photo} />
      </div>
      <div className="intro-block">
        {profile.available && (
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        )}
        <div className="intro-eyebrow">
          <span>//</span>
          <RotatingText
            texts={profile.roles}
            effect="slide"
            animatePresenceMode="popLayout"
            transition={{ type: "spring", damping: 28, stiffness: 380 }}
            rotationInterval={2600}
            staggerDuration={0.02}
            splitBy="characters"
            mainClassName="intro-role"
          />
          <span className="intro-location">· {profile.location}</span>
        </div>
        <h1 className="intro-title">
          <SplitText
            text="hello, I'm"
            tag="span"
            trigger="load"
            effect="rise"
            delay={45}
            duration={0.9}
            textAlign="left"
            className="intro-hello"
          />{" "}
          <span className="intro-name">
            <DecryptedText
              text={profile.firstName}
              animateOn="view"
              sequential
              speed={55}
              revealDirection="start"
              characters="01<>/{}[]#$%&*+=?"
              encryptedClassName="intro-name-encrypted"
            />
          </span>
          <span className="intro-cursor" aria-hidden="true">_</span>
        </h1>
        <FadeIn delay={500}>
          <p className="intro-desc">{profile.intro}</p>
          <div className="intro-actions">
            <Magnet padding={60} magnetStrength={3}>
              <a href={`mailto:${profile.email}`} className="btn-outline-accent">
                <EmailRoundedIcon fontSize="small" /> Say hello
              </a>
            </Magnet>
            <a href="#projects" className="btn-link-accent">
              See my work →
            </a>
          </div>
          <ul className="social-row">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
