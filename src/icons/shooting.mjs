// 撮影の現場と仕上げ、動画の編集と配信の追加分。書式は controls.mjs と同じ
import { box, disc, dot, draw, erase, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, ring } from "../parts.mjs";
import { CORNER_LOCK } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const PERFORATION = "M6 6h.01M6 10h.01M6 14h.01M6 18h.01M18 6h.01M18 10h.01M18 14h.01M18 18h.01";

export const photoSet = {
  "light-stand": item("照明スタンド", "消灯", "点灯",
    filled("M6 3h9v8H6Z", "10 7") + line("M15 7h3v12M13 22l5-5 4 5") + draw("M2 4 1 3") + draw("M2 7H1") + draw("M2 10l-1 1")),
  "slider-rail": item("スライダー撮影", "左端", "右端",
    line("M2 18h20M4 18v3M20 18v3") + move({ x: 9 }, filledRect(3, 9, 8, 6, 1), line("M7 15v3M5 9V7h4v2"))),
  "camera-crane": item("クレーン撮影", "低い位置", "高い位置",
    line("M7 22v-9M3 22h8") + move({ r: -30, o: "7 13" }, line("M2 14l16-2"), filledRect(15, 12, 7, 5, 1)) + dot(7, 13, 1.8)),
  "film-negative": item("ネガフィルム", "未現像", "現像済み",
    rect(3, 2, 18, 20, 1.5) + line(PERFORATION) + filledRect(9, 5, 6, 6, 0.5) + filledRect(9, 14, 6, 5, 0.5)),
  "photo-enlarger": item("引き伸ばし機", "消灯", "露光中",
    line("M3 21h18M18 21V3h-4") + filled("M6 2h8v6l-2 3H8L6 8Z", "10 6") + draw("M8 14l-2 5") + draw("M12 14l2 5")),
  "photo-booth": item("証明写真機", "空き", "撮影中",
    rect(2, 2, 20, 20, 1.5) + line("M13 2v20M17 7h2M17 11h2") + filled("M2 4a2 2 0 0 1 2-2h9v11H2Z", "7 7") + line("M7 22v-5M5 17h5")),
  "group-photo": item("集合写真", "撮影前", "撮影済み",
    line("M2 7V4a1 1 0 0 1 1-1h3M18 3h3a1 1 0 0 1 1 1v3M22 17v3a1 1 0 0 1-1 1h-3M6 21H3a1 1 0 0 1-1-1v-3") +
    filledCircle(8.5, 9, 2) + filledCircle(15.5, 9, 2) + filled("M5.5 18v-2a3 3 0 0 1 6 0v2Z", "8.5 16") + filled("M12.5 18v-2a3 3 0 0 1 6 0v2Z", "15.5 16")),
  "wedding-photo": item("記念写真", "撮影前", "撮影済み",
    knockout(box(2, 3, 20, 18, 1.5), heart(12, 12, 4.5), "12 12")),
  "drone-shot": item("空からの撮影", "着陸中", "撮影中",
    line("M2 4h6M16 4h6M5 4v4h14V4") + filled("M8 8h8v5H8Z", "12 10") + draw("M9 16l-3 5") + draw("M15 16l3 5") + draw("M12 16v2")),
  "gray-card": item("グレーカード", "未使用", "基準にする",
    line("M3 3h18v18H3Z") + filled("M3 3h9v18H3Z", "8 12") + line("M16 8h1M16 12h1M16 16h1")),
  "photo-metadata": item("撮影情報", "なし", "表示中",
    line("M9 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 15l5-5 3 3") + dot(15, 7.5, 1.5) + inverted(disc(17, 17, 5), "M17 14.5h.01M17 17v2.5", "17 17")),
  "exposure-lock": item("露出の固定", "自動", "固定",
    line("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 8h4M9 6v4M14 7h3") + CORNER_LOCK),
};

export const filmSet = {
  "shot-list": item("撮影リスト", "撮影前", "撮影済み",
    line("M13 6h8M13 12h8M13 18h8") + filledRect(3, 3, 6, 5, 0.5) + rect(3, 10, 6, 5, 0.5) + rect(3, 17, 6, 4, 0.5)),
  "dolly-zoom": item("寄りながら引く", "標準", "効果中",
    filledCircle(12, 12, 3) + move({ sx: 0.75, sy: 0.75, o: "12 12" }, line("M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"))),
  "over-shoulder": item("肩ごしの構図", "正面", "肩ごし",
    filledCircle(17, 8, 2.5) + line("M13 17v-1a4 4 0 0 1 8 0v1M2 21v-3a5 5 0 0 1 5-5") + filledCircle(6, 9, 4)),
  "close-up": item("顔のアップ", "引き", "寄り",
    rect(2, 3, 20, 18, 2) + move({ sx: 1.5, sy: 1.5, o: "12 12" }, filledCircle(12, 11, 3), line("M8 17a4 3 0 0 1 8 0"))),
  "noise-reduction": item("雑音の除去", "雑音あり", "除去済み",
    erase("M3 12l1-3 2 7 2-10 2 12 2-6") + line("M14 12h8") + draw("M2 12h10")),
  "waveform-edit": item("波形の編集", "編集前", "編集済み",
    line("M2 10v4M6 6v12M10 3v18") + draw("M14 8v8") + draw("M18 5v14") + draw("M22 10v4")),
  "render-queue": item("書き出しの順番待ち", "待機中", "書き出し中",
    filledRect(2, 3, 14, 5, 1) + rect(2, 10, 14, 5, 1) + rect(2, 17, 14, 4, 1) + draw("M20 4v15") + draw("M18 17l2 2 2-2")),
  "picture-swap": item("小窓の入れ替え", "右下", "左下",
    rect(2, 3, 20, 18, 2) + move({ x: -7 }, filledRect(12, 12, 7, 6, 1))),
  "intro-title": item("オープニングの題字", "なし", "表示中",
    rect(2, 3, 20, 18, 2) + line("M8 8h8M12 8v7") + draw("M6 18h12")),
  "watch-party": item("同時視聴", "一人で", "みんなで",
    rect(3, 2, 18, 11, 1.5) + filled("M10 5v5l4-2.5Z", "12 7.5") + ring(12, 18, 1.8) + draw("M5 17v.01") + draw("M19 17v.01") + line("M8.5 23a3.5 3 0 0 1 7 0") + draw("M2 22a3 3 0 0 1 4-2") + draw("M22 22a3 3 0 0 0-4-2")),
  "video-playlist": item("動画の再生リスト", "空", "再生中",
    line("M2 5h20M2 11h9M2 17h7") + filled("M14 11v10l8-5Z", "17 16")),
  "motion-path": item("動きの軌道", "なし", "設定済み",
    filledRect(2, 16, 5, 5, 0.5) + draw("M8 17c8 0 2-10 9-11") + filledCircle(19, 5.5, 2.5)),
};
