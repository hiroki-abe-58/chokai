// 「物+状態」の組の追加分(法務・住まい・家電・決済・記憶媒体・画像と文字の編集)。印と言葉は combos.mjs のものを使う
import { circle, dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const GAVEL = line("M13 2l7 7M6 9l5 5M14.5 3.5l-7 7M18.5 7.5 15 11M9 12l-7 7M3 22h6");
const SCALES = line("M12 2v8M4 5h16M5 5l-3 8a3 3 0 0 0 6 0L5 5M19 5l2 4M6 21h3");
const CABINET = line("M9.5 21H4V3h16v6M4 11h6M10 7h4M7.5 16h2");
const SAFE = line("M9.5 20H3V3h18v6M6 20v2M9 9l2-2") + circle(9, 9, 3);
export const lawPairings = {
  ...cornered("gavel", "審判", GAVEL, ["plus", "check", "x", "clock", "search", "user", "yen", "return"]),
  ...cornered("scales", "公平さ", SCALES, ["plus", "check", "x", "alert", "search", "user", "question"]),
};
export const storagePairings = {
  ...cornered("cabinet", "書庫", CABINET, ["plus", "check", "x", "search", "lock", "key", "user", "clock"]),
  ...cornered("safe", "金庫", SAFE, ["plus", "check", "x", "alert", "lock", "key", "clock", "user", "yen"]),
};

const SOFA = line("M9 18H3v-5a2 2 0 0 1 4 0v1h3M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2M5 18v2");
const ELEVATOR = line("M9.5 21H4V3h16v6M12 3v7M6.5 8 8 6l1.5 2M14.5 6 16 8l1.5-2");
const STAIRS = line("M9 20H2v-4h5v-4h5V8h5V4h5v5");
const FRIDGE = line("M9.5 21H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 9h14M9 5v1M9 12v3");
const AIRCON = line("M10 13H2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M6 9h10M5 17v1c0 1-1 1-1 3M9 17v4");
const WASHER = line("M9.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 7h16M10.5 17.7A4 4 0 1 1 14.6 11");
const PLUG = line("M8 2v5M15 2v5M4 7h15v2M5 7v4a6 6 0 0 0 5 6M9 17v5");
export const homePairings = {
  ...cornered("sofa", "家具", SOFA, ["plus", "minus", "check", "x", "search", "yen", "star", "heart"]),
  ...cornered("elevator", "エレベーター", ELEVATOR, ["check", "x", "alert", "clock", "lock", "cog"]),
  ...cornered("stairs", "階段", STAIRS, ["check", "x", "alert", "up", "down"]),
};
export const appliancePairings = {
  ...cornered("fridge", "冷蔵庫", FRIDGE, ["plus", "check", "alert", "search", "cog", "yen"]),
  ...cornered("air-conditioner", "エアコン", AIRCON, ["check", "x", "alert", "clock", "cog", "yen", "ai"]),
  ...cornered("washing-machine", "洗濯機", WASHER, ["check", "x", "alert", "clock", "cog", "play", "pause", "yen"]),
  ...cornered("plug", "電源プラグ", PLUG, ["plus", "check", "x", "alert", "clock", "cog", "yen"]),
};

const BANKNOTE = line("M9.5 18H2V5h20v4M5.5 11.5v.01M14.5 9.5a3 3 0 1 0-4 4.5");
const CALCULATOR = line("M9.5 22H5V2h14v7M9 6h6M9 11v.01M9 15v.01M13 11v.01M9 19v.01");
const CROWN = line("M9.5 19H5L2 6l5.5 4.5L12 4l3.5 6L22 6l-1 3");
export const moneyPairings = {
  ...cornered("banknote", "紙幣", BANKNOTE, ["plus", "minus", "check", "x", "up", "down", "clock", "return", "forward"]),
  ...cornered("calculator", "計算", CALCULATOR, ["plus", "check", "x", "alert", "yen", "ai", "question", "sync"]),
};
export const memberPairings = cornered("crown", "上位プラン", CROWN, ["plus", "check", "x", "up", "lock", "clock", "yen", "user"]);

const SIM = line("M9.5 22H5V2h9l5 5v2M9.5 14H9v-4h5");
const MEMORY_CARD = line("M9.5 22H5V6l4-4h10v7M10 6v3M13 6v3M16 6v3");
const DRIVE = line("M9.5 20H2v-7l3-9h14l2 5M2 13h8M6 16.5v.01");
const PASSWORD = line("M9.5 18H2V7h20v3M5.5 12.5v.01M9 12.5v.01");
const FEED = line("M4 4a17 17 0 0 1 15 6M4 11a9 9 0 0 1 6 3") + dot(5.5, 18.5, 1.8);
export const mediaPairings = {
  ...cornered("sim-card", "SIM カード", SIM, ["plus", "check", "x", "alert", "lock", "sync"]),
  ...cornered("memory-card", "メモリーカード", MEMORY_CARD, ["plus", "check", "x", "alert", "lock", "down", "search"]),
  ...cornered("drive", "記憶装置", DRIVE, ["plus", "minus", "check", "x", "alert", "search", "lock", "sync", "down", "up", "cog"]),
  ...cornered("rss", "購読", FEED, ["plus", "minus", "check", "x", "alert", "bell", "search", "clock"]),
};
export const secretPairings = cornered("password", "暗証番号", PASSWORD, ["plus", "check", "x", "alert", "edit", "lock", "clock", "sync", "view", "question"]);

const CROP = line("M6 2v15a1 1 0 0 0 1 1h3M2 6h15a1 1 0 0 1 1 1v2");
const LETTER = line("M3 7V4h16v3M11 4v16M8 20h3");
const QUOTE = line("M9 5H3v6h6ZM9 11c0 3-1.5 5-4 6M20 10V5h-6v6");
export const cropPairings = cornered("crop", "切り抜き", CROP, ["ai", "plus", "check", "x", "lock", "user", "return"]);
export const letterPairings = cornered("text", "文字", LETTER, ["ai", "plus", "minus", "check", "x", "alert", "search", "lock", "edit", "cog", "linked"]);
export const quotePairings = cornered("quote", "引用", QUOTE, ["ai", "plus", "check", "x", "search", "linked", "question", "user"]);

const THERMOMETER = line("M8 14V5a3 3 0 0 1 6 0v5M8 14a5 5 0 0 0 1 8M11 8v7M18 3h3M18 7h2");
const STETHOSCOPE = line("M5 3H3v6a5 5 0 0 0 10 0V3h-2M8 14c0 3 .5 5 2 6") + circle(19, 7, 2);
export const healthPairings = {
  ...cornered("thermometer", "体温", THERMOMETER, ["plus", "check", "alert", "clock", "question", "bell"]),
  ...cornered("stethoscope", "診察", STETHOSCOPE, ["plus", "check", "x", "alert", "clock", "search", "user", "yen", "question"]),
};

const CHARGER = line("M9.5 21H4V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v5M10 6l-2 4h3l-2 4M18 4l3 3v2");
const LEAF = line("M3 21c1-5 4-9 9-12M9.5 18C5 18 3 14 5 10 8 4 14 3 21 3c0 3 0 5-1 7");
export const energyPairings = {
  ...cornered("ev-charger", "充電スタンド", CHARGER, ["plus", "check", "x", "alert", "search", "clock", "yen", "lock"]),
  ...cornered("leaf", "環境への配慮", LEAF, ["plus", "check", "x", "alert", "search", "star"]),
};
const CAKE = line("M9.5 21H3V11h17M3 15c1.5 0 1.5 2 3 2s1.5-2 3-2M6 11V7M12 11V7M18 9V7M6 3v.01M12 3v.01M18 3v.01");
export const partyPairings = cornered("cake", "誕生日", CAKE, ["plus", "check", "bell", "clock", "user", "heart"]);
