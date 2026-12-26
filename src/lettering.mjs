// 絵の中に入れる短い文字。字形は幅3・高さ5の枠に直線で組み、左上から続けて書く
const GLYPHS = {
  A: "m0 5v-3l1.5-2 1.5 2v3m0-2h-3",
  B: "m0 0v5h3v-2.5h-3m2.5 0v-2.5h-2.5",
  C: "m3 0h-3v5h3",
  D: "m0 0v5h1.5l1.5-1.5v-2l-1.5-1.5h-1.5",
  E: "m3 0h-3v5h3m-3-2.5h2.5",
  F: "m3 0h-3v5m0-2.5h2.5",
  G: "m3 0h-3v5h3v-2.5h-1",
  I: "m1.5 0v5",
  J: "m3 0v5h-3v-1.5",
  H: "m0 0v5m3-5v5m-3-2.5h3",
  K: "m0 0v5m0-2.5h1m2-2.5-2 2.5 2 2.5",
  L: "m0 0v5h3",
  M: "m0 5v-5l1.5 2.5 1.5-2.5v5",
  N: "m0 5v-5l3 5v-5",
  O: "m1 0h1l1 1v3l-1 1h-1l-1-1v-3l1-1",
  P: "m0 5v-5h3v3h-3",
  Q: "m0 0h3v4h-3v-4m2 4v1.5",
  R: "m0 5v-5h3v3h-3m1.5 0 1.5 2",
  S: "m3 0h-2l-1 1v1.5h3v1.5l-1 1h-2",
  T: "m0 0h3m-1.5 0v5",
  U: "m0 0v5h3v-5",
  V: "m0 0 1.5 5 1.5-5",
  W: "m0 0 .5 5 1-3 1 3 .5-5",
  X: "m0 0 3 5m0-5-3 5",
  Y: "m0 0 1.5 2.5 1.5-2.5m-1.5 2.5v2.5",
  Z: "m0 0h3l-3 5h3",
  0: "m0 0h3v5h-3v-5",
  1: "m.5 1 1-1v5",
  2: "m0 0h3v2.5h-3v2.5h3",
  3: "m0 0h3v5h-3m1-2.5h2",
  4: "m0 0v2.5h3m0-2.5v5",
  5: "m3 0h-3v2.5h3v2.5h-3",
  6: "m3 0h-3v5h3v-2.5h-3",
  7: "m0 0h3l-2 5",
  8: "m0 0h3v5h-3v-5m0 2.5h3",
  9: "m3 2.5h-3v-2.5h3v5h-3",
  // 小文字は高さ 1.7〜5(下に伸びる字は 6.3 まで)
  a: "m0 1.7h3v3.3h-3v-1.6h3",
  b: "m0 0v5h3v-3.3h-3",
  c: "m3 1.7h-3v3.3h3",
  d: "m3 0v5h-3v-3.3h3",
  e: "m0 3.4h3v-1.7h-3v3.3h3",
  f: "m2 0h-1v5m-1-3.3h2",
  g: "m3 1.7h-3v2.6h3m0-2.6v4.6h-3",
  h: "m0 0v5m0-3.3h3v3.3",
  i: "m0 1.7v3.3m0-5v.01",
  k: "m0 0v5m0-1.7h.8m2-1.6-2 1.6 2 1.7",
  l: "m0 0v5h1",
  m: "m0 5v-3.3h4v3.3m-2-3.3v3.3",
  n: "m0 5v-3.3h3v3.3",
  o: "m1 1.7h1l1 1v1.3l-1 1h-1l-1-1v-1.3l1-1",
  p: "m0 6.3v-4.6h3v2.6h-3",
  r: "m0 5v-3.3h2",
  s: "m3 1.7h-3v1.6h3v1.7h-3",
  t: "m1 .3v4.7h1.2m-2.2-3.3h2.2",
  u: "m0 1.7v3.3h3v-3.3",
  v: "m0 1.7 1.5 3.3 1.5-3.3",
  w: "m0 1.7 1 3.3 1.2-3 1.2 3 1-3.3",
  x: "m0 1.7 3 3.3m0-3.3-3 3.3",
  y: "m0 1.7v2.6h3m0-2.6v4.6h-3",
  z: "m0 1.7h3l-3 3.3h3",
};
const WIDTHS = { f: 2, i: 0, l: 1, m: 4, r: 2, t: 2.2, w: 4.4 };
const STEP = 5.5;
const round = (n) => Number(n.toFixed(2));
const scaled = (glyph, k) =>
  glyph.replaceAll(/([a-z]?) ?(-?\d*\.?\d+)/g, (_, command, n) => (command || n < 0 ? command : " ") + round(n * k));

/** 字ごとの幅で詰めて書く(小文字を含む語用)。幅が room に収まるよう、k を上限に大きさを決める */
export const typeset = (word, cx, cy, k, room, gap = 2.2) => {
  const widths = [...word].map((letter) => WIDTHS[letter] ?? 3);
  const total = widths.reduce((sum, width) => sum + width, 0) + gap * (word.length - 1);
  const size = Math.min(k, room / total);
  const left = widths.map((_, i) => widths.slice(0, i).reduce((sum, width) => sum + width + gap, 0));
  return [...word]
    .map((letter, i) => `M${round(cx + (left[i] - total / 2) * size)} ${round(cy - 2.5 * size)}${scaled(GLYPHS[letter], size)}`)
    .join("");
};

// (cx, cy) を中心に、word を k 倍の大きさで書く線
export const spell = (word, cx, cy, k = 1) =>
  [...word]
    .map((letter, i) => `M${round(cx + (i * STEP - (word.length * STEP - 2.5) / 2) * k)} ${round(cy - 2.5 * k)}${scaled(GLYPHS[letter], k)}`)
    .join("");
