// 道路と標識、働く車。書式は controls.mjs と同じ
import { area, box, circle, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect } from "../parts.mjs";

export const wheels = (...xs) => xs.map((x) => filledCircle(x, 18, 2.5)).join("");
const ROUND = disc(12, 12, 9.5);
export const ride = (label, body, off = "停車中", on = "走行中") => [label, off, on, body];

export const traffic = {
  // 標識
  "stop-sign": ["一時停止", "通過できる", "止まれ", inverted("M2 4h20L12 21Z", "M9 9h6", "12 10")],
  "no-entry": ["進入禁止", "通行できる", "進入禁止", knockout(ROUND, box(6, 10, 12, 4, 0.5), "12 12")],
  "speed-limit": ["制限速度", "制限なし", "制限あり", inverted(ROUND, "M6 9h3v3H7M9 12v3H6M14 9h3v6h-3Z")],
  "one-way": ["一方通行", "両方向", "一方向", inverted(box(1, 7, 22, 10, 2), "M5 12h13M15 9l3 3-3 3")],
  "u-turn": ["Uターン", "直進", "引き返す", hide(line("M12 21V3M7 8l5-5 5 5")) + draw("M17 21V9a5 5 0 0 0-10 0v7") + draw("M3 12l4 4 4-4")],
  crosswalk: ["横断歩道", "待つ", "渡る", dot(13, 3, 2) + line("M12 7l-4 3M12 7v4l3 4M12 11l-3 4M12 7l4 3") + [3, 9, 15].map((x) => filledRect(x, 18, 4, 4, 0.5)).join("")],
  "railway-crossing": ["踏切", "開いている", "閉まっている", line("M5 4v18M2 22h6M2 3l6 5M8 3 2 8") + move({ r: 60, o: "5 16" }, line("M5 16l8-14")) + dot(5, 16, 2.5)],
  road: ["道路", "通行止め", "通行可", inverted("M8 3h8l5 18H3Z", "M12 6v1M12 11v2M12 17v1")],
  tunnel: ["トンネル", "閉鎖中", "通行可", area("M2 21v-8a10 10 0 0 1 20 0v8Z") + filled("M7 21v-7a5 5 0 0 1 10 0v7Z", "12 17")],
  "toll-gate": ["料金所", "閉まっている", "通過できる", filledRect(3, 9, 6, 12, 1) + line("M2 21h20") + move({ r: -65, o: "9 13" }, line("M9 13h12"))],
  "parking-meter": ["駐車料金", "未払い", "支払い済み", inverted("M6 9a6 6 0 0 1 12 0v5H6Z", "M9 9h6", "12 9") + line("M12 14v8M9 22h6")],

  // 車のしくみ
  tire: ["タイヤ", "交換前", "交換済み", circle(12, 12, 9.5) + filledCircle(12, 12, 4) + line("M12 3v2M12 19v2M3 12h2M19 12h2")],
  "car-key": ["車のかぎ", "施錠中", "解錠済み", inverted("M7 9h10v10a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z", "M11 13h2M11 17h2", "12 15") + line("M10 9V2h4v7M14 4h2")],
  headlight: ["前照灯", "消灯", "点灯", filled("M12 4h2a8 8 0 0 1 0 16h-2c-3-5-3-11 0-16Z", "15 12") + draw("M8 6 2 5") + draw("M7 12H2") + draw("M8 18l-6 1")],
  engine: ["エンジン", "停止中", "始動", filled("M6 8h9l2 3h3v7h-3l-2 2H8l-2-3H4v-6h2Z", "12 14") + line("M10 8V4M7 4h6M2 11v6M22 11v7")],
  "car-battery": ["車の電池", "放電", "充電済み", inverted(box(2, 7, 20, 13, 1.5), "M6 13h4M15 13h4M17 11v4", "12 14") + line("M6 7V4M18 7V4")],
  seatbelt: ["座席ベルト", "未着用", "着用中", circle(12, 5, 3) + line("M5 21v-5a7 5 0 0 1 14 0v5") + draw("M17 11 7 21")],
  "car-wash": ["洗車", "洗う前", "洗車中", line("M4 19H2v-4l5-1 3-4h6l3 4 3 1v4h-2M10 19h4") + wheels(7, 17) + draw("M6 2v3") + draw("M12 2v3") + draw("M18 2v3")],

  // 働く車と乗り物
  excavator: ride("ショベルカー", filledRect(2, 16, 13, 5, 2.5) + rect(4, 8, 7, 8, 1) + move({ r: 15, o: "11 10" }, line("M11 11l4-7 5 6"), filled("M16 11h6l-1 4h-4Z", "19 13")), "待機中", "掘削中"),
  bulldozer: ride("ブルドーザー", filledRect(2, 15, 14, 6, 3) + line("M4 15v-4h3V5h6l2 10") + move({ x: 1 }, line("M20 10v11M16 18h4")), "待機中", "整地中"),
  "dump-truck": ride("ダンプカー", move({ r: -20, o: "3 15" }, filled("M1 7h12l1 7H3Z", "8 11")) + line("M10 18h4M15 15V8h3l4 4v6h-2") + wheels(7, 17), "走行中", "荷下ろし中"),
  "steam-locomotive": ride("蒸気機関車", filledRect(3, 9, 10, 6, 1) + rect(13, 4, 8, 11, 1) + line("M7 9V5M5 5h4M16 8h2") + wheels(6, 12, 18) + draw("M4 2h2") + draw("M9 2h3")),
  monorail: ride("モノレール", inverted("M9 2h6a4 4 0 0 1 4 4v9H5V6a4 4 0 0 1 4-4Z", "M9 7h6M8 11h.01M16 11h.01", "12 9") + line("M10 18v4M14 18v4")),
  camper: ride("キャンピングカー", line("M4 18H2V6h14l6 6v6h-2M10 18h4M16 6v6h6") + filledRect(5, 9, 7, 4, 1) + wheels(7, 17)),
  "sports-car": ride("スポーツカー", line("M4 18H2v-4l5-1 4-4h6l3 4 2 1v4h-2M10 18h4M7 13h13") + wheels(7, 17) + draw("M1 6h6") + draw("M3 9h3")),
  "trailer-truck": ride("トレーラー", filledRect(1, 5, 13, 10, 1) + line("M12 18h4M17 15V9h2l4 4v5") + wheels(4, 9, 19)),
  speedboat: ride("モーターボート", filled("M2 12h20l-4 6H5Z", "12 15") + line("M8 12l3-5h6") + draw("M2 21c3-1 4-1 7 0s4 1 7 0 4-1 6 0"), "停泊中", "航行中"),
  submarine: ride("潜水艦", inverted(box(2, 10, 17, 9, 4.5), "M7 14.5h.01M11 14.5h.01M15 14.5h.01", "10 14") + line("M12 10V4h4M22 11v7"), "浮上中", "潜航中"),
  canoe: ride("カヌー", filled("M1 13c5 3 17 3 22 0-1 5-4 7-11 7S2 18 1 13Z", "12 17") + move({ r: 25, o: "12 13" }, line("M12 14V3M10 3h4v3h-4Z")), "岸", "漕いでいる"),
  airship: ride("飛行船", filled("M2 9c1-4 5-6 10-6s9 3 10 6c-1 3-5 6-10 6S3 13 2 9Z", "12 9") + line("M8 15l1 5h6l1-5") + line("M4 5 1 3M4 13l-3 2"), "係留中", "飛行中"),
  parachute: ride("パラシュート", inverted("M2 11a10 9 0 0 1 20 0Z", "M8 10.5A10 10 0 0 1 12 3A10 10 0 0 1 16 10.5", "12 7") + line("M2 11l8 7M22 11l-8 7") + filledRect(9, 17, 6, 5, 1), "たたんである", "降下中"),
};
