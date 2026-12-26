// 数の少ない分類を埋めるもの: 占い、海と山、見やすさ、指の操作、エネルギー。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, solid } from "../parts.mjs";

const plain = (label, off, on, body) => [label, off, on, body];

export const fortunes = {
  "yin-yang": plain("陰と陽", "静", "動", ring(12, 12, 10) + move({ r: 180, o: "12 12" }, solid(`M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10A10 10 0 0 1 12 2Z${disc(12, 7, 1.5)}`), dot(12, 17, 1.5))),
  "star-chart": plain("星座図", "星だけ", "線で結ぶ", ring(12, 12, 10) + dot(7, 9, 1.5) + dot(12, 6.5, 1.5) + dot(16.5, 11, 1.5) + dot(13, 17, 1.5) + draw("M7 9l5-2.5 4.5 4.5L13 17")),};

export const shoreAndRidge = {
  "dive-flag": plain("潜水中の旗", "浮上", "潜水中", line("M4 2v20") + inverted("M4 4h17v11H4Z", "M7 5.5 18 13.5", "12 9")),
  "message-bottle": plain("びんの手紙", "空", "手紙入り", line("M10 1h4v5l2 2v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-2Z") + draw("M12 10v5") + line("M2 22c2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0")),
  "trekking-poles": plain("登山用のつえ", "しまう", "使う", move({ r: -8, o: "7 21" }, line("M7 6v16M5 18h4") + filledRect(5.5, 2, 3, 5, 1.5)) + move({ r: 8, o: "17 21" }, line("M17 6v16M15 18h4") + filledRect(15.5, 2, 3, 5, 1.5))),
  "ski-goggles": plain("スキーのゴーグル", "外す", "着ける", line("M2 9V7M22 9V7") + inverted("M4 7h16a2 2 0 0 1 2 2v4a4 4 0 0 1-4 4h-2a4 4 0 0 1-3-2h-2a4 4 0 0 1-3 2H6a4 4 0 0 1-4-4V9a2 2 0 0 1 2-2Z", "M7 13l3-3", "12 12")),
  "tide-gauge": plain("潮の高さ", "干潮", "満潮", line("M5 2v20M5 5h3M5 9h2M5 13h3M5 17h2") + move({ y: -9 }, line("M11 18c1.5-2 2.5-2 4 0 1.5-2 2.5-2 4 0 1-1 1.5-1.5 3-1.5")) + draw("M16 21v-6M13.5 17.5 16 15l2.5 2.5")),};

export const easierUse = {
  "ramp-access": plain("スロープあり", "段差", "スロープ", line("M2 21h20") + hide(line("M4 21v-4h5v-4h5V9h6v12")) + show(line("M3 21 20 11v10")) + draw("M5 13l9-5.5M10 6.5l4 1-1 4")),
  "switch-control": plain("ボタン一つで操作", "未使用", "使用中", filled("M6 14a6 6 0 0 1 12 0Z", "12 12") + rect(3, 14, 18, 5, 1.5) + line("M12 19v3") + draw("M12 1v4") + draw("M5 4l2 2.5") + draw("M19 4l-2 2.5")),
  "dwell-click": plain("止めるとクリック", "移動中", "選択", filled("M9 8l3 9 1.5-3.5L17 12Z", "12 11") + draw("M12 2a10 10 0 1 1-10 10") + hide(line("M12 2h.01M2 12h.01M22 12h.01M12 22h.01"))),
  "reduce-transparency": plain("透けを減らす", "透ける", "透けない", rect(2, 2, 14, 14, 2) + filledRect(8, 8, 14, 14, 2) + hide(line("M12 12h.01M16 12v4h-4"))),
  "heading-jump": plain("見出しへ移動", "本文を順に読む", "見出しだけ読む", line("M3 3v8M10 3v8M3 7h7M3 16v6M10 16v6M3 19h7") + draw("M17 3v17M13 16l4 4 4-4")),};

export const fingerMoves = {
  flick: plain("指ではじく", "待つ", "はじく", filledCircle(5, 19, 3.5) + draw("M9 15 21 3M14 3h7v7") + hide(line("M10 14h.01M13.5 10.5h.01M17 7h.01"))),
  "press-and-drag": plain("押したまま動かす", "押す", "動かす", ring(5, 12, 3.5) + dot(5, 12, 1.4) + hide(line("M12 12h.01M16 12h.01")) + draw("M11 12h10M17 8l4 4-4 4")),
  "thumb-zone": plain("親指の届く範囲", "全体", "届く範囲", rect(5, 2, 14, 20, 3) + filled("M19 9v10a3 3 0 0 1-3 3H9A13 13 0 0 1 19 9Z", "16 18")),
};

export const cleanerPower = {
  "hydro-dam": plain("ダムの放流", "ためる", "放流", filled("M10 3h4l5 18h-9Z", "12 14") + line("M2 6c2-1.5 3-1.5 5 0M2 11c2-1.5 3-1.5 5 0M2 16c2-1.5 3-1.5 5 0M2 21h20") + draw("M16 7c4 0 6 3 6 9")),
  "carbon-capture": plain("二酸化炭素の回収", "排出", "回収", filled("M7 11a4 4 0 1 1 .5-8 5 5 0 0 1 9.5 1.5A3.3 3.3 0 0 1 17 11Z", "12 8") + line("M3 16v5h18v-5") + draw("M12 11v7M9 15.5l3 3 3-3")),
  "soil-test": plain("土の検査", "採取前", "検査済み", line("M2 20h7M15 20h7M8 2h8M9 2v15a3 3 0 0 0 6 0V2") + filled("M9 11h6v6a3 3 0 0 1-6 0Z", "12 15") + line("M4 16h.01M20 16h.01")),
};
