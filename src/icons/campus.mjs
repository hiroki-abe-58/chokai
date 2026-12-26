// 学校生活と学び。書式は controls.mjs と同じ
import {
  area, box, carved, circle, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring,
} from "../parts.mjs";
import { BOOK_SHAPE, CORNER_LENS } from "../shapes.mjs";

const school = (label, body, off = "未完了", on = "完了") => [label, off, on, body];

export const campus = {
  // 授業と試験
  exam: school("試験", inverted("M4 2h16v20H4Z", "M8 7l1 1 2-2M14 7h2M8 12l1 1 2-2M14 12h2M8 17h8"), "受験前", "受験済み"),
  "report-card": school("通知表", area("M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1Z") + line("M5 9h4M5 13h4") + knockout("M12 5c3-2 7-2 10-1v15c-3-1-7-1-10 1Z", disc(17, 11, 2.5), "17 12"), "未確認", "確認済み"),
  homework: school("宿題", line("M4 3h12v7M4 3v18h7M8 7h4M8 11h3") + filled("M13 21l1-4 5-5 3 3-5 5Z", "17 17"), "未提出", "提出済み"),
  dictionary: school("辞書", knockout(BOOK_SHAPE, "M8 14l3-8h2l3 8h-2l-1-2h-2l-1 2Z" + box(9, 17, 6, 1.5, 0.5)), "閉じる", "引く"),
  "library-card": school("図書カード", inverted(box(2, 4, 20, 16, 2), "M6 9h7M6 13h4M16 9v7M19 9v7"), "未貸出", "貸出中"),
  classroom: school("教室", filledRect(3, 3, 18, 9, 1) + line("M4 17h6v4M14 17h6v4M4 17v4M14 17v4"), "空き", "授業中"),
  "online-course": school("オンライン講座", rect(2, 3, 20, 14, 2) + line("M8 21h8M12 17v4") + filled("M12 6l5 3-5 3-5-3Z", "12 9") + line("M17 9v4"), "未受講", "受講中"),
  lecture: school("講義", filledRect(9, 3, 13, 9, 1) + circle(5, 9, 2.5) + line("M2 20v-3a3 3 0 0 1 6 0v3M9 15l3-1"), "開始前", "講義中"),
  "school-bus": school("スクールバス", inverted("M3 5h13a4 4 0 0 1 4 4l2 3v6H2V6Z", "M2 12h14M7 6v6M12 6v6M18 10h.01", "11 11") + dot(7, 19, 2) + dot(17, 19, 2), "待機中", "送迎中"),
  "school-bell": school("チャイム", filled("M6 15a6 6 0 0 1 12 0Z", "12 12") + line("M4 15h16v4H4ZM12 9V6") + draw("M5 7 3 5") + draw("M19 7l2-2"), "授業中", "休み時間"),
  "school-lunch": school("給食", rect(2, 4, 20, 16, 2) + filledCircle(8, 10, 2.5) + filledRect(13, 8, 6, 4, 1) + line("M6 16h12"), "配膳前", "配膳済み"),
  "indoor-shoes": school("上履き", filled("M3 6h6v4c4 0 12 1 12 6v2H3Z", "10 14") + line("M9 10l5-2M3 21h18"), "脱ぐ", "履く"),

  // 進路と記録
  scholarship: school("奨学金", filled("M12 3l10 5-10 5L2 8Z", "12 8") + line("M6 11v4M18 11v4") + ring(12, 18, 4) + dot(12, 18, 1), "申請前", "受給中"),
  "study-abroad": school("留学", circle(9, 14, 7) + line("M2 14h14M9 7c-4 4-4 10 0 14M9 7c4 4 4 10 0 14") + filled("M16 2l6 3-6 3-4-3Z", "17 5"), "準備中", "留学中"),
  "study-plan": school("学習計画", rect(3, 4, 18, 17, 2) + line("M3 9h18M8 2v4M16 2v4M7 13h5") + draw("M7 17h10"), "未計画", "計画済み"),
  "study-streak": school("連続学習", filled("M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1-4 2-6 1 2 1 2 2 2 0-3 1-6 2-8Z", "12 14") + draw("M4 22h16"), "途切れた", "継続中"),
  "book-search": school("本を探す", line("M10 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12v7M9 7h6") + CORNER_LENS, "検索前", "検索中"),
  "book-stack": school("積み重ねた本", filledRect(4, 16, 16, 5, 1) + filledRect(6, 10, 14, 5, 1) + move({ r: -10, o: "18 9" }, filledRect(4, 4, 14, 5, 1)), "未読", "読了"),
  bookmarks: school("しおり", area(BOOK_SHAPE) + filled("M10 2h6v11l-3-2-3 2Z", "13 7"), "はさむ前", "はさんだ"),
  audiobook: school("聴く本", carved(BOOK_SHAPE, "M9 13v-2a3 3 0 0 1 6 0v2", box(7, 14, 3.5, 4, 0.5) + box(13.5, 14, 3.5, 4, 0.5)), "停止中", "再生中"),
};
