// 「物+状態」の組の追加分(整理の道具・勤怠と採用・土地・機器・学習の素材)。印と言葉は combos.mjs のものを使う
import { circle, dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

// 整理の道具
const BELL = line("M9 18H3c2-2 3-4 3-8a6 6 0 0 1 12 0M12 4V2M8 21h2");
const FLAG = line("M6 22V2l14 6-4 1.5M6 14l4-1.5");
const ARCHIVE = line("M2 4h20v5H2ZM4 9v11h5M9 13h1");
const TRASH = line("M3 6h18M9 6V3h6v3M5 6l1 15h3M10 10v3M19 6v3");
const PAPERCLIP = line("M19 9l1-1a4 4 0 0 0-6-6L4 12a5 5 0 0 0 5 8M16 6l-8 8a1.5 1.5 0 0 0 2 2");
const FUNNEL = line("M3 4h18l-5 6M3 4l6 8v8M9 20l1-.5");
const SLIDERS = line("M3 6h6M15 6h6M3 12h2M3 18h6") + circle(12, 6, 2.5) + circle(7.5, 12, 2);

// 学習と加工の素材
const DATASET = line("M9 20H3V4h18v5M3 9h6M9 4v11M3 15h6M15 4v5") + dot(6, 6.5, 0.8);
const MASK = line("M9 21H3V3h18v6M3 15 15 3M3 9l6-6M7 17l3-3");
const PRESET = line("M9 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v5M8 7v7M13 7v2M6 12h4");

// 勤怠と採用
const SHIFT = line("M9 21H3V4h18v5M3 9h18M8 2v4M16 2v4M6 13h4M6 17h2");
const TIMECARD = line("M9 21H3V10h18M7 10V2h10v8M10 5.5h4M7 14h3M7 17.5h1");
const SALARY = line("M9 21c-5 0-6-3-6-6 0-4 3-6 5-8h7c1 1 2 2 3 3M8 7 6 3h11l-2 4M7 13h3M7 16h1");
const PALM = line("M9 21c0-5 0-8 2-12M11 9C8 5 5 6 3 9c3-1 6-1 8 0 0-4-2-6-5-7 5 0 6 3 5 7 2-4 6-5 9-2-4-1-7 0-9 2");
const INTERVIEW = circle(6, 6, 3) + line("M2 20v-5a4 4 0 0 1 8-1M13 3h8v6h-5l-3 2Z");
const CHECKUP = line("M9 21H4V4h4M16 4h4v5M8 2h8v4H8ZM7 12h2l1-2 1 3");

// 土地と設備
const LAND = line("M9 18 2 14l10-6 9 4M2 14v3l7 4M12 8V2l5 2-5 2");
const GARAGE = line("M9 21H2V9l10-6 10 6M6 12h9M6 15h4M6 18h3");
const TOILET_SIGN = circle(7, 4, 2) + circle(17, 4, 2) + line("M4 9h6v6M5 9v6l1 6h3M14 9h6");

// 機器
const TV = line("M9 18H2V6h20v3M8 2l4 4 4-4M6 22h3");
const SPEAKER = line("M9 22H5V2h14v7M12 6h.01") + circle(12, 11, 2.5);
const HEADPHONES = line("M3 18v-5a9 9 0 0 1 18-3M3 14h4v7H5a2 2 0 0 1-2-2Z");
const WATCH = line("M9 18a7 7 0 1 1 9-9M8 6l1-4h6l1 4M8 18l1 4M12 8v4l-2 1");
const GAMEPAD = line("M9 17l-2 2c-2 2-5 1-5-2l1-7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 3M8 9v5M5.5 11.5h5M16 9h.01");
const KEYBOARD = line("M9 18H2V6h20v3M6 10h.01M10 10h.01M14 10h.01M6 14h4");
const CUP = line("M9 20H7a3 3 0 0 1-3-3V8h14v1M18 8h1a3 3 0 0 1 3 2M8 2v3M13 2v3");

export const sortingTandems = {
  ...cornered("bell", "お知らせ", BELL, ["minus", "check", "x", "alert", "clock", "pause", "cog"]),
  ...cornered("flag", "旗の目印", FLAG, ["plus", "minus", "check", "x", "alert", "star"]),
  ...cornered("archive", "保管箱", ARCHIVE, ["down", "up", "alert", "user","plus", "check", "x", "search", "lock", "return", "clock", "view"]),
  ...cornered("trash", "ごみ箱", TRASH, ["check", "x", "alert", "clock", "return", "search", "lock"]),
  ...cornered("attachment", "添付", PAPERCLIP, ["plus", "minus", "check", "x", "alert", "search", "view", "down"]),
  ...cornered("filter", "絞り込み条件", FUNNEL, ["ai", "clock", "alert", "user", "lock","plus", "minus", "check", "x", "edit", "star", "cog"]),
  ...cornered("sliders", "調整の設定", SLIDERS, ["plus", "check", "x", "lock", "star", "return", "ai"]),
};
export const materialTandems = {
  ...cornered("dataset", "学習データ", DATASET, ["clock", "user", "star", "sync", "cog","plus", "minus", "check", "x", "alert", "search", "lock", "edit", "down", "up", "view", "linked", "yen", "ai"]),
  ...cornered("preset", "設定の組", PRESET, ["plus", "check", "x", "search", "heart", "star", "edit", "down", "forward", "ai"]),
};
export const maskTandems = cornered("mask-area", "マスク範囲", MASK, ["plus", "minus", "check", "x", "edit", "lock", "view", "ai"]);
export const staffTandems = {
  ...cornered("shift", "勤務表", SHIFT, ["sync", "forward", "bell", "question", "star", "down","plus", "check", "x", "alert", "search", "lock", "edit", "clock", "user", "view", "ai"]),
  ...cornered("timecard", "打刻", TIMECARD, ["plus", "check", "x", "alert", "search", "edit", "clock", "user", "return"]),
  ...cornered("salary", "給料", SALARY, ["plus", "minus", "check", "x", "alert", "search", "lock", "clock", "up", "down", "yen"]),
  ...cornered("vacation", "休暇", PALM, ["plus", "minus", "check", "x", "alert", "clock", "user"]),
  ...cornered("interview", "面談", INTERVIEW, ["plus", "check", "x", "alert", "search", "edit", "clock", "star", "ai", "linked"]),
  ...cornered("checkup", "健康診断", CHECKUP, ["plus", "check", "x", "alert", "search", "clock", "view", "yen"]),
};
export const landTandems = {
  ...cornered("land", "土地", LAND, ["plus", "check", "x", "alert", "search", "heart", "star", "lock", "edit", "user", "yen", "view"]),
  ...cornered("garage", "車庫", GARAGE, ["plus", "check", "x", "alert", "search", "lock", "clock", "yen"]),
  ...cornered("restroom", "お手洗い", TOILET_SIGN, ["check", "x", "alert", "search", "clock"]),
};
export const gearTandems = {
  ...cornered("tv", "テレビ", TV, ["plus", "check", "x", "alert", "play", "clock", "cog", "linked"]),
  ...cornered("speaker", "スピーカー", SPEAKER, ["plus", "check", "x", "alert", "cog", "linked"]),
  ...cornered("headphones", "ヘッドホン", HEADPHONES, ["plus", "check", "x", "alert", "play", "linked"]),
  ...cornered("watch", "腕時計", WATCH, ["plus", "check", "x", "alert", "cog", "sync", "linked"]),
  ...cornered("gamepad", "ゲーム機", GAMEPAD, ["plus", "check", "x", "alert", "play", "clock", "cog"]),
  ...cornered("keyboard", "キーボード", KEYBOARD, ["plus", "check", "x", "alert", "cog", "linked"]),
};
export const cafeTandems = cornered("cafe", "喫茶", CUP, ["plus", "check", "x", "search", "heart", "clock", "star", "yen"]);
