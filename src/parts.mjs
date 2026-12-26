// アイコンを組み立てる部品。動きの種類は src/base.css のクラスに対応する。
import { along, box, disc, fiveStar, heart, outline, round, star } from "./geometry.mjs";

export { box, disc, fiveStar, heart, outline, star };

const TONE = 'fill="currentColor" fill-opacity="0"';
export const SOLID = 'fill="currentColor" stroke="none"';

const px = (point) => point.split(" ").map((n) => `${n}px`).join(" ");
// 動きの値は data-v に仮置きし、finalize() でクラスと CSS に変える
const vars = ({ o, ...rest }) => {
  const list = Object.entries(rest).map(([key, value]) => `--${key}: ${value}`);
  if (o) list.push(`--o: ${px(o)}`);
  return list.length ? ` data-v="${list.join("; ")}"` : "";
};
const group = (cls, parts, attr = "") =>`<g class="${cls}"${attr}>${parts.join("")}</g>`;

// 動かない線と面。area / rect / circle は --ck-tone で面が付く
export const line = (d) => `<path d="${d}"/>`;
export const area = (d) => `<path class="ck-tone" ${TONE} d="${d}"/>`;
export const rect = (x, y, w, h, rx) =>
  `<rect class="ck-tone" ${TONE} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
export const circle = (cx, cy, r) => `<circle class="ck-tone" ${TONE} cx="${cx}" cy="${cy}" r="${r}"/>`;
export const ring = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
export const dot = (cx, cy, r) => `<circle ${SOLID} cx="${cx}" cy="${cy}" r="${r}"/>`;
export const block = (x, y, w, h, rx) => `<rect ${SOLID} x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
export const solid = (d) => `<path ${SOLID} fill-rule="evenodd" d="${d}"/>`;
// n 個の点で描く点線。stroke-dasharray は曲線の測り方がブラウザごとに違い、点がずれるので使わない
export const dotted = (d, n) => line(along(d, n).map(([x, y]) => `M${x} ${y}h.01`).join(""));
// 4つの角を持つ星。主に AI が生成したものを示す
export const spark = (cx, cy, r) => `<path ${SOLID} d="${star(cx, cy, r)}"/>`;
// 点 o を支点に傾けて置く
export const turn = (deg, o, ...parts) => `<g transform="rotate(${deg} ${o})">${parts.join("")}</g>`;

// オンになると線を描く / 消す
export const draw = (d) => `<path class="ck-in" d="${d}" pathLength="1" opacity="0"/>`;
export const drawArea = (d) => `<path class="ck-in ck-tone" ${TONE} d="${d}" pathLength="1" opacity="0"/>`;
export const erase = (d) => `<path class="ck-out" d="${d}" pathLength="1"/>`;
export const check = (cx, cy) => draw(`M${round(cx - 3.3)} ${round(cy + 0.2)}l2.4 2.4 4.3-4.7`);

// オンになると点 o から塗りが広がる
export const fill = (d, o) =>
  `<path class="ck-fill"${vars({ o })} ${SOLID} fill-rule="evenodd" opacity="0" d="${d}"/>`;
export const filled = (d, o) => fill(d, o) + area(d);
export const filledRect = (x, y, w, h, r) => filled(box(x, y, w, h, r), `${round(x + w / 2)} ${round(y + h / 2)}`);
export const filledCircle = (cx, cy, r) => filled(disc(cx, cy, r), `${cx} ${cy}`);
export const liked = (d) => group("ck-pop", [filled(d)]);
// 耳や取っ手のように、開いた線で囲んだ形。閉じる側の線は描かない
export const enclosed = (d, o) => fill(`${d}Z`, o) + line(d);
// オンになると形が塗られ、中の線 d(直線と円弧だけで書く)や塗りの印 mark が白抜きに変わる
export const inverted = (shape, d, o) => fill(shape + outline(d), o) + area(shape) + hide(line(d));
export const knockout = (shape, mark, o) => fill(shape + mark, o) + area(shape) + hide(solid(mark));
export const carved = (shape, d, mark, o) => fill(shape + outline(d) + mark, o) + area(shape) + hide(line(d), solid(mark));

// オンになると消える / 現れる / 動く
export const hide = (...parts) => group("ck-hide", parts);
export const show = (...parts) => group("ck-show", parts, ' opacity="0"');
export const move = (values, ...parts) => group("ck-move", parts, vars(values));

// オンになると斜線が入る
export const slashed = (...parts) => group("ck-gap", parts) + draw("M4 4l16 16");

// 値からクラス名を決める(FNV-1a)。同じ値は全アイコンで1つのクラスを使い回し、アイコンを足しても既存の SVG は変わらない
const valueClass = (value) => {
  let hash = 0x811c9dc5;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return `ckv-${hash.toString(36)}`;
};

/** data-v を値ごとのクラスに置き換え、SVG と、使ったクラスの CSS を返す */
export function finalize(name, body) {
  const values = new Set();
  const inner = body.replace(/" data-v="([^"]*)"/g, (_, value) => {
    values.add(value);
    return ` ${valueClass(value)}"`;
  });
  return {
    svg:
      `<svg xmlns="http://www.w3.org/2000/svg" class="ck ck-${name}" width="24" height="24" viewBox="0 0 24 24" ` +
      `fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`,
    css: [...values].map((value) => `.${valueClass(value)} { ${value}; }`),
  };
}
