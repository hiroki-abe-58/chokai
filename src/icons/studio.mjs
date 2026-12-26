// 撮影と編集の現場。写真編集・動画編集・音の追加分。書式は controls.mjs と同じ
import {
  area, box, circle, disc, dot, draw, fill, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, solid,
} from "../parts.mjs";

const gear = (label, body, off = "準備前", on = "使用中") => [label, off, on, body];
const effect = (label, body, off = "適用前", on = "適用後") => [label, off, on, body];

export const studioPhoto = {
  // 撮影の道具
  "ring-light": gear("リングライト", ring(12, 9, 7) + filledCircle(12, 9, 3) + line("M12 16v6M8 22h8"), "消灯", "点灯"),
  "studio-light": gear("スタジオ照明", filled("M4 3h8l5 4v2l-5 4H4Z", "9 8") + line("M8 13v9M4 22h8") + draw("M20 8h2") + draw("M19 4l2-1") + draw("M19 12l2 1"), "消灯", "点灯"),
  backdrop: gear("背景紙", line("M2 3h20M4 3v17M20 3v17") + filled("M7 3h10v12c0 3 1 5 3 6H4c2-1 3-3 3-6Z", "12 9")),
  "light-meter": gear("露出計", circle(12, 6, 4) + rect(6, 10, 12, 12, 2) + line("M9 19h6") + move({ r: 60, o: "12 18" }, line("M12 17l-2-3")), "計測前", "計測中"),
  "camera-bag": gear("カメラバッグ", inverted(box(2, 8, 20, 13, 2.5), "M2 13h7M15 13h7M9 11h6v4H9Z", "12 14") + line("M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"), "空", "収納済み"),
  "action-camera": gear("アクションカメラ", rect(2, 6, 20, 14, 2.5) + filledCircle(15, 13, 3.5) + line("M6 10h3M6 14h2M8 3h5"), "待機中", "撮影中"),
  "remote-shutter": gear("リモコン撮影", inverted(box(8, 9, 8, 13, 3), "M12 13h.01M12 18h.01", "12 15") + draw("M9 6a4 4 0 0 1 6 0") + draw("M6 3a8 8 0 0 1 12 0"), "待機中", "撮影中"),
  "camera-flip": gear("前後カメラの切り替え", filledCircle(12, 12, 3.6) + move({ r: 180, o: "12 12" }, line("M4 10a8 8 0 0 1 15-1M20 4v5h-5M20 14a8 8 0 0 1-15 1M4 20v-5h5")), "背面", "前面"),

  // 構図と写り
  "rule-of-thirds": effect("三分割構図", rect(3, 3, 18, 18, 2) + draw("M9 3v18") + draw("M15 3v18") + draw("M3 9h18") + draw("M3 15h18") + hide(line("M12 9v6M9 12h6"))),
  bokeh: effect("玉ぼけ", filledCircle(8, 9, 5) + filledCircle(17, 14, 4) + filledCircle(9, 19, 2.5) + line("M18 5h.01")),
  "tilt-shift": effect("ミニチュア風", rect(3, 3, 18, 18, 2) + line("M3 12l18-5M3 18l18-5") + fill("M3 12l18-5v6L3 18Z", "12 12")),
  silhouette: effect("シルエット", rect(3, 3, 18, 18, 2) + filled("M7 21c0-4 2-6 5-6s5 2 5 6Z", "12 19") + filledCircle(12, 10, 3)),
  "double-exposure": effect("多重露光", ring(9, 12, 6.5) + ring(15, 12, 6.5) + fill("M12 6a7 7 0 0 1 0 12 7 7 0 0 1 0-12Z", "12 12")),
  "sky-replace": effect("空の差し替え", rect(3, 3, 18, 18, 2) + line("M3 17l5-4 4 3 4-4 5 4") + hide(line("M7 8h4")) + show(solid(disc(15, 8, 2)))),
  "teeth-whitening": effect("歯のホワイトニング", inverted("M3 9h18c0 6-4 10-9 10S3 15 3 9Z", "M3 13h18M9 9v7M15 9v7", "12 13") + draw("M19 2v4") + draw("M17 4h4")),
  "batch-edit": effect("一括編集", rect(8, 8, 13, 13, 2) + line("M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1") + draw("M11 15l2 2 5-5")),
  levels: effect("レベル補正", area("M3 15c3 0 3-10 6-10s3 7 5 7 3-4 7-4v7Z") + line("M3 20h18") + move({ x: 3 }, dot(5, 20, 1.8)) + move({ x: -3 }, dot(19, 20, 1.8))),};

export const studioVideo = {
  // 撮影と収録
  camcorder: gear("ビデオカメラ", filled("M2 7h13v11H2Z", "8 12") + line("M15 11l7-4v11l-7-4M5 7V4h7"), "停止中", "録画中"),
  gimbal: gear("手ぶれ防止の持ち手", line("M12 12v10M9 17h6M12 12H5V8") + move({ r: -14, o: "12 6" }, filledRect(5, 2, 15, 7, 1.5)), "停止中", "動作中"),
  slate: gear("撮影番号", rect(3, 8, 18, 13, 1.5) + move({ r: -16, o: "3 8" }, filledRect(3, 3, 18, 5, 0.5)) + line("M7 13h4M7 17h10M15 13h2")),
  "director-chair": gear("監督", filled("M6 3h12v5H6Z", "12 5") + line("M6 3v10M18 3v10M4 13h16M6 13l11 8M18 13 7 21"), "空席", "着席"),
  "on-air": gear("放送中の表示", inverted(box(2, 7, 20, 10, 2), "M6 10h4v4H6ZM14 14v-4l4 4v-4") + draw("M8 3h8") + draw("M8 21h8"), "休止中", "放送中"),

  // つなぎと動き
  crossfade: effect("クロスフェード", area("M2 6h7l6 12H2Z") + area("M9 6h13v12h-7Z") + fill("M2 6h7l6 12H2Z", "6 12")),
  "speed-ramp": effect("速度の変化", line("M3 21h18") + draw("M3 17h5c5 0 3-11 8-11h5") + hide(line("M3 12h18"))),
  "reverse-video": effect("逆再生", rect(2, 4, 20, 16, 2) + move({ sx: -1, o: "12 12" }, solid("M10 8l6 4-6 4Z")), "順再生", "逆再生"),
  "split-screen": effect("分割画面", rect(2, 4, 20, 16, 2) + line("M12 4v16") + draw("M12 12h10")),
  "motion-tracking": effect("動きの追跡", line("M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4") + move({ x: 4, y: -4 }, filledCircle(10, 14, 2.5)) + draw("M7 17l2-2"), "停止中", "追跡中"),
  letterbox: effect("映画風の黒帯", rect(2, 4, 20, 16, 2) + fill("M2 4h20v4H2Z", "12 4") + fill("M2 16h20v4H2Z", "12 20") + line("M9 12h6")),
  // 音と仕上げ
  "audio-sync": effect("音合わせ", line("M3 6v4M7 4v8M11 6v4M15 4v8M19 6v4") + move({ x: -3 }, line("M6 17v2M10 15v6M14 17v2M18 15v6M22 17v2")), "ずれ", "一致"),
  loudness: effect("音量の基準", line("M5 21V11M10 21V8M15 21v-8M20 21V9") + draw("M2 4h20"), "未調整", "調整済み"),
  "end-credits": effect("エンドロール", rect(3, 2, 18, 20, 2) + move({ y: -3 }, line("M9 9h6M8 13h8M10 17h4")), "再生前", "再生中"),
  "render-video": effect("書き出し処理", rect(2, 3, 20, 13, 2) + solid("M10 7l5 3-5 3Z") + line("M2 20h.01") + draw("M6 20h16"), "待機中", "処理中"),
  "video-note": effect("映像への指摘", inverted("M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M10 7l5 3-5 3Z", "12 10"), "未対応", "対応済み"),
};
