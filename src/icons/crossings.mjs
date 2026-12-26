// 枠や線をまたぐ矢印と、パネルの開け閉め、行と列の操作。書式は controls.mjs と同じ
import { box, disc, dotted, draw, fill, filled, hide, line, rect, show, solid, turn } from "../parts.mjs";

const TURNS = [["right", "右", 0], ["down", "下", 90], ["left", "左", 180], ["up", "上", 270]];
// 右向きに描いた絵を4方向に回す
const everyWay = (prefix, label, off, on, body) =>
  Object.fromEntries(TURNS.map(([way, ja, deg]) => [`${prefix}-${way}`, [label(ja), off, on, turn(deg, "12 12", body)]]));

// 向かう側の辺が開いた箱
const OPEN_BOX = line("M14 5.5V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-.5");
export const boxArrows = {
  ...everyWay("leave-box", (ja) => `枠から${ja}へ出る`, "中", "外", OPEN_BOX + line("M7 12h7.5") + filled("M15 7.5v9l7-4.5Z", "17 12")),
  ...everyWay("enter-box", (ja) => `枠へ${ja}側から入る`, "外", "中", OPEN_BOX + line("M22 12h-8.5") + filled("M13 7.5v9L6 12Z", "11 12")),
  ...everyWay("from-edge", (ja) => `端から${ja}へ離れる`, "未選択", "選択中", line("M3 4v16M7 12h6") + filled("M13.5 6.5v11L21.5 12Z", "16 12")),
};

const plain = (label, d) => [label, "未選択", "選択中", line(d[0]) + filled(d[1], d[2])];
export const slantedArrows = {
  "arrow-down-right": plain("右下への矢印", ["M4 4l9 9", "M19.5 9v10.5H9Z", "16 16"]),
  "arrow-down-left": plain("左下への矢印", ["M20 4l-9 9", "M4.5 9v10.5H15Z", "8 16"]),
  "arrow-up-left": plain("左上への矢印", ["M20 20l-9-9", "M4.5 15V4.5H15Z", "8 8"]),
  "arrows-diagonal": ["右上と左下の矢印", "未選択", "選択中", line("M9.5 14.5l5-5") + filled("M21 11V3h-8Z", "18 6") + filled("M3 13v8h8Z", "6 18")],
  "arrows-diagonal-down": ["左上と右下の矢印", "未選択", "選択中", line("M9.5 9.5l5 5") + filled("M3 11V3h8Z", "6 6") + filled("M21 13v8h-8Z", "18 18")],
};

const AXIS = line("M3 12h18");
const both = (above, below) => AXIS + filled(above, "12 5") + filled(below, "12 19");
const CLOSING = both("M6.5 2.5h11L12 8.5Z", "M6.5 21.5h11L12 15.5Z");
const OPENING = both("M6.5 8.5h11L12 2.5Z", "M6.5 15.5h11L12 21.5Z");
export const axisArrows = {
  "fold-vertical": ["上下からたたむ", "広げている", "たたんでいる", CLOSING],
  "fold-horizontal": ["左右からたたむ", "広げている", "たたんでいる", turn(90, "12 12", CLOSING)],
  "spread-vertical": ["線から上下へ広げる", "たたんでいる", "広げている", OPENING],
  "spread-horizontal": ["線から左右へ広げる", "たたんでいる", "広げている", turn(90, "12 12", OPENING)],
};

const SIDES = [["left", "左", 0], ["top", "上", 90], ["right", "右", 180], ["bottom", "下", 270]];
const sidePanel = (chevron) => rect(3, 3, 18, 18, 2) + line(`M9 3v18${chevron}`) + fill(box(3, 3, 6, 18, 2), "3 12");
export const panelMoves = Object.fromEntries(SIDES.flatMap(([side, ja, deg]) => [
  [`panel-${side}-open`, [`${ja}の枠を引き出す`, "隠れている", "出ている", turn(deg, "12 12", sidePanel("M13.5 8.5 17 12l-3.5 3.5")), true]],
  [`panel-${side}-close`, [`${ja}の枠をしまう`, "隠れている", "出ている", turn(deg, "12 12", sidePanel("M16.5 8.5 13 12l3.5 3.5")), true]],
]));

const SHEET = rect(3, 3, 18, 18, 2);
export const cellMoves = {
  "select-row": ["行を選ぶ", "未選択", "選択中", SHEET + line("M3 9h18M3 15h18") + fill(box(3, 9, 18, 6, 0.1), "12 12")],
  "select-column": ["列を選ぶ", "未選択", "選択中", SHEET + line("M9 3v18M15 3v18") + fill(box(9, 3, 6, 18, 0.1), "12 12")],
  "select-cell": ["セルを選ぶ", "未選択", "選択中", SHEET + line("M3 9h18M3 15h18M9 3v18M15 3v18") + solid(disc(12, 12, 1.2)) + fill(box(9, 9, 6, 6, 0.1), "12 12")],
  "table-header": ["表の見出し行", "なし", "あり", SHEET + line("M3 9h18M12 9v12") + fill(box(3, 3, 18, 6, 2), "12 6")],
  "table-first-column": ["表の見出し列", "なし", "あり", SHEET + line("M9 3v18M9 12h12") + fill(box(3, 3, 6, 18, 2), "6 12")],
  "table-total-row": ["合計の行", "なし", "あり", SHEET + line("M3 15h18M12 3v12") + fill(box(3, 15, 18, 6, 2), "12 18")],
  "split-cell": ["セルを分割", "1つ", "分割済み", rect(3, 5, 18, 14, 2) + draw("M12 5v14") + line("M6.5 12h.01M17.5 12h.01")],
  "delete-row": ["行を削除", "削除前", "削除済み", rect(3, 3, 18, 6, 1.5) + hide(rect(3, 14, 18, 6, 1.5)) + show(line("M9 14l6 6M15 14l-6 6"))],
  "delete-column": ["列を削除", "削除前", "削除済み", rect(3, 3, 6, 18, 1.5) + hide(rect(14, 3, 6, 18, 1.5)) + show(line("M14 9l6 6M20 9l-6 6"))],
  "insert-row-above": ["上に行を挿入", "挿入前", "挿入済み", rect(3, 14, 18, 7, 1.5) + line("M12 2v7M8.5 5.5h7") + fill(box(3, 14, 18, 7, 1.5), "12 21")],
  "insert-column-left": ["左に列を挿入", "挿入前", "挿入済み", rect(14, 3, 7, 18, 1.5) + line("M2 12h7M5.5 8.5v7") + fill(box(14, 3, 7, 18, 1.5), "21 12")],
  "row-height": ["表の行の高さ", "標準", "変更済み", line("M3 2h18M3 22h18") + filled("M7 9.8 12 5.3l5 4.5Z", "12 8") + filled("M7 14.2l5 4.5 5-4.5Z", "12 16")],
  "column-width": ["列の幅", "標準", "変更済み", line("M2 3v18M22 3v18") + filled("M9.8 7 5.3 12l4.5 5Z", "8 12") + filled("M14.2 7l4.5 5-4.5 5Z", "16 12")],
};

const LINES = (ys) => line(ys.map((y) => `M3 ${y}h18`).join(""));
export const listMoves = {
  "list-start": ["先頭に追加", "追加前", "追加済み", LINES([15, 21]) + dotted("M12 6h9", 3) + filled("M3 1.5 9 6l-6 4.5Z", "5 6")],
  "list-end": ["末尾に追加", "追加前", "追加済み", LINES([3, 9]) + dotted("M12 18h9", 3) + filled("M3 13.5 9 18l-6 4.5Z", "5 18")],
  "list-between": ["間に差し込む", "追加前", "追加済み", LINES([3, 21]) + dotted("M12 12h9", 3) + filled("M3 7.5 9 12l-6 4.5Z", "5 12")],};
