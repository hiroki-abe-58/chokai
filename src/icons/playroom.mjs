// 競技の道具と場所、おもちゃと遊具、街の建物の追加分。書式は controls.mjs と同じ
import { box, circle, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, solid, turn } from "../parts.mjs";

const play = (label, body, off = "開始前", on = "プレー中") => [label, off, on, body];
const place = (label, body, off = "閉まっている", on = "営業中") => [label, off, on, body];

export const arena = {
  "baseball-bat": play("バット", turn(45, "12 12", filled("M10 1h4l1 3v7l-1.5 4h-3L9 11V4Z", "12 7"), line("M12 15v7M10 22.5h4")) + move({ x: 2, y: -2 }, filledCircle(19, 19, 1.8)), "構え", "打った"),
  "baseball-diamond": play("野球場", line("M12 21 2 11a14 14 0 0 1 20 0Z") + filled("M12 11l4 4-4 4-4-4Z", "12 15"), "試合前", "試合中"),
  "football-helmet": play("アメフトのヘルメット", filled("M12 20v-5h9a9 9 0 1 0-15 5Z", "10 11") + line("M12 17h10v4h-6M17 15v6"), "外した", "着用中"),
  shuttlecock: play("シャトル", turn(45, "12 12", filled("M9 17h6v2a3 3 0 0 1-6 0Z", "12 19"), line("M9 17 5 3l3.5 2L12 3l3.5 2L19 3l-4 14M12 3v14")), "打つ前", "打った"),
  "punching-bag": play("サンドバッグ", line("M4 2h16M12 2v3") + move({ r: -14, o: "12 2" }, line("M8 9l4-4 4 4"), filledRect(7, 9, 10, 13, 2)), "止まっている", "揺れている"),
  "corner-flag": play("コーナーの旗", filled("M7 3l12 4-12 4Z", "11 7") + line("M7 3v18") + line("M3 21h18") + draw("M15 21a8 8 0 0 0-2-5"), "試合中", "コーナーキック"),
  "tennis-court": play("テニスコート", rect(2, 4, 20, 16, 1) + line("M12 2v20M2 8h20M2 16h20") + show(line("M7 8v8M17 8v8")) + dot(12, 12, 0.1) + draw("M7 12h10"), "空き", "使用中"),
  "basketball-court": play("バスケットコート", rect(2, 4, 20, 16, 1) + line("M12 4v16") + filledRect(2, 9, 4, 6, 0) + filledRect(18, 9, 4, 6, 0) + filledCircle(12, 12, 3), "空き", "使用中"),
  "running-track": play("陸上トラック", rect(2, 4, 20, 16, 8) + rect(6, 8, 12, 8, 4) + draw("M12 4v4") + draw("M12 16v4"), "空き", "使用中"),
  "resistance-band": play("ゴムの運動バンド", rect(1, 9, 4, 6, 1) + rect(19, 9, 4, 6, 1) + hide(line("M5 12c3 6 11 6 14 0")) + draw("M5 12h14"), "緩んでいる", "伸びている"),
  "foam-roller": play("筋膜ローラー", line("M7 6h12M7 18h12M19 6a3 6 0 0 1 0 12M12 6v12") + inverted(disc(7, 12, 6), "M7 11.9v.2", "7 12"), "休憩中", "ほぐしている"),
  "golf-hole": play("ゴルフのカップ", line("M12 17V2") + filled("M12 2l8 3.5L12 9Z", "14 5") + line("M2 18a10 4 0 0 0 20 0c0-2-3-3-6-3.5M8 14.5C5 15 2 16 2 18") + move({ x: 5 }, dot(5.5, 18.5, 1.5)), "打つ前", "カップイン"),
  "golf-tee": play("ゴルフのティー", filledCircle(12, 7, 5) + line("M7 14h10M9 14l3 8 3-8"), "置いた", "打つ番"),
  "bowling-pins": play("ボウリングのピン", filled("M5 21c-2-4 1-6 1-9s-1-4-1-6a2 2 0 0 1 4 0c0 2-1 3-1 6s3 5 1 9Z", "7 14") + filled("M15 21c-2-4 1-6 1-9s-1-4-1-6a2 2 0 0 1 4 0c0 2-1 3-1 6s3 5 1 9Z", "17 14") + draw("M11 12h2"), "残っている", "倒した"),
  "climbing-wall": play("ボルダリングの壁", line("M7 2h14v20H3l4-8Z") + filledCircle(11, 6, 1.6) + filledCircle(17, 9, 1.6) + filledCircle(12, 13, 1.6) + filledCircle(16.5, 18, 1.6) + draw("M16.5 18 12 13l5-4-6-3"), "未挑戦", "完登"),
};

export const toyShelf = {
  kaleidoscope: play("万華鏡", ring(12, 12, 9.5) + move({ r: 60, o: "12 12" }, filled("M12 5l3 5h-6ZM6 16h6l-3-5ZM12 16h6l-3-5Z", "12 12")) + dot(12, 13, 0.1), "止まっている", "回している"),
  marionette: play("操り人形", line("M5 3h14M12 1v4M7 3v8M17 3v8") + filledCircle(12, 8.5, 2.5) + line("M12 12v5M7 12l5 1 5-1") + hide(line("M12 17l-2 5M12 17l2 5")) + draw("M12 17l-5 4") + draw("M12 17l5 4"), "止まっている", "動いている"),
  "jack-in-the-box": play("びっくり箱", filledRect(4, 13, 16, 9, 1) + hide(line("M4 10h16")) + draw("M4 12 1.5 7") + move({ y: 2 }, line("M10 11l4-1-4-2")) + show(dot(12, 5, 3)), "閉じている", "飛び出した"),
  crossword: play("クロスワード", rect(3, 3, 18, 18, 1) + line("M9 3v18M15 3v18M3 9h18M3 15h18") + solid(box(9, 9, 6, 6, 0)) + filled(box(3, 3, 6, 6, 0) + box(15, 15, 6, 6, 0), "12 12"), "空欄", "解答中"),
  sudoku: play("数独", rect(2, 2, 20, 20, 1) + line("M12 2v20M2 12h20M6 5.5l1.5-1V9M15.5 5h3v2h-3v2h3M16 15v2.5h3M18.5 15v4.5") + draw("M5 15h3v2.2H5.5M8 17v2.5H5"), "未解答", "完成"),
  "go-kart": play("ゴーカート", line("M8 17h7M2 17V13h6l3-5M11 13h7l4 4M18 13v-3") + dot(12, 5, 2.2) + filledCircle(5, 18, 3) + filledCircle(18.5, 18, 3)),
  "jungle-gym": play("ジャングルジム", line("M3 22V8h18v14M9 22V8M15 22V8M3 15h18M9 8V2h6v6") + show(dot(12, 11.5, 1.6)) + draw("M3 22h18"), "空き", "遊んでいる"),
  "board-game": play("すごろく", rect(2, 2, 20, 20, 2) + line("M2 8h20M8 2v6M15 2v6M15 8v14M2 15h13") + move({ x: 6.5 }, filledCircle(5, 11.5, 1.6)) + dot(18.5, 18, 0.8), "ふり出し", "進んだ"),
  tangram: play("タングラム", line("M3 3h18v18H3ZM3 3l18 18M21 3 12 12") + filled("M3 21V3l9 9Z", "6 12") + line("M7.5 16.5l4.5 4.5"), "ばらばら", "組み上がった"),
  matryoshka: play("マトリョーシカ", line("M12 2a5 5 0 0 0-5 5c0 2-3 4-3 8 0 3 1 5 3 7h10c2-2 3-4 3-7 0-4-3-6-3-8a5 5 0 0 0-5-5Z") + circle(12, 7.5, 2) + filled("M12 12c3 0 4 2 4 4s-1 4-4 4-4-2-4-4 1-4 4-4Z", "12 16"), "閉じている", "中にもうひとつ"),
  "stamp-card": play("スタンプカード", rect(2, 4, 20, 16, 2) + filledCircle(7, 9.5, 1.8) + filledCircle(12, 9.5, 1.8) + filledCircle(17, 9.5, 1.8) + filledCircle(7, 15, 1.8) + filledCircle(12, 15, 1.8) + filledCircle(17, 15, 1.8), "空欄", "満了"),
  "stilts": play("竹馬", line("M7 2v20M17 2v20") + move({ y: -5 }, line("M7 17H3M17 17h4M3 17v-2M21 17v-2")), "低い", "高い"),
};

export const cityBlocks = {
  palace: place("宮殿", filled("M8 11a4 5 0 0 1 8 0Z", "12 9") + line("M12 6V2M2 22V11h20v11ZM5 11V8M19 11V8M7 15v3M17 15v3M10 22v-4a2 2 0 0 1 4 0v4"), "非公開", "公開中"),
  townhouse: place("連棟の住宅", line("M2 22V9l5-5 5 5 5-5 5 5v13ZM12 9v13") + filledRect(5, 16, 4, 6, 0) + filledRect(15, 16, 4, 6, 0) + line("M7 11v.01M17 11v.01"), "空き", "入居中"),
  "log-house": place("丸太小屋", line("M1.5 11 12 3l10.5 8M4 10v11h16V10M4 14h4M4 18h4M16 14h4M16 18h4") + filledRect(9, 13, 6, 8, 0), "空き", "滞在中"),
  embassy: place("大使館", line("M3 22V11h18v11ZM12 11V2M7 15v3M17 15v3M10.5 22v-6h3v6") + filled("M12 2h7v5h-7Z", "15 4"), "閉館", "開館"),
  "gas-station": place("給油所", line("M2 7h20M2 4h20v3M5 7v15M2 22h20") + filledRect(9, 12, 6, 10, 0.5) + draw("M15 15h3v4h1.5v-7L18 11"), "休業", "給油中"),
  laundromat: place("コインランドリー", rect(2, 3, 20, 18, 1) + line("M12 3v18M5 6h.01M15 6h.01") + filledCircle(7, 14, 2.6) + filledCircle(17, 14, 2.6), "空き", "稼働中"),
  "airport-terminal": place("空港ターミナル", line("M2 21h20M4 21v-7h16v7M4 14c4-3 12-3 16 0M9 17v1M15 17v1") + move({ y: -2 }, filled("M4 8l2 .5L10 7 7 3l2-.4 5 3.5 4-1.3c2-.5 2.5 1 1 1.7L7 11Z", "12 7")), "出発前", "離陸"),
  "lookout-tower": place("見張りやぐら", filledRect(6, 6, 12, 5, 0) + line("M5 6l7-4 7 4M8 11 5 22M16 11l3 11M7 15h10M6 19h12M7 15l11 4"), "無人", "監視中"),
  "covered-market": place("市場", line("M2 9l3-6h14l3 6M4 13v9h16v-9M8 3 7 9M16 3l1 6") + filled("M2 9h20a2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0 2.5 3 0 0 1-5 0Z", "12 10") + line("M9 22v-5h6v5")),
  "automatic-door": place("自動ドア", rect(3, 4, 18, 18, 0.5) + hide(line("M12 4v18")) + move({ x: -4 }, line("M10 12v3")) + move({ x: 4 }, line("M14 12v3")) + show(line("M7.5 4v18M16.5 4v18")) + line("M10 1.5h4"), "閉じている", "開いている"),
  "emergency-stairs": place("非常階段", line("M2 21h5v-5h5v-5h5V6h5") + draw("M4 12 13 3") + draw("M4 7v5h5"), "通常", "避難中"),
};
