// Original hero suit for the portfolio avatar (light and dark themes).
// 420 x 420 units, same coordinates as the AsciiPortrait canvas; the head area stays empty
// because the real profile photo is drawn there at runtime.
// Build: node ~/.claude/skills/vex-vector-art/bin/vex.js build art/hero-suit.vx.js --out art/out

const THEMES = {
  light: { suit: "#c62f3c", shade: "#8e1d2a", lite: "#e2525d", panel: "#1f2a4a", panelLite: "#34446f", trim: "#d9961a", seam: "#6e1520", dots: null },
  dark: { suit: "#454b66", shade: "#2c3146", lite: "#5f6788", panel: "#5a6180", panelLite: "#757ea3", trim: "#ff3b4e", seam: "#23273a", dots: "#35d6ff" },
};

const TORSO = "M40 420 C48 352 86 322 160 300 L260 300 C334 322 372 352 380 420 Z";

for (const [name, c] of Object.entries(THEMES)) {
  sprite("suit_" + name, { w: 420, h: 420 },
    // Torso with light from the top left.
    path(TORSO, { fill: lin([c.lite, c.suit, c.shade], 70) }),
    clip(path(TORSO, "#000"),
      // Shadow down the right side, sheen across the left shoulder.
      blob([300, 300, 390, 330, 400, 420, 330, 420, 318, 360], { fill: c.shade, opacity: 0.6 }),
      blob([70, 350, 120, 318, 170, 306, 150, 330, 96, 360], { fill: c.lite, opacity: 0.55 }),
      // Angular shoulder armour, mirrored.
      sym(210,
        poly([40, 420, 58, 352, 120, 318, 146, 330, 98, 372, 88, 420], c.panel),
        poly([58, 352, 120, 318, 128, 322, 70, 356], c.panelLite),
        // Ribs under the shoulder plate.
        line([104, 380, 132, 360], { stroke: c.seam, sw: 3, cap: "round" }),
        line([110, 398, 138, 378], { stroke: c.seam, sw: 3, cap: "round" })),
      // Centre seam and chest plate lines.
      line([210, 316, 210, 420], { stroke: c.seam, sw: 2.5 }),
      sym(210, curve([170, 330, 150, 360, 156, 400], { stroke: c.seam, sw: 2.5, cap: "round" })),
      // Halftone dots fading in from the right (dark theme only).
      ...(c.dots
        ? Array.from({ length: 22 * 10 }, (_, i) => {
            const x = 240 + (i % 22) * 8, y = 300 + Math.floor(i / 22) * 13;
            const r = Math.max(0, (x - 260) / 140) * 3.4;
            return r > 0.4 ? circle(x + (Math.floor(i / 22) % 2) * 4, y, r, c.dots) : null;
          }).filter(Boolean)
        : [])),
    // High collar with the centre stripe.
    poly([170, 262, 250, 262, 258, 314, 162, 314], { fill: lin([c.shade, c.suit], 90) }),
    poly([170, 262, 182, 262, 176, 314, 162, 314], { fill: c.lite, opacity: 0.35 }),
    rect(205, 262, 10, 52, c.trim),
    // Double-chevron emblem with a dark keyline.
    tf({ glow: c.dots ? { r: 6, color: c.trim } : undefined },
      poly([176, 344, 210, 365, 244, 344, 244, 357, 210, 378, 176, 357], { fill: c.trim, stroke: c.seam, sw: 2 }),
      poly([184, 370, 210, 386, 236, 370, 236 , 381, 210, 397, 184, 381], { fill: c.trim, stroke: c.seam, sw: 2 })));
}
