// 体と症状、検査と治療、介護と子育て。書式は controls.mjs と同じ
import {
  area, box, disc, dot, draw, filled, filledCircle, filledRect, fill, heart, hide, inverted, knockout, line, move, rect, ring, show, solid, turn,
} from "../parts.mjs";
import { BOLT } from "../shapes.mjs";

const organ = (label, body, off = "異常なし", on = "要検査") => [label, off, on, body];
const care = (label, body, off = "未実施", on = "実施済み") => [label, off, on, body];
const goods = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];
// 左を向いた横顔。頭の中に印 mark を置く
const HEAD = "M9 22v-3H7a2 2 0 0 1-2-2v-3l-2-1 2-4a8 8 0 1 1 13 7v6";
const head = (mark) => fill(`${HEAD}Z${mark}`, "12 10") + line(HEAD) + hide(solid(mark));

export const body = {
  // 体
  nose: organ("鼻", line("M13 3c0 5-7 8-7 13 0 2 1 3 3 3 1 2 4 2 5 0M10 15h.01") + draw("M18 7v4") + draw("M20 15v3"), "つまっていない", "むずむずする"),
  mouth: organ("口もと", inverted("M2 11c3-3 5-5 7-5 1 0 2 1 3 1s2-1 3-1c2 0 4 2 7 5-2 5-6 7-10 7S4 16 2 11Z", "M7 11h10", "12 12")),
  kidney: organ("腎臓",
    filled("M8 4C4 3 2 8 2 12s2 8 5 8c4 0 3-4 2-6s-1-3 0-5 1-4-1-5Z", "5 12") + filled("M16 4c4-1 6 4 6 8s-2 8-5 8c-4 0-3-4-2-6s1-3 0-5-1-4 1-5Z", "19 12")),
  liver: organ("肝臓", filled("M2 10c0-4 4-6 10-6 5 0 10 1 10 3 0 4-5 5-8 7s-4 6-7 6c-4 0-5-6-5-10Z", "10 11") + line("M13 4c0 4-1 7-3 9")),
  spine: organ("背骨", [2, 7, 12, 17].map((y) => filledRect(9, y, 6, 3, 1)).join("") + line("M5 4h1M5 9h1M5 14h1M5 19h1M18 4h1M18 9h1M18 14h1M18 19h1")),
  joint: organ("関節", filled("M10 2h4v4a3 3 0 1 1-2 5 3 3 0 1 1-2-5Z", "12 7") + filled("M10 22h4v-4a3 3 0 1 0-2-4 3 3 0 1 0-2 4Z", "12 17"), "痛みなし", "痛みあり"),
  skin: organ("肌", line("M2 9c3-2 5-2 7 0s4 2 6 0 4-2 7 0v11H2ZM2 15h20") + fill("M2 15h20v5H2Z", "12 17") + line("M12 10V4c0-1 1-2 2-2"), "乾燥", "うるおい"),
  "mental-health": ["こころの健康", "未確認", "確認済み", head(heart(11, 10.5, 4))],
  headache: ["頭痛", "痛みなし", "痛みあり", head(`M11 10${BOLT}`)],

  // 検査と治療
  ultrasound: care("超音波検査", filled("M9 2h6v6l3 3H6l3-3Z", "12 7") + line("M8 15a6 6 0 0 0 8 0") + draw("M5 18a10 10 0 0 0 14 0"), "検査前", "検査中"),
  scalpel: care("手術", turn(45, "12 12", line("M12 11v11") + filled("M10 11V6c0-3 2-4 4-5v10Z", "12 7")), "手術前", "手術中"),
  "rubber-glove": goods("ゴム手袋", filled("M8 21v-6l-4-5 2-1 2 2V5h2V3h2v1h2V3h2v3h2v8c0 2-1 3-1 4v3Z", "12 13") + line("M8 18h9"), "外す", "着ける"),
  "medical-record": care("カルテ", line("M9 4V2h6v2") + inverted(box(4, 4, 16, 18, 2), "M12 9v8M8 13h8"), "未記入", "記入済み"),
  ointment: goods("ぬり薬", filled("M5 3h14l-3 13H8Z", "12 9") + rect(9, 16, 6, 5, 1), "ぬる前", "ぬった"),
  "pill-pack": goods("錠剤シート", knockout(box(4, 2, 16, 20, 2), [7, 12, 17].map((y) => disc(9, y, 1.6) + disc(15, y, 1.6)).join("")), "未服用", "服用中"),
  "ice-pack": goods("氷のう", line("M9 6V3h6v3") + knockout("M8 6h8c4 2 5 5 5 8 0 5-4 7-9 7s-9-2-9-7c0-3 1-6 5-8Z", `${box(7, 12, 4, 4, 1)}${box(13, 11, 4, 4, 1)}`, "12 14"), "常温", "冷却中"),
  braces: care("歯の矯正", [2, 9, 16].map((x) => rect(x, 5, 6, 14, 2)).join("") + draw("M2 12h20"), "装着前", "装着中"),

  // 介護と暮らしの支え
  cane: goods("つえ", line("M7 9V7a4 4 0 0 1 8 0v14") + draw("M11 21h8")),
  walker: goods("歩行器", line("M8 4h8M8 4 5 18M16 4l3 14") + filled("M7 9h10l1 5H6Z", "12 12") + dot(5, 20, 2) + dot(19, 20, 2)),
  ramp: ["スロープ", "段差あり", "段差なし", filled("M2 20 22 12v8Z", "16 18") + line("M4 13l16-6M4 13v3M20 7v2")],
  braille: ["点字", "なし", "あり", [[7, 5], [17, 5], [17, 12], [7, 19]].map(([x, y]) => filledCircle(x, y, 2.5)).join("") + dot(7, 12, 1) + dot(17, 19, 1)],
  dentures: goods("入れ歯", inverted("M3 8c0-3 4-5 9-5s9 2 9 5v9c0 2-3 2-3 0-1-3-3-5-6-5s-5 2-6 5c0 2-3 2-3 0Z", "M8 5v5M12 4v5M16 5v5", "12 8"), "外す", "着ける"),

  // 子育て
  pacifier: goods("おしゃぶり", line("M9 9V6a3 3 0 0 1 6 0v3") + filled("M3 12c0-2 4-3 9-3s9 1 9 3-4 3-9 3-9-1-9-3Z", "12 12") + ring(12, 18.5, 3)),
  crib: ["ベビーベッド", "起きている", "お昼寝中", line("M3 4v17M21 4v17M3 8h18M3 17h18") + hide(line("M8 8v9M12 8v9M16 8v9")) + show(solid("M7 16v-1c0-2 2-3 5-3s5 1 5 3v1Z"))],
  diaper: ["おむつ", "交換前", "交換済み", filled("M2 5h20v5c-5 0-7 4-7 9H9c0-5-2-9-7-9Z", "12 10") + line("M5 7h.01M19 7h.01")],
  onesie: goods("ベビー服", filled("M8 3 2 7l2 4 3-1v6l4 5h2l4-5v-6l3 1 2-4-6-4a4 3 0 0 1-8 0Z", "12 12"), "未着用", "着用中"),
  rattle: goods("がらがら", move({ r: 35, o: "7 19" }, turn(-10, "12 12", inverted(disc(14, 8, 5.5), "M9 8h10", "14 8") + line("M11 13l-4 6")), ring(5.5, 20, 1.5)), "静か", "鳴らす"),
  bib: goods("よだれかけ", filled("M7 3c-1 5 1 7 5 7s6-2 5-7c3 2 4 5 4 9 0 6-4 9-9 9s-9-3-9-9c0-4 1-7 4-9Z", "12 15")),
  "child-seat": goods("チャイルドシート", area("M6 2h7l2 11h4a2 2 0 0 1 2 2v3H8Z") + draw("M8 6l6 7") + line("M7 22h12"), "未装着", "装着中"),
};
