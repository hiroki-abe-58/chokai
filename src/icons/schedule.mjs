// 日時と予定。書式は controls.mjs と同じ
import {
  block, check, disc, dot, fill, fiveStar, heart, hide, inverted, line, move, outline, rect, show, solid,
} from "../parts.mjs";
import { badge, CORNER_LENS } from "../shapes.mjs";

const CALENDAR = rect(3.5, 5, 17, 15.5, 2.5) + line("M3.5 10h17M8 3v3.5M16 3v3.5");
// 日付の欄に線 d や塗りの印 mark が付いたカレンダー。オンで欄が塗られ、印が白抜きになる
const DAYS = "M3.5 10h17v8a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18Z";
const dayMark = (d) => fill(DAYS + outline(d), "12 15.2") + CALENDAR + hide(line(d));
const dayStamp = (mark) => fill(DAYS + mark, "12 15.2") + CALENDAR + hide(solid(mark));
// 右下に別の印を置くために角を欠いたカレンダー
const CUT_CALENDAR = line("M9.5 20.5H6A2.5 2.5 0 0 1 3.5 18V7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V9M3.5 10H11M8 3v3.5M16 3v3.5");

export const schedule = {
  // 予定
  calendar: ["予定に追加", "予定", "追加済み", CALENDAR + check(12, 15)],
  "calendar-plus": ["予定を追加", "未追加", "追加済み", dayMark("M12 12.7v5M9.5 15.2h5")],
  "calendar-minus": ["予定を取り消す", "予定あり", "取り消し済み", dayMark("M9.5 15.2h5")],
  "calendar-check": ["予定を確定", "仮の予定", "確定", dayMark("M9 15.2l2.1 2.1 3.9-4.2")],
  "calendar-x": ["休業日", "営業日", "休業日", dayMark("M10.2 13.4l3.6 3.6M13.8 13.4l-3.6 3.6")],
  "calendar-heart": ["記念日", "未登録", "登録済み", dayStamp(heart(12, 15.3, 3.5))],
  "calendar-star": ["特別な日", "未登録", "登録済み", dayStamp(fiveStar(12, 15.4, 3.8))],
  "calendar-user": ["面談の予定", "未定", "決定", dayStamp(`${disc(12, 13.2, 1.7)}M8.6 18.7a3.4 3.4 0 0 1 6.8 0Z`)],
  "calendar-repeat": ["繰り返しの予定", "1回だけ", "繰り返す",
    CUT_CALENDAR + fill("M3.5 10V7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V10Z", "12 7.5") + line("M13 15.5a4 4 0 0 1 7.2-1M20.8 12v3h-3M21 18a4 4 0 0 1-7.2 1M13.2 21.5v-3h3")],
  "calendar-search": ["予定を探す", "検索前", "検索中", CUT_CALENDAR + CORNER_LENS],

  // 見せ方と期間
  "calendar-week": ["週の予定", "月", "週",
    CALENDAR + hide(...[13.2, 17].flatMap((y) => [7.5, 12, 16.5].map((x) => dot(x, y, 1.2)))) + show(block(6.5, 13.5, 11, 3.5, 1))],
  "calendar-range": ["期間を選ぶ", "1日だけ", "期間", CALENDAR + move({ sx: 3.4, o: "6.8 15.2" }, block(6.8, 13.7, 3, 3, 0.8))],
  "calendar-clock": ["日時を指定", "今すぐ", "予約済み", CUT_CALENDAR + badge("M16.8 14.1v2.6l1.6 1")],

  // 時刻
  clock: ["時刻", "未設定", "設定済み", inverted(disc(12, 12, 9), "M12 6.5V12l3.6 2.1")],
  "clock-alert": ["締め切り間近", "余裕あり", "残りわずか",
    inverted(disc(10, 12, 7.5), "M10 7.5V12l2.8 1.8", "10 12") + line("M21 7v6.5M21 17.5h.01")],
  "time-zone": ["時差", "現地時刻", "日本時刻",
    line("M20.5 9.5a8.8 8.8 0 1 0-11 11M3.5 12H10M12 3.2c-5 5-5 11.5-1.5 16M12 3.2c1.8 1.8 2.9 3.7 3.4 5.8") + badge("M16.8 14.1v2.6l1.6 1")],
};
