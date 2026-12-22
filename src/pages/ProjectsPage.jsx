import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FadeIn from "../components/FadeIn";
import ProjectCard from "../components/ProjectCard";
import { profile, projects } from "../data/profile";

// The part of a category before "·", e.g. "Client · WordPress" → "Client".
const kindOf = (p) => p.category.split("·")[0].trim();

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const kinds = useMemo(() => ["All", ...new Set(projects.map(kindOf))], []);
  const shown = filter === "All" ? projects : projects.filter((p) => kindOf(p) === filter);

  useEffect(() => {
    document.title = `Projects · ${profile.fullName}`;
    return () => {
      document.title = profile.fullName;
    };
  }, []);

  return (
    <section className="page">
      <Link to="/" className="back-link">← home</Link>
      <header className="page-header">
        <p className="page-eyebrow">// archive</p>
        <h1 className="page-title">projects</h1>
        <p className="page-desc">
          Client work, competition builds, school projects and experiments. {projects.length} in total.
        </p>
      </header>

      <div className="filter-row" role="group" aria-label="Filter projects">
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            className={`chip chip--button ${filter === k ? "is-active" : ""}`}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="project-grid project-grid--page">
        {shown.map((p, i) => (
          <FadeIn key={`${filter}-${p.title}`} delay={i * 70}>
            <ProjectCard project={p} showImage />
          </FadeIn>
        ))}
      </div>

      <p className="page-more">
        More on{" "}
        <a href={profile.socials.find((s) => s.label === "github")?.url} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      </p>
    </section>
  );
}
