// 美容・子育て・介護・学校・会議・日用品の追加分。書式は controls.mjs と同じ
import { circle, disc, draw, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, ring, show, solid } from "../parts.mjs";
import { PAGE_SHAPE } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const goods = (label, body, off = "使用前", on = "使用中") => [label, off, on, body];

export const grooming = {
  "electric-shaver": goods("電気シェーバー", rect(7, 2, 10, 5, 2) + inverted("M7 9h10l-1 11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z", "M12 13v3", "12 15") + draw("M3 3v3") + draw("M21 3v3")),
  "hand-cream": goods("ハンドクリーム", filled("M7 2h10l-1 14H8Z", "12 9") + line("M9 16h6v5H9Z")),
  "hair-spray": goods("ヘアスプレー", inverted("M6 9h9v13H6Z", "M6 13h9M6 18h9", "10 15") + line("M8 9V5h5v4") + draw("M17 4h.01") + draw("M20 2.5h.01") + draw("M20 5.5h.01")),
  "barber-pole": item("理容室", "準備中", "営業中",
    inverted("M8 6h8v12H8Z", "M8 11l8-4M8 16l8-5", "12 12") + line("M7 6a5 4 0 0 1 10 0ZM7 18h10M9 21h6")),
  "foot-bath": goods("足湯", line("M9 2v9M15 2v9") + filled("M3 13h18l-2 8H5Z", "12 17") + draw("M19 9c-1-1 1-2 0-4")),
  "body-wash": goods("ボディソープ", inverted("M6 10h12v12H6Z", "M9 14h6M9 18h3", "12 16") + line("M12 10V5M8 5h8M8 5v2")),
};

export const childcare = {
  "baby-bath": goods("ベビーバス", line("M2 13h20") + filled("M4 13h16l-2 6a2 2 0 0 1-2 1H8a2 2 0 0 1-2-1Z", "12 16") + circle(8, 7, 3) + draw("M14 9v.01") + draw("M17 6v.01") + draw("M19 9v.01")),
  "mobile-crib": goods("ベッドメリー", line("M12 2v4M4 6h16M4 6v6M12 6v8M20 6v6") + filledCircle(4, 14.5, 2.5) + filledCircle(12, 17, 3) + filledCircle(20, 14.5, 2.5)),
  "stacking-rings": goods("輪重ね", line("M12 6V3M4 21h16") + filledRect(4, 16, 16, 5, 2.5) + filledRect(6, 11, 12, 5, 2.5) + filledRect(8, 6, 8, 5, 2.5), "ばらした", "重ねた"),
  "baby-monitor": item("見守りカメラ", "停止", "見守り中",
    knockout(disc(12, 10, 7), disc(12, 10, 2.8), "12 10") + line("M12 17v4M6 21h12") + draw("M2 6v8") + draw("M22 6v8")),
  "bath-duck": goods("おふろのアヒル", filled("M9 11a4.5 4.5 0 1 1 7-1v2c3 0 5-1 6-3 0 7-4 10-10 10-6 0-10-3-9-8 2 1 4 1 6 0Z", "13 14") + line("M7 7H4")),
  "baby-food": goods("離乳食", filled("M3 11h13a6.5 6.5 0 0 1-13 0Z", "10 14") + line("M7 21h5M14 8l6-6") + draw("M6 7v-.01") + draw("M10 6v-.01"), "まだ", "食事中"),
  "high-chair": goods("子ども用の椅子", line("M7 2v10h10M5 22l3-10M19 22l-3-10M6 18h12") + filledRect(11, 4, 11, 4, 1)),
  "growth-chart": item("身長の記録", "未計測", "計測済み",
    line("M4 2v20M4 5h4M4 10h3M4 15h4M4 20h3") + filledCircle(15, 9, 3) + line("M10 21a5 6 0 0 1 10 0") + draw("M11 3h9")),
  "picture-book": item("絵本", "閉じる", "読み聞かせ中",
    line("M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2") + knockout("M12 6c3-2 6-2 10-2v15c-4 0-7 0-10 2Z", heart(17, 11, 2.7), "17 12")),
};

export const eldercare = {
  "care-bed": item("介護ベッド", "平ら", "起こす",
    line("M2 13v8M22 13v8M2 17h20M10 13h12") + move({ r: 40, o: "10 13" }, line("M10 13H2")) + filledCircle(5, 7, 2.5)),
  "call-button": item("呼び出しボタン", "待機中", "呼び出し中",
    rect(6, 8, 12, 14, 3) + filledCircle(12, 15, 3.5) + draw("M9 4a5 5 0 0 1 6 0") + line("M12 7v1")),
  "home-visit": item("訪問サービス", "予定なし", "訪問中",
    line("M2 11 12 2l10 9M4 9v12h6") + filledCircle(17, 13, 2.5) + filled("M12 21a5 4 0 0 1 10 0Z", "17 20")),
  "care-plan": item("ケアプラン", "作成前", "作成済み", knockout(PAGE_SHAPE, heart(12, 14, 3.7), "12 14")),
};

export const learning = {
  "school-building": item("校舎", "放課後", "授業中",
    line("M2 21V11h5V7l5-4 5 4v4h5v10ZM5 15h.01M19 15h.01") + ring(12, 9.5, 1.5) + filled("M10 15h4v6h-4Z", "12 18")),
  "timetable": item("時間割", "未定", "確定",
    line("M3 3h18v18H3ZM3 8h18M8 3v18") + filledRect(8, 8, 6.5, 6.5, 0) + filledRect(14.5, 14.5, 6.5, 6.5, 0)),
  textbook: item("教科書", "閉じる", "開く",
    inverted("M4 3h16v18H4Z", "M8 3v18M12 8h4M12 12h4", "13 12")),
  "attendance-book": item("出席簿", "未確認", "確認済み",
    line("M5 2h14v20H5ZM2 6h4M2 12h4M2 18h4") + draw("M9 8l1.5 1.5L14 6") + draw("M9 16l1.5 1.5L14 14")),};

export const teamwork = {
  "action-item": item("やること", "未着手", "担当決定",
    circle(8, 7, 4) + line("M2 20a6 6 0 0 1 9-5") + inverted("M13 12h9v9h-9Z", "M15.5 16.5h4", "17 16")),
  "decision-log": item("決定事項", "検討中", "決定",
    rect(3, 3, 18, 18, 2) + filled("M8 6l4 4-4 4-4-4Z", "8 10") + line("M15 8h3M15 12h3M7 17h11")),
  timebox: item("時間を区切る", "無制限", "区切り中",
    rect(2, 2, 20, 20, 2) + inverted(disc(12, 12, 6), "M12 9v3l2 1.5", "12 12")),
  "breakout-rooms": item("少人数に分ける", "全体", "分割中",
    ring(12, 12, 3) + draw("M12 9V6") + draw("M9 14l-3 2") + draw("M15 14l3 2") + filledCircle(12, 4, 2) + filledCircle(4, 18, 2) + filledCircle(20, 18, 2)),
  "speaking-time": item("発言時間", "余裕あり", "超過",
    circle(8, 8, 4) + line("M2 21a6 6 0 0 1 11-3") + inverted(disc(18, 8, 4.5), "M18 6v2l1 1", "18 8")),
  kickoff: item("キックオフ", "開始前", "開始",
    line("M4 21V3") + filled("M4 4h13l-3 4 3 4H4Z", "9 8") + draw("M12 21l6-6") + draw("M14 15h4v4")),
  "priority-matrix": item("優先順位の表", "未整理", "整理済み",
    line("M12 2v20M2 12h20") + filledRect(3, 3, 6, 6, 1) + ring(18, 6, 1.7) + ring(6, 18, 1.7) + ring(18, 18, 1.7)),
};

export const household = {
  "hanging-lamp": item("つり下げ照明", "消灯", "点灯",
    line("M12 2v6") + filled("M4 16a8 8 0 0 1 16 0Z", "12 13") + draw("M12 19v2") + draw("M6 19l-1 2") + draw("M18 19l1 2")),
  "clothes-hanger": item("ハンガー", "空", "使用中",
    line("M10 6a2 2 0 1 1 3 2l-1 1v2") + filled("M12 11l10 7a1 1 0 0 1-1 2H3a1 1 0 0 1-1-2Z", "12 17")),
  "storage-box": item("収納ケース", "空", "収納済み",
    line("M2 4h20v4H2Z") + inverted("M4 8h16v13H4Z", "M10 13h4", "12 14")),
  "ironing-board": goods("アイロン台", filled("M2 10h15l5 3H2Z", "10 12") + line("M7 13l9 9M16 13l-9 9") + line("M6 7h7L11 3H8c-2 0-3 2-2 4")),
  "shoe-rack": item("靴箱", "空", "収納中",
    line("M3 2v20M21 2v20M3 11h18M3 20h18") + solid("M6 9V4h4l5 4v1Z") + show(solid("M9 18v-5h4l5 4v1Z"))),
  "picture-frame": item("額縁", "空", "飾った",
    rect(3, 6, 18, 15, 1) + line("M8 6l4-4 4 4") + filled("M7 17l4-6 3 3 1-1 2 4Z", "12 15")),
  "file-cabinet": item("書類棚", "空", "保管中",
    line("M5 2h14v20H5ZM5 12h14") + filledRect(9, 5, 6, 3, 0.5) + filledRect(9, 15, 6, 3, 0.5)),};
