// 画面づくりの部品で抜けていたもの。書式は controls.mjs と同じ
import { engraved } from "../glyphs.mjs";
import { block, box, circle, dot, draw, filledRect, hide, line, move, rect, show, solid } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const WINDOW = rect(2, 3, 20, 18, 2);

export const widgetry = {
  "nav-bar": matter("上部のメニュー", "隠す", "固定表示", WINDOW + line("M2 9h20M5.5 6h.01") + draw("M10 6h8.5")),
  "mega-menu": matter("大きなメニュー", "閉じる", "開く", line("M3 3h5M11 3h3M17 3h4") + draw("M3 8h18v13H3V8") + show(line("M7 12h2M7 16h2M11 12h2M11 16h2M15 12h2M15 16h2"))),
  "radio-group": matter("一つだけ選ぶ欄", "上を選択", "下を選択", circle(5, 6, 3) + circle(5, 18, 3) + move({ y: 12 }, dot(5, 6, 1.4)) + line("M12 6h10M12 18h10")),
  "checkbox-group": matter("いくつも選ぶ欄", "未選択", "選択済み", filledRect(2, 2.5, 6, 6, 1) + filledRect(2, 15.5, 6, 6, 1) + line("M12 5.5h10M12 18.5h10")),
  "scroll-bar": matter("画面のつまみ", "上端", "下端", rect(2, 2, 20, 20, 2) + line("M16 2v20M5.5 7h6M5.5 11h6M5.5 15h4") + move({ y: 9 }, block(18, 4.5, 2, 6, 0))),
  "segmented-control": matter("切り替えの帯", "左", "右", rect(1.5, 7, 21, 10, 3) + move({ x: 9.5 }, block(4, 9.5, 6.5, 5, 1))),
  "list-box": matter("縦の選択欄", "上の行", "下の行", rect(3, 2, 18, 20, 2) + line("M7 6.5h10M7 12h10M7 17.5h10") + move({ y: 11 }, block(5, 4, 14, 5, 1))),
  snackbar: matter("画面下のお知らせ", "隠れている", "表示中", WINDOW + show(block(5, 14, 14, 4, 1)) + line("M6 7.5h8")),
  "block-quote": matter("引用の段落", "通常の文", "引用", move({ x: 2 }, line("M7 5h13M7 10h13M7 15h13M7 20h7")) + draw("M3 3v18")),
  "field-set": matter("入力欄のまとまり", "ばらばら", "ひとまとめ", line("M6 4h5") + draw("M15 4h7v17H2V4h1") + line("M6 11h12M6 16h8")),
  "progress-ring": matter("輪の進み具合", "開始", "ほぼ完了", circle(12, 12, 10) + hide(solid("M12 5a7 7 0 0 1 7 7h-3.5A3.5 3.5 0 0 0 12 8.5Z")) + show(solid("M12 5a7 7 0 1 1-7 7h3.5A3.5 3.5 0 1 0 12 8.5Z"))),
  "pane-splitter": matter("仕切りの移動", "左寄り", "右寄り", WINDOW + move({ x: 6 }, line("M9 3v18") + line("M9 12h.01"))),
  "footer-area": matter("画面の下の帯", "隠す", "表示", WINDOW + line("M6 7.5h12M6 11.5h7") + show(block(3, 15.5, 18, 4.5, 0))),
  "image-placeholder": matter("画像の仮枠", "空の枠", "画像あり", engraved(box(2, 3, 20, 18, 2), "mountain", 12, 12, 1.15)),
  "video-embed": matter("動画の埋め込み", "文章だけ", "埋め込み済み", line("M2 2h20M2 22h12") + engraved(box(2, 5.5, 20, 13, 2), "film", 12, 12, 0.85)),
  "map-embed": matter("地図の埋め込み", "文章だけ", "埋め込み済み", line("M2 2h20M2 22h12") + engraved(box(2, 5.5, 20, 13, 2), "map", 12, 12, 0.85)),
  "load-more": matter("続きを読み込む", "一部", "追加済み", block(3, 1.5, 18, 4, 1) + block(3, 7.5, 18, 4, 1) + show(block(3, 13.5, 18, 4, 1)) + move({ y: 5 }, line("M8.5 15l3.5 3 3.5-3"))),
  "view-switch": matter("一覧と格子の切り替え", "一覧", "格子", hide(line("M3 5h18M3 12h18M3 19h18")) + show(block(3, 3, 7.5, 7.5, 1), block(13.5, 3, 7.5, 7.5, 1), block(3, 13.5, 7.5, 7.5, 1), block(13.5, 13.5, 7.5, 7.5, 1))),
  "image-compare": matter("見比べる仕切り", "左を広く", "右を広く", rect(2, 4, 20, 16, 2) + move({ x: -6 }, line("M15 1v22") + solid("M13 12l-3-2.5v5ZM17 12l3-2.5v5Z"))),
  "loading-dots": matter("待ち時間の点", "待機", "読み込み中", move({ y: -4 }, dot(5, 13, 2.5)) + dot(12, 13, 2.5) + move({ y: 4 }, dot(19, 13, 2.5)) + line("M3 21h18")),
};
