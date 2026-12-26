// 美容と手入れ。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, turn } from "../parts.mjs";

const goods = (label, body, off = "使用前", on = "使用中") => [label, off, on, body];

export const beauty = {
  // 肌の手入れ
  "lotion-bottle": goods("化粧水", rect(9, 2, 6, 4, 1) + inverted("M8 9h8c2 1 3 2 3 4v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7c0-2 1-3 3-4Z", "M9 15h6M9 18h3", "12 16")),
  "cream-jar": goods("クリーム", move({ y: -2 }, rect(4, 5, 16, 5, 1.5)) + filled("M5 12h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z", "12 17")),
  "face-pack": goods("顔パック", knockout("M12 2c5 0 8 3 8 8 0 6-3 12-8 12S4 16 4 10c0-5 3-8 8-8Z", "M7 9h3v2H7ZM14 9h3v2h-3ZM10 16h4v2h-4Z")),
  sunscreen: goods("日焼け止め", filled("M6 9h12v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z", "12 15") + line("M9 9V6h6v3") + draw("M12 1v2") + draw("M5 3l1 2") + draw("M19 3l-1 2")),
  "cotton-swab": goods("綿棒", turn(45, "12 12", line("M12 7v10"), filled("M12 1c2 0 2 6 0 6s-2-6 0-6Z", "12 4"), filled("M12 17c2 0 2 6 0 6s-2-6 0-6Z", "12 20")) + draw("M3 4h5") + draw("M16 20h5")),
  // 化粧
  mascara: goods("マスカラ", turn(45, "12 12", filledRect(9, 13, 6, 10, 1.5) + line("M12 13V1M10 3h4M10 6h4M10 9h4"))),
  "makeup-brush": goods("化粧筆", turn(45, "12 12", filled("M8 1h8c1 4 0 7-2 9h-4C8 8 7 5 8 1Z", "12 6") + line("M10 13h4M12 13v10"))),
  eyebrow: goods("まゆの手入れ", line("M3 14c4-6 14-6 18 0") + filledCircle(12, 14, 2) + draw("M4 7c4-4 10-4 15-1")),
  "false-lashes": goods("つけまつげ", line("M3 9c4 6 14 6 18 0") + draw("M5 13l-2 3") + draw("M9 15l-1 4") + draw("M15 15l1 4") + draw("M19 13l2 3")),

  // 髪とひげ
  "shampoo-bottle": goods("シャンプー", inverted("M7 10h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z", "M9 16h6") + move({ y: 2 }, line("M12 8V4M8 4h8v2"))),
  hairbrush: goods("ヘアブラシ", turn(45, "12 12", knockout(box(8, 1, 8, 13, 4), `${disc(12, 5, 1)}${disc(12, 9, 1)}`, "12 7") + line("M12 14v9"))),
  mustache: ["口ひげ", "なし", "あり", filled("M12 9c-3-3-6-2-7 1-1 2-2 2-3 2 1 5 8 5 10 1 2 4 9 4 10-1-1 0-2 0-3-2-1-3-4-4-7-1Z", "12 11")],
  wig: ["かつら", "外す", "着ける", filled("M12 2c6 0 9 4 9 10v9h-4v-8c-3 0-6-1-7-3-1 2-2 3-3 3v8H3v-9C3 6 6 2 12 2Z", "12 7")],

  // 爪とくつろぎ
  "nail-clippers": goods("爪切り", line("M3 9h16l2 3-2 3H3Z") + move({ r: 14, o: "4 9" }, line("M4 9 18 4")) + dot(8, 12, 1)),
  aroma: goods("香りのランプ", filled("M8 11h8l3 7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z", "12 17") + draw("M9 8c-2-2 2-3 0-6") + draw("M14 8c-2-2 2-3 0-6")),
  "bath-salts": goods("入浴剤", inverted(box(5, 8, 14, 13, 3), "M9 13h.01M13 12h.01M15 16h.01M11 17h.01", "12 14") + line("M8 8V4h8v4")),};
