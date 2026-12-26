// 工具と工事。書式は controls.mjs と同じ
import { area, box, circle, disc, dot, draw, erase, fill, filled, filledRect, inverted, line, move, rect, show, turn } from "../parts.mjs";

const tool = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];
const HEX = "M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4Z";

export const tools = {
  // 手で使う
  wrench: ["修理", "故障中", "修理済み", turn(45, "12 12", filled("M9.5 2.8V7h5V2.8a5 5 0 0 1 0 9V20a2.5 2.5 0 0 1-5 0v-8.2a5 5 0 0 1 0-9Z", "12 14"))],
  hammer: ["工具", "片付け済み", "使用中", turn(45, "12 12", filled("M6 3.5h9L18 7v1H6Z", "12 6"), line("M11 8v13.5"))],
  screwdriver: ["組み立て", "未完成", "完成", turn(45, "12 12", inverted(box(8.7, 0.5, 6.6, 11, 2.4), "M12 4v4", "12 6"), line("M12 11.5V19M10.3 19h3.4l-.5 4h-2.4Z"))],
  pliers: tool("ペンチ",
    turn(-14, "12 9", move({ r: 14, o: "12 9" }, line("M10 2.5v4L12 9c2.5 3 3.4 6.5 3.4 12"))) + turn(14, "12 9", move({ r: -14, o: "12 9" }, line("M14 2.5v4L12 9c-2.5 3-3.4 6.5-3.4 12"))) + dot(12, 9, 1.8), "開く", "つかむ"),
  saw: tool("のこぎり", filled("M8 6.5h14v5.8l-2.8-.9v1.8l-2.8-.9v1.8l-2.8-.9V15l-2.8-.9v1.8L8 15Z", "14 10") + line("M8 5.5H5.5a3 3 0 0 0-3 3V14a3 3 0 0 0 3 3H8Z")),
  axe: tool("斧", turn(35, "12 12", line("M9.5 1v22"), filled("M9.5 4.5h3l5-2.5c2.7 3 2.7 8 0 11l-5-2.5h-3Z", "14 7.5"))),
  pickaxe: tool("つるはし", turn(45, "12 12", line("M12 7v16"), filled("M1.5 10.5C7 .7 17 .7 22.5 10.5 16.5 6.7 7.5 6.7 1.5 10.5Z", "12 5"))),
  drill: tool("電動ドリル", filled("M2.5 5h11A2.5 2.5 0 0 1 16 7.5V9a2.5 2.5 0 0 1-2.5 2.5h-4L11 17H5.5l-1-5.5h-2Z", "8 9") + rect(4, 17, 9, 4.5, 1) + line("M16 8.2h5.5") + draw("M18.5 5V4") + draw("M18.5 11.4v1"), "停止中", "回転中"),
  "tape-measure": tool("巻き尺", inverted(box(2.5, 5, 13, 13, 3), "M9 8.5a3 3 0 0 1 0 6 3 3 0 0 1 0-6Z", "9 11.5") + line("M12 18h5") + erase("M17 18v2.5") + draw("M17 18h5v2.5"), "巻き取り", "計測中"),
  "spirit-level": tool("水平器", move({ r: 14 }, turn(-14, "12 12", rect(2, 8, 20, 8, 1.5), line("M9 8v8M15 8v8"), move({ x: 5.5 }, dot(6.5, 12, 1.7)))), "傾いている", "水平"),

  // 留める・組む
  nail: ["釘打ち", "打つ前", "打ち込み済み", area("M2.5 14.5h19v7h-19Z") + move({ y: 9.3 }, line("M9 3.5h6M12 3.5v7.5"))],
  screw: ["ねじ", "ゆるい", "締めた", turn(45, "12 12", filled("M6.5 2.5h11L15 7H9Z", "12 4"), line("M12 7v15.5M9 11.5l6-1.8M9 15.5l6-1.8M9.5 19.3l5-1.5"))],
  "hex-nut": ["ナット", "ゆるい", "締めた", move({ r: 60 }, fill(HEX + disc(12, 12, 3)) + area(HEX) + circle(12, 12, 3.7))],
  toolbox: tool("工具箱", line("M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2") + inverted("M4.5 8h15l2 5v7h-19v-7Z", "M2.5 13.5h6M10.5 13.5h3M15.5 13.5h6M8.5 12v3.5M15.5 12v3.5", "12 14"), "空", "そろっている"),

  // 現場
  "hard-hat": ["安全帽", "未着用", "着用中",
    inverted("M4.5 16v-1.5a7.5 7.5 0 0 1 15 0V16Z", "M9.5 7.5V12M14.5 7.5V12", "12 13") + area("M2.5 16h19v3.5h-19Z")],
  "safety-goggles": ["保護めがね", "未着用", "着用中",
    inverted("M3.5 7.5h17A1.5 1.5 0 0 1 22 9v4.5a4 4 0 0 1-4 4h-2l-2-2.5h-4l-2 2.5H6a4 4 0 0 1-4-4V9a1.5 1.5 0 0 1 1.5-1.5Z", "M6 13l2-2M15.5 13l2-2", "12 12")],
  "safety-vest": ["安全ベスト", "未着用", "着用中", inverted("M8 2.5 4.5 5v5L3 12v9.5h18V12l-1.5-2V5L16 2.5l-4 6Z", "M12 9v12M4 16.5h16", "12 14")],
  stepladder: tool("脚立", filledRect(8, 2.5, 8, 3.5, 1) + move({ r: 17, o: "9.5 6" }, line("M9.5 6v15.5")) + move({ r: -17, o: "14.5 6" }, line("M14.5 6v15.5")) +
    move({ sx: 1.6, o: "12 11" }, line("M9.5 11h5")) + move({ sx: 2.1, o: "12 16" }, line("M9.5 16h5")), "たたむ", "立てる"),
  wheelbarrow: tool("手押し車", line("M2 5h3.2l3.3 10.5M14 15.5H8.5L7 20.5") + filled("M6 8h15.5l-4 6.5H8Z", "14 11") + circle(16.5, 18.6, 2.4) + show(line("M10 5h.01M13.5 4h.01M17 5h.01")), "空", "積載中"),
  "paint-can": tool("ペンキ", line("M5 9a7 6 0 0 1 14 0") + fill("M5 9h14v5a1.6 1.6 0 0 1-3.2 0v-.6a1.6 1.6 0 0 0-3.2 0V16a1.6 1.6 0 0 1-3.2 0v-2.6A2.2 2.2 0 0 0 5 13Z", "12 9") + rect(5, 9, 14, 12.5, 1.5), "未開封", "塗装中"),
};
