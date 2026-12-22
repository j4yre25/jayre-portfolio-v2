// Low-poly 3D bust for the portfolio avatar: the same original hero suit as the 2D art.
// Build: node ~/.claude/skills/kiln-3d-assets/bin/kiln.js build art/hero.kx.js --out art/out3d
pal({
  skin: { color: "#d9a47f", rough: 0.7, smooth: true },
  hair: { color: "#1d1a1f", rough: 0.8, smooth: 40 },
  eye: { color: "#141018", rough: 0.3 },
  teeth: "#f4efe9",
  lip: { color: "#9a4a42", rough: 0.6 },
  suit: { color: "#c62f3c", rough: 0.55, smooth: 40 },
  suitD: { color: "#8e1d2a", rough: 0.6 },
  plate: { color: "#1f2a4a", rough: 0.4, metal: 0.2 },
  trim: { color: "#d9961a", rough: 0.35, metal: 0.4 },
  // Dark-theme materials (swapped in by the variant below).
  suitDk: { color: "#454b66", rough: 0.55, smooth: 40 },
  suitDkD: { color: "#2c3146", rough: 0.6 },
  plateDk: { color: "#5a6180", rough: 0.4, metal: 0.3 },
  neon: { color: "#ff3b4e", emit: "#ff3b4e", glow: 4 },
});

// Two stacked chevrons, extruded so they stand proud of the chest.
const chevron = (y) =>
  extrude([-0.075, 0, 0, -0.045, 0.075, 0, 0.075, -0.025, 0, -0.07, -0.075, -0.025], 0.02, { mat: "trim", pos: [0, y, 0.135] });

model("hero_light", { ao: { dist: 0.15, strength: 0.5 } },
  // Torso and shoulders.
  box(0.5, 0.34, 0.26, { mat: "suit", bevel: 0.06 }),
  sym("x",
    sphere(0.1, { mat: "suit", detail: 2, pos: [0.2, 0.3, 0], scale: [1.2, 0.8, 1.1] }),
    // Angular shoulder plate.
    box(0.16, 0.05, 0.24, { mat: "plate", bevel: 0.015, pos: [0.21, 0.335, 0], rot: [0, 0, -18] }),
    box(0.03, 0.18, 0.2, { mat: "suitD", pos: [0.25, 0.05, 0], rot: [0, 0, -4] })),
  // High collar with the centre stripe.
  cyl(0.085, 0.11, { mat: "suitD", sides: 10, pos: [0, 0.33, 0] }),
  box(0.022, 0.11, 0.02, { mat: "trim", pos: [0, 0.33, 0.08] }),
  chevron(0.25),
  chevron(0.19),
  // Neck and head.
  cyl(0.055, 0.1, { mat: "skin", sides: 10, pos: [0, 0.4, 0] }),
  sphere(0.13, { mat: "skin", detail: 3, pos: [0, 0.6, 0], scale: [0.88, 1.1, 0.95] }),
  sym("x", sphere(0.03, { mat: "skin", detail: 1, pos: [0.115, 0.59, -0.005], scale: [0.6, 1, 1] })),
  // Hair: a cap over the back and top, plus a swept-up front.
  sphere(0.14, { mat: "hair", detail: 2, pos: [0, 0.69, -0.03], scale: [0.98, 0.72, 0.98] }),
  sym("x", sphere(0.055, { mat: "hair", detail: 2, pos: [0.088, 0.665, -0.01], scale: [0.7, 1.1, 1.2] })),
  // Swept-up front: three chunky tufts leaning back, sitting above the brow line.
  box(0.19, 0.06, 0.08, { mat: "hair", bevel: 0.028, pos: [0, 0.725, 0.06], rot: [-40, 0, 0] }),
  box(0.08, 0.06, 0.08, { mat: "hair", bevel: 0.025, pos: [-0.05, 0.76, 0.03], rot: [-40, 0, 8] }),
  box(0.08, 0.06, 0.08, { mat: "hair", bevel: 0.025, pos: [0.045, 0.765, 0.025], rot: [-40, 0, -6] }),
  // Face: brows, eyes, smile.
  sym("x",
    box(0.045, 0.012, 0.015, { mat: "hair", pos: [0.042, 0.645, 0.112], rot: [0, 0, -8] }),
    sphere(0.012, { mat: "eye", detail: 1, pos: [0.042, 0.615, 0.112], scale: [1.3, 0.8, 0.6] })),
  tube([-0.036, 0.548, 0.11, 0, 0.534, 0.117, 0.036, 0.548, 0.11], 0.006, { mat: "lip" }),
  tube([-0.022, 0.543, 0.115, 0, 0.537, 0.119, 0.022, 0.543, 0.115], 0.0035, { mat: "teeth" }));

model("hero_dark", { base: "hero_light", swap: { suit: "suitDk", suitD: "suitDkD", plate: "plateDk", trim: "neon" } });
