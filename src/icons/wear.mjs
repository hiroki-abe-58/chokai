// 衣類と小物の追加分。書式は controls.mjs と同じ
import { box, dot, draw, filled, heart, inverted, knockout, line } from "../parts.mjs";

const wearing = (label, body, off = "未着用", on = "着用中") => [label, off, on, body];
const bag = (label, body) => [label, "空", "入っている", body];

export const wear = {
  // 着るもの
  hoodie: wearing("パーカー", inverted("M8 5 3 8l-1 12h4v-8 9h12v-9 8h4L21 8l-5-3c0 3-8 3-8 0Z", "M10 9v4M14 9v4M9 17h6", "12 14") + line("M8 5a4 4 0 0 1 8 0")),
  vest: wearing("ベスト", inverted("M7 3l5 7 5-7 2 2v14l-4 2H9l-4-2V5Z", "M12 10v11M9 15h.01M15 15h.01", "12 15")),
  "tank-top": wearing("タンクトップ", filled("M7 2v4c0 2-1 4-2 5v11h14V11c-1-1-2-3-2-5V2c0 5-2 7-5 7S7 7 7 2Z", "12 15")),
  jeans: wearing("ジーンズ", inverted("M6 2h12l2 20h-6l-2-12-2 12H4Z", "M6 6h12M12 6v2", "12 8")),
  shorts: wearing("短パン", inverted("M5 4h14l3 15h-8l-2-7-2 7H2Z", "M5 8h14", "12 9")),
  pajamas: wearing("パジャマ", inverted("M8 2 3 5l1 10h3v7h10v-7h3l1-10-5-3-4 4Z", "M12 9h.01M12 13h.01M12 17h.01", "12 13")),
  sweater: wearing("セーター", inverted("M8 3 3 6 2 19h4v-8 10h12V11v8h4L21 6l-5-3a4 3 0 0 1-8 0Z", "M8 12l2 2 2-2 2 2 2-2M8 17h8", "12 14")),
  overalls: wearing("つなぎ", inverted("M7 9h10l2 13h-5l-2-7-2 7H5Z", "M10 12h4", "12 12") + line("M8 9V2M16 9V2")),
  raincoat: wearing("レインコート", inverted("M12 2c3 0 5 2 5 5l4 13H3L7 7c0-3 2-5 5-5Z", "M12 11v5M9 7h6", "12 14") + draw("M3 3v3") + draw("M21 3v3")),
  gloves: wearing("手袋", filled("M8 21v-6l-5-5 2-2 3 3V5a2 2 0 0 1 4 0V3a2 2 0 0 1 4 0v3a2 2 0 0 1 4 0v8c0 3-2 4-3 7Z", "13 13")),
  mittens: wearing("ミトン", inverted("M7 21v-7l-4-4 2-2 3 2V7a5 5 0 0 1 10 0v7l-1 7Z", "M7 17h10", "12 11")),
  loafers: wearing("革靴", filled("M2 9c3 2 5 1 7-1l5 4c4 0 8 1 8 4v2H2Z", "11 14") + line("M8 9l3 4M2 21h20"), "脱ぐ", "履く"),
  beret: wearing("ベレー帽", filled("M3 11c0-4 5-7 11-6 5 1 8 4 7 8-1 2-4 2-6 2H6c-2 0-3-2-3-4Z", "12 10") + line("M15 5V2M6 15v3h9v-3")),
  // 飾る・持つ
  earring: wearing("イヤリング", line("M9 5a3 3 0 1 1 4 3l-1 2") + filled("M12 10l5 6-5 6-5-6Z", "12 16")),
  ribbon: wearing("リボン", filled("M12 10 4 5v10ZM12 10l8-5v10Z", "12 10") + line("M12 11l-4 10M12 11l4 10") + dot(12, 10, 2)),
  "tote-bag": bag("トートバッグ", inverted("M4 9h16l-1 13H5Z", "M9 14h6", "12 15") + line("M8 12V6a4 4 0 0 1 8 0v6")),
  suitcase: bag("スーツケース", inverted(box(5, 7, 14, 13, 2), "M9 11v5M15 11v5", "12 14") + line("M9 7V2h6v5M8 20v2M16 20v2")),
  "coin-purse": bag("がま口", knockout("M5 10h14c3 4 3 11-3 11H8c-6 0-6-7-3-11Z", heart(12, 16, 3), "12 16") + line("M5 10a7 6 0 0 1 14 0") + dot(11, 3, 1) + dot(13, 3, 1)),};
