// 海と山の遊び、競技の追加分。書式は controls.mjs と同じ
import {
  box, circle, disc, dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring, show, turn,
} from "../parts.mjs";

const gear = (label, body, off = "準備前", on = "準備済み") => [label, off, on, body];
const play = (label, body, off = "開始前", on = "競技中") => [label, off, on, body];

export const outdoors = {
  // 海と水辺
  "beach-umbrella": gear("ビーチパラソル", move({ r: 12, o: "12 21" }, filled("M3 12a9 9 0 0 1 18 0Z", "12 9") + line("M12 12v9M12 3V1")) + line("M3 22h18"), "閉じる", "開く"),
  sandcastle: gear("砂のお城", filled("M4 21V11h3v2h3v-2h4v2h3v-2h3v10Z", "12 17") + line("M12 11V3l5 2-5 2M2 21h20"), "作る前", "完成"),
  "pool-float": gear("浮き輪", ring(12, 12, 9.5) + ring(12, 12, 4) + draw("M12 3v5") + draw("M12 16v5") + draw("M3 12h5") + draw("M16 12h5")),
  "beach-ball": gear("ビーチボール", inverted(disc(12, 12, 9.5), "M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18")),
  "sand-pail": gear("砂遊び", filled("M4 9h12l-2 12H6Z", "10 15") + line("M4 9a6 6 0 0 1 12 0M20 3v10M18 13h4v6l-2 2-2-2Z")),
  "diving-tank": gear("潜水ボンベ", inverted(box(7, 7, 10, 15, 4), "M7 12h10M7 17h10") + line("M12 7V3M8 3h8")),
  swimsuit: gear("水着", filled("M7 2v5c0 3-1 4-1 7 0 2 3 4 4 8h4c1-4 4-6 4-8 0-3-1-4-1-7V2c0 4-2 6-5 6S7 6 7 2Z", "12 14")),

  // 山とキャンプ
  "camp-lantern": gear("ランタン", line("M8 6a4 4 0 0 1 8 0M7 6h10M6 18h12v4H6Z") + filled("M8 9h8v6H8Z", "12 12") + line("M7 6v12M17 6v12"), "消灯", "点灯"),
  "cooler-box": gear("保冷箱", rect(2, 6, 20, 5, 1) + filled("M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z", "12 16") + line("M8 6V3h8v3")),
  thermos: gear("水筒", move({ y: -2 }, rect(8, 3, 8, 5, 1)) + inverted("M8 9h8c1 1 2 2 2 4v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7c0-2 1-3 2-4Z", "M10 14h4", "12 16"), "閉じる", "開ける"),
  "camp-chair": gear("折りたたみいす", filled("M5 3h14v8H5Z", "12 7") + line("M5 3v10h14V3M5 13l12 8M19 13 7 21"), "たたむ", "広げる"),
  hammock: gear("ハンモック", line("M3 3v18M21 3v18") + filled("M3 8c4 9 14 9 18 0-3 3-15 3-18 0Z", "12 12"), "空き", "お昼寝中"),
  "mountain-flag": gear("登頂", filled("M2 21l9-12 9 12Z", "11 16") + line("M11 9V2l6 2-6 2"), "登る前", "登った"),
};

export const athletics = {
  // 球技と道具
  cricket: play("クリケット", turn(45, "11 12", filled("M8 9h6v12H8Z", "11 15") + line("M11 9V2")) + dot(18, 18, 2.5)),
  hockey: play("アイスホッケー", line("M16 2 10 17c-1 2-2 3-4 3H3") + filled("M13 17h8v4h-8Z", "17 19")),
  dodgeball: play("ドッジボール", filledCircle(16, 8, 5) + draw("M9 12l-6 3") + draw("M11 15l-5 4") + draw("M8 8H3")),
  "golf-club": play("ゴルフクラブ", line("M17 2 9 17") + filled("M9 17c-2-1-6-1-6 2 0 2 1 2 3 2h5l1-3Z", "7 19") + dot(19, 20, 1.5)),
  "goal-net": play("ゴール", line("M2 20V5h20v15M7 5v12M12 5v12M17 5v12M2 9h20M2 13h20") + show(dot(17, 20, 2)), "無得点", "得点"),
  "basketball-hoop": play("バスケットゴール", line("M3 13V3h18v10M7 12h10M8 12l1 6h6l1-6") + move({ y: 13 }, filledCircle(12, 7, 2.5)), "投げる前", "入った"),

  // 体を動かす
  fencing: play("フェンシング", move({ r: 10, o: "12 12" }, line("M4 20 20 4M3 16l5 5")) + move({ r: -10, o: "12 12" }, line("M20 20 4 4M21 16l-5 5"))),
  curling: play("カーリング", filled("M3 13h18c1 5-1 7-4 7H7c-3 0-5-2-4-7Z", "12 16") + line("M7 13c0-3 1-4 3-4h7V5"), "投げる前", "投げた"),
  sled: play("そり", filled("M3 11h17v3H3Z", "12 12") + line("M2 19h16a4 4 0 0 0 4-4M7 14v5M15 14v5M5 11V7h10v4")),
  treadmill: play("ランニングマシン", filled("M2 17l16 0v4H2Z", "10 19") + line("M18 17 16 4h-5") + draw("M4 9h5") + draw("M3 13h6"), "停止中", "運動中"),
  kettlebell: play("ケトルベル", line("M8 10 7 5c0-2 1-3 3-3h4c2 0 3 1 3 3l-1 5") + filled("M8 10h8c3 2 4 4 4 6 0 3-2 5-3 6H7c-1-1-3-3-3-6 0-2 1-4 4-6Z", "12 16")),
  barbell: play("バーベル", line("M1 12h22") + filledRect(4, 5, 4, 14, 1) + filledRect(16, 5, 4, 14, 1)),
  "yoga-mat": play("ヨガマット", filledCircle(6, 16, 4) + line("M6 12h15v8H6M21 12v8M10 16h7"), "丸める", "広げる"),
  "gym-rings": play("つり輪", line("M7 2v10M17 2v10") + ring(7, 16, 4) + ring(17, 16, 4) + show(dot(7, 16, 1.5), dot(17, 16, 1.5))),

  // 試合と応援
  jersey: play("ユニフォーム", inverted("M8 2 2 6l2 5 3-1v12h10V10l3 1 2-5-6-4a4 3 0 0 1-8 0Z", "M11 11h2v7M10 18h5", "12 14"), "未着用", "着用中"),
  "tennis-racket": play("ラケット", turn(45, "12 12", inverted("M12 0c4 0 6 3 6 7s-3 7-6 7-6-3-6-7 2-7 6-7Z", "M12 2v10M8 7h8", "12 7") + line("M12 14v9"))),
  "referee-card": play("反則カード", turn(12, "12 12", filledRect(6, 3, 12, 17, 2)), "なし", "提示"),
  stopwatch: play("ストップウォッチ", circle(12, 14, 8) + line("M10 2h4M12 2v4M19 6l1 1") + move({ r: 120, o: "12 14" }, line("M12 14V9")), "停止中", "計測中"),
  podium: play("表彰台", filled("M8 21V8h8v13Z", "12 15") + line("M8 13H2v8h20V11h-6") + show(dot(12, 4, 1.5)), "未確定", "確定"),
};
