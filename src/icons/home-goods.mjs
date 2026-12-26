// 家具、日用品、庭まわりの追加分。書式は controls.mjs と同じ
import { circle, disc, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";

const item = (label, body, off = "未使用", on = "使用中") => [label, off, on, body];
const plant = (label, body, off = "つぼみ", on = "開花") => [label, off, on, body];

export const homeGoods = {
  // 家具
  "standing-mirror": item("姿見", rect(6, 2, 12, 17, 6) + line("M8 18l-3 4M16 18l3 4") + draw("M10 9l3-3") + draw("M10 13l5-5")),
  wardrobe: item("洋服だんす", rect(3, 2, 18, 18, 1.5) + line("M6 20v2M18 20v2") + hide(line("M12 2v18M9 10v2M15 10v2")) + show(line("M6 6h12M9 6v7M12 6v9M15 6v7")),"閉じる", "開ける"),
  desk: item("学習机", line("M2 8h20M4 8v13M20 8v13") + filledRect(12, 8, 8, 6, 0.5) + line("M16 11h.01")),
  "bunk-bed": item("二段ベッド", line("M3 2v20M21 2v20") + filledRect(3, 6, 18, 4, 0.5) + filledRect(3, 15, 18, 4, 0.5), "空き", "就寝中"),
  "coffee-table": item("ローテーブル", filledRect(2, 8, 20, 4, 1.5) + line("M5 12l-1 7M19 12l1 7M7 16h10")),
  stool: item("丸いす", filledRect(4, 4, 16, 4, 2) + line("M7 8 5 21M17 8l2 13M6 15h12")),
  "rocking-chair": item("ゆりいす", move({ r: -10, o: "12 20" }, line("M7 3l2 10h8M8 8h8v5M9 13l-2 6M17 13l1 6M3 17c5 5 13 5 18 0")), "静止", "ゆれる"),
  "umbrella-stand": item("かさ立て", filled("M5 12h14l-1 10H6Z", "12 17") + line("M9 12V5a2 2 0 0 0-4 0M15 12V5a2 2 0 0 1 4 0"), "空", "あり"),

  // 日用品
  vase: item("花びん", filled("M9 2h6l-1 5c4 2 5 5 5 8 0 4-3 7-7 7s-7-3-7-7c0-3 1-6 5-8Z", "12 15"), "空", "生けた"),
  "trash-bag": item("ごみ袋", filled("M9 7h6c4 3 6 6 6 10 0 3-2 5-5 5H8c-3 0-5-2-5-5 0-4 2-7 6-10Z", "12 15") + line("M9 7 6 3l4 1 2-2 2 2 4-1-3 4"), "空", "満杯"),
  "plastic-bottle": item("ペットボトル", rect(9, 2, 6, 3, 0.5) + inverted("M9 7h6l2 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9Z", "M7 13h10M7 17h10", "12 14"), "ごみ", "資源"),
  "aluminum-can": item("空き缶", inverted("M7 3h10l2 3v12l-2 3H7l-2-3V6Z", "M5 7h14M5 17h14", "12 12"), "ごみ", "資源"),
  "spray-bottle": item("霧吹き", filled("M8 11h7l2 4v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5Z", "11 17") + line("M9 11V8M14 11V8M7 4h9v4H7ZM16 4l2 2") + draw("M4 4 2 3") + draw("M4 6H2") + draw("M4 8 2 9")),
  dustpan: item("ちりとり", filled("M5 11h14l2 10H3Z", "12 16") + line("M12 11V2M10 2h4"), "片付け済み", "掃除中"),
  matches: item("マッチ", line("M12 11v11") + filled("M12 3c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5Z", "12 8") + draw("M5 7 3 6") + draw("M19 7l2-1"), "消えている", "点火"),
  lighter: item("ライター", filledRect(6, 11, 11, 11, 1.5) + line("M7 11V8h6v3M17 11V8") + draw("M10 5c-2-1 1-2 0-4"), "消えている", "点火"),
  "clothes-pin": item("洗濯ばさみ", filled("M8 2l3 9-2 11H6L5 11Z", "8 14") + filled("M16 2l-3 9 2 11h3l1-11Z", "16 14") + line("M9 11h6"), "外す", "とめる"),
  "drying-rack": item("物干し", line("M2 4h20M4 4v18M20 4v18") + filled("M8 8h8v10H8Z", "12 13") + line("M10 4v4M14 4v4"), "干す前", "干した"),
  "sewing-machine": item("ミシン", filled("M3 5h15a3 3 0 0 1 3 3v9h-5v-6H7v2H3Z", "12 8") + line("M2 21h20V17h-6M5 13v4") + draw("M9 17h3")),
  yarn: item("毛糸", inverted(disc(10, 11, 8), "M4 9a14 14 0 0 1 9 9M8 5a14 14 0 0 1 9 8M4 15l9-10") + line("M10 19h8a2 2 0 0 0 2-2")),
};

export const gardening = {
  tulip: plant("チューリップ", filled("M6 3l3 3 3-4 3 4 3-3v6a6 6 0 0 1-12 0Z", "12 9") + line("M12 15v7M12 21c-4 0-6-2-6-5M12 21c4 0 6-2 6-5")),
  lily: plant("ゆり", filled("M12 13C6 12 4 7 4 3c3 1 5 2 6 4 0-2 1-4 2-5 1 1 2 3 2 5 1-2 3-3 6-4 0 4-2 9-8 10Z", "12 9") + line("M12 13v9M12 20c3 0 5-1 6-4")),
  hydrangea: plant("あじさい", [[8, 6], [15, 6], [5, 12], [12, 12], [19, 12]].map(([x, y]) => filledCircle(x, y, 2.5)).join("") + line("M12 16v6M12 21c-4 0-6-1-7-3M12 21c4 0 6-1 7-3")),
  "palm-tree": plant("やしの木", line("M12 9c1 3 1 6 0 9") + filled("M3 22c3-5 15-5 18 0Z", "12 21") + filled("M12 9C9 3 4 4 2 8c4-1 7-1 10 1Z", "7 6") + filled("M12 9c3-6 8-5 10-1-4-1-7-1-10 1Z", "17 6") + line("M12 9c-3 1-5 3-5 6M12 9c3 1 5 3 5 6"), "夕方", "日中"),
  aloe: plant("多肉植物", filled("M7 16h10l-1 6H8Z", "12 19") + line("M12 16V4M12 16C8 15 5 12 5 7M12 16c4-1 7-4 7-9M12 16c-2-3-3-5-3-8M12 16c2-3 3-5 3-8"), "水やり前", "水やり済み"),
  "rice-plant": plant("稲", line("M8 22C8 12 10 5 17 3") + [[17, 6], [14, 9], [12, 13]].map(([x, y]) => filled(`M${x} ${y}c3-1 5 0 5 3-3 1-5 0-5-3Z`, `${x + 2} ${y + 1}`)).join("") + line("M8 22c0-5-1-8-4-11"), "青田", "実り"),
  "seed-packet": plant("種", rect(4, 2, 16, 20, 2) + line("M4 7h16") + filled("M12 10c3 2 4 4 4 5a4 4 0 0 1-8 0c0-1 1-3 4-5Z", "12 15"), "まく前", "まいた"),
  "flower-pot": plant("植木鉢", line("M4 11h16M12 11V3M12 6c-3 0-5-1-5-4M12 8c3 0 5-1 5-4") + filled("M6 11h12l-2 11H8Z", "12 16"), "植える前", "植えた"),
  greenhouse: plant("温室", inverted("M2 22V10l10-8 10 8v12Z", "M2 12h20M8 6v16M16 6v16", "12 14"), "空", "栽培中"),
  scarecrow: plant("かかし", circle(12, 7, 3) + filled("M7 4h10l-5-3Z", "12 3") + line("M2 13h20M12 10v12") + filled("M7 13h10l-1 5H8Z", "12 15"), "片付け済み", "見張り中"),};
