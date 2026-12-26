// 旅先と宿、お祝いごと。書式は controls.mjs と同じ
import {
  box, disc, dot, draw, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, ring, turn,
} from "../parts.mjs";

const trip = (label, body, off = "予約前", on = "予約済み") => [label, off, on, body];

export const journey = {
  "luggage-tag": trip("荷物タグ", turn(35, "12 12", knockout("M8 7l4-4 4 4v14H8Z", disc(12, 8, 1.3) + box(10, 13, 4, 1.5, 0.5) + box(10, 16.5, 4, 1.5, 0.5), "12 14")), "未記入", "記入済み"),
  "baggage-claim": trip("手荷物受取", line("M1 18h22M5 22h.01M12 22h.01M19 22h.01") + move({ x: 6 }, filledRect(4, 8, 8, 7, 1), line("M6 8V4h4v4")), "待ち", "受け取り"),
  "airplane-seat": trip("座席指定", filled("M5 3h4l3 10h6a2 2 0 0 1 2 2v2H9Z", "11 13") + line("M13 9h5M11 17v4M18 17v4"), "空席", "指定済み"),
  ferry: trip("フェリー", filled("M2 14h20l-3 6H5Z", "12 17") + line("M5 14V9h12v5M9 9V4h4v5M9 12h.01M13 12h.01") + draw("M16 5h3"), "停泊中", "運航中"),
  "hotel-key": trip("客室の鍵", line("M8 2v4") + knockout("M4 6h8l2 15H2Z", disc(8, 10, 1.2) + box(6, 14, 4, 4, 0.5), "8 14") + line("M18 9v12M18 17h3M18 21h3") + ring(18, 6, 2.5), "返却", "滞在中"),
  "do-not-disturb-sign": trip("起こさないでください", knockout(box(6, 2, 12, 20, 2), disc(12, 7, 2.5) + box(9, 14, 6, 2, 0.5), "12 13"), "清掃可", "入室不可"),
  "room-service": trip("ルームサービス", filled("M4 13a8 8 0 0 1 16 0Z", "12 10") + line("M2 13h20M12 5V3M6 17h12M8 17l-2 5M16 17l2 5"), "未注文", "注文済み"),
  souvenir: trip("おみやげ", inverted("M4 9h16v12H4Z", "M12 9v12M4 14h16", "12 15") + line("M8 9V6a4 4 0 0 1 8 0v3"), "未購入", "購入済み"),
  itinerary: trip("旅程", filledCircle(5, 5, 2.5) + filledCircle(5, 19, 2.5) + line("M5 10v4M11 5h10M11 19h10M11 12h6")),
  "rental-car": trip("レンタカー", filled("M3 13l2-6h9l2 6v5H3Z", "9 14") + line("M5 18v2M14 18v2M19 8v8M19 13h2M19 16h2") + ring(19, 5, 2.5), "返却", "貸出中"),
  "travel-pillow": trip("ネックピロー", filled("M6 4c2 0 2 2 2 4v5a4 4 0 0 0 8 0V8c0-2 0-4 2-4s4 3 4 8c0 6-4 9-10 9S2 18 2 12c0-5 2-8 4-8Z", "12 18"), "未使用", "使用中"),
  "travel-adapter": trip("変換プラグ", inverted(box(5, 8, 14, 10, 2), "M9 12v2M15 12v2", "12 13") + line("M8 8V3M16 8V3M12 18v4"), "抜く", "差す"),
  "sleep-mask": trip("アイマスク", filled("M3 8c3-2 15-2 18 0 1 5-1 9-5 9-2 0-3-3-4-3s-2 3-4 3c-4 0-6-4-5-9Z", "12 11") + line("M3 10H1M21 10h2"), "外す", "着ける"),};

const party = (label, body, off = "準備中", on = "開催中") => [label, off, on, body];

export const parties = {
  "party-hat": party("パーティー帽", inverted("M12 4l7 17H5Z", "M9 13l6 3M7 17l5 3", "12 16") + dot(12, 3, 1.5) + draw("M3 6v2") + draw("M20 5v2")),
  pinata: party("くす玉", move({ x: -1, r: 20, o: "11 5" }, filled("M11 5v10a5 5 0 0 1 0-10Z", "8 10")) + move({ x: 1, r: -20, o: "13 5" }, filled("M13 5v10a5 5 0 0 0 0-10Z", "16 10")) + line("M12 1v3") + draw("M12 10v12"), "閉じている", "割れた"),
  "wedding-cake": party("ウエディングケーキ", filledRect(3, 16, 18, 5, 1) + filledRect(6, 11, 12, 5, 0.5) + filledRect(9, 6, 6, 5, 0.5) + line("M12 6V3")),
  "wedding-dress": party("ウエディングドレス", filled("M9 3v4l-1 3-5 11h18l-5-11-1-3V3c-1 2-5 2-6 0Z", "12 14") + line("M8 10h8"), "試着前", "決定"),
  tuxedo: party("タキシード", inverted("M7 3 3 6v15h18V6l-4-3-5 8Z", "M12 11v10M9 16h.01M15 16h.01", "12 15") + filled("M9 3l3 2 3-2v4l-3-2-3 2Z", "12 5"), "未着用", "着用中"),
  "wedding-arch": party("ガーデン挙式", line("M4 22V11a8 8 0 0 1 16 0v11M2 22h20") + filled(heart(12, 14, 5), "12 14")),
  invitation: party("招待状", rect(2, 6, 20, 15, 2) + line("M2 8l7 5M22 8l-7 5") + filled(heart(12, 14, 4), "12 14"), "未送付", "送付済み"),
  "champagne-tower": party("シャンパンタワー", [[12, 2], [8, 9], [16, 9], [4, 16], [12, 16], [20, 16]].map(([x, y]) => filled(`M${x - 3} ${y}h6l-3 4Z`, `${x} ${y + 1}`)).join("") + line("M2 22h20") + draw("M4 3v4") + draw("M20 3v4") + draw("M2 5h4") + draw("M18 5h4")),
  raffle: party("福引き", inverted("M8 3h8l5 5v6l-5 5H8l-5-5V8Z", "M12 11h5", "12 11") + line("M8 19l-2 3M16 19l2 3") + draw("M12 22v.01"), "回す前", "当たり"),
  "new-year-sunrise": party("初日の出", filled("M6 14a6 6 0 0 1 12 0Z", "12 12") + line("M2 14h20M5 18h14M8 22h8") + draw("M12 5V2") + draw("M5 7 3 5") + draw("M19 7l2-2"), "日の出前", "日の出"),
  hagoita: party("羽子板", turn(30, "12 12", filled("M6 2h12l-2 13h-3v7h-2v-7H8Z", "12 9")) + dot(4, 19, 1.5) + draw("M3 15v-2") + draw("M6 15l1-1")),
};
