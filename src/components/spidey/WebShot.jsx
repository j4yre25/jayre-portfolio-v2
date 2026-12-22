import { useEffect, useState } from "react";

const SOUNDS = ["THWIP!", "THWIP!", "THWIP!", "THWACK!"];

// Radial threads plus two rings of slightly sagging strands.
function splatPath(r = 34, spokes = 10) {
  const pts = (radius) =>
    Array.from({ length: spokes }, (_, i) => {
      const a = (i / spokes) * Math.PI * 2;
      return [Math.cos(a) * radius, Math.sin(a) * radius];
    });
  let d = pts(r).map(([x, y]) => `M0 0 L${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  for (const ring of [r * 0.45, r * 0.8]) {
    const p = pts(ring);
    p.forEach(([x, y], i) => {
      const [nx, ny] = p[(i + 1) % p.length];
      const mx = (x + nx) / 2 * 0.86;
      const my = (y + ny) / 2 * 0.86;
      d += ` M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`;
    });
  }
  return d;
}

const SPLAT = splatPath();

// Clicking anywhere leaves a quick web splat and a comic sound effect.
export default function WebShot() {
  const [shots, setShots] = useState([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("input, textarea, .cmdk")) return;
      const shot = {
        id: ++id,
        x: e.clientX,
        y: e.clientY,
        text: SOUNDS[Math.floor(Math.random() * SOUNDS.length)],
        tilt: Math.round(Math.random() * 24 - 12),
      };
      setShots((s) => [...s.slice(-4), shot]);
      window.setTimeout(() => setShots((s) => s.filter((x) => x.id !== shot.id)), 750);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div className="webshot-layer" aria-hidden="true">
      {shots.map((s) => (
        <div key={s.id} className="webshot" style={{ left: s.x, top: s.y }}>
          <svg className="webshot-splat" viewBox="-40 -40 80 80" width="80" height="80">
            <path d={SPLAT} />
          </svg>
          <span className="webshot-text" style={{ "--tilt": `${s.tilt}deg` }}>
            {s.text}
          </span>
        </div>
      ))}
    </div>
  );
}
