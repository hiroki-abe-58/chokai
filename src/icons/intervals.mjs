// 下書きから確定に変わる枠と、画面の操作のうちほかの分類にないもの。書式は controls.mjs と同じ
import { box, disc, dot, dotted, draw, erase, filled, filledCircle, filledRect, hide, inverted, line, rect, ring } from "../parts.mjs";
import { BADGE_SHAPE, BOOK_SHAPE, BUBBLE, FACE, HOUSE_SHAPE, MOON, PAGE_SHAPE, PARCEL } from "../shapes.mjs";

// 点線の輪郭が、確定すると実線につながる。n は点の数、inner は中に残る線
const draft = (label, d, n, inner = "") => [`${label}の下書き`, "未確定", "確定", hide(dotted(d, n)) + draw(d) + (inner && line(inner))];

export const drafts = {
  "draft-page": draft("書類", PAGE_SHAPE, 16, "M8.5 12h6M8.5 16h4"),
  "draft-chat": draft("発言", BUBBLE, 17, "M8 9h8M8 13h4"),
  "draft-house": draft("間取り", HOUSE_SHAPE, 16, "M12 21v-6"),
  "draft-book": draft("本", BOOK_SHAPE, 17, "M9 7h6M9 11h3"),
  "draft-badge": draft("バッジ", BADGE_SHAPE, 18, "M9 12.2l2.2 2.2 4-4.4"),
  "draft-parcel": draft("発送", PARCEL, 16, "M9 13h6"),
  "draft-user": draft("人の枠", disc(12, 7, 4), 8, "M4 21a8 7 0 0 1 16 0"),
  "draft-calendar": draft("予定", box(3, 5, 18, 16, 2), 18, "M8 3v4M16 3v4M7 11h10"),
  "draft-bookmark": draft("しおり", "M6 3h12v18l-6-5-6 5Z", 15, "M10 8h4"),
  "draft-tag": draft("名札", "M3 3h9l9 9-9 9-9-9Z", 14, "M7.5 7.5h.01"),
  "draft-folder": draft("フォルダー", "M3 19V5h6l2 3h10v11Z", 17, "M7 14h5"),
  "draft-shield": draft("保護の設定", "M12 3l8 3v5A11 11 0 0 1 12 21A11 11 0 0 1 4 11V6Z", 15, "M12 9v5"),
  "draft-heart": draft("お気に入り", "M12 21L4 12A5 5 0 0 1 12 6A5 5 0 0 1 20 12Z", 14, "M9 11h.01"),
  "draft-monitor": draft("画面", box(2, 3, 20, 13, 2), 17, "M12 16v5M8 21h8"),
  "draft-phone": draft("スマホの画面", box(6, 2, 12, 20, 2), 16, "M11 18h2"),
  "draft-card": draft("券", box(2, 5, 20, 14, 2), 17, "M6 10h5M6 14h3"),
  "draft-moon": draft("夜の設定", MOON, 14),
  "draft-face": draft("顔の枠", FACE, 15, "M9 9.3v.9M15 9.3v.9M8.5 14a4 4 0 0 0 7 0"),
  "draft-flag": draft("目標", "M5 4h14l-3 5 3 5H5Z", 13, "M5 4v18"),
  "draft-star": draft("注目", "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z", 20),
};

const control = (label, body, off = "オフ", on = "オン") => [label, off, on, body];
const AXIS_Y = "M12 3v.01M12 7.5v.01M12 12v.01M12 16.5v.01M12 21v.01";
const AXIS_X = "M3 12h.01M7.5 12h.01M12 12h.01M16.5 12h.01M21 12h.01";

export const canvasControls = {
  "axis-expand-x": control("軸から左右に開く", line(`${AXIS_Y}M3 12h5M16 12h5`) + erase("M5 9l3 3-3 3") + erase("M19 9l-3 3 3 3") + draw("M6 9l-3 3 3 3") + draw("M18 9l3 3-3 3"), "閉じる", "開く"),
  "axis-expand-y": control("軸から上下に開く", line(`${AXIS_X}M12 3v5M12 16v5`) + erase("M9 5l3 3 3-3") + erase("M9 19l3-3 3 3") + draw("M9 6l3-3 3 3") + draw("M9 18l3 3 3-3"), "閉じる", "開く"),
  "grid-lines-x": control("横の目盛り線", line("M3 3v18h18") + hide(dotted("M8 6h12", 4), dotted("M8 11h12", 4), dotted("M8 16h12", 4)) + draw("M8 6h13") + draw("M8 11h13") + draw("M8 16h13"), "点線", "実線"),
  "grid-lines-y": control("縦の目盛り線", line("M3 3v18h18") + hide(dotted("M8 4v12", 4), dotted("M13 4v12", 4), dotted("M18 4v12", 4)) + draw("M8 3v14") + draw("M13 3v14") + draw("M18 3v14"), "点線", "実線"),
  "deselect": control("選択を解除", dotted(box(3, 3, 18, 18, 2), 20) + hide(line("M9 9h6v6H9Z")) + draw("M9 9l6 6M15 9l-6 6"), "選択中", "解除"),
  "legend-toggle": control("凡例の表示", filled(`${box(2, 3, 5, 5, 0.5)}${disc(4.5, 12.5, 2.2)}M4.5 17l3 5h-6Z`, "4.5 12") + line("M12 5.5h9M12 12.5h9M12 20h9"), "隠す", "表示中"),
  "web-stories": control("縦長の続き物", filledRect(3, 3, 11, 18, 2) + line("M18 5v14M22 8v8"), "未読", "表示中"),
  "always-on-display": control("常に時刻を表示", rect(5, 2, 14, 20, 3) + line("M11 19h2") + draw("M12 7v4l3 2"), "消灯", "表示中"),
  "call-to-action": control("行動を促すボタン", rect(2, 3, 20, 18, 2) + line("M6 8h12") + filledRect(8, 13, 11, 5, 2), "押す前", "押した"),
  "hide-keyboard": control("キーボードをしまう", rect(2, 2, 20, 13, 2) + line("M6 6h.01M10 6h.01M14 6h.01M18 6h.01M8 11h8") + erase("M9 19l3 3 3-3") + draw("M9 22l3-3 3 3"), "しまう", "呼び出す"),
  "text-outline": control("袋文字", filled("M9 3h6l7 18h-6l-1.3-4H9.3L8 21H2ZM12 8l-1.6 5h3.2Z", "12 12"), "縁だけ", "塗りあり"),
  "live-photo": control("動く写真", dotted(disc(12, 12, 9.5), 18) + ring(12, 12, 6) + filledCircle(12, 12, 2.5)),
  "divider-screen": control("飛沫よけの仕切り", dot(5, 9, 2.5) + dot(19, 9, 2.5) + line("M2 20v-2a3 3 0 0 1 6 0v2M16 20v-2a3 3 0 0 1 6 0v2") + draw("M12 3v18"), "なし", "あり"),
  "sideways-rain": control("横なぐりの雨", filled("M7 13a4 4 0 0 1-1-7.9 6 6 0 0 1 11.6 1A3.5 3.5 0 0 1 17 13Z", "12 8") + line("M8 17l-3 4M13 17l-3 4") + draw("M18 17l-3 4"), "予報なし", "予報あり"),
  boulder: control("岩", inverted("M2 19l3-9 6-6 6 2 5 8-1 6H3Z", "M6 11l5 3 1 5M11 14l6-6", "12 13"), "未記録", "記録済み"),
  "rectangle-horizontal": control("横長の四角", filledRect(2, 6, 20, 12, 1), "枠", "塗り"),
  "rectangle-vertical": control("縦長の四角", filledRect(6, 2, 12, 20, 1), "枠", "塗り"),};
