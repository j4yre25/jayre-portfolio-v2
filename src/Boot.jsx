import { useEffect, useState } from "react";
import App from "./App";
import Loader from "./components/Loader";
import { profile } from "./data/profile";

const MIN_MS = 2400; // keep the splash up long enough to be seen
const FADE_MS = 650;

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });
}

// Shows the loading screen, then mounts the site as it fades out so the
// hero animations play in view rather than behind the splash.
export default function Boot() {
  const [phase, setPhase] = useState("loading"); // loading → leaving → done
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ready = false;
    let cancelled = false;
    let raf = 0;
    const start = performance.now();
    document.documentElement.style.overflow = "hidden";

    // Progress eases toward 95% over the minimum time, then completes when assets are in.
    const tick = (now) => {
      const t = Math.min(1, (now - start) / MIN_MS);
      const target = ready ? 100 : Math.round(95 * (1 - Math.pow(1 - t, 3)));
      setProgress((p) => Math.max(p, target));
      if (target < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const assets = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      preloadImage(profile.photo),
      new Promise((r) => setTimeout(r, MIN_MS)),
    ]);

    let fadeTimer = 0;
    assets.then(() => {
      if (cancelled) return;
      ready = true;
      setProgress(100);
      setPhase("leaving");
      fadeTimer = window.setTimeout(() => {
        setPhase("done");
        document.documentElement.style.overflow = "";
      }, FADE_MS);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <>
      {phase !== "loading" && <App />}
      {phase !== "done" && <Loader leaving={phase === "leaving"} progress={progress} />}
    </>
  );
}
