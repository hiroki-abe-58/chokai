// 職人の道具、設備、災害への備え、水辺の競技。書式は controls.mjs と同じ
import {
  box, circle, dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring, turn,
} from "../parts.mjs";
import { HOUSE_SHAPE } from "../shapes.mjs";

const tool = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];

export const tradeTools = {
  // 道具
  anvil: tool("鍛冶", filled("M2 6h20c0 4-3 6-7 6l1 5h2v3H7v-3h2l1-5C6 12 3 10 2 6Z", "12 10")),
  shovel: tool("シャベル", turn(45, "12 12", filled("M8 13h8v5l-4 5-4-5Z", "12 17") + line("M12 13V3M9 2h6"))),
  chainsaw: tool("チェーンソー", filledRect(2, 9, 9, 9, 1.5) + line("M4 9V6h5v3M11 11h9a2 2 0 0 1 0 5h-9") + draw("M13 8v.01") + draw("M16 8v.01") + draw("M19 8v.01")),
  "pocket-knife": tool("ポケットナイフ", filledRect(2, 13, 14, 6, 3) + move({ r: 90, o: "15 14" }, line("M15 14 4 10c0-2 3-3 5-3Z")), "たたむ", "開く"),
  "paint-gun": tool("塗装ガン", filled("M3 6h13v5h-5l1 9H7L6 11H3Z", "9 9") + line("M16 8h3") + draw("M22 4v.01") + draw("M22 8v.01") + draw("M22 12v.01")),
  jackhammer: tool("削岩機", line("M5 4h14M8 4v3M16 4v3") + filled("M8 7h8l-1 8H9Z", "12 11") + line("M12 15v7") + draw("M7 20l-2 1") + draw("M17 20l2 1")),
  hoist: tool("クレーンのフック", line("M12 2v6") + filled("M8 6h8v4H8Z", "12 8") + line("M12 10v3a4 4 0 1 1-4 4") + draw("M4 2h16"), "空", "つり上げ中"),
  "tower-crane": tool("クレーン", line("M7 22V4l14 4M7 8h15M4 22h6M3 8h4M3 8v3") + move({ y: 4 }, line("M18 8v4"), filledRect(16, 12, 4, 3, 0.5)), "停止中", "稼働中"),
  "survey-tripod": tool("測量", filledRect(7, 3, 9, 6, 1) + line("M16 6h3M12 9v4M12 13 7 22M12 13l5 9M12 13v7"), "測量前", "測量中"),
  "blueprint-roll": tool("設計図", inverted(box(2, 5, 17, 14, 1), "M6 9h6v6H6ZM12 12h4", "10 12") + line("M19 5a2 2 0 0 1 3 2v10a2 2 0 0 1-3 2")),
  "tape-roll": tool("養生テープ", circle(10, 11, 8) + filledCircle(10, 11, 3) + draw("M10 19h12")),

  // 水まわりと設備
  "water-pipe": tool("配管", filled("M2 5h9a6 6 0 0 1 6 6v7h-6v-6H2Z", "12 10") + line("M2 3v11M9 20h10"), "止水", "通水"),
  valve: tool("元栓", line("M2 16h20M12 16V8") + move({ r: 90, o: "12 6" }, line("M6 6h12")) + filled("M8 13h8v6H8Z", "12 16"), "閉", "開"),
  sprinkler: tool("散水機", filled("M9 14h6v7H9Z", "12 18") + line("M12 14v-3M5 21h14") + draw("M8 9C7 6 5 5 3 5") + draw("M12 8V3") + draw("M16 9c1-3 3-4 5-4"), "停止中", "散水中"),
  plunger: tool("ラバーカップ", line("M12 2v11") + filled("M6 19c0-4 2-6 6-6s6 2 6 6Z", "12 16") + line("M4 19h16")),
  "gas-cylinder": tool("ガスボンベ", inverted(box(6, 7, 12, 15, 4), "M6 13h12M6 17h12", "12 14") + line("M9 7V3h6v4M12 5h.01"), "閉栓", "開栓"),
  "ventilation-fan": tool("換気扇", rect(3, 3, 18, 18, 2) + move({ r: 90, o: "12 12" }, filled("M12 12C9 9 9 6 12 5c2 2 2 5 0 7Z", "12 8") + filled("M12 12c4-1 6 0 7 3-3 1-6 0-7-3Z", "16 13") + filled("M12 12c0 4-2 6-5 6-1-3 1-5 5-6Z", "9 15")), "停止中", "回転中"),
  "air-freshener": tool("芳香剤", inverted("M7 9h10l2 12H5Z", "M9 14h6", "12 15") + line("M9 9V6h6v3") + draw("M8 3V2") + draw("M12 3V1") + draw("M16 3V2")),
  incense: tool("お線香", filled("M5 14h14l-2 7H7Z", "12 17") + line("M9 14V8M12 14V7M15 14V8") + draw("M9 5V4") + draw("M12 4V2") + draw("M15 5V4"), "消えている", "たいている"),
};

const hazard = (label, body, off = "平常", on = "発生") => [label, off, on, body];

export const disasters = {
  tsunami: hazard("津波", filled("M2 21c1-9 5-16 13-16 4 0 6 3 6 5-2-2-6-2-7 1s2 8 8 10Z", "10 16") + line("M2 22h20")),
  wildfire: hazard("山火事", line("M2 21h20M6 21v-3M6 6 2 13h2l-2 5h8l-2-5h2Z") + filled("M16 7c1 3 5 5 5 9a4 4 0 0 1-9 1c0-3 2-3 2-5l2 1c-1-3-1-4 0-6Z", "16 17")),
  blackout: hazard("停電", inverted("M12 2a7 7 0 0 1 4 13v3H8v-3a7 7 0 0 1 4-13Z", "M13 6l-3 4h4l-3 4", "12 10") + line("M9 21h6") + draw("M3 3l18 18"), "通電", "停電"),
  "water-damage": hazard("漏水", line("M2 4h20M2 4v4h20V4") + filled("M12 11c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7Z", "12 17") + draw("M5 12v2") + draw("M19 12v2")),
  evacuation: hazard("避難誘導", dot(9, 4, 2) + line("M9 8 6 10l-2 3M9 8l3 3h3M9 8v5l-3 3-1 5M9 13l3 3v5") + draw("M15 6h6") + draw("M18 3l3 3-3 3"), "待機", "避難中"),
  "car-crash": hazard("交通事故", line("M3 18H1M9 18h6M1 18v-4l4-1 3-4h6l4 4 3 1v4h-2") + ring(6, 18, 2) + ring(18, 18, 2) + draw("M17 2v3") + draw("M22 4l-2 3") + draw("M12 3l2 3"), "無事故", "事故"),
  "building-crack": hazard("建物のひび", inverted(HOUSE_SHAPE, "M13 7l-3 5 4 2-2 6"), "異常なし", "要補修"),
};

const race = (label, body, off = "開始前", on = "競技中") => [label, off, on, body];

export const waterSports = {
  rowing: race("ボート", dot(11, 6, 2) + line("M11 9l-2 5h6M10 11h5l5 6") + filled("M2 15h20c-1 3-3 4-5 4H7c-2 0-4-1-5-4Z", "12 17")),
  "sail-surfing": race("ウインドサーフィン", filled("M10 2c7 4 9 9 9 13h-9Z", "13 11") + line("M10 2v17") + draw("M3 20c6 2 12 2 18 0")),
  paragliding: race("パラグライダー", filled("M2 9c2-8 18-8 20 0-6-3-14-3-20 0Z", "12 5") + line("M2 9l9 9M22 9l-9 9M12 7v8") + dot(12, 18, 2)),
  "jet-ski": race("水上バイク", filled("M2 15h12l3-4h3l2 4-3 4H5Z", "12 16") + line("M14 11l-3-4H8") + draw("M2 22h20")),
  "rubber-boat": race("ゴムボート", filled("M3 12h18a4 4 0 0 1-4 7H7a4 4 0 0 1-4-7Z", "12 15") + line("M8 12l3-9M9 6l3 1") + draw("M2 22h20"), "停泊中", "航行中"),
};
