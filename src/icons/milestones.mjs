// 体の不調、道路の場面、人生の節目と地域の行事。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { spell } from "../lettering.mjs";
import { DROP } from "../shapes.mjs";
import { area, block, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show, solid } from "../parts.mjs";

const scene = (label, off, on, body) => [label, off, on, body];
// 旗を連ねた飾りの下に、絵を1つ置く
const PENNANTS = line("M2 3c6 2 14 2 20 0") + show(solid("M3 4l5 1-3 4.5ZM9.5 5h5L12 10ZM16 5l5-1-2 5.5Z"));
const garland = (name) => PENNANTS + placedGlyph(name, 12, 17.5, 1.1);

export const symptoms = {
  dizziness: scene("めまい", "おさまった", "ふらつく", inverted(disc(12, 15, 7), "M9 13.5h.01M15 13.5h.01M9 18L10.5 17L12 18L13.5 17L15 18", "12 15") + line("M3 6c3-5 15-5 18 0") + move({ x: 14 }, dot(5, 3.5, 2))),
  insomnia: scene("眠れない夜", "閉じた目", "さえた目", placedGlyph("moon", 18, 5, 0.9) + line("M2 15c5-7 15-7 20 0") + hide(line("M5 16l-1.5 3M12 14v3.5M19 16l1.5 3")) + show(line("M2 15c5 7 15 7 20 0"), dot(12, 15, 3))),
  heatstroke: scene("熱中症", "涼しい", "暑さで不調", inverted(disc(9.5, 14.5, 7.5), "M7 13h.01M12 13h.01M7 18L8.5 17L10 18L11.5 17", "9.5 14.5") + placedGlyph("sun", 19, 5, 0.95) + draw("M20.5 13v3")),
  "low-energy": scene("疲れ", "くたくた", "回復", filledCircle(8, 6.5, 4) + line("M1.5 21v-1.5a6.5 6.5 0 0 1 8.5-6") + rect(12, 15, 9, 6, 1) + line("M23 17.5v1") + show(block(14, 17, 5, 2, 0))),
  dehydration: scene("脱水", "水分不足", "十分", area(DROP) + filled("M6 14.5h12a6 6 0 0 1-12 0Z", "12 17")),
  anemia: scene("貧血", "基準内", "不足", filled("M8 3S2.5 9 2.5 13.5a5.5 5.5 0 0 0 11 0C13.5 9 8 3 8 3Z", "8 14") + draw("M19 5v14M15.5 15.5 19 19l3.5-3.5")),
  "burn-treatment": scene("やけどの手当て", "未処置", "処置済み", placedGlyph("flame", 7, 7.5, 1.4) + engraved(disc(16.5, 16.5, 6), "bandage", 16.5, 16.5, 0.85)),};

export const roadScenes = {
  "traffic-congestion": scene("渋滞", "流れている", "渋滞中", placedGlyph("car", 6, 6.5, 1.05) + placedGlyph("car", 18, 17.5, 1.05) + show(placedGlyph("car", 18, 6.5, 1.05), placedGlyph("car", 6, 17.5, 1.05))),
  carpool: scene("相乗り", "募集中", "満席", placedGlyph("car", 12, 16.5, 1.7) + filledCircle(5, 4, 2) + filledCircle(12, 4, 2) + filledCircle(19, 4, 2)),
};

export const ceremonies = {
  "new-year-shrine-visit": scene("初詣", "日の出前", "初日の出", line("M2 4h20M4 9h16M7 4v17M17 4v17") + move({ y: -4 }, filledCircle(12, 18, 2.5))),
  "coming-of-age": scene("成人式", "準備中", "おめでとう", inverted(disc(12, 9.5, 8), spell("20", 12, 9.5, 1.2), "12 9.5") + line("M7 17l-1.5 5L12 19.5 18.5 22 17 17")),
  "sports-festival": scene("運動会", "開催前", "開催中", garland("runner")),
  "school-festival": scene("学園祭", "開催前", "開催中", garland("school")),
  "town-festival": scene("商店街の催し", "開催前", "開催中", garland("shop")),
  "ground-breaking": scene("地鎮祭", "準備中", "執り行う", line("M3 2v20M21 2v20M3 6h18") + draw("M8 6v3l2 1.5-2 1.5v2") + draw("M16 6v3l-2 1.5 2 1.5v2") + filled("M7 22l5-5 5 5Z", "12 20")),
  "circulating-notice": scene("回覧板", "回覧中", "全員が確認", rect(3, 4, 18, 18, 2) + block(8, 2, 8, 4, 1) + filledCircle(8.5, 11.5, 2) + filledCircle(15.5, 11.5, 2) + filledCircle(8.5, 17.5, 2) + filledCircle(15.5, 17.5, 2)),
  "neighborhood-association": scene("町内会", "別々", "つながる", placedGlyph("house", 5.5, 6) + placedGlyph("house", 18.5, 6) + placedGlyph("house", 12, 18) + draw("M11 6h2") + draw("M7 12l1.5 3") + draw("M17 12l-1.5 3")),
  inheritance: scene("相続", "手続き中", "引き継いだ", placedGlyph("house", 6.5, 6.5, 1.2) + placedGlyph("user", 17.5, 17, 1.2) + draw("M14 5h2a2 2 0 0 1 2 2v2M15.5 7.5 18 10l2.5-2.5")),
  funeral: scene("葬儀", "準備中", "参列", rect(4, 3, 16, 19, 1) + placedGlyph("user", 12, 14, 1.2) + draw("M4 9l6-6") + draw("M20 9l-6-6")),
  "engagement-ring": scene("婚約", "申し込む", "成立", placedGlyph("ring", 12, 7, 1.4) + filledRect(4, 15, 16, 7, 1) + line("M4 15 2 11M20 15l2-4")),
};
