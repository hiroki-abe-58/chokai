// 乗り物、街の施設、投票や行事の追加分。書式は controls.mjs と同じ
import { dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring, turn } from "../parts.mjs";
import { BOLT } from "../shapes.mjs";

const ride = (label, body, off = "停止中", on = "運行中") => [label, off, on, body];
const wheels = (...xs) => xs.map((x) => ring(x, 18, 2)).join("");

export const vehicles = {
  "cruise-ship": ride("クルーズ船", filled("M1 15h22l-3 6H5Z", "12 18") + line("M4 15v-4h15v4M7 11V7h9v4M10 7V3h3v4M8 13h.01M12 13h.01M16 13h.01"), "停泊中", "航海中"),
  "oil-tanker": ride("タンカー", filled("M1 13h22l-3 7H4Z", "12 16") + line("M17 13V6h4v7M4 13v-3h3v3M9 13v-3h3v3"), "停泊中", "航海中"),
  tugboat: ride("引き船", filled("M2 14h20l-2 6H5Z", "12 17") + line("M7 14V8h8v6M10 8V3h3v5M15 10h3v4"), "停泊中", "けん引中"),
  glider: ride("グライダー", filled("M1 9l22-4-9 6 1 9-4-7-5 1Z", "13 9") + draw("M3 18h5") + draw("M2 21h7"), "駐機中", "滑空中"),
  "space-capsule": ride("宇宙カプセル", inverted("M9 3h6l5 14H4Z", "M10 9h4v3h-4Z", "12 11") + line("M4 17c2 4 14 4 16 0") + draw("M9 21v1") + draw("M15 21v1"), "待機中", "帰還中"),
  "cement-mixer": ride("ミキサー車", filled("M3 5l9 2 2 5-9 3-4-4Z", "7 10") + line("M2 18H1v-2h14V8h4l4 5v5h-2M9 18h6") + wheels(5.5, 18), "停車中", "作業中"),
  "tank-truck": ride("タンクローリー", filledRect(1, 7, 13, 8, 4) + line("M1 18h1M9 18h6M16 15V8h3l4 5v5h-2") + wheels(5.5, 18), "停車中", "配送中"),
  "food-truck": ride("キッチンカー", inverted("M1 6h14v12H1Z", "M4 10h8v3H4Z", "8 11") + line("M15 9h4l4 4v5h-2M8 18h7M1 6l1-3h12l1 3") + wheels(5.5, 18), "準備中", "営業中"),
  tricycle: ride("三輪車", filledCircle(18, 17, 4) + ring(5, 18, 3) + line("M8 18h6l2-9M13 9h5M6 15l1-5h5"), "停止中", "走行中"),
  unicycle: ride("一輪車", filledCircle(12, 16, 6) + line("M12 16V5M8 4h8M12 16h4"), "停止中", "走行中"),
  "pickup-truck": ride("ピックアップトラック", filled("M2 11h9V6h6l3 5h2v6H2Z", "12 14") + filledCircle(7, 18, 2) + filledCircle(17, 18, 2), "停車中", "走行中"),
  "cargo-bike": ride("荷物を運ぶ自転車", filledRect(1, 6, 9, 7, 1) + ring(5, 18, 3) + ring(19, 18, 3) + line("M8 18h4l5-9M14 9h5M17 9l2 6"), "空", "配達中"),
  "electric-car": ride("電気自動車", knockout("M2 12l3-1 3-6h8l3 6 3 1v6H2Z", `M12 12${BOLT}`, "12 12") + filledCircle(7, 19, 2) + filledCircle(17, 19, 2), "ガソリン", "電気"),
  "self-driving-car": ride("車が自分で走る", line("M4 20H2v-4l3-1 3-4h8l3 4 3 1v4h-2M9 20h6") + ring(6.5, 20, 2) + ring(17.5, 20, 2) + draw("M9 7a4 4 0 0 1 6 0") + draw("M6 4a8 8 0 0 1 12 0"), "手動", "自動"),
};

const spot = (label, body, off = "準備中", on = "営業中") => [label, off, on, body];

export const venues = {
  "shopping-mall": spot("商業施設", inverted("M2 9h20v12H2Z", "M10 21v-6h4v6M6 13h.01M18 13h.01", "12 15") + line("M7 9V7a5 5 0 0 1 10 0v2")),
  skyscraper: spot("超高層ビル", inverted("M8 6l4-4 4 4v16H8Z", "M12 8v2M12 13v2M12 18v4", "12 13") + line("M2 22V13h6M22 22V11h-6M1 22h22"), "消灯", "点灯"),
  "data-center": spot("データセンター", inverted("M3 3h18v18H3Z", "M7 8h6M7 12h6M7 16h6M17 8h.01M17 12h.01M17 16h.01", "12 12") + line("M1 21h22"), "停止中", "稼働中"),
  "water-tower": spot("給水塔", filled("M5 6l7-4 7 4v7H5Z", "12 9") + line("M7 13 5 22M17 13l2 9M12 13v9M6 18h12"), "空", "満水"),
  silo: spot("サイロ", inverted("M3 9A5 5 0 0 1 13 9V21H3Z", "M3 13h10M3 17h10", "8 14") + line("M13 21h9V12l-4-4-5 4M1 21h22"), "空", "貯蔵中"),
  "arch-gate": spot("凱旋門", inverted("M3 3h18v18H3Z", "M8 21v-6A4 4 0 0 1 16 15v6M3 8h18", "12 8"), "閉門", "開門"),
  "leaning-tower": spot("傾いた塔", turn(12, "12 21", inverted("M8 3h8v18H8Z", "M8 8h8M8 12h8M8 16h8", "12 12")) + line("M3 22h18"), "閉場", "公開中"),
  "karaoke-box": spot("カラオケ店", rect(2, 3, 20, 18, 2) + turn(45, "12 11", filled("M9 7a3 3 0 0 1 6 0v2H9Z", "12 7") + line("M10 9l1 8h2l1-8"))),
  "coworking-space": spot("共用の仕事場", line("M2 14h20M5 14v7M19 14v7") + filledCircle(7, 7, 2.5) + filledCircle(17, 7, 2.5) + line("M3 14a4 4 0 0 1 8 0M13 14a4 4 0 0 1 8 0")),
  "farm-stand": spot("直売所", line("M2 9l3-6h14l3 6ZM4 9v12M20 9v12") + filled("M4 15h16v6H4Z", "12 18") + dot(9, 13, 1.2) + dot(15, 13, 1.2)),
  "photo-studio": spot("写真館", inverted("M3 9h18v12H3Z", "M12 11A3.5 3.5 0 1 1 12 18A3.5 3.5 0 1 1 12 11Z", "12 15") + line("M2 9l2-6h16l2 6Z")),
  "border-control": spot("国境の検問", line("M4 21v-9M2 21h5") + move({ r: -35, o: "4 14" }, filledRect(4, 12, 16, 4, 0.5)) + dot(4, 14, 2), "閉鎖", "通行可"),
};

export const civic = {
  "ballot-box": spot("投票箱", inverted("M3 12h18v10H3Z", "M9 17l2 2 4-4", "12 17") + move({ y: 4 }, line("M7 10V2h10v8M10 6h4")), "未投票", "投票済み"),
  "campaign-speech": spot("演説", filledCircle(12, 5, 3) + line("M7 15v-2a4 4 0 0 1 4-3h2a4 4 0 0 1 4 3v2") + filled("M4 15h16l-2 7H6Z", "12 18") + draw("M20 4l2-1") + draw("M20 8h2"), "開始前", "演説中"),
  petition: spot("署名活動", rect(4, 3, 16, 19, 1.5) + line("M9 3V1h6v2M7 9h4M7 14h4M7 19h4") + draw("M14 9c1-2 2-2 3 0") + draw("M14 14c1-2 2-2 3 0") + draw("M14 19c1-2 2-2 3 0"), "未署名", "署名済み"),
  debate: spot("討論", filledCircle(5, 6, 2.5) + filledCircle(19, 6, 2.5) + line("M2 20v-6a3 3 0 0 1 6 0v6M16 20v-6a3 3 0 0 1 6 0v6M2 20h20") + draw("M10 7h4") + draw("M10 11h4"), "開始前", "討論中"),
  "memorial-tablet": spot("位牌", inverted("M8 4l4-2 4 2v12H8Z", "M12 7v6", "12 10") + filled("M5 16h14l1 5H4Z", "12 18"), "供養前", "供養済み"),
  "prayer-beads": spot("数珠", Array.from({ length: 10 }, (_, i) => turn(i * 36, "12 10", filledCircle(12, 3, 1.5))).join("") + filled("M10 18h4l1 4H9Z", "12 20"), "しまう", "持つ"),
};
