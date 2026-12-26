// 役所・交通・飲食店・学校・からだの症状など、案内で使う絵。書式は controls.mjs と同じ
import {
  carved, circle, draw, filled, filledCircle, filledRect, heart, inverted, line, move, rect, ring, turn,
} from "../parts.mjs";
import { badge, SMALL_YEN } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const papers = (label, body) => [label, "申請前", "交付済み", body];
const symptom = (label, body) => [label, "症状なし", "症状あり", body];
const CUT_PAGE = line("M10 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M14 3v5h5");
// 右下に印を置くために欠いた、正面から見た電車
const CUT_TRAIN = line("M10 18H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v3M4 10h9M8 6h7M8 14h.01M7 18l-2 3");
const CHECK = "M14.5 16.5l1.5 1.5 3-3";
const CLOCK = "M16.8 14v2.6l1.7 1";
const CROSS = "M15 14.8l3.6 3.6M18.6 14.8 15 18.4";

export const publicPapers = {
  "resident-record": papers("住民票", CUT_PAGE + circle(9, 10, 2) + line("M7 16a3 3 0 0 1 3-2") + badge(CHECK)),
  "personal-number-card": papers("個人番号カード", inverted("M2 5h20v14H2Z", "M12 9h6M12 12h3M6 16h12", "12 12") + line("M7 9h.01")),
  "voting-booth": item("期日前投票", "投票前", "投票済み", line("M3 12h18v9H3ZM9 16h6") + move({ y: 4 }, filledRect(8, 2, 8, 9, 0.5))),
  "number-ticket": item("番号札", "待ち", "呼び出し", inverted("M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2Z", "M10 8l2-2v7M10 13h4M9 16h6", "12 11")),
  "service-counter": item("窓口", "閉鎖中", "受付中", circle(12, 6, 3) + line("M7 14a5 4 0 0 1 10 0") + filledRect(2, 14, 20, 7, 1)),
  "queue-position": item("順番待ち", "先がいる", "次の番", filledCircle(4, 8, 2) + circle(12, 8, 2) + circle(20, 8, 2) + line("M9 18a3 4 0 0 1 6 0M17 18a3 4 0 0 1 6 0") + filled("M1 18a3 4 0 0 1 6 0Z", "4 16")),};

export const transitNotices = {
  "train-delay": item("電車の遅れ", "定刻", "遅延", CUT_TRAIN + badge(CLOCK)),
  "train-suspended": item("電車の運休", "運行中", "運休", CUT_TRAIN + badge(CROSS)),
  "train-crowded": item("車内の混雑", "空席あり", "混雑", line("M2 3h20v18H2ZM2 16h20") + filledCircle(7, 9, 2) + filledCircle(12, 9, 2) + filledCircle(17, 9, 2) + draw("M5 14h14")),
  "priority-seat": item("優先席", "空き", "着席中", line("M5 3v11h10v7M5 14v7") + filled(heart(16, 7, 5), "16 7")),
  "last-train": item("終電", "まだある", "終了", CUT_TRAIN + filled("M21 18a5 5 0 1 1-6-6 4 4 0 0 0 6 6Z", "16 18")),
  "highway-sign": item("高速道路", "一般道", "高速", inverted("M2 3h20v18H2Z", "M6 17 9 7M18 17 15 7M12 7v2M12 14v3", "12 12")),
  "parking-ticket": item("駐車券", "未精算", "精算済み", inverted("M3 5h18v14H3Z", "M8 16V8M8 8h2A2.5 2.5 0 0 1 10 13H8M16 9v.01M16 12v.01M16 15v.01", "12 12")),
  "platform-door": item("ホームドア", "閉", "開", line("M2 5h20v15H2ZM2 20h20") + move({ x: -4 }, line("M11 5v15")) + move({ x: 4 }, line("M13 5v15"))),
};

export const diningNotices = {
  "all-you-can-eat": item("食べ放題", "通常", "食べ放題", line("M2 17h20l-2 4H4ZM12 4V2") + filled("M3 14a9 9 0 0 1 18 0Z", "12 10") + draw("M7 11a5 5 0 0 1 3-3")),
  "drink-bar": item("ドリンクバー", "なし", "あり", line("M4 2h16v8H4ZM12 10v2") + inverted("M7 14h10l-1 8H8Z", "M10 18h4", "12 18") + line("M8 6h.01M12 6h.01M16 6h.01")),
  "private-room": item("個室", "空き", "使用中", line("M3 21V3h18v18M2 21h20") + filledCircle(12, 9, 2) + filled("M8 16a4 4 0 0 1 8 0Z", "12 15")),
  "vegetarian-menu": item("菜食", "通常", "菜食", ring(12, 12, 9.5) + filled("M7 15c-1-6 4-9 10-8 0 6-4 10-10 8Z", "12 12") + line("M6 18l5-5")),
  "second-helping": item("おかわり", "まだ", "頼んだ", line("M3 12h14a7 7 0 0 1-14 0ZM8 20h4") + line("M20 9a6 6 0 0 0-10-4") + draw("M10 2v3h3") + filled("M5 12a5 3 0 0 1 10 0Z", "10 11")),
  "table-order": item("席で注文", "注文前", "注文済み", rect(5, 2, 14, 16, 2) + line("M2 22h20M12 18v4") + filled("M8 11a4 4 0 0 1 8 0Z", "12 9") + line("M8 14h8")),
  "bill-please": item("お会計を頼む", "食事中", "会計中", inverted("M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2Z", `M12 8${SMALL_YEN}M9 16h6`, "12 11")),
};

export const schoolEvents = {
  "graduation-photo": item("卒業アルバム", "未配布", "配布済み", carved("M5 2h14v20H5Z", "M9 17h6", "M12 6l5 2-5 2-5-2ZM9 11h6v2H9Z", "12 11")),
  "school-trip": item("遠足", "準備中", "出発", line("M8 6V4a4 4 0 0 1 8 0v2") + inverted("M5 6h14v16H5Z", "M9 10h6M8 15h8v3H8Z", "12 14") + draw("M2 12v6") + draw("M22 12v6")),
  "club-activity": item("部活動", "入部前", "入部済み", inverted("M8 3 3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 3 0 0 1-8 0Z", "M11 11.5L12.5 10.5V16.5", "12 13")),
  "thesis-paper": item("論文", "執筆中", "提出済み", line("M4 2h12l4 4v16H4ZM8 7h5M8 18h8") + filledRect(8, 11, 8, 4, 0.5)),};

export const bodySigns = {
  "stiff-shoulder": symptom("肩こり", circle(10, 5, 3) + line("M3 21v-4a7 6 0 0 1 14 0v4") + draw("M18 8l3-3") + draw("M20 12h3") + draw("M15 5l1-3")),
  "back-pain": symptom("腰痛", filledCircle(8, 4, 2) + line("M9 9c5 2 5 6 3 9v4M9 9l-3 6") + draw("M17 13l3-2") + draw("M17 16h4") + draw("M17 19l3 2")),
  coughing: symptom("せき", line("M12 21H8v-3H5a1 1 0 0 1-1-1v-3l-2-1 2-4a7 7 0 0 1 14-1v13") + draw("M1 17v.01") + draw("M2 20v.01") + draw("M5 21v.01")),
  "adhesive-bandage": item("絆創膏", "貼る前", "貼った", turn(-45, "12 12", inverted("M3 8h18v8H3Z", "M10 11h.01M14 11h.01M10 14h.01M14 14h.01", "12 12"))),
  "bandage-roll": item("包帯", "使用前", "使用中", filledCircle(9, 9, 6) + circle(9, 9, 1) + line("M9 15h13v5H9a6 6 0 0 1-6-6V9")),
  "patient-card": item("診察券", "未受付", "受付済み", inverted("M2 5h20v14H2Z", "M8 9v6M5 12h6M14 10h4M14 14h4", "12 12")),
};