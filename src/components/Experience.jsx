import FadeIn from "./FadeIn";
import SectionHeader from "./SectionHeader";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader number="02" title="experience" />
      <ol className="timeline">
        {experience.map((job, i) => (
          <FadeIn as="li" key={job.company} delay={i * 110} className="timeline-item">
            <span className="timeline-date">{job.duration}</span>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-body">
              <h3 className="job-title">
                {job.title} <span className="job-at">@</span>{" "}
                <a href={job.url} target="_blank" rel="noopener noreferrer">
                  {job.company} <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </ol>
    </section>
  );
}
