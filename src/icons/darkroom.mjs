// 写真の仕上げ、画像生成の指定、文章づくりの追加分。書式は controls.mjs と同じ
import { disc, dot, dotted, draw, erase, filled, filledCircle, filledRect, hide, line, move, rect, ring, show } from "../parts.mjs";
import { PAGE_SHAPE } from "../shapes.mjs";

const edit = (label, body, off = "調整前", on = "調整済み") => [label, off, on, body];
const write = (label, body, off = "下書き", on = "仕上がり") => [label, off, on, body];
const FRAME = rect(2, 4, 20, 16, 2);

export const photoFinish = {
  "color-pop": edit("一色だけ残す", FRAME + line("M6 9v6M18 9v6") + filledRect(10, 8, 4, 8, 0.5), "全体が同じ", "一色だけ"),
  "split-toning": edit("明るい所と暗い所に色を付ける", ring(12, 12, 9.5) + line("M5 19 19 5") + filled("M19 5a10 10 0 0 1-14 14Z", "15 15") + draw("M7 8h.01") + draw("M10 6h.01") + draw("M7 12h.01") + draw("M11 10h.01")),
  "film-frame": edit("フィルムの1コマ", line("M2 3h20M2 21h20M5 3v3M10 3v3M14 3v3M19 3v3M5 18v3M10 18v3M14 18v3M19 18v3") + filledRect(5, 9, 14, 6, 0.5), "未現像", "現像済み"),
  "contact-sheet": edit("撮った写真の一覧紙", rect(2, 2, 20, 20, 1) + filledRect(6, 6, 4, 4, 0.5) + rect(14, 6, 4, 4, 0.5) + rect(6, 14, 4, 4, 0.5) + filledRect(14, 14, 4, 4, 0.5), "選ぶ前", "選んだ"),
  "background-blur": edit("背景をぼかす", filledCircle(12, 9, 3) + line("M6 21v-1a6 6 0 0 1 12 0v1") + hide(line("M2 6h3M2 12h2M19 6h3M20 12h2")) + show(dotted("M3 4V16", 4), dotted("M21 4V16", 4), dot(7, 3, 1), dot(17, 3, 1)), "くっきり", "ぼかした"),
  "edge-refine": edit("切り抜きの縁をなめらかにする", filledCircle(12, 12, 3) + hide(line("M12 3l2 2 3-1 1 3 3 1-1 3 2 2-3 2v3l-3 1-2 3-2-2-3 1-1-3-3-1 1-3-2-2 3-2V6l3-1Z")) + draw(disc(12, 12, 9)), "ぎざぎざ", "なめらか"),
  "pixelate-shape": edit("粗い升目にする", hide(ring(12, 12, 9)) + draw("M9 3h6v3h3v3h3v6h-3v3h-3v3H9v-3H6v-3H3V9h3V6h3Z") + dot(12, 12, 1.5), "元の形", "升目"),
  "warp-mesh": edit("格子で変形する", hide(line("M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18")) + draw("M3 3c6 3 12-2 18 0-3 6 2 12 0 18-6-2-12 3-18 0 2-6-3-12 0-18") + draw("M9 4c-3 5 3 10 0 17") + draw("M15 3c-3 6 3 11 0 17") + draw("M2 9c6 3 12-3 20 0") + draw("M3 15c6 3 12-3 18 0"), "元の形", "変形後"),
  "tethered-shooting": edit("パソコンにつないで撮影", filledRect(1, 4, 9, 7, 1) + line("M3 4l1-2h3l1 2M13 11h9v7h-9ZM11 21h13") + hide(dotted("M5 14V18H10", 4)) + draw("M5 11v7h8"), "未接続", "接続中"),
  "light-trails": edit("車の光を線に写す", line("M2 21 10 8h4l8 13") + draw("M7 21l4-11") + draw("M12 21V10") + draw("M17 21l-4-11") + line("M4 4h.01M20 4h.01"), "撮影前", "露光中"),
  "star-trails": edit("星の動きを線に写す", line("M1 21l6-6 4 3 5-6 7 9Z") + dot(12, 8, 0.6) + draw("M7 11a6 6 0 0 1 9-7") + draw("M3 11A9.5 9.5 0 0 1 12 1") + draw("M18 9a6 6 0 0 0-1-4") + draw("M21 9a10 10 0 0 0-3-6"), "撮影前", "露光中"),
  "bleed-margin": edit("塗り足し", line("M6 1v2M18 1v2M6 21v2M18 21v2M1 6h2M1 18h2M21 6h2M21 18h2") + move({ s: 1.4, o: "12 12" }, filledRect(7, 7, 10, 10, 0.5)), "なし", "あり"),
};

export const renderControls = {
  "source-image-strength": edit("元の絵を残す割合", rect(2, 2, 20, 13, 1.5) + filled("M4 13l5-6 3 3 3-3 5 6Z", "12 10") + line("M2 20h20") + move({ x: 10 }, dot(7, 20, 2.2)), "少なめ", "多め"),
  "image-blend": edit("2枚の絵を混ぜる", rect(2, 2, 8, 7, 1) + rect(14, 2, 8, 7, 1) + line("M6 9v3h12V9M12 12v3") + filledRect(7, 15, 10, 7, 1), "混ぜる前", "混ぜた"),
  "pose-control": edit("姿勢を指定", rect(2, 2, 20, 20, 2) + filledCircle(12, 6.5, 1.8) + line("M12 9v5M12 14l-3 5M12 14l3 5") + hide(line("M12 10l-4 4M12 10l4 4")) + draw("M12 10 7 7") + draw("M12 10l5-3"), "おまかせ", "指定中"),
  "regional-prompt": edit("場所ごとに指示を変える", rect(2, 3, 20, 18, 2) + hide(line("M6 9h12M6 15h7")) + draw("M12 3v18") + draw("M12 12h10") + show(line("M6 9h2M6 13h2M16 7.5h2M16 16.5h2")), "全体で共通", "場所ごと"),
};

export const wordCraft = {
  "story-synopsis": write("あらすじ", filled("M2 4h8a2 2 0 0 1 2 2v15H4a2 2 0 0 1-2-2Z", "7 12") + draw("M15 7h7") + draw("M15 12h7") + draw("M15 17h4")),
  "reference-list": write("参考文献", line("M2 21V5h4v16ZM6 21V3h4v18Z") + filledRect(2, 5, 4, 16, 0.5) + draw("M14 7h8") + draw("M14 12h8") + draw("M14 17h5")),
  "punctuation-marks": write("句読点", filled("M4 12l3-3c2 1 4 4 4 7l-3 2c0-3-2-5-4-6Z", "7 13") + ring(17, 14, 3.5), "未確認", "確認済み"),
  "book-index": write("索引", line("M4 2h13v20H4Z") + filledRect(17, 3, 5, 5, 0.5) + rect(17, 9.5, 5, 5, 0.5) + rect(17, 16, 5, 5, 0.5) + line("M8 7h5M8 12h5M8 17h5"), "未作成", "作成済み"),
  "fixed-phrase": write("定型文", line(PAGE_SHAPE) + line("M8 7h3") + filledRect(8, 11, 8, 6, 0.5), "空欄あり", "記入済み"),
  "shorten-text": write("文章を短くする", line("M3 5h8M3 12h8M3 19h5") + erase("M11 5h10") + erase("M11 12h10") + draw("M21 12h-6M18 9l-3 3 3 3"), "長い", "短い"),
  "letter-writing": write("手紙を書く", line("M12 22H3V2h16v8M7 6v11M11 6v9M15 6v5") + move({ x: -1, y: 1 }, filled("M21 11l2 2-7 7-3 1 1-3Z", "18 16")), "書く前", "書いている"),
  "story-arc": write("物語の起伏", line("M2 21h20") + hide(line("M3 17h18")) + draw("M3 17h4l6-12 4 9h4") + show(dot(13, 5, 2)), "平坦", "山場あり"),
  "dialogue-lines": write("台詞", line("M4 12V3h6M20 12v9h-6") + draw("M8 9h8") + draw("M8 14h8"), "空欄", "執筆済み"),
  "work-history-sheet": write("職務経歴書", line(PAGE_SHAPE) + filledRect(8, 6, 4, 4, 0.5) + line("M8 14h.01M8 18.5h.01") + draw("M12 14h4") + draw("M12 18.5h4")),
  "tone-of-voice": write("口調を選ぶ", hide(filled("M2 3h12v8H7l-3 3v-3H2Z", "8 7")) + line("M2 3h12v8H7l-3 3v-3H2Z") + filled("M10 14a5 3.5 0 0 1 12 0 6 4 0 0 1-2 4l1 3-4-2a6 4 0 0 1-7-5Z", "16 15"), "かたい", "くだけた"),
};
