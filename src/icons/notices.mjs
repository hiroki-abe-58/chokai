// 現場や荷札で使う表示。危険物の菱形、注意の三角、保護具の丸、分別のごみ箱、荷扱い。書式は controls.mjs と同じ
import { box, carved, disc, filled, filledRect, inverted, knockout, line, rect, ring, slashed, solid } from "../parts.mjs";

// (x, y) を中心にした小さな炎
const flame = (x, y) => `M${x} ${y - 5}c.5 2.5 3.5 3.5 3.5 6.5a3.5 3.5 0 0 1-7 0c0-1.5.8-2.3 1.5-3 .2 1 .6 1.5 1.2 1.7-.4-2 .1-3.9.8-5.2Z`;

const DIAMOND = "M12 1.5 22.5 12 12 22.5 1.5 12Z";
const hazard = (label, mark) => [label, "非該当", "該当", knockout(DIAMOND, mark, "12 12")];
export const hazardMarks = {
  "hazard-flammable": hazard("引火しやすい物", flame(12, 11.5)),
  "hazard-explosive": hazard("爆発しやすい物", "M12 6.5l1.1 2.9 2.8-1.3-1.3 2.8 2.9 1.1-2.9 1.1 1.3 2.8-2.8-1.3-1.1 2.9-1.1-2.9-2.8 1.3 1.3-2.8L6.5 12l2.9-1.1-1.3-2.8 2.8 1.3Z"),
  "hazard-gas": hazard("高圧ガス", box(9.8, 9, 4.4, 8, 1.6) + box(11, 6.3, 2, 1.7, 0.3)),
  "hazard-corrosive": hazard("腐食させる物", "M12 6c1 1.5 2 2.5 2 3.8a2 2 0 0 1-4 0c0-1.3 1-2.3 2-3.8ZM8.5 14h2l1.5 1.5 1.5-1.5h2v2.5h-7Z"),
  "hazard-toxic": hazard("毒のある物", "M12 7a4.2 4.2 0 0 0-2.3 7.7V17h4.6v-2.3A4.2 4.2 0 0 0 12 7Z" + disc(10.5, 11.2, 0.9) + disc(13.5, 11.2, 0.9)),
  "hazard-health": hazard("体に害のある物", disc(12, 8, 2) + "M8 16v-1.5a3.5 3.5 0 0 1 3.5-3.5h1a3.5 3.5 0 0 1 3.5 3.5V16Z" + disc(12, 13.7, 1)),
};

const TRIANGLE = "M12 2.5 22.5 20.5h-21Z";
const caution = (label, lines) => [label, "通常", "注意", inverted(TRIANGLE, lines, "12 14.5")];
export const cautionSigns = {
  "caution-low-temperature": caution("低温に注意", "M12 10v7.5M9 12l6 3.5M15 12l-6 3.5"),
  "caution-falling-object": caution("落下物に注意", "M12 8.5V14M9 14l3 3 3-3"),
  "caution-step": caution("段差に注意", "M7.5 17.5H11v-4h4"),
  "caution-magnet": caution("強い磁気に注意", "M9.5 11v3.5a2.5 2.5 0 0 0 5 0V11"),
  "caution-slope": caution("急な坂に注意", "M8 17.5h7.5v-5.5Z"),
};

const PLATE = disc(12, 12, 10);
const wear = (label, mark) => [label, "任意", "着用必須", knockout(PLATE, mark, "12 12")];
export const protectiveGear = {
  "wear-helmet": wear("ヘルメット着用", "M6.5 13.5a5.5 5.5 0 0 1 11 0ZM5.5 14.5h13v2h-13Z"),
  "wear-goggles": wear("保護めがね着用", box(5.5, 9.5, 5.8, 5, 1.8) + box(12.7, 9.5, 5.8, 5, 1.8) + "M11.3 11h1.4v1.4h-1.4Z"),
  "wear-gloves": wear("保護手袋の着用", "M9 17.5V8.8a.9.9 0 0 1 1.8 0V11h.3V7.3a.9.9 0 0 1 1.8 0V11h.3V8a.9.9 0 0 1 1.8 0v4.5l.8-.9a.9.9 0 0 1 1.4 1.2l-2.2 3.2v1.5Z"),
  "wear-boots": wear("安全靴の着用", "M8.5 6.5h4.5v6l3.7 1.2a1.5 1.5 0 0 1 1 1.4v2H8.5Z"),
  "wear-vest": wear("反射ベスト着用", "M8 7h2l2 3.5L14 7h2v10.5H8Z" + box(9.2, 13, 5.6, 1.5, 0.2)),
  "wear-earmuffs": ["耳の保護具の着用", "任意", "着用必須", carved(PLATE, "M8 10.4a4 4 0 0 1 8 0", box(6.3, 12.2, 3.4, 4.8, 1) + box(14.3, 12.2, 3.4, 4.8, 1), "12 12")],
};

const bin = (label, mark) => [label, "空", "いっぱい", line("M3 4h18") + knockout("M4.5 7.5h15l-1.2 14H5.7Z", mark, "12 14.5")];
export const sortedBins = {
  "bin-burnable": bin("燃えるごみ", flame(12, 14.7)),
  "bin-bottles": bin("びんのごみ", "M11 9.5h2v2l1.5 1.8v5.7h-5v-5.7L11 11.5Z"),
  "bin-cans": bin("缶のごみ", box(9.3, 10, 5.4, 8.5, 1) + box(10.5, 11.6, 3, 1.2, 0.3)),
  "bin-paper": bin("古紙のごみ", "M8.7 9.7h4.6l2 2v7.1H8.7Z" + box(10.3, 13, 3.4, 1.1, 0.2) + box(10.3, 15.6, 3.4, 1.1, 0.2)),
  "bin-batteries": bin("乾電池のごみ", box(9.5, 11.2, 5, 7.6, 0.8) + box(11, 9.3, 2, 1.2, 0.2)),
  "bin-food-waste": bin("生ごみ", "M8.5 18.2c-1-4.5 2-8 7-8 .3 5-2.6 8.8-7 8Z"),
};

export const cargoNotes = {
  "stack-limit": ["積み重ねる段数の制限", "制限なし", "制限あり", line("M3 3h18") + rect(7, 7, 10, 5, 1) + filledRect(5, 16, 14, 5, 1)],
  "no-stacking": ["上に積まない", "積める", "積載禁止", slashed(rect(7, 3, 10, 7, 1), rect(4, 13, 16, 8, 1))],
  "keep-frozen": ["凍ったまま運ぶ", "常温", "冷凍", inverted(box(2.5, 2.5, 19, 19, 3), "M12 6.5v11M7.2 9.2l9.6 5.6M16.8 9.2l-9.6 5.6", "12 12")],
  "center-of-gravity": ["重心の位置", "未測定", "測定済み", ring(12, 12, 9.5) + line("M12 2.5v19M2.5 12h19") + filled("M12 12V2.5A9.5 9.5 0 0 1 21.5 12ZM12 12v9.5A9.5 9.5 0 0 1 2.5 12Z", "12 12")],
  "two-person-lift": ["2人で運ぶ", "1人で可", "2人必要", ring(4.5, 5, 2.5) + ring(19.5, 5, 2.5) + line("M4.5 11v11M19.5 11v11M4.5 12H8M19.5 12H16") + filledRect(8, 9, 8, 8, 1)],
  "weight-limit": ["重さの制限", "制限なし", "制限あり", ring(12, 5, 2.5) + knockout("M7 10.5h10l3.5 11h-17Z", "M11 13h2v3h2.2L12 19.5 8.8 16H11Z", "12 16")],
};

export const gatheringSigns = {
  "assembly-point": ["集合場所", "通常", "集合", line("M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5") + solid(disc(12, 9, 2)) + filled("M8 17.5v-1a4 4 0 0 1 8 0v1Z", "12 16")],
};
