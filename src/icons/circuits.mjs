// 電子部品と回路記号、実験と計測。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring, turn } from "../parts.mjs";
import { DROP } from "../shapes.mjs";

const part = (label, body, off = "通電なし", on = "通電中") => [label, off, on, body];
const lab = (label, body, off = "準備中", on = "実験中") => [label, off, on, body];

export const electronics = {
  resistor: part("抵抗", line("M1 12h4M19 12h4") + filledRect(5, 8, 14, 8, 1)),
  capacitor: part("コンデンサー", line("M1 12h8M15 12h8M9 4v16M15 4v16") + draw("M2 6h4") + draw("M4 4v4") + draw("M18 6h4")),
  diode: part("ダイオード", line("M1 12h6M17 12h6M17 5v14") + filled("M7 5v14l10-7Z", "10 12")),
  transistor: part("トランジスター", inverted(disc(12, 12, 8), "M9 8v8M11.5 11l4-3M11.5 13l4 3", "12 12") + line("M1 12h3M16 4V1M16 20v3"), "オフ", "オン"),
  inductor: part("コイル", line("M1 15h3M20 15h3M4 15a3 4 0 0 1 5 0 3 4 0 0 1 6 0 3 4 0 0 1 5 0") + draw("M4 7h16") + draw("M4 4h16")),
  "led-lamp": part("LED", filled("M6 13V9a6 6 0 0 1 12 0v4Z", "12 9") + line("M4 13h16M9 13v8M15 13v6") + draw("M3 5 1 3") + draw("M21 5l2-2"), "消灯", "点灯"),
  "toggle-switch": part("トグルスイッチ", filledRect(4, 13, 16, 8, 1) + move({ r: 60, o: "12 13" }, turn(-30, "12 13", line("M12 13V5") + dot(12, 4, 2))), "切", "入"),
  "push-button": part("押しボタン", line("M2 20h20M5 20v-6h14v6") + move({ y: 4 }, filled("M8 14V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5Z", "12 11")), "離す", "押す"),
  "dc-motor": part("モーター", inverted(disc(11, 12, 8), "M8 15V9l3 3 3-3v6", "11 12") + line("M19 12h4M5 21h12"), "停止中", "回転中"),
  potentiometer: part("可変抵抗", line("M1 17h4M19 17h4") + filledRect(5, 13, 14, 8, 1) + move({ x: 6 }, line("M9 3v7M7 8l2 2 2-2")), "弱", "強"),
  "logic-and": part("AND 回路", line("M1 8h4M1 16h4M19 12h4") + filled("M5 4h7a8 8 0 0 1 0 16H5Z", "11 12"), "偽", "真"),
  "logic-or": part("OR 回路", line("M1 8h5M1 16h5M20 12h3") + filled("M4 4c8 0 13 3 16 8-3 5-8 8-16 8 3-5 3-11 0-16Z", "12 12"), "偽", "真"),
  "logic-not": part("NOT 回路", line("M1 12h4M21 12h2") + filled("M5 4v16l11-8Z", "8 12") + ring(18, 12, 2), "偽", "真"),
  fuse: part("ヒューズ", filledRect(2, 8, 5, 8, 1) + filledRect(17, 8, 5, 8, 1) + line("M7 8h10M7 16h10M7 12h3M14 12h3") + draw("M10 12h4"), "切れた", "正常"),
  "ground-symbol": part("接地", line("M12 2v10M3 12h18") + draw("M6 16h12") + draw("M10 20h4"), "未接続", "接地済み"),
  oscilloscope: part("オシロスコープ", rect(2, 4, 20, 16, 2) + line("M2 12h2M17 9h2M17 15h2M14 4v16") + draw("M4 12c1-6 3-6 4 0s3 6 4 0"), "停止中", "計測中"),
  multimeter: part("テスター", inverted(box(5, 2, 14, 20, 2), "M8 6h8v3H8Z", "12 10") + move({ r: 90, o: "12 15" }, line("M12 15v-2")) + line("M9 19h.01M15 19h.01"), "オフ", "計測中"),
  "soldering-iron": part("はんだごて", turn(45, "12 12", filledRect(10, 0, 4, 10, 1), line("M12 10v3M10 13h4M12 13v8")) + draw("M3 16c-2-2 1-3 0-5"), "冷えている", "加熱中"),
  breadboard: part("ブレッドボード", rect(3, 2, 18, 20, 1.5) + line("M12 5v14M7 7h.01M7 11h.01M7 15h.01M17 7h.01M17 15h.01M17 19h.01") + draw("M7 19c0-6 10-2 10-8"), "配線前", "配線済み"),
};

export const laboratory = {
  "bunsen-burner": lab("ガスバーナー", filled("M12 2c3 3 4 4 4 6a4 4 0 0 1-8 0c0-2 1-3 4-6Z", "12 8") + line("M12 12v8M9 13h6M5 21h14M12 17h7"), "消火", "点火"),
  pipette: lab("ピペット", turn(45, "12 12", filled("M9 0h6v7H9Z", "12 4") + line("M7 8h10M10 8v9l2 5 2-5V8")) + draw("M2 20v2")),
  centrifuge: lab("遠心分離機", filled("M3 12h18v9H3Z", "12 17") + line("M5 12a7 7 0 0 1 14 0") + move({ r: 90, o: "12 8" }, line("M9 8h6")), "停止中", "回転中"),
  "filter-funnel": lab("ろうと", filled("M3 3h18l-7 9v5h-4v-5Z", "12 8") + draw("M12 19v.01") + draw("M12 22v.01"), "空", "ろ過中"),
  "test-tube-rack": lab("試験管立て", line("M2 21h20M2 10h3M10 10h4M19 10h3M3 10v11M21 10v11") + [7.5, 16.5].map((x) => line(`M${x - 2.5} 3v11a2.5 2.5 0 0 0 5 0V3`) + filled(`M${x - 2.5} 9h5v5a2.5 2.5 0 0 1-5 0Z`, `${x} 13`)).join("")),
  "lab-coat": lab("白衣", inverted("M8 2 3 5v13h3v4h12v-4h3V5l-5-3-4 6Z", "M12 9v12M15 14h2", "12 14"), "未着用", "着用中"),
  "magnetic-stirrer": lab("かき混ぜ機", filledRect(3, 16, 18, 5, 1) + line("M8 3v3l-2 8h12l-2-8V3M7 3h10") + move({ r: 180, o: "12 12" }, line("M10 12h4")), "停止中", "かき混ぜ中"),
  "balance-scale": lab("上皿はかり", filled("M4 12h16l2 9H2Z", "12 17") + line("M3 6h18M12 6v6M6 6a6 3 0 0 0 12 0")),
  pendulum: lab("振り子", line("M4 3h16") + move({ r: -60, o: "12 3" }, turn(30, "12 3", line("M12 3v12") + filledCircle(12, 18, 3))), "左", "右"),
  "newton-cradle": lab("衝突球", line("M2 3h20M9 3v11M14 3v11") + dot(9, 17, 2.5) + dot(14, 17, 2.5) + move({ r: -35, o: "19 3" }, line("M19 3v11"), dot(19, 17, 2.5)), "静止", "動作中"),
  "water-quality": lab("水質検査", inverted(DROP, "M9 14l2 2 4-4", "12 14"), "検査前", "良好"),
};
