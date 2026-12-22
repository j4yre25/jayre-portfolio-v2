import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import { sections } from "../data/profile";

// Vertical scroll-spy on the right edge (home page, desktop only).
export default function SidebarNav() {
  const isDesktop = useMediaQuery("(min-width: 1200px)");
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [active, setActive] = useState("intro");

  useEffect(() => {
    if (!isDesktop || !onHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isDesktop, onHome]);

  if (!isDesktop || !onHome) return null;

  return (
    <nav className="sidebar-nav" aria-label="Section navigation">
      {sections.map((s, i) => (
        <Link
          key={s.id}
          to={`/#${s.id}`}
          className={`sidebar-link ${active === s.id ? "is-active" : ""}`}
          style={{ animationDelay: `${(i + 1) * 90}ms` }}
        >
          <span className="sidebar-label">{s.label}</span>
          <span className="sidebar-tick" />
        </Link>
      ))}
    </nav>
  );
}
