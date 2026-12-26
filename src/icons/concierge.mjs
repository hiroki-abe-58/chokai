// 旅行、宿、飲食店、小売りの案内。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const guide = (label, body, off = "対象外", on = "対応中") => [label, off, on, body];
const seat = (x) => `M${x} 5v8h6v6M${x} 13v6`;

export const travelDesk = {
  "transfer-point": guide("乗り換え", filledCircle(4, 12, 2.5) + filledCircle(20, 12, 2.5) + line("M7 12h10") + draw("M9 7h7M13 4l3 3-3 3") + draw("M15 17H8M11 14l-3 3 3 3"), "直通", "乗り換えあり"),
  "fully-booked": guide("満席", line("M2 21h20") + filledRect(3, 11, 4, 7, 1) + filledRect(10, 11, 4, 7, 1) + filledRect(17, 11, 4, 7, 1) + filledCircle(5, 6, 2) + filledCircle(12, 6, 2) + filledCircle(19, 6, 2), "空席あり", "満席"),
  "currency-exchange": guide("両替", inverted(disc(7, 7, 6), "M5 4l2 3 2-3M7 7v3M5 8.5h4", "7 7") + inverted(disc(17, 17, 6), "M19 15A2.5 2.5 0 1 0 19 19M14 17h3", "17 17") + draw("M16 3h4v5M18 6l2 2 2-2") + draw("M8 21H4v-5M2 18l2-2 2 2"), "両替前", "両替済み"),
  "queue-line": guide("待ち列", filledCircle(4, 8, 2) + ring(12, 8, 2) + ring(20, 8, 2) + line("M1 19v-2a3 3 0 0 1 6 0v2M9 19v-2a3 3 0 0 1 6 0v2M17 19v-2a3 3 0 0 1 6 0v2") + draw("M2 23h5"), "待機中", "順番です"),
  "numbered-ticket": guide("整理券", inverted("M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6Z", "M9 8h2v8M14 8v8", "12 12"), "発券前", "発券済み"),
  "express-train": guide("急行", filledRect(9, 3, 12, 14, 3) + line("M9 11h12M11 21l1-4M19 21l-1-4") + draw("M1 6h5") + draw("M2 11h4") + draw("M1 16h5"), "各駅停車", "急行"),
  "seat-map": guide("座席表", line("M4 3h16M6 9h.01M12 9h.01M18 9h.01M6 15h.01M12 15h.01M18 15h.01M6 21h.01M12 21h.01M18 21h.01") + show(dot(12, 15, 2.8), dot(18, 15, 2.8)), "未選択", "選択済み"),
  "window-seat": guide("窓側の席", line(seat(4)) + filledRect(15, 3, 6, 9, 2.5) + line("M2 21h20"), "希望なし", "希望する"),
  "aisle-seat": guide("通路側の席", line(seat(3)) + line("M2 21h20M14 3v14") + draw("M19 17V5M16 8l3-3 3 3"), "希望なし", "希望する"),
  "jet-lag": guide("時差ぼけ", ring(9, 9, 7) + line("M9 5v4l3 1") + inverted(disc(17, 17, 5.5), "M17 14v3h-2", "17 17"), "調整前", "調整済み"),
  "late-checkout": guide("遅めの出発", line("M11 21H4V3h8v5M8 12h.01") + ring(16.5, 14.5, 5.5) + move({ r: 90, o: "16.5 14.5" }, line("M16.5 14.5V11.5")) + line("M16.5 14.5l2 1"), "通常", "延長"),
  "wake-up-call": guide("起こしてもらう電話", line("M3 3l3 4-2 2c1 4 4 6 7 7l2-2 4 3c0 3-2 4-4 4C7 21 2 14 2 7c0-2 0-3 1-4Z") + filledCircle(17, 6, 3) + draw("M17 1v-.01") + draw("M22 6h.01") + draw("M21 2l.01-.01") + draw("M21 10h.01") + draw("M13 2h.01"), "頼む前", "予約済み"),
  "housekeeping-cart": guide("客室の清掃", rect(2, 8, 13, 10, 1) + line("M2 13h13M18 2v13") + filled("M15 15h6l1 6h-8Z", "18 18") + dot(5, 21, 1.4) + dot(11, 21, 1.4) + draw("M5 5h7"), "清掃前", "清掃済み"),
};

export const tableService = {
  "shared-table": guide("相席", line("M7 13h10M12 13v8M9 21h6") + ring(4, 8, 2.2) + line("M2 21v-5a2 2 0 0 1 4 0v5") + hide(line("M18 21v-4h4v4")) + show(dot(20, 8, 3.2), line("M18 21v-5a2 2 0 0 1 4 0v5")), "一人", "相席"),
  "order-slip": guide("伝票", rect(5, 4, 14, 18, 1) + filledRect(8, 2, 8, 4, 1) + line("M9 10h2M9 14h2M9 18h2") + draw("M14 10h1") + draw("M14 14h1") + draw("M14 18h1"), "空欄", "記入済み"),
  "large-portion": guide("大盛り", line("M2 13h20c0 5-3 8-6 8H8c-3 0-6-3-6-8Z") + hide(line("M5 13a7 3 0 0 1 14 0")) + show(line("M4 13a8 10 0 0 1 16 0")) + draw("M12 9V6M10 8l2-2 2 2"), "並", "大盛り"),
  "small-portion": guide("少なめ", line("M2 12h20c0 5-3 8-6 8H8c-3 0-6-3-6-8Z") + hide(line("M4 12a8 7 0 0 1 16 0")) + show(line("M8 12a4 3 0 0 1 8 0")) + draw("M12 2v4M10 4l2 2 2-2"), "並", "少なめ"),
  "dine-in": guide("店内で食べる", line("M2 9l2-6h16l2 6ZM4 9v13h16V9") + filledCircle(12, 16, 3) + line("M7 13v6M17 13v6"), "持ち帰り", "店内"),
  "serve-warm": guide("温めて出す", filled("M3 13h18c0 4-3 7-6 7H9c-3 0-6-3-6-7Z", "12 16") + draw("M8 9c2-2-2-3 0-6") + draw("M12 9c2-2-2-3 0-6") + draw("M16 9c2-2-2-3 0-6"), "そのまま", "温める"),
  "serve-chilled": guide("冷やして出す", filled("M7 9h10l-1 13H8Z", "12 15") + draw("M12 1v5M9.5 2.5 14.5 5M14.5 2.5 9.5 5") + line("M10 13h.01M14 17h.01"), "常温", "冷やす"),
  "best-before-date": guide("賞味期限", line("M8 2h8v3l2 4v5M8 2v3L6 9v12h5") + inverted(box(12, 14, 11, 9, 1), "M15 18.5h5", "17 18") + line("M15 12v2M20 12v2"), "期限内", "期限間近"),
  "origin-region": guide("産地", filled("M12 2a6 6 0 0 1 6 6c0 4-4 7-6 10-2-3-6-6-6-10a6 6 0 0 1 6-6Z", "12 9") + line("M5 16c-2 1-3 2-3 3 0 2 5 3 10 3s10-1 10-3c0-1-1-2-3-3"), "不明", "表示あり"),
  "organic-farming": guide("有機栽培", ring(12, 12, 10) + filled("M12 14C7 14 6 10 6 7c4 0 6 3 6 7ZM12 14c0-4 2-6 6-6 0 4-2 6-6 6Z", "12 11") + line("M12 14v4")),
  "vegan-menu": guide("植物性だけの献立", line("M2 13h20c0 5-3 8-6 8H8c-3 0-6-3-6-8Z") + filled("M12 13C7 12 6 7 7 3c5 1 7 5 5 10ZM12 13c0-4 2-7 7-7 0 4-2 7-7 7Z", "12 8")),
  "gluten-free": guide("小麦を使わない", line("M12 22V10") + filled("M12 9c-2-2-2-5 0-7 2 2 2 5 0 7ZM11 14c-3 0-5-2-5-5 3 0 5 2 5 5ZM13 14c3 0 5-2 5-5-3 0-5 2-5 5Z", "12 8") + draw("M3 21 21 3"), "使用", "不使用"),
  "additive-free": guide("添加物なし", line("M9 2h6M10 2v6L4 20a1.5 1.5 0 0 0 1 2h14a1.5 1.5 0 0 0 1-2L14 8V2") + hide(line("M8 15h8")) + draw("M9 14l6 5M15 14l-6 5"), "使用", "不使用"),
};

export const shopfront = {
  "new-item": guide("新商品", filled("M4 9h16v13H4Z", "12 15") + line("M2 9h20M12 9v13") + draw("M12 6V2") + draw("M7 6 5 3") + draw("M17 6l2-3"), "準備中", "発売中"),
  "lucky-bag": guide("福袋", filled("M5 9h14l2 13H3Z", "12 15") + line("M8 9c-2-3-1-6 1-7l3 3 3-3c2 1 3 4 1 7"), "予約前", "購入済み"),
  "early-bird": guide("早割", line("M12 3v3M4 7l2 2M20 7l-2 2M1 17h2M21 17h2") + filled("M5 17a7 7 0 0 1 14 0Z", "12 14") + line("M2 21h20"), "終了", "受付中"),
  "group-discount": guide("団体割引", filledCircle(6, 7, 2.5) + filledCircle(18, 7, 2.5) + filledCircle(12, 5, 2.5) + line("M2 17v-1a4 4 0 0 1 5-4M22 17v-1a4 4 0 0 0-5-4M8 15v-1a4 4 0 0 1 8 0v1") + draw("M8 21h8"), "対象外", "適用"),
  "student-discount": guide("学割", filled("M12 3l11 5-11 5L1 8Z", "12 8") + line("M6 11v5c3 3 9 3 12 0v-5") + draw("M12 15v3") + draw("M9 22h6"), "対象外", "適用"),
  "repeat-customer": guide("常連", filledCircle(10, 7, 3.5) + line("M3 21v-1a7 7 0 0 1 9-6.7") + draw("M14 18a4 4 0 1 0 2-3M14 13v3h3"), "初来店", "常連"),
  "exchange-item": guide("別の物に替える", filledRect(2, 2, 8, 8, 1) + ring(18, 18, 4) + draw("M14 5h5v6M16.5 9l2.5 2 2.5-2") + draw("M10 19H5v-6M2.5 15 5 13l2.5 2"), "そのまま", "交換"),
};
