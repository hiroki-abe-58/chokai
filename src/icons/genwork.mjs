// 画像生成と文章づくりの追加分。書式は controls.mjs と同じ
import {
  area, box, circle, disc, dotted, draw, erase, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, show, solid, spark, star, turn,
} from "../parts.mjs";
import { badge, BUBBLE } from "../shapes.mjs";

const gen = (label, body, off = "生成前", on = "生成済み") => [label, off, on, body];
export const generation = {
  "style-preset": gen("画風の見本", filledRect(3, 3, 8, 8, 1.5) + rect(13, 3, 8, 8, 1.5) + rect(3, 13, 8, 8, 1.5) + spark(17, 17, 4.5), "未選択", "適用中"),
  "multi-view": gen("多方向の絵", inverted("M12 7l5 3v5l-5 3-5-3v-5Z", "M7 10l5 3 5-3M12 13v5", "12 12") + draw("M3 9a10 10 0 0 1 7-6") + draw("M14 3a10 10 0 0 1 7 6") + draw("M21 16a10 10 0 0 1-7 6") + draw("M10 22a10 10 0 0 1-7-6"), "正面だけ", "全方向"),
  "expression-sheet": gen("表情差分", circle(7, 7, 4.5) + circle(17, 7, 4.5) + circle(7, 17, 4.5) + filledCircle(17, 17, 4.5) + line("M5.5 8.5h3M15.5 8c1 1 2 1 3 0M5.5 18.5c1-1 2-1 3 0"), "1種類", "差分あり"),
  "mask-brush": gen("マスクを塗る", dotted(box(2, 2, 14, 14, 2), 10) + turn(45, "15 15", filled("M12 13h6v3a3 3 0 0 1-6 0Z", "15 15") + line("M15 13V4")), "塗る前", "塗った"),
  "prompt-history": gen("指示文の履歴", line("M20 10V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1v4l4-3M7 9h8M7 13h3") + badge("M16.8 14.1v2.6l1.6 1"), "表示前", "表示中"),
  "face-restore": gen("顔の復元", line("M20 10V9A8 8 0 0 0 4 9v3a8 8 0 0 0 7 8M9 10v1M14 10v1") + filled(star(17, 17, 5.5), "17 17"), "復元前", "復元済み"),
  "background-swap": gen("背景の差し替え", rect(2, 3, 20, 18, 2) + filledCircle(9, 11, 2.5) + filled("M4 21a5 5 0 0 1 10 0Z", "9 19") + line("M15 8h4M17 6l2 2-2 2"), "差し替え前", "差し替え済み"),
  "product-shot": gen("商品写真", inverted("M8 8h8v9H8Z", "M12 8v3", "12 13") + line("M8 8l2-3h4l2 3M3 20h18") + spark(20, 5, 2.5) + draw("M4 8v5") + draw("M20 11v4")),
  "logo-generator": gen("ロゴを作る", circle(10, 11, 7.5) + filled("M10 6l4 8H6Z", "10 11") + spark(18, 18, 4.5)),
  "texture-generator": gen("素材の質感", inverted(box(3, 3, 18, 18, 2), "M3 10 10 3M3 17 17 3M7 21 21 7M14 21l7-7", "12 12"), "無地", "質感あり"),
  "comic-panel": gen("漫画のコマ", rect(2, 3, 20, 18, 1) + line("M2 12h20M13 3l-2 9") + filled("M14 12h8v9H11Z", "17 17")),
  "pixel-art": gen("ドット絵", inverted("M9 3h6v3h3v3h3v6h-3v3h-3v3H9v-3H6v-3H3V9h3V6h3Z", "M9 11h.01M15 11h.01M10 15h4", "12 12"), "通常", "ドット絵"),
  "outfit-swap": gen("衣装の差し替え", filled("M8 3 3 6l2 4 2-1v8h10V9l2 1 2-4-5-3a4 3 0 0 1-8 0Z", "12 10") + draw("M7 21h10") + draw("M15 19l2 2-2 2"), "元の服", "着せ替え"),
  "video-extend": gen("動画を延ばす", rect(2, 6, 12, 12, 2) + solid("M6 9v6l5-3Z") + draw("M17 8v8") + draw("M20.5 8v8"), "元の長さ", "延長済み"),
  "frame-interpolation": gen("フレーム補間", rect(2, 6, 5, 12, 0.5) + rect(17, 6, 5, 12, 0.5) + show(solid(box(9.5, 7, 5, 10, 0.5))) + line("M12 3h.01M12 21h.01"), "補間前", "補間済み"),
  "prompt-dice": gen("指示文をおまかせ", inverted(box(3, 9, 12, 12, 2), "M7 13h.01M11 17h.01M9 15h.01", "9 15") + filled(star(18, 6, 5), "18 6"), "手入力", "おまかせ"),};

const write = (label, body, off = "作成前", on = "作成済み") => [label, off, on, body];
export const composing = {
  "expand-text": write("文章をふくらませる", line("M3 5h18M3 19h18") + move({ y: -1 }, line("M10 10l2-2 2 2")) + move({ y: 1 }, line("M10 14l2 2 2-2")) + draw("M3 12h18"), "元の長さ", "長くした"),
  "simplify-text": write("やさしく言い換える", line("M3 5h18") + erase("M3 10h18") + erase("M3 15h14") + draw("M3 12h9") + line("M3 20h6") + spark(18, 16, 4.5), "元の文", "やさしい文"),
  "blog-post": write("ブログ記事", rect(3, 3, 18, 18, 2) + filledRect(6, 6, 6, 6, 0.5) + line("M15 7h3M15 11h3M6 15h12M6 18h7"), "下書き", "公開済み"),
  "press-release": write("プレスリリース", inverted("M4 3h16v18H4Z", "M8 7h8M8 11h3v5H8ZM14 11h2M14 16h2", "12 12"), "準備中", "配信済み"),
  slogan: write("キャッチコピー", inverted(BUBBLE, "M8 8v3M8 14h.01M12 8v3M12 14h.01M16 8v3M16 14h.01", "12 11"), "考え中", "決定"),
  "reply-suggestion": write("返信の候補", line("M3 4h14v8H8l-3 3v-3H3Z") + filledRect(8, 16, 6, 5, 2) + filledRect(16, 16, 6, 5, 2), "なし", "候補あり"),
  "story-writer": write("物語", area("M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2Z") + line("M5 9h4M5 13h4") + knockout("M12 6c3-2 6-2 10-2v15c-4 0-7 0-10 2Z", star(17, 11, 3), "17 12"), "構想中", "執筆済み"),
  "speech-script": write("話す原稿", inverted(box(3, 2, 12, 20, 1.5), "M7 7h4M7 11h4M7 15h2", "9 12") + line("M18 12a1 1 0 0 1 3 0v3a1 1 0 0 1-3 0ZM19.5 19v3"), "下書き", "完成"),
  "lesson-plan": write("指導案", inverted(box(2, 3, 20, 13, 1), "M6 8h6M6 12h9M17 8h.01", "12 9") + line("M8 21l4-5 4 5")),
  "translate-page": write("ページを翻訳", line("M20 9V8l-5-5H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M8 9h5M10.5 8v1c0 3-1 4-3 5") + inverted(disc(16.5, 16.5, 5), "M14.5 19l2-5 2 5", "16.5 16.5"), "原文", "訳文"),
  "typo-fix": write("誤字を直す", line("M3 6h18M3 18h6") + erase("M3 12c2-2 3-2 5 0s3 2 5 0 3-2 5 0") + draw("M3 12h15") + line("M13 18l2 2 5-4"), "誤字あり", "修正済み"),
  "title-ideas": write("題名の案", line("M4 8V4h16v4M12 4v9M9 13h6") + filledCircle(5, 19, 2) + filledCircle(12, 19, 2) + filledCircle(19, 19, 2), "なし", "3案"),
  footnote: write("脚注", line("M3 4h13M3 8h9M3 13h18") + line("M20 3v5") + filledRect(3, 17, 12, 4, 0.5), "なし", "あり"),
  "table-of-contents": write("目次", line("M3 5h11M6 10h8M6 15h8M3 20h11") + draw("M18 5h3") + draw("M18 10h3") + draw("M18 15h3") + draw("M18 20h3"), "番号なし", "番号あり"),
  "track-changes": write("変更箇所に印を付ける", line("M7 5h14M7 12h9M7 19h14") + draw("M3 4v16"), "記録しない", "記録中"),
  "suggestion-mode": write("提案モード", inverted("M3 4h18v12h-9l-5 5v-5H3Z", "M8 11l5-5 2 2-5 5H8Z", "12 10"), "直接編集", "提案"),
  "comment-resolve": write("コメントを解決", inverted("M3 4h18v13h-9l-5 4v-4H3Z", "M8 10l3 3 5-5", "12 10"), "未解決", "解決済み"),
  "focus-writing": write("集中して書く", line("M3 4h18M3 20h18") + filledRect(3, 9, 18, 6, 1), "オフ", "オン"),
  "mail-merge": write("差し込み印刷", line("M2 5h10v7H2ZM2 5l5 4 5-4") + line("M14 8h3a3 3 0 0 1 3 3v2M17 10l3 3 3-3") + filledRect(8, 16, 14, 5, 0.5), "差し込み前", "差し込み済み"),
  "form-builder": write("フォームを作る", rect(3, 3, 18, 18, 2) + filledRect(7, 7, 10, 4, 0.5) + line("M7 16.5h.01") + draw("M11 16.5h6"), "空", "項目あり"),
};
