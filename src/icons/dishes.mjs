// 料理と食材の追加分。書式は controls.mjs と同じ
import {
  box, circle, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, rect, turn,
} from "../parts.mjs";

const dish = (label, body, off = "注文前", on = "注文済み") => [label, off, on, body];
const food = (label, body, off = "なし", on = "あり") => [label, off, on, body];
// 湯気。2本立てる
const steam = (y) => draw(`M9 ${y}c-2-2 2-2 0-4`) + draw(`M15 ${y}c-2-2 2-2 0-4`);
// どんぶり。口の高さは y=11
const BOWL = "M2 11h20c0 5-3 9-7 9H9c-4 0-7-4-7-9Z";

export const dishes = {
  // 和食
  "hot-pot": dish("鍋料理", filled("M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z", "12 15") + line("M2 11h20") + steam(7), "煮る前", "煮えた"),
  udon: dish("うどん", filled(BOWL, "12 15") + line("M6 11V8M10 11V8M14 11V8M4 8h12M16 8l5-5")),
  tonkatsu: dish("とんかつ", inverted("M3 13c0-5 4-8 9-8s9 3 9 8-18 5-18 0Z", "M8 7v9M12 6v10M16 7v9", "12 11") + line("M2 21h20")),
  okonomiyaki: dish("お好み焼き", inverted(disc(12, 12, 9.5), "M5 9l3-2 3 3 3-3 3 3 2-1M5 15l3-2 3 3 3-3 3 3 2-1"), "焼く前", "焼けた"),
  unagi: dish("うなぎ", rect(2, 4, 20, 16, 2) + inverted(box(5, 8, 14, 8, 1), "M9 10v4M12 10v4M15 10v4")),
  omurice: dish("オムライス", filled("M4 15c0-5 3-9 8-9s8 4 8 9Z", "12 11") + line("M2 19h20") + draw("M12 6c-2-1-2-3 0-4")),
  donburi: dish("どんぶり", filled(BOWL, "12 15") + line("M4 11c0-4 3-7 8-7s8 3 8 7")),
  tamagoyaki: dish("卵焼き", filled("M3 9h12a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z", "10 15") + line("M3 9l4-5h11a3 3 0 0 1 3 3v5l-3 4")),

  // 世界の料理
  kebab: dish("ケバブ", filled("M6 6h12l-3 12H9Z", "12 11") + line("M12 6V2M12 18v4M7 22h10M9 10h6M10 14h4")),
  "chicken-leg": dish("フライドチキン", filled("M9 15C5 11 7 4 13 3c5-1 9 3 8 8-1 6-8 8-12 4Z", "14 9") + line("M9 15l-3 3a2 2 0 1 0-1 3 2 2 0 1 0 3-1l3-3")),
  sausage: food("ソーセージ", turn(-40, "12 12", filledRect(4, 8, 16, 8, 4) + line("M4 12H1M20 12h3")), "焼く前", "焼けた"),

  // 調味料と常備品
  butter: food("バター", filled("M4 11h13l3-4v6l-3 4H4Z", "11 14") + line("M4 11l3-4h13M2 20h20")),
  honey: food("はちみつ", inverted("M6 8h12c2 2 3 4 3 7s-2 6-4 6H7c-2 0-4-3-4-6s1-5 3-7Z", "M9 14h6", "12 15") + line("M6 4h12")),
  jam: food("ジャム", rect(5, 2, 14, 4, 1) + knockout("M6 9h12a2 2 0 0 1 2 2v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a2 2 0 0 1 2-2Z", disc(12, 15.5, 2.5))),
  ketchup: food("ケチャップ", line("M10 7l1-5h2l1 5") + filled("M8 7h8l2 5v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8Z", "12 15")),
  "olive-oil": food("オリーブオイル", line("M10 2h4M10 2v5M14 2v5") + knockout("M10 7h4l3 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9Z", "M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 1-3 3-5Z", "12 15")),
  flour: food("小麦粉", line("M7 3h10M7 3l1 3M17 3l-1 3") + inverted("M7 6h10c3 4 4 8 2 15H5C3 14 4 10 7 6Z", "M12 11v7M9 12l3 2 3-2M9 16l3 2 3-2", "12 14")),
};

export const harvest = {
  // 野菜
  garlic: food("にんにく", filled("M12 6c1 3 8 4 8 10 0 3-3 5-8 5s-8-2-8-5c0-6 7-7 8-10Z", "12 15") + line("M12 6V2M12 21c-3-4-3-7 0-12M12 21c3-4 3-7 0-12")),
  "sweet-potato": food("さつまいも", inverted("M2 19C2 10 10 3 22 4c0 11-9 18-20 15Z", "M9 12l2 1M14 9l1 1M12 16l2 0", "12 12")),
  asparagus: food("アスパラガス", inverted("M8 8c0-3 2-5 4-6 2 1 4 3 4 6v14H8Z", "M8 12l4-3 4 3M8 18l4-3 4 3", "12 10")),
  "green-peas": food("えんどう豆", knockout("M2 7c3 11 13 15 20 11C20 7 10 3 2 7Z", disc(7.5, 9.5, 1.6) + disc(12, 12, 1.8) + disc(16.5, 14.5, 1.6))),
  "napa-cabbage": food("白菜", filled("M7 13h10l-1 7c-2 2-6 2-8 0Z", "12 17") + line("M7 13C3 10 4 5 8 5c1-4 7-4 8 0 4 0 5 5 1 8M12 13V7")),
  leek: food("長ねぎ", turn(45, "12 12", filledRect(10, 10, 4, 13, 1) + line("M12 10V1M10 10 6 3M14 10l4-7"))),
  "lotus-root": food("れんこん", knockout(disc(12, 12, 9.5), [[12, 12], [17, 12], [15, 16], [9, 16], [7, 12], [9, 8], [15, 8]].map(([x, y]) => disc(x, y, 1.3)).join(""))),

  // 果物
  mango: food("マンゴー", filled("M17 4c5 4 5 12-1 16-6 3-14 0-13-7C4 7 11 7 17 4Z", "12 13") + line("M17 4l3-2")),
  blueberry: food("ブルーベリー", filledCircle(8, 15, 5.5) + circle(17, 9, 4.5) + dot(8, 15, 1) + dot(17, 9, 1)),
  pear: food("洋なし", filled("M12 5c4 0 4 4 5 7s2 4 2 5c0 3-3 5-7 5s-7-2-7-5c0-1 1-2 2-5s1-7 5-7Z", "12 15") + line("M12 5c0-1 1-2 2-3")),
  pomegranate: food("ざくろ", knockout("M9 2l3 2 3-2v4c4 1 6 4 6 8 0 5-4 8-9 8s-9-3-9-8c0-4 2-7 6-8Z", disc(10, 13, 1.2) + disc(14, 13, 1.2) + disc(12, 17, 1.2), "12 14")),};
