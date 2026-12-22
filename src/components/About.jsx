import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import TiltedCard from "./reactbits/TiltedCard/TiltedCard";
import CountUp from "./reactbits/CountUp/CountUp";
import { about, profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader number="01" title="about" />
      <Reveal>
        <div className="about-content">
          <div className="about-text">
            {about.paragraphs.map((p) => (
              <p key={p} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          <div className="about-photo">
            <TiltedCard
              imageSrc={profile.photo}
              altText={profile.fullName}
              containerHeight="260px"
              containerWidth="260px"
              imageHeight="260px"
              imageWidth="260px"
              rotateAmplitude={10}
              scaleOnHover={1.04}
              showTooltip={false}
              flipOnClick={false}
              gyroscope={false}
              glare={0.35}
              radius={12}
            />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="stats">
          {about.stats.map((s) => (
            <li key={s.label}>
              <span className="stat-value">
                <CountUp to={s.value} duration={1.8} suffix={s.suffix || ""} />
              </span>
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
