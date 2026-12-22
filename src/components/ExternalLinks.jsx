import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function ExternalLinks({ github, open, label }) {
  return (
    <span className="external-links">
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${label} on GitHub`}>
          <GitHubIcon fontSize="small" />
        </a>
      )}
      {open && (
        <a href={open} target="_blank" rel="noopener noreferrer" aria-label={`Open ${label}`}>
          <OpenInNewIcon fontSize="small" />
        </a>
      )}
    </span>
  );
}
