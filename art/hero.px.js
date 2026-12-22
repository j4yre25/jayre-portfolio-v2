// Pixel-art version of the avatar (easter egg), quantized from the face-on-suit composites.
// Build: node ~/.claude/skills/pxl-pixel-art/bin/pxl.js build art/hero.px.js --out art/out
pal({
  k: "#1b1630", // outline
  h: "#1d1a1f", H: "#3a3035", // hair
  s: "#e7b996", S: "#cf9a78", d: "#a8735a", // skin light / mid / shadow
  w: "#f4efe9", // eyes, teeth
  r: "#d23a46", R: "#8e1d2a", l: "#ea6670", // crimson suit
  n: "#1f2a4a", N: "#34446f", // navy plates
  y: "#e0a020", // gold trim
  g: "#4d546f", G: "#2c3146", L: "#68709a", // dark suit
  e: "#ff3b4e", c: "#35d6ff", // neon red, cyan
});

const SIZE = 64;
// Head oval (same proportions as the runtime clip): quantize it with skin and hair keys only.
const HEAD = (x, y) => ((x - 32) / 12.5) ** 2 + ((y - 25) / 16.5) ** 2 <= 1;
const BODY = (x, y) => !HEAD(x, y);

for (const [theme, suitKeys] of [["light", "rRlnNy"], ["dark", "gGLec"]]) {
  const src = `src/composite_${theme}.png`;
  sprite("hero_" + theme, { w: SIZE, h: SIZE, outline: "k" },
    clip(BODY, image(src, 0, 0, { w: SIZE, palette: suitKeys })),
    clip(HEAD, image(src, 0, 0, { w: SIZE, palette: "hHsSd" })),
    // Hand-placed features so the face reads at pixel size: brows, eyes, smile.
    grid(26, 21, "HHhh.....hhHH"),
    grid(27, 23, "kw......wk"),
    grid(28, 23, "k......k"),
    grid(29, 31, "d.....d"),
    grid(29, 32, ".dwwwd."),
    grid(30, 33, "ddd"),
    // Clear the photo's eye-shadow smudge off the left cheek.
    grid(27, 25, "dd"),
    grid(26, 26, "ddd"));
}
