// 「物+状態」の組の追加分。印と言葉は combos.mjs のものを使い、ここでは右下を空けた物の絵だけを描く
import { circle, dot, line, solid, star } from "../parts.mjs";
import { cornered } from "./combos.mjs";
import { CUT_PARCEL } from "./logistics.mjs";
import { CUT_MAIL } from "./messages.mjs";

const GIFT = line("M9.5 21H4V11M3 7h18v3M3 7v4h7M12 7v3M12 7C8 7 6 2 9 2s3 5 3 5 0-5 3-5 1 5-3 5");
const TRAIN = line("M10 17H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4M4 10h14M8 14h.01M8 17l-3 4");
const FLIGHT = line("M2 8l3-1 3 2 4-2-5-4 2-1 8 3 3-1c3-1 4 2 1 3L8 13 4 12Z");
const BED = line("M2 20V5M2 17h8M2 12h8M10 12V8h8a4 4 0 0 1 4 3") + circle(6, 8, 1.5);
const LAPTOP = line("M4 15V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M4 15h6M2 19h8");
const TABLET = line("M9.5 22H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M9 18h1");
const TERMINAL = line("M9.5 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M6 8l3 3-3 3");
const CODE = line("M8 5 2 12l6 7M16 4l5 6M13 4l-3 11");
const LINK = line("M9 12a4 4 0 0 0 6-1l4-3a4 4 0 0 0-6-6l-1 1M12 8a4 4 0 0 0-6 1l-3 3a4 4 0 0 0 5 6");
const BULB = line("M10 18H9v-2c0-2-4-3-4-7a7 7 0 0 1 14 0v1M9 22h1");
const PAW = solid("M10 19c-4 2-7-1-5-4 1-2 3-5 6-5Z") + dot(4, 9, 2) + dot(9, 5, 2.2) + dot(15, 5, 2.2);
const CLINIC = line("M9.5 21H3V8h5V3h8v5h5v2M12 5.5v4M10 7.5h4M7 13h.01M7 17h.01");
const STORE = line("M10 21H4V10M2 9l2-6h16l2 6ZM8 9V3M16 9V3");
const COIN = line("M20.9 10A9 9 0 1 0 10 20.9M8.5 6.5l3 4 3-4M11.5 10.5V13M9 10.5h5");
const SLIDES = line("M9.5 16H3V4M2 4h20M21 4v6M12 4V2M9 16l-3 5M7 12v-1M11 12V8M15 9V8");
const SONG = line("M8 17V5l11-3v8") + circle(5.5, 17.5, 2.5);
const PALETTE = line("M10 21A9.5 9.5 0 1 1 21.4 10") + dot(7, 10, 1.5) + dot(11, 6.5, 1.5) + dot(16, 7.5, 1.5) + dot(7.5, 15, 1.5);
const MODEL = line("M9.5 20 3 16.5v-9L12 3l9 4.5V10M3 7.5l9 4.5M12 12l9-4.5M9.5 20V11");
const PROMPT = line("M9.5 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5") + solid(star(9, 10, 5));
const MEDICINE = line("M9.5 21H4V7h15v3M3 3h17v4H3ZM10 10v4M8 12h4");
const FORM = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M7 7h10v4H7ZM7 16h2");
const LESSON = line("M12 4 1 9l11 5 11-5ZM6 12v5l4 2");
const BUS = line("M9.5 18H4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 11h16M8 14.5h.01M6 18v3");
const CHAT_BOT = line("M9.5 18H7l-4 3V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4") + solid(star(10, 10, 4));
const SEAT = line("M5 10V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M9.5 19H3v-5a2 2 0 0 1 4 0v1h3M6 19v2");
const DESK = line("M2 8h20v2M4 8v12M4 14h6M8 8V4h5v4");

export const mailPairs = cornered("mail", "メール", CUT_MAIL, ["minus", "question", "linked", "sync", "cog", "key", "yen", "view", "forward", "return", "ai","heart", "edit", "star", "down", "user"]);
export const parcelPairs = cornered("package", "小包", CUT_PARCEL, ["edit", "star", "down", "up", "sync", "question", "bell", "ai", "view", "linked","yen", "forward", "return", "alert", "lock", "heart", "user"]);
export const giftPairs = cornered("gift", "贈り物", GIFT, ["yen", "alert", "edit", "forward","plus", "check", "x", "heart", "clock", "search", "user"]);
export const tripPairs = {
  ...cornered("train", "列車の便", TRAIN, ["user", "star", "heart", "question", "bell","yen", "check", "x", "alert", "search", "clock"]),
  ...cornered("bus", "バスの便", BUS, ["user", "star", "heart", "question", "bell","yen", "check", "x", "alert", "search", "clock"]),
  ...cornered("flight", "航空便", FLIGHT, ["yen", "plus", "check", "x", "alert", "search", "clock"]),
  ...cornered("bed", "宿泊先", BED, ["yen", "plus", "check", "x", "search", "heart", "clock", "user"]),
  ...cornered("seat", "座席", SEAT, ["yen", "plus", "check", "x", "search", "lock", "user"]),
};
export const devicePairs = {
  ...cornered("laptop", "ノートパソコン", LAPTOP, ["cog", "view", "linked", "sync", "down", "key","forward", "return", "yen", "plus", "check", "x", "alert", "lock", "edit", "clock", "search", "user"]),
  ...cornered("tablet", "タブレット", TABLET, ["search", "view", "cog", "clock", "down", "linked", "yen","plus", "check", "x", "alert", "lock", "user"]),
};
export const codePairs = {
  ...cornered("terminal", "コマンド", TERMINAL, ["cog", "user", "linked", "star", "play", "key","ai","plus", "check", "x", "alert", "lock", "clock", "search"]),
  ...cornered("code", "コード", CODE, ["view", "sync", "linked", "down", "up", "cog","ai","plus", "check", "x", "alert", "search", "lock", "heart", "edit", "clock", "star", "user"]),
  ...cornered("link", "リンク先", LINK, ["view", "user", "heart", "sync", "yen","plus", "check", "x", "alert", "search", "lock", "edit", "clock"]),
};
export const ideaPairs = cornered("idea", "着想", BULB, ["linked", "forward", "question", "clock", "yen","ai","plus", "check", "x", "search", "heart", "edit", "star", "user"]);
export const petPairs = cornered("pet", "ペット", PAW, ["plus", "check", "alert", "search", "heart", "clock"]);
export const clinicPairs = {
  ...cornered("hospital", "病院", CLINIC, ["yen", "plus", "check", "alert", "search", "heart", "clock"]),
  ...cornered("medicine", "お薬", MEDICINE, ["yen", "plus", "check", "x", "alert", "search", "clock"]),
};
export const storePairs = {
  ...cornered("store", "店舗", STORE, ["user", "view", "question", "lock", "cog", "linked","plus", "check", "x", "alert", "search", "heart", "clock", "star", "edit"]),
  ...cornered("coin", "支払い", COIN, ["plus", "minus", "check", "x", "alert", "search", "clock", "down", "up"]),
};
export const deskPairs = cornered("desk", "作業席", DESK, ["check", "x", "search", "clock", "user"]);
export const slidePairs = cornered("slides", "発表資料", SLIDES, ["lock", "star", "alert", "up", "linked", "search", "question","view", "forward", "play", "ai","plus", "check", "x", "edit", "clock", "down", "user"]);
export const songPairs = cornered("song", "曲", SONG, ["alert", "lock", "clock", "linked", "user", "view","play", "pause", "yen", "ai","plus", "minus", "check", "x", "search", "heart", "edit", "star", "down"]);
export const palettePairs = cornered("palette", "配色", PALETTE, ["linked", "view", "user", "up", "clock","ai","plus", "check", "x", "search", "lock", "heart", "edit", "star", "down"]);
export const modelPairs = cornered("model", "モデル", MODEL, ["user", "view", "forward", "play","linked", "yen", "cog", "sync", "key","plus", "check", "x", "alert", "search", "lock", "heart", "edit", "clock", "star", "down", "up"]);
export const promptPairs = {
  ...cornered("prompt", "生成の指示", PROMPT, ["alert", "down", "up", "linked", "view", "yen", "cog","plus", "check", "x", "search", "lock", "heart", "edit", "clock", "star", "user"]),
  ...cornered("ai-chat", "AI との会話", CHAT_BOT, ["linked", "clock", "alert", "cog","plus", "check", "x", "search", "lock", "edit", "star"]),
};
export const formPairs = cornered("form", "入力フォーム", FORM, ["linked", "cog", "question", "down", "star", "yen","view", "forward", "return", "ai","plus", "check", "x", "alert", "search", "lock", "edit", "clock", "user"]);
export const lessonPairs = cornered("lesson", "講座", LESSON, ["edit", "lock", "alert", "down", "forward","yen", "view", "play", "ai","plus", "check", "x", "search", "heart", "clock", "star", "user"]);
