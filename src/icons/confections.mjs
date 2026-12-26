// 菓子、飲み物、調理と食卓の道具の追加分。書式は controls.mjs と同じ
import { box, circle, disc, dot, draw, filled, filledCircle, inverted, line, move, rect, ring, turn } from "../parts.mjs";

const treat = (label, body, off = "売り切れ", on = "販売中") => [label, off, on, body];
const drink = (label, body, off = "空", on = "提供中") => [label, off, on, body];
const kitchen = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];
const steam = (x, y) => draw(`M${x} ${y}c1.5-1-1.5-2 0-3`);

export const moreSweets = {
  eclair: treat("エクレア", rect(2, 11, 20, 8, 4) + filled("M4 12a4 5 0 0 1 4-6h8a4 5 0 0 1 4 6c-2 2-3-1-5 0s-3 1-5 0-4 2-6 0Z", "12 9")),
  "soft-serve": treat("ソフトクリーム", filled("M6 14c-3-1-2-5 1-5-2-3 1-5 3-5 2 0 3-1 3-3 3 1 4 3 3 5 3 0 3 3 2 4 2 1 2 4-1 4Z", "12 8") + line("M7 14l5 9 5-9M9 18h6")),
  lollipop: treat("棒付きキャンディー", inverted(disc(12, 8, 7), "M12 8a2 2 0 0 1 2 2 4 4 0 0 1-6-1", "12 8") + line("M12 15v8")),
  montblanc: treat("モンブラン", filled("M4 15c0-3 3-3 3-6s2-4 5-4 5 1 5 4 3 3 3 6Z", "12 10") + line("M3 15h18l-2 6H5ZM12 5V2")),
  castella: treat("カステラ", filled("M2 9l5-4h15l-5 4Z", "12 7") + line("M2 9h15v10H2ZM17 9l5-4v10l-5 4M2 15h15")),
  senbei: treat("せんべい", inverted(disc(12, 12, 9.5), "M8 8l1 1M15 7v1M16 14l1 1M8 15h1M12 12h.01", "12 12")),
  monaka: treat("最中", inverted("M12 3l5 1 4 4v6l-3 4-6 3-6-3-3-4V8l4-4Z", "M12 7v9M8 9v5M16 9v5", "12 12")),
  madeleine: treat("マドレーヌ", inverted("M12 3a9 8 0 0 1 9 9c0 3-3 4-5 6l-1 3H9l-1-3c-2-2-5-3-5-6a9 8 0 0 1 9-9Z", "M12 8v8M8 9l2 7M16 9l-2 7", "12 12")),
  baumkuchen: treat("バウムクーヘン", inverted(disc(12, 12, 10), disc(12, 12, 5.5), "12 12") + circle(12, 12, 1)),
  gingerbread: treat("ジンジャーブレッド", inverted("M12 2a4 4 0 0 1 3 6h5v4h-4l1 3 2 6h-5l-2-4-2 4H5l2-6 1-3H4V8h5a4 4 0 0 1 3-6Z", "M11 5v.01M13 5v.01M12 11v.01M12 14v.01", "12 12")),
  scone: treat("スコーン", filled("M5 11a3 4 0 0 1 2-5c4-2 8-2 11 0a3 4 0 0 1 1 5Z", "12 8") + line("M5 11v2M19 11v2M4 20a3 4 0 0 1 1-7h14a3 4 0 0 1 1 7Z")),
};

export const moreDrinks = {
  lemonade: drink("レモネード", line("M5 8h14l-2 14H7ZM10 8 8 2") + filled("M6 13h12l-1 9H7Z", "12 18") + ring(17, 5, 3)),
  soda: drink("炭酸飲料", line("M6 6h12l-2 16H8ZM12 6l2-4h3") + draw("M10 18v.01") + draw("M14 16v.01") + draw("M10 13v.01") + draw("M14 11v.01"), "気が抜けた", "はじける"),
  milkshake: drink("ミルクシェイク", filled("M6 9a3 3 0 0 1 2-5 4 3 0 0 1 8 0 3 3 0 0 1 2 5Z", "12 6") + line("M5 9h14l-2 10H7ZM12 19v3M8 22h8")),
  "party-pitcher": drink("ピッチャーの飲み物", line("M5 3h11v3l1 14H4L5 6ZM16 7h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2") + filled("M4.6 11h11.8l.6 9H4Z", "10 16")),
  carafe: drink("カラフェ", line("M9 2h6v5c0 3 4 5 4 10a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5c0-5 4-7 4-10Z") + filled("M6 14h12c1 5-1 8-4 8h-4c-3 0-5-3-4-8Z", "12 18")),
  "tea-leaf": drink("茶葉", filled("M12 14C7 13 5 8 6 2c5 2 8 6 6 12Z", "8 8") + filled("M12 14c0-5 3-8 9-9 0 6-3 9-9 9Z", "17 10") + line("M12 14v8"), "収穫前", "摘みごろ"),
};

export const tableTools = {
  "ice-tray": kitchen("製氷皿", inverted(box(2, 6, 20, 12, 2), "M7 10h.01M12 10h.01M17 10h.01M7 14h.01M12 14h.01M17 14h.01", "12 12"), "空", "凍った"),
  "cooling-rack": kitchen("ケーキクーラー", line("M2 14h20M5 14v5M19 14v5M8 14v2M12 14v2M16 14v2") + filled("M6 11a3 3 0 0 1 3-4h6a3 3 0 0 1 3 4Z", "12 9") + steam(12, 5), "空き", "冷ましている"),
  casserole: kitchen("ふた付きの鍋", filled("M4 10a8 5 0 0 1 16 0Z", "12 8") + line("M12 5V3M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM1 13h3M20 13h3")),
  "paella-pan": kitchen("平たい両手鍋", ring(12, 12, 8) + line("M4 9H2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2M20 9h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2") + filledCircle(12, 12, 4)),
  "gravy-boat": kitchen("ソース入れ", filled("M2 7l5 2h9v4a5 5 0 0 1-10 1Z", "10 12") + line("M16 8a3 3 0 1 1 0 6M7 21h9M11 18v3")),
  "sugar-bowl": kitchen("砂糖入れ", filled("M4 11h16v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z", "12 15") + line("M6 11a6 5 0 0 1 12 0M12 6V4M4 12H1v3h3M20 12h3v3h-3")),
  "egg-timer": kitchen("キッチンタイマー", ring(12, 13, 8.5) + line("M9 2h6M12 2v2") + move({ r: 120, o: "12 13" }, line("M12 13V8")) + dot(12, 13, 1.2), "停止中", "計測中"),
  "rice-paddle": kitchen("しゃもじ", turn(45, "12 12", filled("M12 1c4 0 5 3 5 6s-2 5-3 6h-4c-1-1-3-3-3-6s1-6 5-6Z", "12 7"), line("M12 13v10"))),
  "garlic-press": kitchen("にんにく絞り", filled("M2 8h7v7H2Z", "6 12") + line("M9 9 22 6M9 14l13 3") + draw("M4 18v.01") + draw("M7 18v.01") + draw("M5 21v.01")),
  "kitchen-shears": kitchen("キッチンばさみ", move({ r: 12, o: "12 11" }, line("M9 16 14 3"), ring(7, 18, 3)) + move({ r: -12, o: "12 11" }, line("M15 16 10 3"), ring(17, 18, 3)) + dot(12, 9, 0.8), "閉じている", "切っている"),
  placemat: kitchen("ランチョンマット", rect(1, 4, 22, 16, 1) + filledCircle(12, 12, 4) + line("M5 8v8M19 8v8"), "準備前", "用意済み"),
  "table-napkin": kitchen("たたんだ布ナプキン", filled("M12 3l9 13H3Z", "12 11") + line("M3 16l4 5h10l4-5M12 3v18"), "未使用", "用意済み"),
  "cake-pan": kitchen("ケーキの型", line("M3 9a9 4 0 0 1 18 0v7a9 4 0 0 1-18 0Z") + filled("M3 9a9 4 0 0 1 18 0 9 4 0 0 1-18 0Z", "12 9"), "空", "生地入り"),};
