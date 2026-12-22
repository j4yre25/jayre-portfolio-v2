import { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import SidebarNav from "./components/SidebarNav";
import CommandPalette from "./components/CommandPalette";
import Intro from "./components/Intro";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import GitHubActivity from "./components/GitHubActivity";
import Contact from "./components/Contact";
import Credits from "./components/Credits";
import ProjectsPage from "./pages/ProjectsPage";
import Particles from "./components/reactbits/Particles/Particles";
import WebShot from "./components/spidey/WebShot";
import SpiderDrop from "./components/spidey/SpiderDrop";
import { useTheme } from "./theme";

function Home() {
  return (
    <>
      <Intro />
      <About />
      <Experience />
      <Projects />
      <Stack />
      <GitHubActivity />
      <Contact />
    </>
  );
}

// Scroll to top on page change, or to the #section in the URL.
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Wait a frame so the target section has rendered after a route change.
    const id = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname, hash, key]);
}

export default function App() {
  const { theme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  useScrollOnNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const light = theme === "light";

  return (
    <div className="app">
      <div className="bg-particles" aria-hidden="true">
        <Particles
          key={theme}
          particleCount={100}
          particleSpread={12}
          speed={0.05}
          particleColors={light ? ["#e11d48", "#6b7085", "#23273a"] : ["#ff4d5e", "#d6dbea", "#8b93ad"]}
          particleBaseSize={70}
          alphaParticles
          glow={light ? 0 : 0.3}
          twinkle={0.3}
          hoverEffect="parallax"
          particleHoverFactor={0.5}
          clickBurst={false}
          lightMode={light}
          opacity={light ? 0.45 : 0.4}
        />
      </div>
      <WebShot />
      <SpiderDrop />
      <NavBar onOpenPalette={openPalette} />
      <SidebarNav />
      <main id="content">
        <Routes>
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Credits onOpenPalette={openPalette} />
      </main>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
