// 地形、時間帯、細かな天気。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, inverted, line, move, ring } from "../parts.mjs";

const land = (label, body, off = "未訪問", on = "訪問済み") => [label, off, on, body];
const sky = (label, body, off = "予報なし", on = "予報あり") => [label, off, on, body];
// 空の低い位置に雨粒や霧を置けるよう、上に寄せた雲
const HIGH_CLOUD = "M7 14a4 4 0 0 1-1-8 6 6 0 0 1 11 1 4 4 0 0 1 0 7Z";

export const landforms = {
  desert: land("砂漠", filled("M1 20c4-6 7-6 11-2 3-4 7-4 11 2Z", "12 18") + ring(17, 7, 3) + line("M6 13V6M6 11H3V8M6 9h3V6")),
  cave: land("洞窟", inverted("M2 21C2 10 6 3 12 3s10 7 10 18Z", "M7 21v-4A5 5 0 0 1 17 17v4", "12 12")),
  lake: land("湖", line("M2 11 7 4l4 5 3-3 6 5") + filled("M2 17c0-4 20-4 20 0s-20 5-20 0Z", "12 17")),
  river: land("川", filled("M10 2h4c0 6-6 6-3 11 2 4 8 4 8 9H5c0-6 1-5 0-9C4 8 10 7 10 2Z", "10 14") + line("M18 5h.01M20 10h.01M3 5h.01")),
  oasis: land("オアシス", filled("M4 18c0-3 16-3 16 0s-16 4-16 0Z", "12 18") + line("M12 16c1-4 1-6-1-9M11 7C8 5 5 6 4 9M11 7c3-2 6-1 7 2M11 7c0-3-2-4-5-4M11 7c1-3 3-4 5-3")),
  geyser: land("間欠泉", filled("M3 21l4-6h10l4 6Z", "12 18") + draw("M12 15V4") + draw("M12 8C10 4 8 4 6 6") + draw("M12 8c2-4 4-4 6-2") + line("M9 12h.01M15 12h.01"), "休止中", "噴出中"),
  hill: land("丘", filled("M1 20c4-11 10-11 14 0Z", "8 17") + line("M12 14c4-5 8-3 11 6H1M8 12V6h4v3H8")),
};

export const daytime = {
  dawn: land("夜明け", line("M2 17h20M7 21h10") + filled("M7 17a5 5 0 0 1 10 0Z", "12 15") + draw("M12 9V3") + draw("M9 6l3-3 3 3"), "夜", "夜明け"),
  dusk: land("夕暮れ", line("M2 17h20M4 21h4M11 21h2M16 21h4") + filled("M7 17a5 5 0 0 1 10 0Z", "12 15") + draw("M12 3v6") + draw("M9 6l3 3 3-3"), "昼", "夕暮れ"),
  noon: land("正午", filledCircle(12, 9, 4) + line("M12 2v.01M5 9h.01M19 9h.01M7 4h.01M17 4h.01M3 21h18") + draw("M12 16v2"), "午前", "正午"),
  "full-moon": land("満月", inverted(disc(12, 12, 9.5), "M8 9h.01M14 7h.01M10 15h.01M16 14h.01M13 11h.01", "12 12"), "欠けている", "満月"),
};

export const forecast = {
  drizzle: sky("霧雨", filled(HIGH_CLOUD, "12 10") + line("M7 18h.01M12 18h.01M17 18h.01") + draw("M9 21v.01") + draw("M14 21v.01")),
  haze: sky("もや", filledCircle(12, 7, 3.5) + line("M4 14h16M2 18h8M14 18h8M6 22h12")),
  "freezing-rain": sky("着氷性の雨", filled(HIGH_CLOUD, "12 10") + line("M7 18v3M17 18v3") + draw("M12 17v5") + draw("M10 18l4 3") + draw("M14 18l-4 3")),
  windsock: sky("吹き流し", line("M4 2v20") + inverted("M4 4l17 3v6L4 16Z", "M10 5v10M16 6v8", "10 10"), "無風", "強風"),
  barometer: sky("気圧計", ring(12, 12, 9.5) + move({ r: -90, o: "12 13" }, line("M12 13l4-4")) + dot(12, 13, 1.5) + line("M5 12h.01M12 5h.01M19 12h.01M9 18h6"), "高気圧", "低気圧"),
  icicle: sky("つらら", line("M2 3h20") + filled("M4 3h4l-2 9Z", "6 6") + filled("M10 3h4l-2 15Z", "12 8") + filled("M16 3h4l-2 11Z", "18 6") + draw("M12 21v.01")),
};
