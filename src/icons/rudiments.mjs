// 画面の基本操作で抜けていた記号(斜めの山形、二重の折れ矢印、固定、内側の影、角の形、回り込み)と、車の装備。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { block, dot, draw, filledCircle, filledRect, hide, line, move, rect, ring, show, turn } from "../parts.mjs";
import { about } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

// 角へ向かう山形。オンでその角に寄る
const cornerward = (label, x, y) => {
  const at = (n) => 12 + n;
  return matter(`${label}の山形`, "途中", "角まで", move({ x: 3 * x, y: 3 * y }, line(`M${at(-6 * x)} ${at(4 * y)}H${at(4 * x)}V${at(-6 * y)}`)));
};
const twice = (label, x, y) => matter(`${label}の二重の山形`, "近づく", "離れる", line(`M${12 - 3 * x} ${12 + 7 * y}H${12 + 7 * x}V${12 - 3 * y}`) + move({ x: -3 * x, y: -3 * y }, line(`M${12 - 7 * x} ${12 + 2 * y}H${12 + 2 * x}V${12 - 7 * y}`)));
const DIAGONALS = [["up-left", "左上", -1, -1], ["up-right", "右上", 1, -1], ["down-left", "左下", -1, 1], ["down-right", "右下", 1, 1]];
export const diagonalChevrons = {
  ...Object.fromEntries(DIAGONALS.map(([key, ja, x, y]) => [`chevron-${key}`, cornerward(ja, x, y)])),
  ...Object.fromEntries(DIAGONALS.map(([key, ja, x, y]) => [`chevrons-${key}`, twice(ja, x, y)])),
};

// 折れた先に矢じりが2つ並ぶ矢印。左下向きの絵を回して使う
const doubled = (label, deg, flip) => {
  const s = flip ? -1 : 1, X = (x) => (flip ? 24 - x : x);
  return matter(`${label}の二重矢印`, "一段", "一気に", turn(deg, "12 12", line(`M${X(21)} 4V${14}H${X(10)}M${X(14)} 9l${-5 * s} 5 ${5 * s} 5`) + move({ x: -2 * s }, line(`M${X(8)} 9l${-5 * s} 5 ${5 * s} 5`))));
};
export const doubleCorners = {
  "corner-down-left-double": doubled("下がって左へ", 0, false),
  "corner-down-right-double": doubled("下がって右へ", 0, true),
  "corner-left-up-double": doubled("左へ行って上へ", 90, false),
  "corner-right-up-double": doubled("右へ行って上へ", 270, true),
  "corner-up-right-double": doubled("上がって右へ", 180, false),
  "corner-up-left-double": doubled("上がって左へ", 180, true),
};

const SHEET = rect(2, 2, 20, 20, 2);
export const pinnedCells = {
  "freeze-row": matter("先頭の行を固定", "動く", "固定中", SHEET + line("M2 8.5h20M9 8.5V22") + show(block(2, 2, 20, 7, 2))),
  "freeze-column": matter("先頭の列を固定", "動く", "固定中", SHEET + line("M8.5 2v20M8.5 9H22") + show(block(2, 2, 7, 20, 2))),
  "freeze-both": matter("行と列を固定", "動く", "固定中", SHEET + line("M2 8.5h20M8.5 2v20") + show(block(2, 2, 20, 7, 2), block(2, 2, 7, 20, 2))),
};

// 丸の内側に落ちる影。上の影を回して使う
const shaded = (label, deg) => matter(`${label}の内側の影`, "なし", "あり", ring(12, 12, 9.5) + turn(deg, "12 12", hide(dot(12, 6.5, 1.2)) + draw("M7.2 9.2a5.5 5.5 0 0 1 9.6 0")));
export const innerShadows = Object.fromEntries(
  [["top", "上"], ["top-right", "右上"], ["right", "右"], ["bottom-right", "右下"], ["bottom", "下"], ["bottom-left", "左下"], ["left", "左"], ["top-left", "左上"]].map(([key, ja], i) => [`inner-shadow-${key}`, shaded(ja, i * 45)]),
);

// 角の形だけが違う枠。左上の角を太く見せる
const cornered = (label, d) => matter(`${label}角`, "未選択", "選択中", line(d) + line("M21 21h.01M21 16.5h.01M16.5 21h.01M12 21h.01M21 12h.01") + show(dot(15, 15, 3)));
const floated = (label, x, lines) => matter(`画像を${label}`, "標準", "配置済み", (x === null ? "" : filledRect(x, 3, 9, 9, 1)) + line(lines));
export const cornerStyles = {
  "corner-square": cornered("直角の", "M3 21V3h18"),
  "corner-rounded": cornered("丸い", "M3 21V11a8 8 0 0 1 8-8h10"),
  "corner-bevel": cornered("斜めに落とした", "M3 21V11l8-8h10"),
  "corner-notch": cornered("切り欠いた", "M3 21V11h8V3h10"),
  "corner-scoop": cornered("内側へ丸い", "M3 21V11a8 8 0 0 0 8-8h10"),
  "float-left": floated("左に寄せる", 2, "M15 4h7M15 10h7M2 16h20M2 21h13"),
  "float-right": floated("右に寄せる", 13, "M2 4h7M2 10h7M2 16h20M2 21h13"),
  "float-center": floated("中央に置く", 7.5, "M2 4h1M21 4h1M2 10h1M21 10h1M2 16h20M2 21h20"),
};

export const carFittings = {
  "car-headlight": matter("車の前照灯", "消灯", "点灯", line("M10 4h2a8 8 0 0 1 0 16h-2c-2-5-2-11 0-16Z") + draw("M6 6 2 5M5.5 10H1.5M5.5 14H1.5M6 18l-4 1")),
  "fog-light": matter("車の霧灯", "消灯", "点灯", line("M13 4h1a8 8 0 0 1 0 16h-1c-2-5-2-11 0-16Z") + line("M6 3c-2 3 2 6 0 9s2 6 0 9") + draw("M9 7 2 8M8.5 12H1.5M9 17l-7 1")),
  "tire-pressure": matter("タイヤの空気圧", "正常", "低下", line("M7 3c-6 5-6 11-1 16h12c5-5 5-11-1-16M6 22v-3M10 22v-3M14 22v-3M18 22v-3") + hide(line("M8.5 10.5 11 13l4.5-5")) + show(line("M12 5.5v6M12 15v.01"))),
  "lane-assist": matter("車線の維持", "待機", "支援中", line("M5 22 8 2M19 22 16 2") + move({ y: -4 }, placedGlyph("car", 12, 16, 1.05))),
  "parking-assist": matter("駐車の支援", "待機", "支援中", about("car", "steering", 1.4, 0.9)),
  "cruise-control": matter("定速の走行", "待機", "作動中", line("M4.5 19a10 10 0 1 1 15 0") + move({ r: 80, o: "12 13" }, line("M12 13 7 8")) + filledCircle(12, 13, 2)),};
