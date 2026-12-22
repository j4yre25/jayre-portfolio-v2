import { Carousel } from "react-bootstrap";
import FadeIn from "./FadeIn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import ExternalLinks from "./ExternalLinks";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/profile";

const featured = projects.filter((p) => p.featured);

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeader number="03" title="projects" linkTo="/projects" linkLabel="all projects" />

      {/* Desktop: featured carousel */}
      <Reveal className="featured-desktop">
        <Carousel interval={null} indicators>
          {featured.map((p) => (
            <Carousel.Item key={p.title}>
              <img className="featured-image" src={p.image} alt={p.title} />
              <Carousel.Caption className="featured-caption">
                <span className="featured-tag">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <p className="featured-tech">{p.tech}</p>
                <ExternalLinks github={p.github} open={p.open} label={p.title} />
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Reveal>

      {/* Mobile: featured as cards */}
      <div className="featured-mobile project-grid">
        {featured.map((p, i) => (
          <FadeIn key={p.title} delay={i * 100}>
            <ProjectCard project={p} showImage />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
