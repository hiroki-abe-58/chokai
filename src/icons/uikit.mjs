// 画面の部品の追加分。書式は controls.mjs と同じ
import { box, circle, disc, dot, dotted, draw, drawArea, fill, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, ring, show } from "../parts.mjs";
import { badge, SCAN_FRAME } from "../shapes.mjs";

const PHONE = rect(4, 2, 16, 20, 3);
const three = (draw) => [4, 12, 20].map(draw).join("");

export const uikit = {
  // 案内と重なる部品
  stepper: ["手順の表示", "1つ目", "最後", line("M7 12h2M15 12h2") + dot(4, 12, 3) + filledCircle(12, 12, 3) + filledCircle(20, 12, 3)],
  popover: ["吹き出しの小窓", "閉じている", "開いている", inverted("M5 8h5l2-4 2 4h5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z", "M7 13h10M7 17h6", "12 14"), true],
  "hero-section": ["見出しの大枠", "未設定", "設定済み", rect(2, 3, 20, 18, 2) + filledRect(6, 7, 12, 6, 1) + line("M8 17h8")],
  "floating-button": ["浮いたボタン", "閉じている", "開いている", PHONE + filled(disc(14, 16, 3), "14 16") + line("M8 7h8M8 11h4"), true],
  "bottom-nav": ["下部メニュー", "表示なし", "表示中", fill("M4 16h16v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z", "12 19") + PHONE + line("M4 16h16") + hide(line("M8 19h.01M12 19h.01M16 19h.01"))],
  "bottom-sheet": ["下から出る画面", "閉じている", "開いている", PHONE + move({ y: -7 }, line("M10 19h4")) + draw("M4 9h16") + draw("M8 16h8"), true],
  "command-palette": ["コマンド入力", "閉じている", "開いている", rect(2, 3, 20, 18, 2) + line("M6 7h.01M10 7h8M2 11h20") + draw("M6 15h8") + draw("M6 18h5"), true],
  chip: ["絞り込みの札", "未選択", "選択中", inverted(box(2, 7, 20, 10, 5), "M7 12h4M14 10l4 4M18 10l-4 4")],
  "tag-input": ["タグの入力欄", "空", "入力済み", rect(2, 5, 20, 14, 2) + filledRect(5, 9, 5, 5, 1) + filledRect(13, 9, 5, 5, 1)],
  "avatar-group": ["参加者の並び", "閉じている", "開いている", filledCircle(6, 12, 4) + move({ x: 1 }, line("M10 8a4 4 0 1 1 0 8")) + move({ x: 2 }, line("M16 8a4 4 0 1 1 0 8"))],
  presence: ["在席状況", "離席中", "在席中", circle(10, 8, 4) + line("M2 20a8 7 0 0 1 11-6") + filledCircle(18, 17, 4)],

  // 入力
  "color-picker": ["色の選択", "未選択", "選択済み", rect(3, 3, 18, 12, 2) + line("M3 20h18") + move({ x: 8, y: 2 }, ring(8, 8, 2)) + move({ x: 9 }, dot(6, 20, 2.5))],
  "date-picker": ["日付の選択", "閉じている", "開いている", rect(2, 2, 20, 7, 2) + line("M6 5.5h5M18 5.5h.01") + drawArea("M5 12h14v10H5Z") + show(line("M9 17h.01M12 17h.01M15 17h.01")), true],
  "otp-field": ["確認コード", "入力前", "入力済み", three((x) => rect(x - 3 + (12 - x) / 8, 7, 6, 10, 1.5)) + show(three((x) => dot(x + (12 - x) / 8, 12, 1.5)))],
  "range-slider": ["範囲の指定", "狭い", "広い", line("M2 12h20") + move({ x: -4 }, dot(9, 12, 3)) + move({ x: 4 }, dot(15, 12, 3))],
  "knob-dial": ["つまみ", "最小", "最大", circle(12, 13, 7) + move({ r: 240, o: "12 13" }, line("M12 13l-4 3")) + line("M2 20l1-1M22 20l-1-1M12 2v1")],
  "field-error": ["入力の誤り", "問題なし", "要修正", line("M9 18H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M6 10h7") + badge("M16.8 14.3v2M16.8 19h.01")],
  "resize-handle": ["大きさの調整", "固定", "調整中", line("M21 10 10 21M21 16l-5 5") + draw("M21 4 4 21")],

  // 状態と操作
  skeleton: ["読み込み中の枠", "読み込み中", "表示済み", hide(dotted("M3 5H21", 6), dotted("M3 12H21", 6), dotted("M3 19H15", 5)) + draw("M3 5h18") + draw("M3 12h18") + draw("M3 19h12")],
  "app-badge": ["未読バッジ", "なし", "あり", line("M12 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5") + filledCircle(18, 6, 3.5)],
  "actual-size": ["実寸で表示", "全体", "実寸", line("M4 8l3-2v12M17 8l3-2v12M12 10h.01M12 14h.01") + draw("M3 22h18")],
  screenshot: ["画面の写真", "撮影前", "撮影済み", SCAN_FRAME + knockout("M6 9h3l1-2h4l1 2h3v8H6Z", disc(12, 13, 2), "12 13")],
  "screen-record": ["画面の録画", "停止中", "録画中", rect(2, 3, 20, 14, 2) + line("M8 21h8") + filledCircle(12, 10, 3)],
  "stack-direction": ["並べる向き", "横並び", "縦並び", move({ r: 90, o: "12 12" }, rect(2, 6, 5, 12, 1), rect(9.5, 6, 5, 12, 1), rect(17, 6, 5, 12, 1))],
};
