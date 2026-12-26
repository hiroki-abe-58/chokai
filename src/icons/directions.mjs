// 向きのそろった矢印の一式と、段階で変わる表示。書式は controls.mjs と同じ
import { box, disc, fill, filled, inverted, knockout, line, ring, solid, turn } from "../parts.mjs";
import { YEN } from "../shapes.mjs";

export const TURNS = [["up", "上", 0], ["right", "右", 90], ["down", "下", 180], ["left", "左", 270]];
const DIAGONALS = [["up-right", "右上", 45], ["down-right", "右下", 135], ["down-left", "左下", 225], ["up-left", "左上", 315]];
const EVERY_WAY = [...TURNS, ...DIAGONALS];

// 向きごとに1つずつ作る。上向きに描いた絵を回して使う
export const around = (ways, prefix, label, body) =>
  Object.fromEntries(ways.map(([way, ja, deg]) => [`${prefix}-${way}`, [label(ja), "未選択", "選択中", turn(deg, "12 12", body)]]));
const cornering = (ways, body) => around(ways, "corner", (ja) => ja, body);
// 枠は回さず、中の矢印だけ向きを変える
const SHAFTS = [
  "M12 17V7M8 11l4-4 4 4", "M7 12h10M13 8l4 4-4 4", "M12 7v10M8 13l4 4 4-4", "M17 12H7M11 8l-4 4 4 4",
  "M8 16l8-8M10 8h6v6", "M8 8l8 8M16 10v6h-6", "M16 8l-8 8M8 10v6h6", "M16 16 8 8M14 8H8v6",
];
const framed = (prefix, frame, shape) =>
  Object.fromEntries(EVERY_WAY.map(([way, ja], i) => [`${prefix}-${way}`, [`${frame}に${ja}矢印`, "未選択", "選択中", inverted(shape, SHAFTS[i], "12 12")]]));

export const arrowSets = {
  ...around(EVERY_WAY, "block-arrow", (ja) => `太い${ja}矢印`, filled("M12 2l8 9h-4v10H8V11H4Z", "12 12")),
  ...framed("round-arrow", "丸", disc(12, 12, 9.5)),
  ...framed("boxed-arrow", "四角", box(3, 3, 18, 18, 3)),
  ...around(TURNS, "triangle", (ja) => `${ja}向きの三角`, filled("M12 4l9 15H3Z", "12 14")),
  ...around(TURNS, "double-chevron", (ja) => `二重の${ja}山形`, inverted(box(2, 2, 20, 20, 4), "M7 12l5-5 5 5M7 17l5-5 5 5", "12 12")),
  ...around(TURNS, "round-chevron", (ja) => `丸に${ja}山形`, inverted(disc(12, 12, 9.5), "M8 14l4-4 4 4", "12 12")),
  ...cornering([["up-right", "上がって右へ", 0], ["right-down", "右へ出て下へ", 90], ["down-left", "下がって左へ", 180], ["left-up", "左へ出て上へ", 270]],
    line("M5 21v-8a4 4 0 0 1 4-4h5") + filled("M14 3l7 6-7 6Z", "16 9")),
  ...cornering([["up-left", "上がって左へ", 0], ["right-up", "右へ出て上へ", 90], ["down-right", "下がって右へ", 180], ["left-down", "左へ出て下へ", 270]],
    line("M19 21v-8a4 4 0 0 0-4-4h-5") + filled("M10 3 3 9l7 6Z", "8 9")),
  ...around(TURNS, "push-edge", (ja) => `${ja}の端へ`, line("M4 3h16M12 21v-6") + filled("M12 7l6 8H6Z", "12 12")),
};

export const arrowForms = {
  "arrows-vertical": ["上下の矢印", "未選択", "選択中", line("M12 8v8") + filled("M12 2l5 6H7Z", "12 6") + filled("M12 22l5-6H7Z", "12 18")],
  "arrows-horizontal": ["左右の矢印", "未選択", "選択中", line("M8 12h8") + filled("M2 12l6-5v10Z", "6 12") + filled("M22 12l-6-5v10Z", "18 12")],
  "arrow-split": ["二手に分かれる", "1本", "分岐", line("M12 22v-7M12 15 6 9M12 15l6-6") + filled("M2 4h7l-7 7Z", "4 6") + filled("M22 4h-7l7 7Z", "20 6")],
  "arrow-merge": ["1つに合流", "別々", "合流", line("M5 22v-4l7-6 7 6v4M12 12V9") + filled("M12 2l5 7H7Z", "12 6")],
  "arrow-loop": ["一回転する矢印", "未選択", "選択中", line("M2 19h10a6 6 0 1 0-6-6c0 4 3 6 8 6h2") + solid("M16 14l7 5-7 5Z") + fill(disc(12, 13, 3), "12 13")],
  "arrow-wave": ["波打つ矢印", "未選択", "選択中", line("M2 14c2-6 4-6 6 0s4 6 6 0c1-2 1-2 2-2") + filled("M16 7l6 5-6 5Z", "18 12")],
  "arrow-zigzag": ["折れ曲がる矢印", "未選択", "選択中", line("M2 20l5-9 4 6 5-8") + filled("M12 6l9-3-2 9Z", "18 7")],
};

export const levels = {
  ...Object.fromEntries([[1, "残りわずか"], [2, "残り半分以下"], [3, "残り多め"], [4, "満充電"]].map(([n, ja]) => [
    `battery-level-${n}`,
    [`電池の${ja}`, "使用中", "充電中", line("M22 10v4") + knockout(box(1, 6, 18, 12, 2), Array.from({ length: n }, (_, i) => `M${3.5 + i * 3.5} 8.5h2.5v7h-2.5Z`).join(""), "10 12")],
  ])),
  ...Object.fromEntries([[1, [[12, 12]]], [2, [[8, 8], [16, 16]]], [3, [[7, 7], [12, 12], [17, 17]]], [4, [[8, 8], [16, 8], [8, 16], [16, 16]]],
    [5, [[7, 7], [17, 7], [12, 12], [7, 17], [17, 17]]], [6, [[8, 7], [16, 7], [8, 12], [16, 12], [8, 17], [16, 17]]]].map(([n, spots]) => [
    `dice-${n}`,
    [`さいころの${n}の目`, "振る前", "出た目", knockout(box(2, 2, 20, 20, 4), spots.map(([x, y]) => disc(x, y, 1.6)).join(""), "12 12")],
  ])),
  ...Object.fromEntries([[25, "M12 12V2.5A9.5 9.5 0 0 1 21.5 12Z"], [50, "M12 2.5a9.5 9.5 0 0 1 0 19Z"], [75, "M12 12V2.5A9.5 9.5 0 1 1 2.5 12Z"]].map(([n, d]) => [
    `progress-${n}`, [`進み具合${n}%`, "未着手", "進行中", ring(12, 12, 9.5) + filled(d, "12 12")],
  ])),
  ...Object.fromEntries([3, 6, 9, 12].map((hour) => [
    `clock-${hour}`,
    [`${hour}時`, "予定", "その時刻", inverted(disc(12, 12, 9.5), `M12 6V12${{ 3: "H16", 6: "V16", 9: "H8", 12: "" }[hour]}`, "12 12")],
  ])),
};

export const CURRENCY_SIGNS = [
  ["yen", "円", `M12 12${YEN}`],
  ["dollar", "ドル", "M15 9H11A1.5 1.5 0 0 0 11 12H13A1.5 1.5 0 0 1 13 15H9M12 6v3M12 15v3"],
  ["euro", "ユーロ", "M16 8l-2-1h-3l-3 3v4l3 3h3l2-1M6 12h7"],
  ["pound", "ポンド", "M15 8.5A2.5 2.5 0 0 0 10 9V17M8 17h8M8 13h5"],
  ["ruble", "ルーブル", "M10 18V7h3A3 3 0 0 1 13 13H8M8 16h5"],
  ["franc", "フラン", "M10 18V7h6M10 12h5M8 15h5"],
  ["lira", "リラ", "M11 6V17A5 5 0 0 0 16 12M8 11L14 8M8 14.5L14 11.5"],
];
export const moneySigns = Object.fromEntries(CURRENCY_SIGNS.map(([name, ja, d]) => [`coin-${name}`, [`${ja}硬貨`, "未選択", "選択中", inverted(disc(12, 12, 9.5), d, "12 12")]]));
