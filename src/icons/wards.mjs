// 診療科の案内と骨、処置の道具。書式は controls.mjs と同じ
import { area, box, circle, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, rect } from "../parts.mjs";
import { HEART } from "../shapes.mjs";

const ward = (label, ...parts) => [label, "診療時間外", "診療中", parts.join("")];
export const clinicWards = {
  "pediatrics": ward("小児科", inverted(disc(12, 13, 8), "M9 12h.01M15 12h.01M9 16A4 4 0 0 0 15 16", "12 13"), line("M12 5c-1-2 1-4 3-3M2 13h2M20 13h2")),
  "radiology": ward("放射線科", circle(12, 12, 10), dot(12, 12, 1.7), filled("M10 8.5 7.5 4.3a9 9 0 0 1 9 0L14 8.5a4 4 0 0 0-4 0Z", "12 12"), filled("M8 12H3.5a8.5 8.5 0 0 0 4 7.5l2.5-4a4 4 0 0 1-2-3.5Z", "12 12"), filled("M16 12h4.5a8.5 8.5 0 0 1-4 7.5l-2.5-4a4 4 0 0 0 2-3.5Z", "12 12")),
  "rehabilitation": ward("リハビリ科", circle(7, 4, 2), line("M7 9v6l5 1 2 5M7 11l6 1M2 12v5a5 5 0 0 0 5 5"), filledRect(17, 3, 4, 18, 1), line("M13 12h4")),
  "home-doctor": ward("在宅診療", area("M12 2 2 11h3v10h14V11h3Z"), knockout(box(7, 11, 10, 7, 1), "M11 12.5h2v1.3h1.3v2H13V17h-2v-1.2H9.7v-2H11Z", "12 14.5")),
};

const bone = (label, ...parts) => [label, "正常", "痛みあり", parts.join("")];
export const bones = {
  "femur": bone("大腿骨", filled("M5 3a2.5 2.5 0 0 1 4 1 2.5 2.5 0 0 1 1 4l6 6a3 3 0 0 1 5 2 2.5 2.5 0 0 1-3 3 3 3 0 0 1-5 1l1-4-6-6a3 3 0 0 1-4-3 2.5 2.5 0 0 1 1-4Z", "12 12")),
  "knee-joint": bone("ひざの関節", area("M8 2h8v5l2 2a3 3 0 0 1-4 3h-4a3 3 0 0 1-4-3l2-2Z"), area("M6 15h12l-2 3v4H8v-4Z"), draw("M2 10l2 2-2 2"), draw("M22 10l-2 2 2 2")),
  "broken-bone": bone("骨折", area("M3 5a2 2 0 0 1 3-2 2 2 0 0 1 3 3l3 3-3 3-3-3a2 2 0 0 1-3-3Z"), area("M21 19a2 2 0 0 1-3 2 2 2 0 0 1-3-3l-3-3 3-3 3 3a2 2 0 0 1 3 3Z"), draw("M17 3l-2 4 4 1-2 3")),
};

const used = (label, ...parts) => [label, "未使用", "使用中", parts.join("")];
export const treatments = {
  "petri-dish-swab": used("培養の検査", circle(11, 13, 8), filledCircle(9.5, 13, 3.5), dot(14.5, 16.5, 1.2), line("M14 10l7-7")),
  "neck-brace": used("首のコルセット", circle(12, 6, 4), filled("M6 12c4 2 8 2 12 0v5c-4 2-8 2-12 0Z", "12 15"), line("M3 22c1-2 2-2 3-3M21 22c-1-2-2-2-3-3")),
  "compression-stocking": used("着圧ソックス", inverted("M8 2h8v11l4 4a3 3 0 0 1-2 5h-3l-7-7Z", "M11 6H13M11 10H13", "12 9")),
  "organ-donor": used("臓器提供の意思", rect(2, 4, 20, 16, 2), filled("M8 16c-7-5-2-10 0-6 2-4 7 1 0 6Z", "8 12"), line("M15 10h4M15 14h4")),
  "heart-surgery": used("心臓の手術", area(HEART), hide(line("M12 8v8")), draw("M8 12h8"), draw("M10 10v4"), draw("M14 10v4")),
};
