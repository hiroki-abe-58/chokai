// 果物と野菜、花と木、電気と環境の設備。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledRect, inverted, line, move, ring } from "../parts.mjs";
import { DROP, HOUSE_SHAPE } from "../shapes.mjs";

const food = (label, body, off = "未購入", on = "購入済み") => [label, off, on, body];
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0-${rx * 2} 0Z`;

export const orchard = {
  orange: food("みかん", inverted(disc(12, 13.5, 8), "M12 13.5h.01M8 12h.01M10 17h.01M15 17h.01M16 12h.01", "12 13") + line("M12 6V3M12 4c2-2 5-2 6-1")),
  "orange-slice": food("柑橘の輪切り", inverted(disc(12, 12, 9.5), "M12 6v12M6.8 9l10.4 6M17.2 9 6.8 15", "12 12")),
  plum: food("プラム", inverted("M12 7c6-3 9 1 9 6 0 5-4 8-9 8s-9-3-9-8c0-5 3-9 9-6Z", "M12 9A11 11 0 0 0 12 18", "12 14") + line("M12 7c0-3 1-4 3-5")),
  olive: food("オリーブ", filled(oval(8, 15, 5, 6), "8 15") + filled(oval(18, 12, 3.5, 5), "18 12") + line("M8 9c0-4 3-6 10-6v4M12 4 9 2")),
  raspberry: food("ラズベリー", filled(disc(7, 11, 2.5) + disc(12, 10, 2.5) + disc(17, 11, 2.5) + disc(9.5, 15.5, 2.5) + disc(14.5, 15.5, 2.5) + disc(12, 20, 2.5), "12 14") + line("M12 7V4M7 6l5-1 5 1")),
  "dragon-fruit": food("ドラゴンフルーツ", inverted("M12 4c5 0 8 4 8 9s-3 8-8 8-8-3-8-8 3-9 8-9Z", "M9 11h.01M13 10h.01M15 14h.01M11 15h.01M9 18h.01M14 18h.01", "12 13") + line("M12 4V1M8 5 5 2M16 5l3-3M4 11l-3-2M20 11l3-2")),
  spinach: food("ほうれん草", filled("M12 14C8 13 7 9 8 6c1-2 2-3 4-4 2 1 3 2 4 4 1 3 0 7-4 8Z", "12 8") + filled("M9 17c-5 0-7-3-7-8 4 0 6 2 7 8ZM15 17c5 0 7-3 7-8-4 0-6 2-7 8Z", "12 14") + line("M12 14v8M9 17l3 5M15 17l-3 5")),
  turnip: food("かぶ", filled("M12 21c-1-2-9-2-9-7 0-3 4-4 9-4s9 1 9 4c0 5-8 5-9 7Z", "12 14") + line("M12 10V3M10 10 6 4M14 10l4-6")),
  cauliflower: food("カリフラワー", filled("M7 14a3.5 3.5 0 0 1-1-6 4 4 0 0 1 6-4 4 4 0 0 1 6 4 3.5 3.5 0 0 1-1 6Z", "12 9") + line("M3 11c0 6 4 10 9 10s9-4 9-10M9 14c0 3 1 5 3 7M15 14c0 3-1 5-3 7")),
  shiitake: food("しいたけ", inverted("M3 13c0-6 4-9 9-9s9 3 9 9Z", "M9 9l2 2M11 9 9 11M15 9h.01", "12 9") + line("M9 13v5a3 3 0 0 0 6 0v-5")),
  enoki: food("えのき", filled(disc(5, 6, 2) + disc(10, 4, 2) + disc(15, 5, 2) + disc(20, 7, 2), "12 5") + line("M5 8l3 12M10 6v14M15 7l-1 13M20 9l-4 11M7 21h10")),
  "bean-sprouts": food("もやし", filled(oval(6, 5, 3.5, 2.5) + oval(17, 8, 3.5, 2.5), "12 6") + line("M8 7c4 3 4 9 0 14M15 10c-3 3-2 8 2 11")),
  beet: food("ビーツ", filled("M12 22c0-2-7-2-7-7 0-3 3-5 7-5s7 2 7 5c0 5-7 5-7 7Z", "12 15") + line("M12 10V7") + filled("M12 7C8 7 6 4 7 2c3 0 5 2 5 5 0-3 2-5 5-5 1 2-1 5-5 5Z", "12 5")),
  "bitter-melon": food("ゴーヤ", inverted("M12 4c4 0 6 4 6 8 0 5-2 10-6 10s-6-5-6-10c0-4 2-8 6-8Z", "M12 8v2M9 12v2M15 12v2M12 15v2", "12 13") + line("M12 4c0-1 1-2 3-2")),
};

const flower = (label, body, off = "つぼみ", on = "開花") => [label, off, on, body];
const petals = (n, r, size, cx = 12, cy = 12) =>
  Array.from({ length: n }, (_, i) => {
    const angle = (i * 2 * Math.PI) / n;
    return disc(Number((cx + Math.sin(angle) * r).toFixed(1)), Number((cy - Math.cos(angle) * r).toFixed(1)), size);
  }).join("");

export const blossoms = {
  "plum-blossom": flower("梅の花", filled(petals(5, 6, 3.5), "12 12") + dot(12, 12, 1.5)),
  daisy: flower("ひなぎく", filled(petals(8, 6, 2), "12 8") + ring(12, 12, 2)),
  lavender: flower("ラベンダー", filled(disc(12, 3.5, 1.5) + disc(9, 7, 2) + disc(15, 7, 2) + disc(9, 12, 2) + disc(15, 12, 2), "12 8") + line("M12 5v17M12 19c-3 0-5-1-6-3M12 19c3 0 5-1 6-3")),
  carnation: flower("カーネーション", filled("M7 10 4 6l3-1 1-3 4 2 4-2 1 3 3 1-3 4-3 2h-4Z", "12 7") + line("M12 12v10M12 19c-3 0-5-1-6-4M12 19c3 0 5-1 6-4")),
  "willow-tree": flower("柳", line("M12 5v17M12 5C8 3 4 6 4 16M12 5c-3 2-4 6-4 12M12 5c4-2 8 1 8 11M12 5c3 2 4 6 4 12") + draw("M8 22h8"), "葉の前", "葉の盛り"),
  "bare-tree": flower("冬の木", line("M12 22V6M12 15 6 10M6 10V6M6 10H3M12 12l6-5M18 7V3M18 7h3M12 6 9 3M12 6l3-3") + draw("M5 22h14"), "落葉前", "落葉後"),
  "tree-rings": flower("年輪", inverted(disc(12, 12, 9.5), "M12 7A5 5 0 1 1 7 12M12 12h.01", "12 12"), "未調査", "調査済み"),
  "tree-roots": flower("木の根", filled("M4 10c-2-4 2-8 6-7 4-2 11 1 10 6 0 2-2 3-4 3H7c-1 0-2-1-3-2Z", "12 7") + line("M12 12v5M2 17h20") + draw("M12 17v5") + draw("M12 17c-1 3-3 4-6 4") + draw("M12 17c1 3 3 4 6 4"), "根づく前", "根づいた"),
  terrarium: flower("テラリウム", line("M9 2h6M8 5h8M8 5C4 7 3 10 3 14a7 7 0 0 0 4 7h10a7 7 0 0 0 4-7c0-4-1-7-5-9") + filled("M4 16h16c0 3-2 5-3 5H7c-1 0-3-2-3-5Z", "12 18") + line("M12 16v-4M12 12c-3 0-3-2-3-3 2 0 3 1 3 3ZM12 12c3 0 3-2 3-3-2 0-3 1-3 3Z"), "空", "育てている"),
  "raised-bed": flower("花壇", filledRect(2, 14, 20, 7, 1) + line("M6 14v-4M12 14V8M18 14v-4M6 10c-2 0-3-1-3-3 2 0 3 1 3 3ZM12 8c-2 0-3-2-3-4 2 0 3 2 3 4ZM12 8c2 0 3-2 3-4-2 0-3 2-3 4ZM18 10c2 0 3-1 3-3-2 0-3 1-3 3Z"), "植える前", "植えた"),
  "cotton-boll": flower("綿花", filled(disc(8, 8, 4) + disc(16, 8, 4) + disc(12, 13, 4), "12 10") + line("M12 17v5M12 20c-4 0-7-2-8-5M12 20c4 0 7-2 8-5"), "開く前", "開いた"),
};

const plant = (label, body, off = "停止中", on = "稼働中") => [label, off, on, body];

export const utilities = {
  "offshore-wind": plant("洋上風力発電", line("M12 9v9M2 21c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2") + move({ r: 60, o: "12 8" }, line("M12 8V2M12 8l5 3M12 8l-5 3"))),
  "heat-pump-unit": plant("ヒートポンプ", inverted(box(2, 5, 20, 13, 2), "M10 8A3.5 3.5 0 0 1 10 15A3.5 3.5 0 0 1 10 8M17 9h2M17 12h2", "12 12") + line("M6 18v3M18 18v3")),
  smokestack: plant("工場の煙突", filled("M4 21 5 10h4l1 11ZM14 21l1-8h3l1 8Z", "11 16") + line("M2 21h20") + draw("M7 7c0-3 3-2 3-4") + draw("M16 10c0-3 3-2 3-4"), "排出なし", "排出中"),
  "oil-rig": plant("海上の油田", line("M12 2 8 10M12 2l4 8M10 6h4M5 13v5M19 13v5M2 21c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2") + filledRect(3, 10, 18, 4, 1)),
  "gas-holder": plant("ガスタンク", inverted(disc(12, 10, 8), "M4 10h16", "12 10") + line("M6 16l-2 6M18 16l2 6M12 18v4M2 22h20"), "残りわずか", "充填済み"),
  "cooling-tower": plant("冷却塔", filled("M5 21c3-5 3-8 1-13h12c-2 5-2 8 1 13Z", "12 15") + line("M3 21h18") + draw("M9 5V3") + draw("M12 5V2") + draw("M15 5V3")),
  "smart-grid": plant("次世代の送電網", inverted(HOUSE_SHAPE, "M13 10l-3 4h4l-3 4", "12 13") + draw("M2 6h.01") + draw("M5 3h.01") + draw("M19 3h.01") + draw("M22 6h.01"), "未接続", "接続済み"),
  "water-bolt": plant("水力でつくる電気", filled(DROP, "12 13") + line("M20 3l-2 3h3l-2 3")),
};
