import { useEffect, useRef, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ShortcutHint from "./ShortcutHint";
import { profile, sections } from "../data/profile";
import { useTheme } from "../theme";

const navSections = sections.filter((s) => ["about", "experience", "stack", "contact"].includes(s.id));

export default function NavBar({ onOpenPalette }) {
  const { theme, toggleTheme } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const savedScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Freeze the page behind the open mobile menu.
  useEffect(() => {
    const body = document.body;
    if (expanded) {
      savedScroll.current = window.scrollY;
      Object.assign(body.style, { position: "fixed", top: `-${savedScroll.current}px`, width: "100%" });
    } else if (body.style.position === "fixed") {
      Object.assign(body.style, { position: "", top: "", width: "" });
      window.scrollTo(0, savedScroll.current);
    }
  }, [expanded]);

  const close = () => setExpanded(false);

  return (
    <Navbar
      fixed="top"
      expand="lg"
      data-bs-theme={theme}
      className={`site-nav ${scrolled || expanded ? "site-nav--scrolled" : ""}`}
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-text">{profile.fullName}</span>
        </Navbar.Brand>

        <div className="nav-tools order-lg-last">
          <button type="button" className="nav-cmd" onClick={onOpenPalette} aria-label="Open command menu">
            <SearchRoundedIcon fontSize="inherit" />
            <span className="nav-cmd-label">Search</span>
            <ShortcutHint />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
          </button>
          <Navbar.Toggle aria-controls="main-nav" />
        </div>

        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto me-lg-3">
            {navSections.map((s) => (
              <Nav.Link key={s.id} as={Link} to={`/#${s.id}`} onClick={close}>
                {s.label}
              </Nav.Link>
            ))}
            <Nav.Link as={Link} to="/projects" onClick={close}>
              projects
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
