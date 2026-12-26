// ゲームの操作部、車の空調、文字カーソルの移動、小窓の位置、電池と温度。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { area, box, circle, dot, draw, erase, fill, filled, filledCircle, filledRect, heart, hide, inverted, knockout, line, move, rect, solid, turn } from "../parts.mjs";

const DIRECTIONS = [["up", "上", 0], ["right", "右", 90], ["down", "下", 180], ["left", "左", 270]];

// ゲームの操作部
const press = (label, body) => [label, "待機中", "押している", body];
const SHOULDER = { L: "M2 20V12a8 8 0 0 1 8-8h12v16Z", R: "M22 20V12a8 8 0 0 0-8-8H2v16Z" };
const shoulder = (word) => [`button-${word.toLowerCase()}`,
  press(`${word} ボタン`, inverted(SHOULDER[word.includes("L") ? "L" : "R"], spell(word, 12, 13, 1.6), "12 13"))];
const CROSS = "M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z", TIP = "M12 4l2 3h-4Z";
export const gameButtons = {
  ...Object.fromEntries(["L", "R", "ZL", "ZR", "L1", "R1", "L2", "R2", "L3", "R3"].map(shoulder)),
  ...Object.fromEntries(DIRECTIONS.map(([way, ja, deg]) =>
    [`dpad-${way}`, press(`十字ボタンの${ja}`, turn(deg, "12 12", area(CROSS), fill(`M9 2h6v7l-3 3-3-3Z${TIP}`, "12 7"), hide(solid(TIP))))])),
  ...Object.fromEntries(DIRECTIONS.map(([way, ja, deg]) =>
    [`stick-${way}`, press(`スティックを${ja}へ`, turn(deg, "12 12", circle(12, 14, 7), line("M8 4l4-2 4 2"), move({ y: -3, s: 1.3, o: "12 14" }, dot(12, 14, 2.5))))])),
};

// 再生速度のうち小数のもの
const PILL = box(1, 4, 22, 16, 8);
const rate = (label, letters) => [label, "標準", "適用中", inverted(PILL, letters, "12 12")];
export const fineSpeeds = Object.fromEntries([
  ...["05", "07", "12", "15", "17", "25"].map(([a, b]) => [`speed-${a}-${b}x`, rate(`${a}.${b}倍速`, `${spell(a, 7, 12, 1.3)}M12 15h.01${spell(b, 17, 12, 1.3)}`)]),
  ...["025", "075", "125", "175"].map(([a, b, c]) => [`speed-${a}-${b}${c}x`, rate(`${a}.${b}${c}倍速`, `${spell(a, 6, 12, 0.9)}M9.5 14.3h.01${spell(b, 13, 12, 0.9)}${spell(c, 18, 12, 0.9)}`)]),
]);

// 線の太さの見本
export const strokeSizes = Object.fromEntries([1.5, 3, 5, 7, 9].map((h, i) =>
  [`stroke-size-${i + 1}`, [`線の太さ${i + 1}`, "未選択", "選択中", knockout(box(2, 3, 20, 18, 3), box(5, 12 - h / 2, 14, h, h / 2), "12 12")]]));

// 箱の並べ方
const flow = (label, ...parts) => [label, "未選択", "選択中", parts.join("")];
export const flexLayouts = {
  "flex-row": flow("箱を横に並べる", filledRect(3, 3, 7, 9, 1), filledRect(14, 3, 7, 9, 1), line("M3 19h17M17 16l3 3-3 3")),
  "flex-row-reverse": flow("箱を右から並べる", filledRect(3, 3, 7, 9, 1), filledRect(14, 3, 7, 9, 1), line("M21 19H4M7 16l-3 3 3 3")),
  "flex-column": flow("箱を縦に並べる", filledRect(3, 3, 9, 7, 1), filledRect(3, 14, 9, 7, 1), line("M19 3v17M16 17l3 3 3-3")),
  "flex-column-reverse": flow("箱を下から並べる", filledRect(3, 3, 9, 7, 1), filledRect(3, 14, 9, 7, 1), line("M19 21V4M16 7l3-3 3 3")),
  "flex-wrap": flow("箱を折り返す", filledRect(3, 3, 6, 6, 1), filledRect(3, 15, 6, 6, 1), line("M13 6h5a3 3 0 0 1 0 12h-5M16 15l-3 3 3 3")),
  "gap-column": flow("列の間隔", filledRect(2, 3, 5, 18, 1), filledRect(17, 3, 5, 18, 1), line("M12 5v14")),
  "gap-row": flow("行の間隔", filledRect(3, 2, 18, 5, 1), filledRect(3, 17, 18, 5, 1), line("M5 12h14")),
};

// 車の空調
const climate = (label, ...parts) => [label, "オフ", "オン", parts.join("")];
const heat = (x, y) => `M${x} ${y}A2 2 0 0 0 ${x} ${y - 3}A2 2 0 0 1 ${x} ${y - 6}`;
const SEAT = filled("M4 3h4l2 10h7a2 2 0 0 1 2 2v3H7Z", "10 14");
export const carClimate = {
  "defrost-front": climate("前の窓の曇り取り", inverted("M2 7c6-4 14-4 20 0l-3 13c-4-2-10-2-14 0Z", heat(8, 15) + heat(12, 15) + heat(16, 15), "12 12")),
  "defrost-rear": climate("後ろの窓の曇り取り", inverted(box(2, 4, 20, 16, 2), heat(7, 15) + heat(12, 15) + heat(17, 15), "12 12")),
  "seat-heat": climate("座席を温める", SEAT, line(heat(14, 9)), draw(heat(19, 9))),
  "seat-cool": climate("座席を冷やす", SEAT, line("M17 2v8M13.5 4l7 4M20.5 4l-7 4")),
  "seat-vent": climate("座席に風を通す", SEAT, line("M14 9V3M12 5l2-2 2 2"), draw("M20 9V3"), draw("M20 3l-2 2")),
  "steering-heat": climate("ハンドルを温める", circle(12, 14, 8), filledCircle(12, 14, 3), line("M4 14h5M15 14h5M12 17v5"), draw("M8 3v-1"), draw("M12 3v-1"), draw("M16 3v-1")),
  "mirror-heat": climate("ミラーを温める", inverted("M3 6h15a3 3 0 0 1 3 3v6a4 4 0 0 1-4 4H9a6 6 0 0 1-6-6Z", heat(9, 15) + heat(15, 15), "12 12")),};

// 文字カーソルの移動
const BEAM = line("M4 4h6M7 4v16M4 20h6"), BEAM_RIGHT = line("M14 4h6M17 4v16M14 20h6");
const jump = (label, ...parts) => [label, "移動前", "移動済み", parts.join("")];
export const caretMoves = {
  "caret-next": jump("次の文字へ", BEAM, filled("M13 7l8 5-8 5Z", "16 12")),
  "caret-previous": jump("前の文字へ", BEAM_RIGHT, filled("M11 7l-8 5 8 5Z", "8 12")),
  "caret-line-end": jump("行の終わりへ", BEAM, filled("M11 6.5l7.5 5.5-7.5 5.5Z", "14 12"), line("M22 6v12")),
  "caret-line-start": jump("行の始めへ", BEAM_RIGHT, filled("M13 6.5L5.5 12l7.5 5.5Z", "10 12"), line("M2 6v12")),
};

// 小さな再生窓の位置
const inset = (label, x, y, w = 8, h = 6) => [label, "未選択", "選択中", rect(2, 3, 20, 18, 2) + filledRect(x, y, w, h, 1)];
export const insetWindows = {
  "pip-top-left": inset("小窓を左上に", 5, 6),
  "pip-top-right": inset("小窓を右上に", 11, 6),
  "pip-bottom-left": inset("小窓を左下に", 5, 12),
  "pip-bottom-right": inset("小窓を右下に", 11, 12),
  "pip-center": inset("小窓を中央に", 8, 9),
  "pip-large": inset("小窓を大きく", 7, 7, 12, 11),
};

// 立てた電池の中に印
const CELL = "M8 4h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", CAP = line("M10 2h4");
const cell = (label, off, on, d) => [label, off, on, inverted(CELL, d, "12 13") + CAP];
export const batteryStates = {
  "battery-plus": cell("電池を足す", "追加前", "追加済み", "M12 10v6M9 13h6"),
  "battery-minus": cell("電池を減らす", "元のまま", "減らした", "M9 13h6"),
  "battery-check": cell("電池の点検", "未点検", "異常なし", "M9 13l2 2 4-4"),
  "battery-x": cell("電池が使えない", "使える", "故障", "M10 11l4 4M14 11l-4 4"),
  "battery-help": cell("電池の状態が不明", "取得中", "不明", "M10 11A2 2 0 1 1 12 13V14M12 17h.01"),
  "battery-heart": ["電池の健康状態", "未確認", "良好", knockout(CELL, heart(12, 13, 3.5), "12 13") + CAP],
};

// 温度の上げ下げ
const TUBE = area("M5 5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0Z") + dot(8, 17, 2);
const RISE = move({ sy: 3.5, o: "8 17" }, line("M8 17v-3")), FALL = erase("M8 17V6");
const degree = (label, off, on, mercury, ...parts) => [label, off, on, TUBE + mercury + parts.join("")];
export const temperatures = {
  thermometer: degree("温度計", "低い", "高い", RISE, line("M16 5h4M16 9h3M16 13h4")),
  "thermometer-up": degree("温度を上げる", "そのまま", "上げる", RISE, line("M18 15V5"), filled("M15 8l3-5 3 5Z", "18 6")),
  "thermometer-down": degree("温度を下げる", "そのまま", "下げる", FALL, line("M18 3v10"), filled("M15 10l3 5 3-5Z", "18 12")),
  "thermometer-sun": degree("暑さ", "平年並み", "暑い", RISE, filledCircle(18, 8, 2.5), line("M18 2v1M18 13v1M14 4l.5.5M22 4l-.5.5M14 12l.5-.5M22 12l-.5-.5")),
  "thermometer-snow": degree("寒さ", "平年並み", "寒い", FALL, line("M18 2v10M14 4.5l8 5M22 4.5l-8 5")),
};
