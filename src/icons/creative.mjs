// 描画、写真、画像編集、動画編集の追加分。書式は controls.mjs と同じ
import {
  area, box, carved, circle, disc, dot, dotted, draw, erase, filled, filledCircle, filledRect, fiveStar, hide, inverted, line, move, rect, ring, show,
  solid, turn,
} from "../parts.mjs";

const make = (label, body, off = "オフ", on = "オン") => [label, off, on, body];
// 斜めに持った筆記具
const held = (...parts) => turn(45, "12 12", ...parts);

export const drawingTools = {
  "quill-pen": make("羽根ペン", filled("M21 3C10 3 6 9 6 17c8 1 14-4 15-14Z", "13 11") + line("M3 21 13 11") + draw("M9 21h11"), "しまう", "執筆中"),
  "stylus-pen": make("スタイラス", held(line("M9 5a3 3 0 0 1 6 0v12l-3 5-3-5Z") + filled("M9 13h6v4l-3 5-3-5Z", "12 17")), "未接続", "接続中"),
  "pen-holder": make("ペン立て", filled("M5 11h14l-1 11H6Z", "12 16") + line("M8 11V5M16 11V4") + move({ y: -2 }, line("M12 11V6"), dot(12, 5, 1.5)), "空き", "収納中"),
  sketchbook: make("スケッチブック", rect(4, 5, 16, 17, 1.5) + line("M8 3v4M12 3v4M16 3v4") + draw("M7 18c2-6 4-6 5-3s3 1 5-3"), "白紙", "描きかけ"),
  "crayon-box": make("クレヨンの箱", inverted(box(3, 12, 18, 10, 1), "M8 17h8", "12 17") + move({ y: -3 }, line("M5 12V8l2-3 2 3v4M10 12V8l2-3 2 3v4M15 12V8l2-3 2 3v4")), "しまう", "使用中"),
  "oil-paint": make("絵の具チューブ", filled("M6 9h12l1 13H5Z", "12 15") + line("M9 9V5h6v4M10 2h4v3h-4Z") + line("M4 22h16"), "未開封", "使用中"),
  "vector-node": make("パスの点", filledRect(9, 3, 6, 6, 0.5) + line("M9 6H4M15 6h5M12 9c0 6-4 9-8 12M12 9c0 6 4 9 8 12") + dot(3, 6, 1.5) + dot(21, 6, 1.5), "未選択", "選択中"),
  "shape-builder": make("図形を組む", rect(3, 3, 12, 12, 1) + line("M15 9a6 6 0 1 1-6 6") + solid("M9.5 15A6 6 0 0 1 15 9.5V15Z") + draw("M18 3v5") + draw("M15.5 5.5h5"), "別々", "合体"),
  "perspective-grid": make("パース定規", line("M2 8h20M12 8 3 21M12 8l9 13M12 8v13") + draw("M7 15h10") + draw("M4 19h16")),
  "isometric-grid": make("等角グリッド", line("M12 2l9 5v10l-9 5-9-5V7Z") + draw("M3 7l18 10") + draw("M21 7 3 17") + draw("M12 2v20")),
  "onion-skin": make("前の絵を透かす", filledCircle(15.5, 12, 6) + line("M9 6a7 7 0 0 0 0 12") + draw("M5 7a7 7 0 0 0 0 10")),
  "swatch-book": make("色見本帳", turn(-10, "7 19", line("M4 3h6v16a3 3 0 0 1-6 0Z")) + turn(20, "7 19", move({ r: 30, o: "7 19" }, filled("M4 3h6v16a3 3 0 0 1-6 0Z", "7 11"))), "閉じる", "広げる"),
};

export const photography = {
  "lens-filter": make("レンズフィルター", ring(12, 12, 9.5) + filled("M12 5A7 7 0 0 1 12 19Z", "15 12") + line("M12 5a7 7 0 0 0 0 14")),
  "focus-stack": make("深度合成", [0, 1, 2].map((i) => move({ y: 2 - 2 * i }, line(`M3 ${16 - i * 4}l9 4 9-4`))).join("") + filled("M12 2l8 4-8 4-8-4Z", "12 6"), "1枚", "合成"),
  "focus-peaking": make("ピーキング", circle(12, 12, 5) + line("M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4") + [45, 135, 225, 315].map((deg) => turn(deg, "12 12", draw("M10 4.5h4"))).join("")),
  "color-checker": make("カラーチャート", rect(2, 4, 20, 16, 1.5) + [5, 10.5, 16].flatMap((x) => [7, 13.5].map((y) => [x, y])).map(([x, y]) => filledRect(x, y, 3, 3.5, 0.3)).join(""), "撮影前", "調整済み"),
  "photo-stack": make("写真の束", line("M6 6V4a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2") + inverted(box(3, 7, 14, 14, 1.5), "M6 18l3-4 2 2 2-2 2 4", "10 14"), "閉じる", "開く"),
  "photo-book": make("フォトブック", area("M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2Z") + filled("M12 6c3-2 6-2 10-2v15c-4 0-7 0-10 2Z", "17 12") + dot(6, 9, 1.3) + line("M5 15l2-3 2 3"), "作成前", "作成済み"),
  slideshow: make("スライドショー", inverted(box(4, 3, 16, 13, 1.5), "M10 7v5l4-2.5Z", "12 10") + dot(8, 20, 1.2) + dot(12, 20, 1.2) + dot(16, 20, 1.2), "停止中", "再生中"),
  "photo-rating": make("写真の評価", line("M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1M3 12l5-4 3 3") + filled(fiveStar(16, 17, 5.5), "16 17"), "未評価", "評価済み"),
  "photo-print": make("写真を印刷", rect(3, 2, 18, 9, 2) + line("M7 7h10") + move({ y: 4 }, inverted(box(6, 9, 12, 9, 0.5), "M9 15l2-3 2 2 2-1", "12 13")), "印刷前", "印刷済み"),
  "lens-correction": make("歪みの補正", hide(line("M4 4c4 3 12 3 16 0-3 4-3 12 0 16-4-3-12-3-16 0 3-4 3-12 0-16Z")) + show(rect(4, 4, 16, 16, 0.5)) + dot(12, 12, 1.5), "補正前", "補正後"),
};

export const retouching = {
  "object-select": make("対象を選択", dotted(box(2, 2, 20, 20, 2), 14) + filled("M12 7l5 9H7Z", "12 13"), "未選択", "選択中"),
  "subject-select": make("人物を選択", line("M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4") + filledCircle(12, 9, 2.5) + filled("M7 18a5 5 0 0 1 10 0Z", "12 16"), "未選択", "選択中"),
  "expand-canvas": make("余白を広げる", filledRect(8, 8, 8, 8, 1) + [0, 90, 180, 270].map((deg) => turn(deg, "12 12", move({ y: -1 }, line("M12 5V3M10 4l2-2 2 2")))).join(""), "元の大きさ", "広げた"),
  "adjustment-layer": make("調整レイヤー", inverted(disc(12, 12, 9.5), "M12 6v12M7 12h5", "12 12"), "非表示", "表示中"),
  "luma-key": make("明るさで抜く", rect(2, 4, 20, 16, 2) + filledCircle(12, 11, 3) + line("M6 20c0-7 12-7 12 0"), "抜く前", "抜いた"),
  "face-slim": make("小顔補正", line("M7 5c3-3 7-3 10 0") + move({ x: 1 }, line("M6 7c-2 6 1 12 6 14")) + move({ x: -1 }, line("M18 7c2 6-1 12-6 14")) + dot(10, 11, 1.2) + dot(14, 11, 1.2) + draw("M1 13h3") + draw("M23 13h-3")),
};

export const editing = {
  "ripple-edit": make("リップル編集", line("M12 3v18M3 8v8h5V8Z") + move({ x: -4 }, filledRect(16, 8, 5, 8, 0.5)), "すき間あり", "詰めた"),
  "roll-edit": make("ロール編集", rect(2, 7, 20, 10, 1.5) + move({ x: 5 }, line("M9.5 3v18M6 12h7M8 10l-2 2 2 2M11 10l2 2-2 2")), "元の位置", "ずらした"),
  "slip-edit": make("スリップ編集", line("M6 4v16M18 4v16") + move({ x: 3 }, filledRect(7, 9, 7, 6, 0.5)) + line("M2 12h.01M22 12h.01"), "元の範囲", "ずらした"),
  "nested-clip": make("入れ子のクリップ", rect(2, 5, 20, 14, 2) + filledRect(6, 9, 12, 6, 1), "1本", "まとめた"),
  "proxy-media": make("軽い代替素材", rect(2, 3, 15, 11, 1.5) + solid("M8 6v5l4-2.5Z") + filledRect(14, 15, 8, 6, 1), "元の素材", "代替素材"),
  "lower-third": make("下部テロップ", rect(2, 4, 20, 16, 2) + filledRect(5, 13, 10, 4, 0.5), "なし", "表示中"),
  "motion-blur": make("動きのぶれ", filledCircle(16, 12, 5.5) + line("M8 12H6") + draw("M9 7H3") + draw("M6 12H1") + draw("M9 17H3"), "なし", "あり"),
  equalizer: make("イコライザー", line("M5 3v18M12 3v18M19 3v18") + move({ y: -8 }, filledCircle(5, 16, 2.5)) + move({ y: 7 }, filledCircle(12, 8, 2.5)) + move({ y: -5 }, filledCircle(19, 14, 2.5)), "平ら", "調整済み"),
  "voice-isolation": make("声だけ残す", filledRect(9, 3, 6, 10, 3) + line("M6 11a6 6 0 0 0 12 0M12 17v4") + erase("M2 8v6") + erase("M22 8v6"), "雑音あり", "声だけ"),
  "audio-fade": make("音のフェード", filled("M3 19 21 5v14Z", "15 14") + line("M3 22h18"), "一定", "だんだん大きく"),
  "frame-rate": make("フレームレート", rect(6, 3, 12, 18, 1) + line("M6 9h12M6 15h12") + draw("M2 6v12") + draw("M22 6v12"), "24", "60"),
  timecode: make("タイムコード", inverted(box(1, 7, 22, 10, 2), "M5 10v4M9 10v4M12 10.5h.01M12 13.5h.01M15 10v4M19 10v4", "12 12"), "非表示", "表示中"),
  "in-point": make("開始点", line("M10 4H5v16h5") + filled("M11 12l8-5v10Z", "16 12"), "未設定", "設定済み"),
  "out-point": make("終了点", line("M14 4h5v16h-5") + filled("M13 12 5 7v10Z", "8 12"), "未設定", "設定済み"),
  playhead: make("再生位置", line("M2 21h20M6 21v-3M18 21v-3") + move({ x: 8 }, filled("M5 3h6v4l-3 3-3-3Z", "8 6"), line("M8 10v11")), "先頭", "途中"),
  "export-queue": make("書き出し待ち", line("M3 5h9M3 11h9M3 17h7") + filledCircle(17, 15, 5) + line("M17 3v4M15 5l2 2 2-2"), "空", "処理中"),
  "watch-folder": make("監視フォルダ", carved("M2 4h7l2 3h11v13H2Z", "M6 13.5A7.5 7.5 0 0 1 18 13.5A7.5 7.5 0 0 1 6 13.5Z", disc(12, 13.5, 1.4), "12 13"), "停止中", "監視中"),
  rotoscope: make("動く形で切り抜く", dotted("M5 22V9A7 7 0 0 1 19 9V22Z", 14) + filledCircle(12, 9, 2.5) + filled("M8 18a4 4 0 0 1 8 0Z", "12 16"), "切り抜く前", "追従中"),
};
