// 競技・回路・景色・文房具の追加分。書式は controls.mjs と同じ
import { box, circle, draw, filled, filledCircle, filledRect, inverted, line, move, rect, turn } from "../parts.mjs";

const race = (label, body, off = "開始前", on = "競技中") => [label, off, on, body];
const part = (label, body, off = "切", on = "入") => [label, off, on, body];
const land = (label, body) => [label, "未訪問", "訪問済み", body];
const tool = (label, body) => [label, "使用前", "使用中", body];
const head = (cx, cy) => filledCircle(cx, cy, 2);
// 画面に映した波形
const scope = (label, wave) => part(label, inverted(box(2, 4, 20, 16, 2), wave, "12 12"), "停止", "出力中");

export const contests = {
  javelin: race("やり投げ", line("M2 8 20 2") + head(12, 8) + line("M12 11v5M12 16l-4 6M12 16l4 6M12 12l5-3V4") + draw("M2 13h5") + draw("M2 17h4")),
  "shot-put": race("砲丸投げ", move({ x: 2, y: -2 }, filledCircle(18, 6, 2.5)) + head(10, 6) + line("M10 9v6M10 15l-4 7M10 15l5 7M10 11h5l1-2")),
  "judo-uniform": race("柔道着", line("M8 3 3 6v7h3v8h12v-8h3V6l-5-3M8 3l4 7 4-7") + filledRect(6, 13, 12, 3, 0) + line("M12 16l-2 4M12 16l2 4")),
  squash: race("スカッシュ", filled("M9 2c4 0 6 3 6 6s-3 6-5 6-6-2-6-6 2-6 5-6Z", "9 8") + line("M11 14l5 8") + filledCircle(19, 8, 2)),
  "push-up": race("腕立て伏せ", line("M2 21h20") + move({ y: 3 }, head(19, 9), line("M3 16l13-5")) + line("M15 12v7M3 19v-1"), "上げる", "下げる"),
  "sit-up": race("腹筋運動", line("M2 21h20M22 18l-5-5-5 6H8") + move({ r: 35, o: "9 19" }, line("M9 18 5 12"), head(4, 8)), "下げる", "起こす"),
  squat: race("スクワット", move({ y: 3 }, head(11, 4), line("M11 8l-3 5M11 9h7")) + line("M8 15h7l-2 6h3"), "立つ", "しゃがむ"),
  "exercise-bike": race("エアロバイク", filledCircle(7, 16, 4) + line("M7 16l5-8h6M18 8l-2-5h3M12 8 9 5H6M3 22h17M16 22l2-14"), "休憩", "運動中"),
  "swim-cap": race("水泳帽とゴーグル", filled("M3 12a9 9 0 0 1 18 0Z", "12 8") + rect(4, 14, 6, 5, 2) + rect(14, 14, 6, 5, 2) + line("M10 16h4"), "外す", "着ける"),
};

export const circuitParts = {
  "logic-nand": part("NAND 回路", line("M1 8h4M1 16h4") + filled("M5 4h5a8 8 0 0 1 0 16H5Z", "10 12") + circle(20.5, 12, 1.5), "偽", "真"),
  "logic-nor": part("NOR 回路", line("M1 8h5M1 16h5") + filled("M4 4c8 0 11 3 13 8-2 5-5 8-13 8 3-5 3-11 0-16Z", "10 12") + circle(20.5, 12, 1.5), "偽", "真"),
  "logic-xor": part("XOR 回路", line("M1 4c3 5 3 11 0 16M20 12h3") + filled("M5 4c8 0 12 3 15 8-3 5-7 8-15 8 3-5 3-11 0-16Z", "11 12"), "偽", "真"),
  "sine-wave": scope("正弦波", "M5 12A3.5 3.5 0 0 1 12 12A3.5 3.5 0 0 0 19 12"),
  "square-wave": scope("矩形波", "M5 15h3V9h4v6h4V9h3"),
  "sawtooth-wave": scope("のこぎり波", "M5 15l6-6v6l6-6v6h2"),
  "piezo-buzzer": part("電子ブザー", filledCircle(12, 9, 6) + line("M9 15v7M15 15v7") + draw("M3 5a9 9 0 0 0 0 8") + draw("M21 5a9 9 0 0 1 0 8"), "無音", "鳴動中"),
  "seven-segment": part("7セグ表示器", line("M4 2h16v20H4Z") + draw("M9 6h6") + draw("M15 6v6") + line("M9 12h6M9 12v6h6"), "消灯", "点灯"),
  "battery-holder": part("電池ボックス", line("M2 5h20v14H2ZM2 12h20") + filledRect(6, 7, 11, 3, 0.5) + filledRect(6, 14, 11, 3, 0.5), "空", "装着"),
  relay: part("リレー", line("M2 18h5M17 18h5") + move({ r: 25, o: "7 18" }, line("M7 18l9-5")) + filledRect(6, 3, 12, 6, 1), "開", "閉"),
};

export const sceneries = {
  forest: land("森", filled("M7 2l5 8h-2l3 6H1l3-6H2Z", "7 11") + line("M7 16v6M15 10l2-4 5 8h-2l2 4h-6M18 18v4M3 22h19")),
  crater: land("火口", filled("M1 21 7 9c3 3 7 3 10 0l6 12Z", "12 16") + line("M7 9c0-3 10-3 10 0")),
  "snow-mountain": land("雪山", line("M1 21 12 3l11 18Z") + filled("M12 3l5 8-3 2-2-2-2 2-3-2Z", "12 8")),
  "sandy-beach": land("砂浜", filled("M2 21c1-7 8-9 20-9v9Z", "14 17") + line("M2 13c2-2 3-2 5 0M2 8c2-2 4-2 6 0s4 2 6 0 4-2 8 0")),
  "rice-terrace": land("棚田", filled("M2 21v-4h20v4Z", "12 19") + line("M5 17v-4h17M9 13V9h13M13 9V5h9")),
  "sunrise-sea": land("海から昇る日", move({ y: -3 }, filled("M6 14a6 6 0 0 1 12 0Z", "12 12")) + line("M2 17c2-2 4-2 6 0s4 2 6 0 4-2 8 0M2 21c2-2 4-2 6 0s4 2 6 0 4-2 8 0")),
  "forest-path": land("森の小道", line("M10 22c0-5 5-5 4-10M18 22c0-4 2-5 0-10") + filled("M5 3l5 10H1Z", "5 9") + line("M5 13v4") + filled("M20 1l3 7h-6Z", "20 6")),
};

export const deskTools = {
  "marker-pen": tool("油性マーカー", turn(45, "12 12", filledRect(8, 6, 8, 16, 1), line("M10 6V3l4-2v5M8 13h8"))),
  "t-square": tool("T定規", inverted("M3 2h18v4H3Z", "M7 4h.01M12 4h.01M17 4h.01", "12 4") + line("M10 6v16h4V6")),
  "memo-pad": tool("メモ帳", rect(4, 4, 16, 18, 1) + line("M8 2v4M12 2v4M16 2v4") + draw("M8 11h8") + draw("M8 16h5")),
  "ring-notebook": tool("リングノート", inverted("M6 2h15v20H6Z", "M10 8h7M10 12h4", "13 12") + line("M3 6h5M3 12h5M3 18h5")),};
