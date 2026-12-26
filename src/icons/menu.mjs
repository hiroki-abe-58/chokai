// 料理・菓子・飲み物・調味料の追加分。書式は controls.mjs と同じ
import { draw, filled, inverted, knockout, line, move } from "../parts.mjs";

const food = (label, body, off = "選んでいない", on = "選択中") => [label, off, on, body];

export const mains = {
  "salad-bowl": food("サラダボウル", filled("M2 12h20a10 9 0 0 1-20 0Z", "12 16") + line("M5 9c0-4 5-5 7-2M12 9c0-5 6-6 8-1M12 7V4")),
  "frozen-food": food("冷凍食品", inverted("M3 4h18v16H3Z", "M12 7v10M8 9.5l8 5M16 9.5l-8 5", "12 12"), "解凍前", "冷凍中"),
  "egg-carton": food("卵パック", line("M2 14h20l-2 7H4Z") + filled("M4 14c0-6 4-6 4 0Z", "6 12") + filled("M10 14c0-6 4-6 4 0Z", "12 12") + filled("M16 14c0-6 4-6 4 0Z", "18 12")),
  "milk-carton": food("牛乳パック", line("M7 8l2-4h6l2 4M9 4V2h6v2") + inverted("M7 8h10v14H7Z", "M7 13h10M7 18h10", "12 15")),
  yogurt: food("ヨーグルト", line("M4 7h16") + filled("M6 7h12l-2 14H8Z", "12 14") + move({ r: -15, o: "8 7" }, line("M8 7c2-4 6-5 11-4"))),
  mayonnaise: food("マヨネーズ", inverted("M9 8h6c3 2 3 5 3 8v6H6v-6c0-3 0-6 3-8Z", "M10 13h4", "12 15") + line("M10 8V5h4v3M12 5V2")),
  "sugar-cube": food("角砂糖", filled("M3 12h8v8H3Z", "7 16") + filled("M13 12h8v8h-8Z", "17 16") + filled("M8 3h8v8H8Z", "12 7")),
};

export const desserts = {
  muffin: food("マフィン", filled("M4 12a8 8 0 0 1 16 0Z", "12 9") + line("M5 12l2 9h10l2-9M10 12l1 9M14 12l-1 9")),
  dorayaki: food("どら焼き", filled("M2 10c2-7 18-7 20 0Z", "12 8") + line("M2 14c2 7 18 7 20 0ZM4 12h16")),
  "potato-chips": food("ポテトチップス", inverted("M4 4h16v17H4Z", "M9 14.5a3.2 3.2 0 0 1 6 0M9 9h6", "12 13") + line("M4 4l2-2 3 2 3-2 3 2 3-2 2 2")),
  tiramisu: food("ティラミス", filled("M3 8h18v4H3Z", "12 10") + line("M3 12v8h18v-8M3 16h18") + draw("M8 4v.01") + draw("M12 5v.01") + draw("M16 4v.01")),
  "cheese-cake": food("チーズケーキ", filled("M2 12 18 5a4 4 0 0 1 4 7Z", "14 10") + line("M2 12v7h20v-7")),
  gummy: food("グミ", filled("M8 9a2 2 0 1 1 2-3h4a2 2 0 1 1 2 3l2 4-3 1 2 6h-4l-1-3-1 3H7l2-6-3-1Z", "12 12")),
  caramel: food("キャラメル", inverted("M6 7h12v10H6Z", "M10 10v4M14 10v4", "12 12") + line("M6 9 2 6v12l4-3M18 9l4-3v12l-4-3")),
};

export const beverages = {
  "energy-drink": food("栄養ドリンク", knockout("M7 7h10v15H7Z", "M13 9l-4 6h2.5l-1 5 4.5-6.5h-2.5Z", "12 14") + line("M9 7V4h6v3")),
  "protein-shake": food("プロテイン", inverted("M6 9h12l-1 13H7Z", "M10 14h5M10 18h4", "12 15") + line("M5 9V5h14v4M14 5V2h3v3")),
  latte: food("カフェラテ", line("M3 8h15v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM18 10h1a2.5 2.5 0 0 1 0 5h-1") + filled("M10.5 16l-3-3a1.7 1.7 0 0 1 3-2 1.7 1.7 0 0 1 3 2Z", "10.5 13") + draw("M8 5V3") + draw("M13 5V3")),
  "soda-can": food("缶ジュース", inverted("M6 6h12v13H6Z", "M9 15l6-6", "12 12") + line("M6 6l2-4h8l2 4M6 19l2 3h8l2-3M12 2h2")),
  "water-bottle": food("水のボトル", line("M10 2h4v4h-4ZM10 6c-3 2-3 3-3 6v10h10V12c0-3 0-4-3-6") + filled("M7 13h10v9H7Z", "12 18")),
  "wine-bottle": food("ワインボトル", inverted("M7 12c0-2 3-3 3-5V2h4v5c0 2 3 3 3 5v10H7Z", "M10 14h4v4h-4Z", "12 14")),
  "coffee-bean": food("コーヒー豆", inverted("M12 2c5 0 8 4 8 10s-3 10-8 10-8-4-8-10 3-10 8-10Z", "M12 5A7 7 0 0 0 12 12A7 7 0 0 1 12 19", "12 12")),
};
