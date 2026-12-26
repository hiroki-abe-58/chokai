// 参照した2つの集にあって、まだ引けなかった題材。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring } from "../parts.mjs";
import { BOLT, core, face, PAGE_SHAPE, REWIND } from "../shapes.mjs";

const item = (label, body, off = "オフ", on = "オン") => [label, off, on, body];

export const lodges = {
  cabin: item("山小屋", line("M2 11 12 3l10 8") + inverted("M4 10h16v11H4Z", "M4 14h16M4 18h16", "12 16") + line("M17 6V3"), "空室", "滞在中"),
  chalet: item("シャレー", inverted("M12 3 2 13h3v8h14v-8h3Z", "M10 21v-5h4v5M9 12h6", "12 13"), "空室", "滞在中"),
  houseboat: item("水上の家", inverted("M6 14V8l6-5 6 5v6Z", "M12 14v-4", "12 10") + filled("M2 14h20l-3 5H5Z", "12 16") + draw("M2 22h20"), "停泊中", "航行中"),
  "stilt-house": item("高床の家", inverted("M3 10l9-7 9 7v5H3Z", "M12 15v-4", "12 10") + line("M6 15v7M18 15v7M12 15l-3 7M2 22h20"), "空室", "滞在中"),
};

export const snowAndWater = {
  kayaking: item("カヤック", dot(12, 5, 2.2) + line("M12 9v6M3 6l18 9") + filled("M1 15h22c-3 5-19 5-22 0Z", "12 17"), "停止中", "漕いでいる"),
  sledding: item("そりすべり", dot(11, 5, 2.2) + line("M10 9l-1 6h7l2 2M10 11l5 2") + line("M3 15h5") + filled("M2 17h17l3-3v3a3 3 0 0 1-3 3H2Z", "10 18"), "滑る前", "滑走中"),
  snowmobile: item("スノーモービル", filled("M2 11h8l3-4 6 6v3H4Z", "11 13") + line("M12 7V4H9M2 20h18l2-2M7 16v4M16 16v4"), "停止中", "走行中"),
  gymnast: item("新体操", dot(9, 5, 2.2) + line("M9 9v6l-4 6M9 15l5 6M9 10l5-3") + draw("M14 7c2-5 4-3 3 0s3 4 4 1"), "演技前", "演技中"),
};

export const systems = {
  "battery-saver": item("バッテリー節約", inverted(box(5, 5, 14, 17, 2), "M12 10v7M9 13.5h6", "12 13") + line("M9 5V2h6v3")),
  "data-saver": item("データ節約", line("M12 2.5a9.5 9.5 0 1 0 9.2 7") + inverted(disc(12, 12, 5.5), "M12 9.5v5M9.5 12h5", "12 12") + draw("M15 3a9.5 9.5 0 0 1 5 4")),
  "install-desktop": item("パソコンに入れる", line("M13 4H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-1M8 21h8M12 17v4") + move({ y: 2 }, line("M18 2v7M15 6l3 3 3-3")), "導入前", "導入済み"),
  "install-mobile": item("携帯に入れる", line("M13 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-4M10 19h3") + move({ y: 2 }, line("M18 3v7M15 7l3 3 3-3")), "導入前", "導入済み"),
  automation: item("自動化", REWIND + core("", `M12 12${BOLT}`), "手動", "自動"),
  "surround-sound": item("立体音響", rect(2, 4, 20, 16, 2) + filledCircle(12, 12, 2.5) + draw("M8 8a6 6 0 0 0 0 8") + draw("M16 8a6 6 0 0 1 0 8") + line("M5 8h.01M5 16h.01M19 8h.01M19 16h.01"), "ステレオ", "立体音響"),
  "headphones-off": item("ヘッドホンを外す", line("M4 15v-3a8 8 0 0 1 16 0v3") + filledRect(3, 14, 4, 7, 1) + filledRect(17, 14, 4, 7, 1) + draw("M3 3l18 18"), "着用中", "外した"),
  "radio-receiver": item("受信機", inverted(box(2, 8, 20, 12, 2), "M6 12h6M6 16h6M17 12h.01M17 16h.01", "12 14") + line("M6 8 18 3"), "オフ", "受信中"),
  "globe-asia": item("アジアの地図", knockout(disc(12, 12, 9.5), "M8 6c3-1 6 0 7 2s-2 2-1 4-2 3-3 2-1-3-3-3-3-4 0-5ZM15 15c2-1 3 0 2 2s-3 1-2-2Z", "12 12"), "未選択", "選択中"),
  "window-stack": item("ウィンドウを重ねる", line("M7 6V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2") + inverted(box(3, 8, 14, 13, 1.5), "M3 12h14", "10 15"), "1枚", "複数"),
  "window-minimize": item("ウィンドウを畳む", rect(3, 3, 18, 18, 2) + move({ y: 9, sy: 0.35, o: "12 8" }, filledRect(6, 6, 12, 7, 0.5)), "表示中", "畳んだ"),
};

export const wayfinding = {
  "turn-slight-right": item("ゆるく右へ", line("M8 21v-7l8-8") + move({ x: 1, y: -1 }, line("M10 6h6v6")), "案内前", "案内中"),
  "turn-sharp-right": item("鋭く右へ", line("M7 21V6l9 9") + move({ x: 1, y: 1 }, line("M10 15h6V9")), "案内前", "案内中"),
  "map-pinned": item("地図に印", line("M15 15l6-2v7l-6 2-6-2-6 2v-7l3-1M9 17v3M15 17v5") + inverted("M12 14C8 10 7 9 7 7a5 5 0 0 1 10 0c0 2-1 3-5 7Z", "M12 7h.01", "12 7"), "印なし", "印あり"),
  "street-view": item("街路の眺め", filledCircle(12, 5, 2.5) + filled("M9 10h6v5h-1v4h-4v-4H9Z", "12 13") + line("M6 16c-3 1-5 2-3 4s15 2 18 0-0-3-3-4"), "地図", "街路"),
  "truck-front": item("正面のトラック", inverted(box(4, 3, 16, 15, 2), "M4 11h16M8 15h.01M16 15h.01", "12 11") + line("M6 18v3M18 18v3M2 8v3M22 8v3"), "停車中", "走行中"),
};

export const wellness = {
  neurology: item("脳神経科", line("M12 5v14M12 6a3 3 0 0 0-6 1 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1") + filled("M12 6a3 3 0 0 1 6 1 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1Z", "15 12"), "未受診", "受診中"),
  "lab-report": item("検査結果", inverted(PAGE_SHAPE, "M10 9v3l-3 5h10l-3-5V9M9 9h6", "12 14"), "検査中", "結果あり"),
  "liquid-medicine": item("飲み薬(水薬)", inverted("M8 6h8l2 4v11H6V10Z", "M6 13h12M10 17h4", "12 14") + line("M9 6V3h6v3"), "未服用", "服用済み"),
  "blind-cane": item("白杖を持つ人", filledCircle(9, 4, 2.5) + line("M9 8v6l-3 7M9 14l3 7M9 9l5 4M14 13l6 8") + draw("M17 21l-1 1") + draw("M22 17l1-1") + draw("M18 4h4") + draw("M20 2l2 2-2 2"), "待機", "歩行中"),
  "holding-hands": item("手をつなぐ二人", filledCircle(6, 5, 2.5) + filledCircle(18, 5, 2.5) + line("M6 9v7l-2 5M6 16l2 5M18 9v7l-2 5M18 16l2 5M6 10l6 4 6-4"), "一人", "一緒"),
  "cycling-person": item("自転車に乗る人", filledCircle(5, 17, 3.5) + filledCircle(19, 17, 3.5) + filledCircle(15, 4, 2.2) + line("M13 9l-4 3 4 2v4M13 9l3 3h3") + draw("M2 6h5") + draw("M1 10h3"), "休憩中", "走行中"),
  "wheelchair-user": item("車いすで進む人", filledCircle(10, 4, 2.2) + line("M10 8v6h6l3 6M10 10h5M6 12a5.5 5.5 0 1 0 9 6") + draw("M19 8h3"), "停止中", "移動中"),  "rib-cage": item("肋骨", line("M12 3v17") + [6, 11, 16].map((y) => line(`M12 ${y}H7a3 3 0 0 0-3 3M12 ${y}h5a3 3 0 0 1 3 3`)).join("") + draw("M16 6l3-3") + draw("M20 7l2-1"), "異常なし", "痛みあり"),
};

export const moods = {
  "face-expressionless": item("表情なし", face("M8 10h2M14 10h2M8 15.5h8"), "未選択", "選択中"),
  "face-calm": item("おだやか", face("M7.5 10A2 2 0 0 0 10.5 10M13.5 10A2 2 0 0 0 16.5 10M9 15A4.5 4.5 0 0 0 15 15"), "未選択", "選択中"),
  "face-excited": item("わくわく", face("M7.5 10.5l1.5-2 1.5 2M13.5 10.5l1.5-2 1.5 2M8 14h8A4 4 0 0 1 8 14Z"), "未選択", "選択中"),
};

export const publicLife = {
  crowdsource: item("みんなで作る", [[12, 5], [5, 17], [19, 17]].map(([x, y]) => filledCircle(x, y, 2.5)).join("") + ring(12, 13, 2) + line("M12 8v2M8.5 15.5l1.5-1M15.5 15.5l-1.5-1"), "募集前", "募集中"),
  rsvp: item("出欠の返事", line("M3 9v10a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9l-9-6ZM3 10l9 6 9-6") + draw("M8.5 9l2.5 2.5L16 7"), "未返信", "出席"),
  "breaking-news": item("速報", inverted(box(2, 5, 20, 14, 2), `M13 8l-3 4h4l-3 4`, "12 12") + draw("M6 2h12") + draw("M6 22h12"), "なし", "あり"),
  "editor-choice": item("編集部のおすすめ", inverted(disc(12, 9, 6.5), "M9 9l2 2 4-4", "12 9") + line("M8 14l-2 8 6-3 6 3-2-8"), "候補", "選出"),
  copyleft: item("コピーレフト", inverted(disc(12, 12, 9.5), "M9 9A4.2 4.2 0 1 1 9 15", "12 12"), "なし", "あり"),
};

export const planning = {
  "approval-chain": item("順番に承認", filledCircle(4, 15, 2.5) + filledCircle(12, 15, 2.5) + filledCircle(20, 15, 2.5) + draw("M2 6l2 2 3-3") + draw("M10 6l2 2 3-3") + draw("M18 6l2 2 3-3"), "申請中", "全員承認"),
  "strategy-board": item("作戦盤", rect(2, 3, 20, 18, 2) + filledCircle(7, 16, 2) + line("M15 6l3 3M18 6l-3 3") + draw("M9 14c5 0 2-5 5-5"), "検討前", "決定"),
};

export const extras = {
  "domino-mask": item("仮面", knockout("M2 8c5-2 15-2 20 0 1 6-2 9-5 9s-3-3-5-3-2 3-5 3-6-3-5-9Z", disc(7.5, 11.5, 1.7) + disc(16.5, 11.5, 1.7), "12 11"), "外す", "着ける"),
};

export const accidents = {
  explosion: item("爆発", filled("M12 2l2 5 5-3-2 5 5 2-5 3 2 6-5-3-3 5-2-5-6 2 3-5-4-4 5-1-1-5 4 3Z", "12 12"), "安全", "爆発"),
};

export const pantry = {
  "groceries-bag": item("食料品", filled("M4 10h13v12H4Z", "10 16") + line("M7 10V6a2 2 0 0 1 4 0v4M14 10V3l3 3M20 3l-3 7"), "未購入", "購入済み"),
  ham: item("ハム", filled("M8 4c7-3 13 2 13 8s-7 9-12 6-7-11-1-14Z", "13 11") + line("M7 17l-4 4M2 19l3 3"), "未調理", "調理済み"),};

export const visuals = {
  "animated-image": item("動く画像", line("M6 3h13a2 2 0 0 1 2 2v13") + inverted(box(2, 7, 15, 14, 2), "M8 11v6l5-3Z", "9 14"), "静止画", "動く"),
};

export const arranging = {
  shrink: item("縮める", move({ x: 1, y: 1 }, line("M3 9h6V3M3 3l6 6")) + move({ x: -1, y: -1 }, line("M21 15h-6v6M21 21l-6-6")), "元の大きさ", "縮小"),
  "stretch-horizontal": item("横に伸ばす", line("M3 3v18M21 3v18") + move({ sx: 1.6, o: "12 12" }, filledRect(8, 8, 8, 8, 0.5)), "元の幅", "いっぱい"),
  "stretch-vertical": item("縦に伸ばす", line("M3 3h18M3 21h18") + move({ sy: 1.6, o: "12 12" }, filledRect(8, 8, 8, 8, 0.5)), "元の高さ", "いっぱい"),
  "sort-ascending": item("小さい順", line("M5 4v16M2 17l3 3 3-3") + filledRect(12, 3, 3, 4, 0.5) + filledRect(12, 10, 6, 4, 0.5) + filledRect(12, 17, 9, 4, 0.5), "元の順", "小さい順"),
  "sort-descending": item("大きい順", line("M5 4v16M2 17l3 3 3-3") + filledRect(12, 3, 9, 4, 0.5) + filledRect(12, 10, 6, 4, 0.5) + filledRect(12, 17, 3, 4, 0.5), "元の順", "大きい順"),
};

export const chartForms = {
  "sankey-diagram": item("流れの図", filled("M3 4h4c6 0 5 9 14 9v4C10 17 12 9 7 9H3Z", "12 11") + line("M3 14h5c5 0 6 7 13 7M21 5h-8"), "表示前", "表示中"),
  "column-increasing": item("右肩上がりの棒グラフ", line("M2 21h20") + filledRect(3, 14, 4, 7, 0.5) + filledRect(10, 9, 4, 12, 0.5) + filledRect(17, 4, 4, 17, 0.5), "表示前", "表示中"),
  "column-decreasing": item("右肩下がりの棒グラフ", line("M2 21h20") + filledRect(3, 4, 4, 17, 0.5) + filledRect(10, 9, 4, 12, 0.5) + filledRect(17, 14, 4, 7, 0.5), "表示前", "表示中"),
};

export const building = {
  "square-dimensions": item("寸法を測る", filledRect(8, 3, 13, 13, 1) + line("M3 3v13M2 3h2M2 16h2M8 21h13M8 20v2M21 20v2"), "測る前", "計測済み"),};
