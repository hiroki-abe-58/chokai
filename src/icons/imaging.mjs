// 文字組み・選択範囲・画像加工・画像生成の細かな操作。書式は controls.mjs と同じ
import {
  box, circle, disc, dot, dotted, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, ring, show, solid,
} from "../parts.mjs";
import { badge, CORNER_PEN } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const applied = (label, body) => [label, "適用前", "適用済み", body];
// 右下に印を置くために欠いた写真
const CUT_PHOTO = line("M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v3M2 16l5-5 4 4") + circle(14, 8, 1);
const FRAME = rect(3, 3, 18, 18, 2);

export const typeCraft = {
  subscript: applied("下付き文字", line("M3 4l10 13M13 4 3 17") + draw("M17 16c0-3 5-3 5 0 0 2-5 3-5 5h5")),
  paragraph: item("段落記号", "隠す", "表示", filled("M11 12a5 5 0 0 1 0-9h1v9Z", "9 7") + line("M12 3h8M12 3v18M17 3v18")),
  "line-break": item("改行", "なし", "改行", line("M3 5h18M3 12h7") + draw("M14 12h4a3 3 0 0 1 0 7h-8") + draw("M13 16l-3 3 3 3")),
  "quote-block": applied("引用の囲み", filledRect(2, 4, 3, 16, 1) + line("M10 7h11M10 12h11M10 17h7")),
  "code-block": applied("コードの囲み", inverted("M2 4h20v16H2Z", "M8 9l-3 3 3 3M16 9l3 3-3 3M13 8l-2 8", "12 12")),
  outdent: item("字下げを戻す", "字下げ", "解除", line("M3 4h18M3 20h18") + line("M12 9h9M12 15h9") + move({ r: 180, o: "5.5 12" }, solid("M8 8v8l-5-4Z"))),
  "tab-stop": item("タブ位置", "未設定", "設定済み", line("M2 6h20v5H2ZM6 6v2M18 6v2") + filled("M12 13l6 9H6Z", "12 18")),
  "text-columns": item("段組み", "1段", "2段", rect(2, 3, 20, 18, 1) + line("M6 8h4M6 12h4M6 16h4") + draw("M14 8h4") + draw("M14 12h4") + draw("M14 16h4")),
  "text-wrap": item("文字の回り込み", "なし", "あり", line("M3 4h18M3 20h18M15 9h6M15 14h6") + filledRect(3, 8, 8, 8, 1)),
  "header-footer": item("ヘッダーとフッター", "なし", "あり", rect(4, 2, 16, 20, 1) + filledRect(4, 2, 16, 5, 1) + filledRect(4, 17, 16, 5, 1)),
  "page-number": item("ページ番号", "なし", "あり", rect(4, 2, 16, 20, 1) + line("M8 7h8M8 10h5") + filledRect(7, 14, 10, 4, 1)),
  "text-box": item("文字の枠", "未選択", "選択中",
    line("M7 4h10M7 20h10M4 7v10M20 7v10M9 9h6M12 9v7") + [[4, 4], [20, 4], [4, 20], [20, 20]].map(([x, y]) => filledRect(x - 2, y - 2, 4, 4, 0.5)).join("")),
  "text-highlight": applied("文字の背景色", inverted("M3 3h18v15H3Z", "M8 14l4-8 4 8M10 11h4", "12 11") + line("M3 22h18")),
  "insert-emoji": item("絵文字を入れる", "未入力", "入力済み", line("M2 4v16M2 4h2M2 20h2") + inverted(disc(14, 12, 7.5), "M11.5 10v.5M16.5 10v.5M11 14A3.5 3.5 0 0 0 17 14", "14 12")),
  "list-nested": item("階層のある箇条書き", "閉じる", "開く", line("M8 5h13M12 12h9M12 19h9") + filledCircle(4, 5, 1.5) + draw("M4 9v10h4") + draw("M4 12h4")),
};

export const selectionTools = {
  "marquee-select": item("四角く選択", "未選択", "選択中", dotted("M3 3H21V21H3Z", 16) + show(solid("M8 8h8v8H8Z"))),
  "ellipse-select": item("丸く選択", "未選択", "選択中", dotted(disc(12, 12, 9), 14) + show(solid(disc(12, 12, 4.5)))),
  "polygon-select": item("多角形で選択", "未選択", "選択中", filled("M4 7l9-4 8 8-5 10-11-3Z", "12 12") + dot(4, 7, 2) + dot(13, 3, 2) + dot(21, 11, 2) + dot(16, 21, 2) + dot(5, 18, 2)),
  "select-add": item("選択範囲に足す", "未選択", "追加済み", dotted("M2 2H15V15H2Z", 12) + badge("M14.5 16.6h4.6M16.8 14.3v4.6")),
  "select-subtract": item("選択範囲から引く", "選択中", "除外済み", dotted("M2 2H15V15H2Z", 12) + badge("M14.5 16.6h4.6")),
  "select-invert": item("選択範囲を反転", "通常", "反転", dotted("M2 2H22V22H2Z", 16) + knockout(box(5, 5, 14, 14, 1), disc(12, 12, 3), "12 12")),
  "feather-edge": applied("境界をぼかす", ring(12, 12, 4) + dotted(disc(12, 12, 7), 12) + show(solid(disc(12, 12, 4)))),
  "clipping-mask": applied("下の形で切り抜く", line("M9 3h12v12") + filledRect(3, 9, 12, 12, 1) + draw("M9 3v3") + draw("M21 15h-3")),
  "layer-group": item("レイヤーをまとめる", "ばらばら", "まとめた", line("M3 20V4h6l2 3h10v13Z") + filled("M12 10l5 3-5 3-5-3Z", "12 13")),
  "smart-object": item("元データを保つ", "通常", "保護中", line("M10 20H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v6") + filledRect(13, 13, 9, 9, 1) + line("M7 8h8M7 12h3")),
};

export const imageCraft = {
  "gradient-map": applied("明暗に色を割り当て", line("M3 3h18v10H3Z") + filledRect(3, 17, 6, 4, 0.5) + rect(9, 17, 6, 4, 0.5) + rect(15, 17, 6, 4, 0.5) + filled("M5 13l5-6 3 3 2-2 4 5Z", "12 11")),
  "invert-colors": item("色を反転", "通常", "反転", ring(12, 12, 9.5) + hide(solid("M12 5a7 7 0 0 0 0 14Z")) + show(solid("M12 5a7 7 0 0 1 0 14Z"))),
  duotone: applied("2色で仕上げる", rect(3, 3, 18, 18, 1) + line("M12 3v18") + filled("M12 7a5 5 0 0 1 0 10Z", "14 12") + line("M12 7a5 5 0 0 0 0 10")),
  posterize: applied("階調を減らす", line("M3 21V3M3 21h18") + filled("M3 17h5v-4h5V9h4V5h4v16H3Z", "13 17")),
  "lens-flare": applied("光の映り込み", filledCircle(7, 7, 3) + circle(14, 14, 2) + circle(19, 19, 2.5) + draw("M7 1v.01") + draw("M1 7v.01") + draw("M13 5v.01") + draw("M3 13v.01")),
  "light-leak": applied("光漏れの効果", FRAME + filled("M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1c2-6-4-10-4-18Z", "19 10") + line("M3 17l4-4 5 5")),
  "add-frame": item("枠を付ける", "なし", "あり", inverted("M2 2h20v20H2Z", "M7 7h10v10H7Z", "12 4")),
  "color-replace": applied("色を置き換える", filledCircle(7, 7, 4.5) + ring(17, 17, 4.5) + draw("M15 4h4v5") + draw("M9 20H5v-5")),
  "smudge-tool": applied("指でなじませる", filled("M10 2a2 2 0 0 1 4 0v8l5 2v5a4 4 0 0 1-4 4h-3l-5-6 1-2 2 1Z", "13 15") + draw("M2 5c2-2 3 2 5 0") + draw("M2 9c2-2 3 2 5 0")),
  "fit-screen": item("画面に合わせる", "実寸", "全体", line("M2 7V3h5M22 7V3h-5M2 17v4h5M22 17v4h-5") + filledRect(7, 8, 10, 8, 1)),
  "canvas-size": item("画用紙の大きさ", "そのまま", "変更済み", filledRect(3, 3, 11, 11, 1) + line("M21 3v18H3") + draw("M15 15l4 4") + draw("M19 15v4h-4")),
  "crop-circle": applied("丸く切り抜く", rect(2, 2, 20, 20, 1) + filledCircle(12, 12, 7)),
  "crop-portrait": item("縦長に切り抜く", "元の比率", "縦長", line("M2 5h2M2 19h2M20 5h2M20 19h2") + filledRect(7, 2, 10, 20, 1)),
  "crop-landscape": item("横長に切り抜く", "元の比率", "横長", line("M5 2v2M19 2v2M5 20v2M19 20v2") + filledRect(2, 7, 20, 10, 1)),
  "image-caption": item("キャプション", "なし", "あり", line("M4 2h16v12H4ZM4 11l4-4 4 4 3-2 5 5") + draw("M5 18h14") + draw("M8 22h8")),
  "image-grid": item("画像を並べる", "1枚", "一覧", filledRect(2, 2, 9, 9, 1) + rect(13, 2, 9, 9, 1) + rect(2, 13, 9, 9, 1) + filledRect(13, 13, 9, 9, 1)),
  "image-rating": item("画像の評価", "未評価", "評価済み", line("M3 3h18v11H3ZM3 11l5-4 4 4 3-2 6 4") + filledCircle(6, 19, 2) + filledCircle(12, 19, 2) + filledCircle(18, 19, 2)),
};

export const generationCraft = {
  "generate-image": item("画像を生成", "生成前", "生成済み", CUT_PHOTO + knockout(disc(17, 17, 5), "M17 13.5c.5 2 1.5 3 3.5 3.5-2 .5-3 1.5-3.5 3.5-.5-2-1.5-3-3.5-3.5 2-.5 3-1.5 3.5-3.5Z", "17 17")),
  "hand-repair": item("崩れた手を直す", "修正前", "修正済み", line("M7 13V6a1.5 1.5 0 0 1 3 0M10 11V4a1.5 1.5 0 0 1 3 0v7M13 11V5a1.5 1.5 0 0 1 3 0v4M7 13l-2-2a1.5 1.5 0 0 0-2 2l5 7h2") + badge("M14.5 16.5l1.5 1.5 3-3")),
  "hair-swap": item("髪型を変える", "元の髪型", "変更済み", filled("M5 12a7 7 0 0 1 14 0c-3 0-5-1-6-3-2 2-5 3-8 3Z", "12 8") + line("M5 12v2a7 7 0 0 0 14 0v-2") + line("M9 15v.01M15 15v.01")),
  mockup: item("製品への合成見本", "合成前", "合成済み", knockout("M8 3 2 6l2 5 3-1v11h10V10l3 1 2-5-6-3a4 4 0 0 1-8 0Z", "M12 11l3 5H9Z", "12 14")),
  infographic: item("図解を作る", "作成前", "作成済み", rect(3, 2, 18, 20, 2) + filledCircle(8.5, 8, 2) + line("M14 7h3M14 10h2") + filledRect(6, 13, 4, 6, 0.5) + filledRect(13, 13, 5, 6, 0.5)),
  "seed-shuffle": item("シード値を変える", "固定", "変更済み", filled("M8 3c5 2 6 8 0 13-6-5-5-11 0-13Z", "8 10") + draw("M14 8h7") + draw("M18 5l3 3-3 3") + draw("M21 17h-7") + draw("M17 14l-3 3 3 3")),
  "aspect-pick": item("縦横比を選ぶ", "正方形", "横長", dotted("M3 3H15V21H3Z", 14) + filledRect(3, 10, 19, 11, 1)),
  "prompt-weight": item("言葉の強さ", "標準", "強める", line("M3 5h7M3 10h5M3 15h7M3 20h5") + filled("M17 3l5 6h-3v11h-4V9h-3Z", "17 12")),
  "image-redraw": item("手描きで直す", "修正前", "修正済み", CUT_PHOTO + CORNER_PEN),
};
