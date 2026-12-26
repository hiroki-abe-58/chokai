// 数字の桁、荷物、音符、ひび、組み立てなどの細かな題材。書式は controls.mjs と同じ
import { circle, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show, turn } from "../parts.mjs";

const zero = (x) => rect(x, 3, 5, 9, 2.5);
const DIGITS = dot(3.5, 12, 1.5) + zero(8);
export const digitPlaces = {
  "decimal-increase": ["小数の桁を増やす", "一桁", "二桁", DIGITS + show(zero(16)) + line("M5 19h14M16 16l3 3-3 3")],
  "decimal-decrease": ["小数の桁を減らす", "二桁のまま", "一桁にした", DIGITS + hide(zero(16)) + line("M19 19H5M8 16l-3 3 3 3")],
};

export const openedGoods = {
  "package-ajar": ["箱を開ける", "閉じた箱", "開いた箱",
    line("M5 11v10h14V11M10 16h4") + move({ r: -125, o: "5 11" }, line("M5 11h7")) + move({ r: 125, o: "19 11" }, line("M19 11h-7"))],
  "parcel-pile": ["荷物の山", "二つ", "三つ", rect(2, 13, 8, 8, 1) + rect(14, 13, 8, 8, 1) + line("M6 13v3M18 13v3") + filledRect(8, 2, 8, 8, 1)],
  "save-all": ["すべて保存", "一部だけ", "すべて済み",
    line("M2 16V4a2 2 0 0 1 2-2h11") + inverted("M6 8a2 2 0 0 1 2-2h9l5 5v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z", "M10 22v-6h8v6", "14 14")],
  "file-stack": ["重ねたファイル", "一枚", "三枚", filled("M10 2h7l5 5v7H10Z", "16 8") + draw("M6 6v12h12") + draw("M2 10v12h12")],
};

export const smallScenes = {
  dam: ["ダム", "ためる", "放流", line("M2 8h4M2 13h4M2 18h4") + filled("M9 3h4l4 18H9Z", "12 14") + draw("M15 5c5 1 6 6 6 16")],
  "bass-clef": ["ヘ音記号", "低音なし", "低音あり", line("M5 10a6 6 0 1 1 11-2c0 6-4 10-11 13") + filledCircle(8, 10, 3.2) + dot(20.5, 6, 1.5) + dot(20.5, 11, 1.5)],
  "sixteenth-notes": ["16分音符", "弱く", "強く", line("M9 18V5l12-2v13M9 10l12-2") + filledCircle(6, 18, 3) + filledCircle(18, 16, 3)],
  "egg-crack": ["ひびの入った卵", "割れていない", "割れた", line("M12 2C8 2 4 9 4 14a8 8 0 0 0 16 0c0-5-4-12-8-12Z") + draw("M4 13l4-2 3 3 3-3 3 3 3-1")],
  "house-crack": ["ひびの入った家", "無傷", "ひび割れ", line("M2 11l10-8 10 8M5 9v12h14V9") + draw("M13 8l-3 4 4 2-3 7")],
  "code-blocks": ["命令の部品を組む", "離れている", "つながった",
    line("M3 2h4l2 2h3l2-2h7v6h-7l-2 2H9L7 8H3Z") + move({ y: -6 }, line("M3 14h4l2 2h3l2-2h4v6h-4l-2 2H9l-2-2H3Z"))],
  "pinwheel-loader": ["羽根の待機表示", "停止", "回転中", circle(12, 12, 10) + move({ r: 60, o: "12 12" }, ...[0, 120, 240].map((deg) => turn(deg, "12 12", line("M12 12a5 5 0 0 1 9-3"))))],
};
