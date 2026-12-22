import { useEffect, useState } from "react";
import SpiderIcon from "./SpiderIcon";

// A spider hangs from the navbar on a thread that lengthens as you scroll.
// Clicking it climbs back to the top of the page.
export default function SpiderDrop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const threadVh = 4 + progress * 62;

  return (
    <div className="spider-drop" aria-hidden={progress < 0.02}>
      {/* Shorter swing as the thread gets longer, so the spider stays on screen. */}
      <div className="spider-swing" style={{ "--swing": `${(4 / (1 + progress * 5)).toFixed(2)}deg` }}>
        <span className="spider-thread" style={{ height: `${threadVh}vh` }} />
        <button
          type="button"
          className="spider-bot"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
          tabIndex={progress < 0.02 ? -1 : 0}
        >
          <SpiderIcon size={34} />
        </button>
      </div>
    </div>
  );
}
