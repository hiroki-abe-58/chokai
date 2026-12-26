// 学校生活、学びの記録、役所の窓口。書式は controls.mjs と同じ
import { box, disc, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const entry = (label, off, on, body) => [label, off, on, body];
const CORNER = disc(17.5, 17.5, 5);
const SHEET = "M20 9V7l-5-5H4v20h7";

export const schoolLife = {
  "exam-passed": entry("試験に合格", "結果待ち", "合格", line(`${SHEET}M8 8h3M8 12h3`) + filledCircle(17, 15, 4) + line("M15 18.5V23l2-1.5 2 1.5v-4.5")),
  "attendance-check": entry("出欠の確認", "未確認", "出席", filledCircle(8, 7, 3.5) + line("M1.5 21v-1a6.5 6.5 0 0 1 11-4.7") + rect(14, 13, 8, 8, 1) + draw("M16 17l1.5 1.5 2.5-3")),
  "group-study": entry("班で学ぶ", "一人", "みんなで", rect(6, 9, 12, 6, 1) + filledCircle(8, 4.5, 2) + filledCircle(16, 4.5, 2) + filledCircle(8, 19.5, 2) + filledCircle(16, 19.5, 2) + draw("M10 12h4")),
  "raise-question": entry("手を挙げて質問", "聞く側", "質問中", filledCircle(8, 8, 3) + line("M3 21v-3a5 5 0 0 1 10 0v3") + draw("M13 15l3-3V5") + show(line("M19.5 3.5a1.8 1.8 0 1 1 2 3l-.5.5M21 10h.01"))),
  "lecture-video": entry("講義の動画", "未視聴", "視聴済み", rect(2, 3, 20, 14, 1.5) + filled("M10 7l5 3-5 3Z", "11.5 10") + line("M8 21h8") + draw("M2 21h3") + draw("M19 21h3")),
  "teacher-desk": entry("教卓", "授業の前", "授業中", filledCircle(12, 5, 3) + line("M7 12a5 5 0 0 1 10 0") + filledRect(3, 12, 18, 9, 1)),
  "parent-meeting": entry("保護者面談", "日程調整", "面談中", ring(5, 7, 2.5) + ring(19, 7, 2.5) + line("M2 20v-4a3 3 0 0 1 6 0v4M16 20v-4a3 3 0 0 1 6 0v4") + filledRect(10, 12, 4, 8, .5) + draw("M10 5h4")),
  "contact-book": entry("連絡帳", "未記入", "記入済み", rect(5, 2, 15, 20, 1.5) + line("M3 7h4M3 12h4M3 17h4") + line("M11 6h5") + draw("M11 11h5") + draw("M11 15h3")),
  "tuition-fee": entry("授業料", "未納", "納付済み", line("M10 3 20 7.5 10 12 1 7.5ZM5 10v5c2 2 4 2.5 6 2.5") + inverted(CORNER, "M15.5 15l2 2.5 2-2.5M17.5 17.5v3M16 18.5h3", "17.5 17.5")),
  "student-dormitory": entry("学生寮", "空室", "入寮中", line("M2 22V9l10-6 10 6v13ZM10 22v-4h4v4") + filledRect(6, 11, 4, 4, .5) + filledRect(14, 11, 4, 4, .5)),
  "swim-class": entry("水泳の授業", "陸の上", "水の中", filledCircle(17, 8, 2.5) + line("M3 14l7-6 6 6") + line("M2 18c2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0") + draw("M2 22c2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0 2-1.5 3-1.5 5 0")),
};

export const learningLog = {
  "vocabulary-list": entry("単語帳", "覚える前", "覚えた", inverted(box(3, 8, 18, 13, 1.5), "M8 14.5l3 3 5-5.5", "12 14") + line("M6 5h12M8 2h8")),
  "reading-log": entry("読書の記録", "読む前", "読み終えた", line("M12 6C9 4 6 4 2 4v14c4 0 7 0 10 2 1-.7 2-1 3-1.3M12 6c3-2 6-2 10-2v8M12 6v14") + draw("M16 18l2 2 4-5")),
  "language-exchange": entry("言葉を教え合う", "一方だけ", "お互いに", line("M2 3h11v9H8l-3 3v-3H2ZM5 7.5h5") + filled("M11 15h11v6h-2v2l-2-2h-7Z", "16.5 18") + draw("M17 4h3v6M18 8l2 2 2-2")),
  "wrong-answer-note": entry("間違い直しノート", "そのまま", "直した", rect(4, 2, 15, 20, 1.5) + line("M8 2v20") + hide(line("M12 8l4 4M16 8l-4 4")) + draw("M11.5 10.5l2 2 3.5-4") + line("M12 17h3")),
  "mock-exam": entry("模擬試験", "開始前", "計測中", line(`${SHEET}M8 8h4M8 12h3`) + inverted(CORNER, "M17.5 15v2.5h2", "17.5 17.5")),
};

export const cityDesk = {
  "address-change": entry("転居の届け", "届け出前", "届け出済み", line("M1 11l5-4 5 4v9H1Z") + filled("M14 11l4.5-4 4.5 4v9h-9Z", "18.5 15") + draw("M5 3h12M14.5 1l2.5 2-2.5 2")),
  "polling-place": entry("投票所", "投票前", "投票済み", filledRect(3, 12, 18, 9, 1) + line("M8 12h8") + move({ y: 3 }, rect(9, 2, 6, 7, .5))),
  "complaint-form": entry("意見と苦情", "書く前", "提出済み", line("M3 3h18v14h-8l-5 4v-4H3Z") + hide(line("M8 10h.01M12 10h.01M16 10h.01")) + draw("M12 6.5v4") + show(line("M12 13.5h.01"))),
};
