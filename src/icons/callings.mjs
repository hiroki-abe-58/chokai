// 職業の追加分。帽子や道具で見分ける。書式は controls.mjs と同じ
import { circle, disc, draw, filled, filledCircle, filledRect, inverted, knockout, line, move } from "../parts.mjs";
import { chin, SHOULDERS } from "./roles.mjs";

const job = (label, body, off = "休み", on = "勤務中") => [label, off, on, body];
// 机やカウンターの向こうに立つ人の頭
const HEAD = circle(12, 6, 3.5);

export const callings = {
  // かぶり物で見分ける
  firefighter: job("消防士", filled("M7 8a5 5 0 0 1 10 0Z", "12 6") + line("M4 9c3-1.5 13-1.5 16 0M12 3V1") + chin(9) + SHOULDERS + draw("M12 17v3"), "待機中", "出動中"),
  pilot: job("操縦士", filled("M5 6c4-4 10-4 14 0l-2 3H7Z", "12 6") + chin(9) + SHOULDERS + draw("M9 19h6"), "待機中", "飛行中"),
  king: job("王", filled("M6 8V2l3 3 3-3 3 3 3-3v6Z", "12 6") + chin(8) + SHOULDERS, "即位前", "即位"),
  graduate: job("卒業生", filled("M12 2l9 3.5L12 9 3 5.5Z", "12 5.5") + line("M20 6v6") + chin(8.5) + line("M5 21l7-5 7 5M3 21h18"), "在学中", "卒業"),
  waiter: job("給仕", HEAD + line("M4 21a8 7 0 0 1 11-6") + filled("M14 13a4 4 0 0 1 8 0Z", "18 12") + line("M12 13h11M18 13v4l-3 4"), "待機中", "配膳中"),
  detective: job("探偵", filled("M7 7c0-3 2-5 5-5s5 2 5 5Z", "12 5") + line("M3 8h18") + chin(8.5) + line("M4 21a8 5 0 0 1 9-5") + filledCircle(17, 17, 2.5) + line("M19 19l2.5 2.5"), "待機中", "調査中"),
  surgeon: job("外科医", filled("M7 7a5 5 0 0 1 10 0Z", "12 5") + line("M8 7v3a4 4 0 0 0 8 0V7M8 11h8") + SHOULDERS, "待機中", "手術中"),

  // 手元の道具で見分ける
  artist: job("画家", circle(8, 6, 3.5) + line("M2 21a6 7 0 0 1 9-7") + filledRect(13, 9, 9, 8, 1) + line("M15 17l-2 5M20 17l2 5"), "構想中", "制作中"),
  musician: job("音楽家", filledCircle(9, 6, 3.5) + line("M2 21a7 7 0 0 1 10-7") + line("M16 19v-8l5-1.5V17") + filledCircle(14.5, 19, 2) + filledCircle(19.5, 17.5, 2), "練習中", "演奏中"),
  scientist: job("研究者", circle(9, 6, 3.5) + line("M2 21a7 7 0 0 1 9-7M15 10h6M16.5 10v3") + line("M19.5 10v3") + filled("M16.5 13h3l3 7a1 1 0 0 1-1 1.5h-7a1 1 0 0 1-1-1.5Z", "18 18"), "準備中", "実験中"),
  mechanic: job("整備士", circle(9, 6, 3.5) + line("M2 21a7 7 0 0 1 9-7") + filledCircle(17, 17, 3) + line("M17 12v1M17 21v1M12 17h1M21 17h1M13.5 13.5l.5.5M20 20l.5.5M20.5 13.5l-.5.5M14 20l-.5.5"), "待機中", "整備中"),
  photographer: job("写真家", HEAD + knockout("M4 13h4l1-2h6l1 2h4v8H4Z", disc(12, 16.5, 2.5), "12 17"), "待機中", "撮影中"),
  barista: job("バリスタ", circle(8, 6, 3.5) + line("M2 21a6 7 0 0 1 8-7") + filled("M13 13h6v5a3 3 0 0 1-6 0Z", "16 16") + line("M19 14h1a1.5 1.5 0 0 1 0 3h-1M12 22h9") + draw("M16 9v1"), "準備中", "提供中"),
  cashier: job("レジ係", HEAD + inverted("M3 14h18v7H3Z", "M7 17.5h.01M12 17.5h5", "12 17") + line("M8 14v-1h8v1"), "休止中", "受付中"),
  hairdresser: job("美容師", filledCircle(8, 6, 3.5) + line("M2 21a6 7 0 0 1 8-7M15 9l4 8M20 9l-4 8") + filledCircle(15, 19, 2) + filledCircle(20, 19, 2), "予約待ち", "施術中"),
  gardener: job("庭師", filledCircle(8, 6, 3.5) + line("M2 21a6 7 0 0 1 8-7M17 22v-8") + filled("M17 14c-3 0-4-2-4-4 3 0 4 2 4 4Z", "15 12") + filled("M17 14c0-3 2-5 5-5 0 3-2 5-5 5Z", "19 12") + line("M13 22h8"), "休憩中", "手入れ中"),
  driver: job("運転手", filled("M7 6a5 4 0 0 1 10 0Z", "12 5") + line("M6 6.5h13") + chin(7) + circle(12, 19, 4) + line("M12 19v3M8 19h8M3 21a8 7 0 0 1 3-5M21 21a8 7 0 0 0-3-5"), "待機中", "運転中"),
  courier: job("配達員", filled("M7 6a5 4 0 0 1 10 0Z", "12 5") + line("M6 6.5h13") + chin(7) + inverted("M6 14h12v8H6Z", "M12 14v3", "12 18"), "待機中", "配達中"),
  lawyer: job("弁護士", filledCircle(8, 6, 3.5) + line("M2 21a6 7 0 0 1 8-7M17 9v12M14 21h6M13 11h8") + filled("M11 17l2-5 2 5Z", "13 15") + filled("M19 17l2-5 2 5Z", "21 15"), "相談前", "受任中"),
  interpreter: job("通訳者", circle(7, 11, 3) + line("M1 21a6 5 0 0 1 12 0") + filled("M12 3h10v7h-6l-2 2.5V10h-2Z", "17 6"), "待機中", "通訳中"),
  referee: job("審判", circle(9, 6, 3.5) + line("M2 21a7 7 0 0 1 12-5l3-4") + move({ y: -2 }, filledRect(15, 6, 5, 7, 0.5)), "見守り中", "警告"),
  volunteer: job("ボランティア", HEAD + line("M4 21a8 7 0 0 1 16 0") + filled("M12 21l-3-3a1.7 1.7 0 0 1 3-2 1.7 1.7 0 0 1 3 2Z", "12 18"), "募集中", "活動中"),};
