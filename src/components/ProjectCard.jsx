import ExternalLinks from "./ExternalLinks";
import SpotlightCard from "./reactbits/SpotlightCard/SpotlightCard";
import { useTheme } from "../theme";

const cardVars = {
  "--spotlight-card-surface": "var(--surface)",
  "--spotlight-card-border": "var(--border)",
  "--spotlight-card-shadow": "var(--card-shadow)",
};

export default function ProjectCard({ project, showImage = false }) {
  const { theme } = useTheme();
  const href = project.open || project.github;
  return (
    <SpotlightCard
      className="project-card"
      style={cardVars}
      theme={theme}
      spotlightColor={theme === "light" ? "rgba(225, 29, 72, 0.12)" : "rgba(255, 77, 94, 0.22)"}
      spotlightSize={280}
      borderGlow={0.8}
    >
      <header className="project-card-head">
        <span className="project-card-tag">{project.category}</span>
        <ExternalLinks github={project.github} open={project.open} label={project.title} />
      </header>
      {showImage && project.image && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="project-card-media" tabIndex={-1}>
          <img src={project.image} alt="" loading="lazy" />
        </a>
      )}
      <a href={href} target="_blank" rel="noopener noreferrer" className="project-card-title">
        {project.title}
      </a>
      <p className="project-card-desc">{project.desc}</p>
      <footer className="project-card-foot">
        <span>{project.tech}</span>
        {project.year && <span>{project.year}</span>}
      </footer>
    </SpotlightCard>
  );
}
