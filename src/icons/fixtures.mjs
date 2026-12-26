// 開発、図解、写真、医療、設備の主要な名詞と状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { circle, dot, draw, line, solid } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const ID_CARD = line("M9.5 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M5 15a3 3 0 0 1 5-1M14 8h4") + dot(8, 9, 2);
const COMMIT = circle(11, 7, 4) + line("M2 7h5M15 7h7");
const VARIABLE = line("M7 3H5v6l-2 3 2 3v6h2M17 3h2v6M9 6l4 4M13 6l-4 4");
const FORMULA = line("M15 7V4H4l6 8-6 8h5");
const FLOWCHART = line("M8 2h8v5H8ZM12 7v2M5 14v-4h9M2 14h7v6H2Z");
const STICKER = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 13c1 1 2 2 3 2") + dot(8, 8, 1.2) + dot(14, 8, 1.2);
const COMIC = line("M9.5 21H3V3h18v6M3 12h7M13 3l-2 9");
const AMBULANCE = line("M3.5 17H2V5h12v5M14 8h4l3 3M8 8v4M6 10h4") + circle(6.5, 18, 2.2);
const WHEELCHAIR = dot(9, 4, 2) + line("M9 8v4h1M9 9h5M6 11a5 5 0 1 0 4 9");
const COMPASS = line("M20.8 10A9 9 0 1 0 10 20.8") + solid("M16 6l-3 6-6 3 3-6Z");
const HELIX = line("M3 2c0 5 7 5 7 10s-7 5-7 10M10 2c0 5-7 5-7 10 0 3 2 5 4 6M4 5h5M4 12h5");
const POLYGON = line("M19 9 11 3 3 9l3 10h3") + dot(11, 3, 2) + dot(3, 9, 2) + dot(19, 9, 2) + dot(6, 19, 2);
const TONE_CURVE = line("M9.5 21H3V3h18v6M6 17c5 0 4-10 11-10");

export const buildStates = {
  ...cornered("commit", "変更の記録", COMMIT, ["plus", "minus", "check", "x", "alert", "search", "edit", "clock", "user", "lock", "star", "view"]),
  ...cornered("variable", "変数", VARIABLE, ["plus", "minus", "check", "x", "alert", "search", "edit", "lock", "cog"]),
};
export const treeShapes = {
  "binary-tree": ["二分木", "枝を閉じた", "枝を開いた", circle(12, 4, 2) + circle(6, 12, 2) + circle(18, 12, 2) + line("M10.6 5.6 7.4 10.4M13.4 5.6l3.2 4.8") + draw("M5 14l-2 6") + draw("M7 14l2 6") + draw("M17 14l-2 6") + draw("M19 14l2 6")],
};
export const diagramStates = cornered("flowchart", "流れ図", FLOWCHART, ["plus", "check", "x", "alert", "search", "edit", "lock", "clock", "user", "ai", "star", "view", "down"]);
export const formulaStates = cornered("formula", "計算式", FORMULA, ["plus", "check", "x", "alert", "search", "edit", "lock", "question", "ai", "star"]);
export const shapeStates = cornered("polygon", "多角形", POLYGON, ["plus", "minus", "check", "x", "edit", "lock", "ai"]);
export const curveStates = cornered("tone-curve", "明るさの曲線", TONE_CURVE, ["plus", "check", "x", "edit", "lock", "star", "sync", "ai"]);
export const identityStates = cornered("id-card", "身分証", ID_CARD, ["plus", "check", "x", "alert", "search", "edit", "lock", "clock", "view", "up", "sync"]);
export const drawnStates = {
  ...cornered("sticker", "貼る絵", STICKER, ["plus", "minus", "check", "x", "search", "edit", "heart", "star", "down", "ai", "yen"]),
  ...cornered("comic", "漫画", COMIC, ["plus", "check", "x", "search", "edit", "heart", "star", "down", "ai", "yen", "view", "clock", "bell"]),
};
export const labStates = cornered("dna", "遺伝子", HELIX, ["plus", "minus", "check", "x", "alert", "search", "edit", "lock", "ai", "view"]);
export const rescueStates = {
  ...cornered("ambulance", "救急車", AMBULANCE, ["plus", "check", "alert", "search", "clock", "user", "bell"]),
  ...cornered("wheelchair", "車いす", WHEELCHAIR, ["plus", "check", "x", "alert", "search", "clock", "yen"]),
};
export const bearingStates = cornered("compass", "方位磁石", COMPASS, ["plus", "check", "x", "alert", "search", "lock", "star", "sync", "cog"]);
