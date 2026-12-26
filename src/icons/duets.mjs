// 「物+状態」の組の追加分(研修と表彰、リフォーム、規約、撮影と編集、画像生成、集計)。印と言葉は combos.mjs のものを使う
import { circle, dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const MORTARBOARD = line("M16 11l-4 2L1 8l11-5 11 5v2M5 10v6c1 2 3 3 5 3");
const MEDAL = circle(9, 8, 6) + line("M5 13 4 22l5-3M8 6l1.5-1v6");
const TARGET = line("M10 21A9 9 0 1 1 21 10M10 16a5 5 0 1 1 6-6") + dot(11, 11, 1.5);
export const growthDuets = {
  ...cornered("training", "研修", MORTARBOARD, ["ai", "plus", "minus", "check", "x", "alert", "search", "clock", "star", "user", "yen", "bell", "question", "view"]),
  ...cornered("medal", "メダル", MEDAL, ["plus", "check", "x", "clock", "star", "user", "yen", "lock"]),
};
export const aimDuets = cornered("target", "ねらい", TARGET, ["star", "lock", "linked", "view", "yen","ai", "plus", "minus", "check", "x", "alert", "search", "edit", "clock", "user"]);

const ROLLER = line("M3 3h14v5H3ZM17 5h4v6H8v3M6 14h4v8H6Z");
const BATH = line("M2 10h20M3 10v5a5 5 0 0 0 5 5h1M5 20v2M5 10V5a2 2 0 0 1 5 0");
export const renewalDuets = {
  ...cornered("renovation", "リフォーム", ROLLER, ["ai", "plus", "check", "x", "alert", "search", "clock", "user", "yen", "star", "question"]),
  ...cornered("bath", "お風呂", BATH, ["plus", "check", "x", "alert", "clock", "cog"]),
};

const SCROLL = line("M9 20H6a3 3 0 0 1-3-3v-1h5M6 16V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3h-4M17 8V5M10 8h3M10 12h1");
export const termsDuets = cornered("terms", "規約", SCROLL, ["ai", "plus", "check", "x", "alert", "search", "lock", "edit", "clock", "view", "question"]);

const BOLT = line("M10 21l1-7H3L13 2l-1 7h8");
const DROPPER = line("M14 4l2-2a3 3 0 0 1 4 4l-2 2M11 5l6 6M13 8l-9 9-1 4 4-1 3-3");
export const flashDuets = cornered("flash", "フラッシュ", BOLT, ["ai", "plus", "check", "x", "alert", "lock", "cog", "clock"]);
export const dropperDuets = cornered("eyedropper", "採取した色", DROPPER, ["ai", "plus", "minus", "check", "x", "search", "heart", "lock"]);

const SCISSORS = circle(5, 6, 3) + circle(5, 18, 3) + line("M7.5 8 11 11M7.5 16 19 5");
const DIAMOND = line("M10 20 2 12 12 2l8 8");
export const cutDuets = {
  ...cornered("scissors", "カット", SCISSORS, ["ai", "plus", "minus", "check", "x", "alert", "search", "lock", "sync", "return"]),
  ...cornered("keyframe", "キーフレーム", DIAMOND, ["ai", "plus", "minus", "check", "x", "lock", "edit", "clock", "linked"]),
};

const DIE = line("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4") + dot(8, 8, 1.5) + dot(16, 7.5, 1.5) + dot(8, 16, 1.5);
const FIGURE = circle(11, 5, 3) + line("M3 9l8 3 8-3M11 12v3l-4 6");
export const seedDuets = {
  ...cornered("seed", "シード値", DIE, ["plus", "check", "x", "search", "lock", "edit", "sync", "star", "linked"]),
  ...cornered("pose", "ポーズ", FIGURE, ["ai", "plus", "minus", "check", "x", "search", "lock", "edit", "linked"]),
};

const PIE = line("M9 21A9 9 0 0 1 9 4v8h1M13 2v7h8a8 8 0 0 0-8-7Z");
export const pieDuets = cornered("pie-chart", "内訳", PIE, ["ai", "plus", "check", "x", "alert", "search", "edit", "clock", "star", "down"]);

const COOKIE = line("M10 21a9 9 0 0 1 2-18 4 4 0 0 0 4 4 4 4 0 0 0 4 3") + dot(8, 9, 1.5) + dot(7, 15, 1.5) + dot(12, 11, 1);
export const cookieDuets = cornered("cookie", "クッキー", COOKIE, ["plus", "check", "x", "alert", "search", "lock", "cog", "question"]);
