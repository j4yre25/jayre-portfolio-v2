import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useTheme } from "../theme";

// The hero avatar. Click (or Enter) cycles three views:
//   3d    - live low-poly bust (kiln, art/hero.kx.js), rendered in real 3D by Hero3D
//   suit  - the profile photo on the vector suit (vex, art/hero-suit.vx.js)
//   pixel - pixel-art bust (pxl, art/hero.px.js)
// The 2D views are drawn in coloured text characters as glyph particles that assemble on load and scatter away from the cursor.
// Rebuild art in /art and copy the outputs into public/img and public/models.
const Hero3D = lazy(() => import("./Hero3D")); // keeps three.js out of the main bundle
const MODES = ["3d", "suit", "pixel"];
const LABELS = { "3d": "3D bust", suit: "photo on the suit", pixel: "pixel-art version" };
const GLYPHS = " .,:;i1tfLCG08@";

const ART = {
  suit: { light: "/img/hero-suit-light.png", dark: "/img/hero-suit-dark.png" },
  pixel: { light: "/img/hero-pixel-light.png", dark: "/img/hero-pixel-dark.png" },
};

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null); // a missing image just leaves that layer out
    img.src = src;
  });

// Paints the full-colour picture that the glyphs sample from.
function paint(ctx, S, { suit, face, pixel }) {
  if (pixel) {
    ctx.imageSmoothingEnabled = false; // keep the pixel art crisp when scaled up
    ctx.drawImage(pixel, 0, 0, S, S);
    return;
  }
  if (suit) ctx.drawImage(suit, 0, 0, S, S);
  if (face) {
    // Photo head centre is about (0.505, 0.375) of the image; map it to (0.5, 0.4) on the collar.
    const k = 0.7;
    const s = Math.min(face.width, face.height);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0.5 * S, 0.39 * S, 0.185 * S, 0.25 * S, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(face, (face.width - s) / 2, (face.height - s) / 2, s, s, (0.5 - 0.505 * k) * S, (0.4 - 0.375 * k) * S, k * S, k * S);
    ctx.restore();
  }
}

// Turns one sampled colour into a glyph, or null for background.
// invert: on a light background dark pixels become the dense glyphs.
export function glyphFor(r, g, b, invert) {
  // Skip the plain white photo background around the head.
  if (Math.min(r, g, b) > 235 && Math.max(r, g, b) - Math.min(r, g, b) < 18) return null;
  const raw = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const lum = invert ? 1 - raw : raw;
  // On the dark background, lift dark colours toward white so they stay readable.
  const vivid = Math.max(r, g, b) - Math.min(r, g, b) > 120; // neon accents stay pure
  if (!invert && raw < 0.6 && !vivid) {
    const t = (0.6 - raw) / 0.6;
    [r, g, b] = [r, g, b].map((c) => Math.round(c + (255 - c) * t * 0.55));
  }
  // Keep every shape visible: never drop below a mid-weight glyph.
  const minIdx = invert ? 4 : 12;
  const idx = Math.max(minIdx, Math.round((0.35 + lum * 0.65) * (GLYPHS.length - 1)));
  return { glyph: GLYPHS[idx], lum, color: `rgb(${r},${g},${b})` };
}

export function sizeFor(width) {
  if (width <= 480) return Math.min(240, width - 48);
  if (width <= 768) return 300;
  return 420;
}

function buildTargets(size, theme, layers) {
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  paint(ctx, size, layers);
  const { data } = ctx.getImageData(0, 0, size, size);

  const invert = theme === "light"; // on a light background dark pixels become the dense glyphs
  const cell = size <= 300 ? 5 : 6;
  const targets = [];

  for (let y = 0; y < size; y += cell * 1.25) {
    for (let x = 0; x < size; x += cell) {
      const i = (Math.floor(y) * size + Math.floor(x)) * 4;
      if (data[i + 3] < 128) continue; // transparent background
      const cellGlyph = glyphFor(data[i], data[i + 1], data[i + 2], invert);
      if (cellGlyph) targets.push({ x, y, ...cellGlyph });
    }
  }
  return { targets, fontSize: cell * 1.3 };
}

export default function AsciiPortrait({ src }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme(); // rebuild when the theme changes
  const [size, setSize] = useState(() => sizeFor(window.innerWidth));
  const [mode, setMode] = useState("3d");
  const pixelMode = mode === "pixel";

  useEffect(() => {
    const onResize = () => setSize(sizeFor(window.innerWidth));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (mode === "3d") return; // Hero3D draws its own canvas
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ff4d5e";
    const key = theme === "light" ? "light" : "dark";

    const mouse = { x: -9999, y: -9999 };
    let particles = [];
    let fontSize = 8;
    let raf = 0;
    let cancelled = false;

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const draw = (t) => {
      ctx.clearRect(0, 0, size, size);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
      const repel = size * 0.14;

      for (const p of particles) {
        if (!reduceMotion) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repel && dist > 0) {
            const force = (1 - dist / repel) * 6;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
          p.vx += (p.tx - p.x) * 0.06;
          p.vy += (p.ty - p.y) * 0.06;
          p.vx *= 0.78;
          p.vy *= 0.78;
          p.x += p.vx;
          p.y += p.vy;
        }
        const offset = Math.hypot(p.x - p.tx, p.y - p.ty);
        const flicker = 0.88 + 0.12 * Math.sin(t / 600 + p.seed);
        const base = key === "dark" ? 0.95 : 0.7 + p.lum * 0.3;
        ctx.globalAlpha = Math.min(1, base * flicker);
        ctx.fillStyle = offset > 6 ? accent : p.color;
        ctx.fillText(p.glyph, p.x, p.y);
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    const layers = pixelMode
      ? Promise.all([loadImage(ART.pixel[key])]).then(([pixel]) => ({ pixel }))
      : Promise.all([loadImage(ART.suit[key]), loadImage(src)]).then(([suit, face]) => ({ suit, face }));

    layers.then((loaded) => {
      if (cancelled) return;
      const built = buildTargets(size, key, loaded);
      fontSize = built.fontSize;
      particles = built.targets.map((g) => {
        const angle = Math.random() * Math.PI * 2;
        const spread = reduceMotion ? 0 : size * (0.4 + Math.random() * 0.6);
        return {
          ...g,
          tx: g.x,
          ty: g.y,
          x: g.x + Math.cos(angle) * spread,
          y: g.y + Math.sin(angle) * spread,
          vx: 0,
          vy: 0,
          seed: Math.random() * 10,
        };
      });
      raf = requestAnimationFrame(draw);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [size, theme, src, mode, pixelMode]);

  const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
  const toggle = () => setMode(next);

  return (
    <div
      className="ascii-portrait"
      role="button"
      tabIndex={0}
      aria-label={`Jan Peter Reillo as a superhero, drawn in text characters (${LABELS[mode]}). Activate to show the ${LABELS[next]}.`}
      title="Click me"
      style={{ width: size, height: size }}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      {mode === "3d" ? (
        <Suspense fallback={null}>
          <Hero3D size={size} theme={theme} />
        </Suspense>
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" />
      )}
    </div>
  );
}
