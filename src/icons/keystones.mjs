// 画面の部品、開発、言葉、暮らしの名詞と状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { circle, dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const BRANCH = circle(6, 5, 2.5) + circle(6, 19, 2.5) + circle(17, 5, 2.5) + line("M6 8v8M14 6c-4 0-8 3-8 7");
const FRAME = line("M6 2v19M2 6h20M17 2v7M2 17h7");
const MODAL = line("M9.5 21H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4M9 16H6V7h12v2M9 11h1");
const FIELD = line("M9.5 18H2V6h20v3M6 10v4");
const DROPDOWN = line("M10 9H3V3h18v6M14 5l1.5 1.5L17 5M3 13h6M3 17h5M3 21h5");
const SIDEBAR = line("M9.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M8 4v16M12 8h5");
const TRANSLATION = line("M2 5h10M7 3v2M10 5c-1 4-4 7-8 9M4 9c1 2 3 4 5 5M14 9l3-6 3 6M15 7h4");
const LYRICS = line("M3 4h6M3 9h5M3 14h5M3 19h5M16 8V2l4 2") + dot(14, 8, 2);
const FISH = line("M9 16c-3-1-5-3-7-5 4-6 9-7 14-2l5-4v5") + dot(7, 10, 1.2);
const ANCHOR = circle(9, 4.5, 2.5) + line("M9 7v14M5 11h8M2 14c1 4 4 7 7 7");
const SIGNPOST = line("M9 2v2M9 10v11M3 4h12l4 3-4 3H3ZM6 21h4");
const OUTLET = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M9 7v4M14 7v3");

export const branchStates = cornered("branch", "枝分かれ", BRANCH, ["plus", "minus", "check", "x", "alert", "search", "edit", "lock", "clock", "user", "star", "view"]);
export const screenPieces = {
  ...cornered("frame", "枠組み", FRAME, ["plus", "minus", "check", "x", "search", "edit", "lock", "star", "linked", "ai"]),
  ...cornered("modal", "重ねた小窓", MODAL, ["plus", "minus", "check", "x", "alert", "question", "edit", "cog"]),
  ...cornered("input", "入力欄", FIELD, ["plus", "minus", "check", "x", "alert", "search", "lock", "question", "ai", "view"]),
  ...cornered("dropdown", "選択欄", DROPDOWN, ["plus", "check", "x", "alert", "search", "edit", "lock", "cog"]),
  ...cornered("sidebar", "袖の欄", SIDEBAR, ["plus", "minus", "check", "x", "edit", "lock", "cog", "search"]),
};
export const wordStates = {
  ...cornered("translation", "訳文", TRANSLATION, ["plus", "check", "x", "alert", "search", "edit", "ai", "user", "clock", "star", "sync", "view"]),
  ...cornered("lyrics", "歌詞", LYRICS, ["plus", "check", "x", "search", "edit", "ai", "clock", "star", "sync", "view"]),
};
export const seaStates = {
  ...cornered("fish", "魚", FISH, ["plus", "minus", "check", "x", "search", "heart", "yen"]),
  ...cornered("anchor", "いかり", ANCHOR, ["plus", "check", "x", "alert", "search", "lock", "linked"]),
};
export const signStates = cornered("signpost", "道しるべ", SIGNPOST, ["plus", "minus", "check", "x", "alert", "search", "edit", "star", "question"]);
export const outletStates = cornered("outlet", "コンセント", OUTLET, ["plus", "check", "x", "alert", "clock", "cog", "lock"]);
