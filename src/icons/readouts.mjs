// 縦横比・F値・露出補正のように、記号の混じる数値の表示。枠は lettered.mjs の sign より少し高い
import { box, disc, inverted } from "../parts.mjs";
import { spell } from "../lettering.mjs";

const GAP = 2.5;
const round = (n) => Number(n.toFixed(2));
const MARKS = {
  ":": (x, y) => `M${x} ${y - 1.5}h.01M${x} ${y + 1.5}h.01`,
  ".": (x, y, k) => `M${x} ${y + 2.5 * k}h.01`,
  "+": (x, y, k) => `M${round(x - 1.5 * k)} ${y}h${round(3 * k)}M${x} ${round(y - 1.5 * k)}v${round(3 * k)}`,
  "-": (x, y, k) => `M${round(x - 1.5 * k)} ${y}h${round(3 * k)}`,
};
// 点とコロンは幅を取らない
const widthOf = (letter, k) => (letter === ":" || letter === "." ? 0 : 3 * k);

// (12, 12) を中心に、記号の混じる text を k 倍の大きさで書く線
const readout = (text, k) => {
  const letters = [...text];
  let x = 12 - (letters.reduce((sum, letter) => sum + widthOf(letter, k), 0) + GAP * (letters.length - 1)) / 2;
  return letters.map((letter) => {
    const w = widthOf(letter, k), cx = round(x + w / 2);
    x += w + GAP;
    return MARKS[letter] ? MARKS[letter](cx, 12, k) : spell(letter, cx, 12, k);
  }).join("");
};

const panel = (label, text, k, shape = box(1, 5, 22, 14, 3)) => [label, "未選択", "選択中", inverted(shape, readout(text, k), "12 12")];

export const aspectRatios = Object.fromEntries(["1:1", "4:3", "3:4", "3:2", "2:3", "4:5", "5:4", "2:1", "16:9", "9:16", "21:9"].map((ratio) =>
  [`ratio-${ratio.replace(":", "-")}`, panel(`縦横比 ${ratio}`, ratio, ratio.length > 3 ? 1 : 1.4)]));
export const apertureValues = Object.fromEntries(["1.4", "1.8", "2.8", "4", "5.6", "8", "11", "16"].map((f) =>
  [`f-${f.replace(".", "-")}`, panel(`絞り F${f}`, `F${f}`, [1.4, 1.2, 1][f.length - 1])]));
export const exposureSteps = Object.fromEntries([["minus-2", "-2"], ["minus-1", "-1"], ["plus-1", "+1"], ["plus-2", "+2"]].map(([name, ev]) =>
  [`ev-${name}`, panel(`露出補正 ${ev}`, ev, 1.4, disc(12, 12, 9.5))]));
