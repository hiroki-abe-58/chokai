// 菓子と飲み物の追加分。書式は controls.mjs と同じ
import {
  box, disc, draw, filled, filledCircle, filledRect, inverted, knockout, line, turn,
} from "../parts.mjs";

const treat = (label, body, off = "注文前", on = "注文済み") => [label, off, on, body];
const STEAM = draw("M8 6c-2-2 2-2 0-4") + draw("M13 6c-2-2 2-2 0-4");

export const sweets = {
  // 焼き菓子と洋菓子
  macaron: treat("マカロン", filled("M3 10c0-4 4-6 9-6s9 2 9 6Z", "12 8") + line("M4 13h16") + filled("M3 16h18c0 3-4 4-9 4s-9-1-9-4Z", "12 18")),
  waffle: treat("ワッフル", inverted(disc(12, 12, 9.5), "M8 4v16M16 4v16M4 8h16M4 16h16")),
  crepe: treat("クレープ", filled("M4 9h16L12 22Z", "12 13") + line("M4 9c0-3 2-5 4-4 1-4 7-4 8 0 2-1 4 1 4 4M9 9l3 8")),
  parfait: treat("パフェ", inverted("M5 9h14l-4 9H9Z", "M7 13h10", "12 12") + line("M12 18v4M8 22h8M6 9a6 5 0 0 1 12 0M12 4V2M16 5l3-3")),
  tart: treat("タルト", filled("M3 12h18l-3 8H6Z", "12 16") + [7, 12, 17].map((x) => filledCircle(x, 9, 2)).join("")),
  "swiss-roll": treat("ロールケーキ", line("M9 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9") + filledCircle(9, 12, 7) + line("M9 9a3 3 0 1 0 3 3")),
  marshmallow: treat("マシュマロ", turn(45, "12 12", filledRect(7, 3, 10, 5, 2) + filledRect(7, 11, 10, 5, 2) + line("M12 16v8")), "焼く前", "焼けた"),
  "wrapped-candy": treat("包み菓子", inverted("M6 9h12v6H6Z", "M10 12h4", "12 12") + line("M6 12 2 8v8ZM18 12l4-4v8Z")),
  jelly: treat("ゼリー", inverted("M8 5h8l3 13H5Z", "M10 9l-1 5M14 9l1 5", "12 13") + line("M2 21h20")),

  // 和菓子とせんべい
  mochi: treat("おもち", filled("M4 12c0-3 3-5 8-5s8 2 8 5v4c0 2-3 3-8 3s-8-1-8-3Z", "12 13") + line("M4 12c0 3 16 3 16 0M2 22h20"), "焼く前", "焼けた"),
  daifuku: treat("大福", inverted("M3 17c0-7 4-11 9-11s9 4 9 11Z", "M8 12h.01M12 9h.01M12 14h.01M16 12h.01", "12 13") + line("M2 21h20")),
  yokan: treat("ようかん", filled("M3 9h12v11H3Z", "9 14") + line("M3 9l5-5h12l-5 5M20 4v11l-5 5M7 9v11M11 9v11")),
  "sakura-mochi": treat("桜もち", line("M3 15c0-5 4-9 9-9s9 4 9 9") + filled("M3 15c5-5 13-5 18 0-3 5-15 5-18 0Z", "12 15")),

  // 飲み物
  "hot-chocolate": treat("ココア", filled("M4 9h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z", "10 15") + line("M17 11h2a2 2 0 0 1 0 6h-2") + STEAM, "ぬるい", "熱々"),
  espresso: treat("エスプレッソ", filled("M6 10h9v3a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4Z", "10 13") + line("M15 11h2a1 1 0 0 1 0 4h-2M3 21h15")),
  smoothie: treat("スムージー", inverted("M6 9h12l-2 13H8Z", "M7 14h10", "12 16") + line("M5 9h14M8 9a4 4 0 0 1 8 0M12 5l2-4h3")),
  "iced-coffee": treat("アイスコーヒー", knockout("M5 5h14l-2 17H7Z", box(8, 9, 3, 3, 0.5) + box(12, 14, 3, 3, 0.5)) + line("M13 5l2-4h3")),
  "green-tea": treat("緑茶", inverted("M6 7h12v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z", "M6 12h12", "12 14") + draw("M10 4V2") + draw("M14 4V2")),
  "water-glass": treat("お水", line("M5 3h14l-2 18H7Z") + filled("M6 10c2-1 4-1 6 0s4 1 6 0l-1 11H7Z", "12 16"), "空", "満杯"),
  "water-jug": treat("ピッチャー", filled("M5 4h11v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z", "10 13") + line("M5 4 2 7M16 7h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3"), "空", "満杯"),
  "drip-coffee": treat("ハンドドリップ", filled("M4 3h16l-5 8H9Z", "12 6") + line("M6 14h12v5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z") + draw("M12 11v7")),
  "wine-opener": treat("栓抜き", filledRect(4, 2, 16, 4, 2) + line("M12 6v5l-3 2 6 2-6 2 6 2-3 3"), "栓あり", "抜いた"),
};
