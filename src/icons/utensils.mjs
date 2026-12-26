// 食器と調理道具の追加分。書式は controls.mjs と同じ
import {
  box, disc, dot, draw, filled, filledCircle, inverted, knockout, line, move, rect, ring,
} from "../parts.mjs";

const tool = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];

export const utensils = {
  // 食器
  fork: tool("食事のフォーク", line("M12 12v10") + filled("M8 2v6a4 4 0 0 0 8 0V2", "12 8") + line("M12 2v6")),
  plate: tool("お皿", ring(12, 12, 9.5) + filledCircle(12, 12, 5), "空", "盛り付け済み"),
  mug: tool("マグカップ", inverted("M4 4h12v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z", "M8 9h4", "10 13") + line("M16 8h2a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2")),
  tumbler: tool("タンブラー", rect(5, 3, 14, 4, 1) + inverted("M6 7h12l-2 15H8Z", "M7 13h10", "12 16")),
  "wine-glass": tool("ワイングラス", line("M7 2h10c1 8-1 12-5 12S6 10 7 2ZM12 14v8M8 22h8") + filled("M7 7h10c0 5-2 7-5 7s-5-2-5-7Z", "12 10"), "空", "注いだ"),
  "cake-stand": tool("ケーキ台", filled("M4 13a8 9 0 0 1 16 0Z", "12 9") + line("M2 13h20M12 13v7M7 21h10M12 4V2")),
  // 下ごしらえ
  grater: tool("おろし金", knockout("M7 5h10l2 17H5Z", [[9.5, 10], [14.5, 10], [12, 13.5], [9, 17], [15, 17]].map(([x, y]) => disc(x, y, 1.1)).join(""), "12 14") + line("M9 5V2h6v3")),
  strainer: tool("ざる", inverted("M3 9h18a9 10 0 0 1-18 0Z", "M8 12h.01M12 12h.01M16 12h.01M10 15h.01M14 15h.01", "12 13") + line("M1 9h22M9 21h6")),
  "mortar-pestle": tool("すり鉢", filled("M3 11h18c0 6-3 10-6 10H9c-3 0-6-4-6-10Z", "12 15") + move({ r: -24, o: "12 11" }, line("M13 11l5-9"))),
  "pepper-mill": tool("こしょうひき", filled("M8 11h8l1 11H7Z", "12 17") + line("M10 11V8h4v3") + move({ r: 90, o: "12 5" }, line("M8 5h8")) + dot(12, 5, 2)),
  "cookie-cutter": tool("型抜き", ring(12, 12, 9.5) + filled("M12 6l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z", "12 12")),
  "pastry-bag": tool("絞り袋", filled("M4 3h16l-7 14h-2Z", "12 8") + line("M11 17v3h2v-3") + draw("M12 23v.01")),
  tongs: tool("トング", move({ r: 10, o: "12 3" }, line("M12 3C8 8 7 14 9 21")) + move({ r: -10, o: "12 3" }, line("M12 3c4 5 5 11 3 18")) + dot(12, 3, 1.5), "開く", "つかむ"),

  // 火と温度
  wok: tool("中華鍋", filled("M2 10h16c0 6-4 9-8 9s-8-3-8-9Z", "10 14") + line("M18 11l5-3") + draw("M7 7V4") + draw("M12 7V4")),
  steamer: tool("せいろ", inverted(box(3, 8, 18, 12, 1.5), "M3 14h18M8 11h.01M16 11h.01M8 17h.01M16 17h.01", "12 14") + line("M6 8V6h12v2") + draw("M9 3V1") + draw("M15 3V1"), "蒸す前", "蒸し中"),
  "pressure-cooker": tool("圧力鍋", filled("M4 10h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z", "12 15") + line("M4 10a8 5 0 0 1 16 0M1 13h3M20 13h3") + dot(12, 4, 1.5) + draw("M8 2v.01") + draw("M16 2v.01"), "減圧", "加圧中"),};
