// 文房具と事務用品。書式は controls.mjs と同じ
import { area, block, box, circle, disc, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring, show, turn } from "../parts.mjs";

const tool = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];

export const stationery = {
  // 書く・消す
  "mechanical-pencil": tool("シャープペン", turn(45, "12 12", filled("M10 5h4v12l-2 4-2-4Z", "12 12") + line("M12 5V2M10 14h4")) + draw("M3 21h6")),
  "pencil-sharpener": tool("鉛筆削り", rect(3, 9, 12, 12, 2) + filledCircle(9, 15, 2.5) + line("M15 15h3v-4") + move({ y: 2 }, line("M9 9V3M7 3h4"))),
  "felt-pen": tool("マーカー", turn(45, "12 12", inverted("M8 9h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z", "M8 13h8", "12 16") + line("M10 9V6l4-3v6"))),
  chalk: tool("チョーク", turn(-30, "12 12", filledRect(3, 7, 15, 5, 1.5)) + draw("M4 21h9") + line("M17 21h3")),
  "correction-tape": tool("修正テープ", filled("M3 13a8 8 0 0 1 16-2l2 7h-6a8 8 0 0 1-12-5Z", "11 12") + circle(11, 12, 3) + draw("M3 22h16")),
  "blackboard-eraser": tool("黒板消し", filled("M5 9h14l2 5H3Z", "12 11") + line("M3 14v5h18v-5M9 5h6")),

  // 切る・とめる
  "utility-knife": tool("カッター", turn(45, "12 12", rect(9, 9, 6, 14, 1.5) + move({ y: -3 }, filled("M9.5 9V6l5-3v6Z", "12 7")) + line("M12 14v4")), "刃をしまう", "刃を出す"),
  stapler: tool("ホチキス", move({ r: 12, o: "4 15" }, filled("M4 14V9h13a4 4 0 0 1 4 4v1Z", "12 12")) + line("M3 19h18M4 19v-5"), "とめる前", "とめた"),
  staple: tool("書類をとめる針", line("M4 17V7h16v10") + draw("M4 17h4") + draw("M20 17h-4"), "とめる前", "とめた"),
  "binder-clip": tool("ダブルクリップ", filled("M7 11h10l3 9H4Z", "12 16") + line("M9 11V6a3 3 0 0 1 6 0v5"), "外す", "とめる"),
  "tape-dispenser": tool("テープ", area("M2 20v-5c2 0 2-3 3-5a5 5 0 0 1 10 0c1 3 3 4 7 4v6Z") + filledCircle(10, 11, 2) + draw("M20 14v-4")),
  "glue-stick": tool("のり", move({ y: -2 }, block(9, 5, 6, 5, 1)) + inverted("M7 9h10v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z", "M7 13h10M7 18h10", "12 16")),
  "rubber-band": tool("輪ゴム", move({ sx: 1.6, o: "12 12" }, ring(12, 12, 6)), "ゆるめる", "伸ばす"),

  // まとめる・送る
  binder: tool("バインダー", inverted(box(5, 2, 15, 20, 2), "M10 3v18M14 7h2M14 11h2") + line("M3 7h4M3 12h4M3 17h4"), "空", "とじてある"),
  "index-tabs": tool("見出しシール", inverted(box(3, 3, 14, 18, 2), "M7 8h6M7 12h6", "10 12") + line("M17 5h4v4h-4M17 12h4v4h-4"), "未分類", "分類済み"),
  "document-tray": tool("書類トレー", line("M3 8v4h18V8M3 16v4h18v-4") + show(block(6, 7, 12, 3, 0.5), block(6, 15, 12, 3, 0.5)), "空", "書類あり"),
  "rubber-stamp": tool("日付印", inverted(disc(12, 12, 9.5), "M4 9h16M4 15h16M8 12h.01M12 12h.01M16 12h.01"), "押す前", "押した"),
  "label-maker": tool("ラベルプリンター", inverted(box(3, 9, 18, 12, 2), "M7 17h.01M12 17h.01M17 17h.01M7 13h10", "12 15") + move({ y: -3 }, line("M8 9V6h8v3")), "待機中", "印刷中"),};
