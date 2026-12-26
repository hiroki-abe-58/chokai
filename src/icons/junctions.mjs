// 「物+状態」の組の追加分(人事・不動産・契約・制作・運営)。印と言葉は combos.mjs のものを使う
import { circle, dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const RESUME = line("M9 21H5V3h14v6M9 12a3 3 0 0 0-2 2v1h2M13 8h2") + circle(9.5, 8, 2);
const BADGE = line("M9 21H4V7h16v3M9 7V2h6v5M7 16h2") + circle(9, 12, 1.8);
const PAYSLIP = line("M9 20H3V4h18v5M7 8h3M14 8h3M7 12h3M7 16h2");
const FLOOR_PLAN = line("M9 21H3V3h18v6M3 11h5M12 3v5M12 8h-1M16 8h5");
const DOOR = line("M9 21H2M5 21V3h12v6") + dot(13, 10, 1.3);
const SIGNATURE = line("M2 16c3-1 8-11 6-12S4 10 6 14s3-3 5-4 1 2 3 1M2 21h7M18 7h4");
const SUBTITLE = line("M9 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M6 11h5M6 15h2");
const ALBUM = line("M9 18H6V2h15v7M3 6v15h6M6 14l4-4 2 1") + dot(16, 6, 1.4);
const ARTICLE = line("M9 20H3V4h18v5M7 8h5v4H7ZM15 8h2M7 16h2");
const BROWSER = line("M9 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M2 9h20M6 6.5h.01M9.5 6.5h.01");
const INVOICE = line("M9 21l-2-1-3 2V2h16v7M8 7h8M8 11h3M8 15h1");
const PLUGIN = line("M9 20H4v-5a2 2 0 1 0 0-5V6h5a2.5 2.5 0 1 1 5 0h5v3");
const WORKFLOW = line("M3 3h6v6H3ZM15 3h6v6h-6ZM9 6h6M6 9v9h3");
const GOAL = line("M4 22V3c5-3 8 3 16 0v6M4 14c2-1 4-1 5-.5");
const MEGAPHONE = line("M3 9v6h4l3 2M7 9l12-6v6M3 9h4M6 15l1 6h2");
const BOARD = line("M9 21H3V3h18v6M7 7v9M12 7v3M17 7v2");
const SUPPORT = line("M9 20c-3 0-5-2-5-5v-3a8 8 0 0 1 16-1M4 12h4v6H4M17 9h3");
const TROPHY = line("M9 21H7M7 3h10v6M7 3v6c0 2 1 4 3 5M7 5H3c0 4 2 6 4 6M17 5h4c0 2 0 3-1 4M9 21v-3");
const API = line("M8 3c-4 0-3 3-3 5s0 3-3 4c3 1 3 2 3 4s-1 5 3 5M16 3c4 0 3 3 3 5M12 3v6");
const REPORT = line("M9 21H4V3h16v6M8 11l3-3 2 1 3-2M8 16h1");
const PEN = line("M4 16 16 4l4 4M4 16l-1 5 5-1M14 6l3 3");
const VOICE = line("M3 9v5M7 5v13M11 8v5M15 3v6M19 7v2");
const ROOM = line("M9 20H3V9l9-6 9 6v1M3 20v-8M8 20v-7h3");
const VOTE = line("M9 20H3v-9h18M6 11l5-8 6 3-3 5M7 15h2");
const BASKET = line("M9 20H5L3 9h18M8 9l3-6M16 9l-3-6M8 13v3");
const EXAM = line("M9 21H4V3h16v6M8 7l1 1 2-2M14 7h2M8 13h2");
const POSTER = line("M9 20H4V4h16v5M8 8h8M8 12h3M4 1v3M20 1v3");

const FULL = ["plus", "minus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "down", "up", "user"];
const CORE = ["plus", "check", "x", "alert", "search", "lock", "edit", "clock"];

export const hrJunctions = {
  ...cornered("resume", "応募書類", RESUME, ["linked", "user", "heart", "question","view", "forward", "return", "ai","plus", "check", "x", "alert", "lock", "edit", "clock", "star", "down", "up"]),
  ...cornered("staff-badge", "社員証", BADGE, ["forward", "return", "plus", "check", "x", "alert", "search", "lock", "edit", "clock", "key"]),
  ...cornered("payslip", "給与明細の書面", PAYSLIP, ["view", "forward", "plus", "check", "x", "alert", "search", "lock", "clock", "down", "bell"]),
};
export const estateJunctions = {
  ...cornered("floor-plan", "間取り図", FLOOR_PLAN, ["view", "forward", "ai","plus", "check", "x", "search", "heart", "edit", "star", "down", "up"]),
  ...cornered("door", "出入り口", DOOR, ["plus", "check", "x", "alert", "clock", "key", "bell", "user", "cog"]),
  ...cornered("room", "貸し部屋", ROOM, ["alert", "lock", "edit", "question", "linked","yen", "view", "forward", "return", "plus", "check", "x", "search", "heart", "clock", "star", "user", "key"]),
};
export const contractJunctions = {
  ...cornered("signature", "署名", SIGNATURE, ["search", "edit", "forward", "return", "bell","plus", "check", "x", "alert", "lock", "clock", "user", "question"]),
  ...cornered("invoice", "請求書", INVOICE, ["linked", "question", "cog", "sync","ai", ...FULL, "view", "forward", "return"]),
};
export const studioJunctions = {
  ...cornered("subtitle", "字幕", SUBTITLE, ["user", "lock", "view", "star", "cog", "linked","ai","plus", "check", "x", "alert", "search", "edit", "clock", "down", "up", "sync"]),
  ...cornered("voice", "声の素材", VOICE, ["user", "view", "heart", "clock", "yen", "cog","play", "pause", "linked", "ai","plus", "check", "x", "alert", "search", "lock", "edit", "star", "down", "up"]),
  ...cornered("album", "写真アルバム", ALBUM, ["linked", "alert", "yen","view", "play", "forward", "ai","plus", "minus", "check", "x", "search", "lock", "heart", "edit", "star", "down", "up", "user"]),
  ...cornered("pen", "手書き", PEN, ["ai","plus", "check", "x", "alert", "star", "cog"]),
};
export const writingJunctions = {
  ...cornered("article", "記事", ARTICLE, ["down", "question","view", "forward", "linked", "yen", "ai","plus", "check", "x", "alert", "search", "lock", "heart", "edit", "clock", "star", "up", "user"]),
  ...cornered("poster", "張り紙", POSTER, ["search", "star", "view", "down", "yen", "user", "alert","ai","plus", "check", "x", "edit", "clock"]),
};
export const siteJunctions = {
  ...cornered("browser", "ウェブページ", BROWSER, ["view", "linked", "down", "up","ai",...CORE, "star", "heart", "cog", "sync"]),
  ...cornered("plugin", "拡張機能", PLUGIN, ["star", "user", "view", "key","linked", "yen", ...CORE, "cog", "sync", "down"]),
  ...cornered("api", "API 接続", API, ["user", "view","linked", "yen", "plus", "check", "x", "alert", "lock", "cog", "sync"]),
};
export const projectJunctions = {
  ...cornered("workflow", "作業の流れ", WORKFLOW, ["user", "down", "up", "question", "star", "key", "view","pause", "linked", "ai", ...CORE, "cog", "sync"]),
  ...cornered("goal", "目標", GOAL, ["ai", "linked", "yen", "view","plus", "check", "x", "alert", "edit", "clock", "star", "user"]),
  ...cornered("board", "進行ボード", BOARD, [...CORE, "star", "user", "cog"]),
  ...cornered("report", "報告書", REPORT, ["linked", "question", "yen", "bell", "sync","view", "forward", "return", "ai", ...CORE, "star", "down", "up", "user"]),
};
export const publicityJunctions = {
  ...cornered("campaign", "宣伝活動", MEGAPHONE, ["user", "search", "up", "heart","pause", "yen", "view", "ai","plus", "check", "x", "alert", "edit", "clock", "star", "cog"]),
  ...cornered("trophy", "表彰", TROPHY, ["plus", "check", "star", "user", "clock"]),
};
export const helpJunctions = {
  ...cornered("support", "問い合わせ窓口", SUPPORT, ["search", "yen", "heart", "lock", "linked","ai","plus", "check", "x", "alert", "clock", "question", "user", "star"]),
};
export const surveyJunctions = {
  ...cornered("vote", "投票", VOTE, ["search", "view", "down", "question", "edit","plus", "check", "x", "alert", "lock", "clock", "user"]),
  ...cornered("exam", "試験", EXAM, ["down", "question","yen", "view", "return", "ai","plus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "user"]),
  ...cornered("basket", "かご", BASKET, ["yen", "lock", "alert", "search","plus", "minus", "check", "x", "heart", "clock"]),
};
