// 「物+状態」の組の追加分(時計・連絡・検索・証明)。印と言葉は combos.mjs のものを使う
import { circle, line, solid, star } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const ALARM = line("M10 19.9A8 8 0 1 1 20 11M12 8v5l-2 1M5 3 2 6M19 3l3 3M6 19l-2 2");
const TIMER = line("M10 21.5A8 8 0 1 1 20 12M12 9v4M9 2h6M12 2v3M18 5l1 1");
const NOTE = line("M10 21H3V3h18v7M7 8h10M7 12h4");
const DISK = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v2M7 3v5h8V3M7 21v-7h3");
const LENS = line("M9 16.9A7 7 0 1 1 16.9 9M5 15l-3 4");
const TRAY = line("M9.5 20H4a2 2 0 0 1-2-2v-5l3-9h14l2.5 7M2 13h5l2 3h1");
const CONTACT = line("M9.5 21H5V3h15v7M2 8h4M2 12h4M2 16h4M9 14a4 4 0 0 1 3-4") + circle(13, 7.5, 1.5);
const TEAM = circle(8, 7, 3) + circle(17, 7, 2.5) + line("M2 19a6 6 0 0 1 8-6");
const HANDSET = line("M10 18C5 15 3 11 3 6a2 2 0 0 1 2-2h3l1 4-2 2c1 2 2 3 4 4l1-1");
const CERTIFICATE = line("M9.5 18H2V4h20v6M6 9h9M6 13h4");
const FILM = line("M9.5 19H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v3l6-3v5");
const DASH = line("M9.5 21H3V3h18v7M3 9h18M9 9v12M13 6h4");
const BUGGY = line("M10 20a6 6 0 0 1-4-6v-3a6 6 0 0 1 12 0M6 10h12M9 5 7 2M15 5l2-3M2 13h4M2 7l4 2M3 20l4-3");
const SCRIPT = line("M9.5 21H6a3 3 0 0 1-3-3v-1h4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M11 8h6M11 12h1");
const WAND = line("M2 21 10 13") + solid(star(14, 8, 6)) + solid(star(5, 6, 3));

export const timePairs = {
  ...cornered("alarm", "目覚まし", ALARM, ["pause", "plus", "minus", "check", "x", "alert", "lock", "edit", "cog"]),
  ...cornered("timer", "タイマー", TIMER, ["pause", "plus", "check", "x", "alert", "sync", "cog"]),
};
export const contactPairs = {
  ...cornered("inbox", "受信箱", TRAY, ["clock", "forward", "sync","ai","plus", "check", "x", "alert", "search", "lock", "star", "bell", "user", "cog"]),
  ...cornered("contact", "連絡先", CONTACT, ["view", "clock", "question", "down","forward", "linked", "plus", "minus", "check", "x", "search", "heart", "edit", "star", "lock", "sync"]),
  ...cornered("call", "電話", HANDSET, ["star", "search", "heart", "yen","ai","plus", "check", "x", "alert", "clock", "lock", "user", "question"]),
  ...cornered("video-call", "ビデオ通話", FILM, ["ai","plus", "check", "x", "alert", "clock", "lock", "user"]),
};
export const teamPairs = cornered("team", "チーム", TEAM, ["alert", "clock", "linked", "yen", "view", "ai", "bell", "question","plus", "minus", "check", "x", "search", "lock", "edit", "cog", "heart", "star"]);
export const paperPairs = {
  ...cornered("note", "付箋", NOTE, ["sync", "question", "bell", "user", "down","forward", "linked", "ai","plus", "minus", "check", "x", "alert", "search", "lock", "edit", "heart", "star", "clock"]),
  ...cornered("save", "保存", DISK, ["down", "up", "sync", "user", "cog","plus", "check", "x", "alert", "edit", "lock", "clock"]),
  ...cornered("certificate", "証明書", CERTIFICATE, ["view", "forward", "return", "plus", "check", "x", "alert", "search", "star", "clock", "down"]),
};
export const screenPairs = {
  ...cornered("search", "検索条件", LENS, ["edit", "heart", "cog", "question","ai","plus", "minus", "check", "x", "alert", "star", "clock", "lock"]),
  ...cornered("dashboard", "管理画面", DASH, ["view", "user", "linked", "clock", "search", "down","ai","plus", "check", "x", "alert", "lock", "edit", "cog", "star", "sync"]),
};
export const bugPairs = {
  ...cornered("bug", "不具合", BUGGY, ["alert", "star", "question", "view","play", "linked", "ai", "plus", "check", "x", "search", "clock", "lock", "user"]),
  ...cornered("script", "台本", SCRIPT, ["linked", "alert", "lock", "yen", "down", "question","view", "forward", "ai","plus", "check", "x", "search", "edit", "clock", "star", "user"]),
};
export const wandPairs = cornered("ai-tool", "AI の道具", WAND, ["plus", "check", "x", "alert", "lock", "edit", "cog", "star"]);
