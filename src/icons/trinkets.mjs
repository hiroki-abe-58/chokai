// 宝石、花、帽子、指輪、道具、食パン、空模様などと状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const GEM = line("M10 20 2 9l4-6h10l4 6M2 9h13M11 3 7 9l3 7");
const TULIP = line("M4 3l2.5 3L9 3l2.5 3L14 3v6a5 5 0 0 1-10 0ZM9 14v7M9 20c-3 0-5-1-6-3");
const HAT = line("M5 15V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3M2 16h8M5 11h7");
const RING_BAND = line("M10 21a6 6 0 1 1 2-11M6 6l2-3h4l2 3-4 3Z");
const BUCKET = line("M10 21H6L4 9h15M4 9a7.5 7 0 0 1 15 0");
const LADDER = line("M5 2v20M14 2v8M5 6h9M5 11h6M5 16h4");
const BOLT_SHAPE = line("M9 21l1-7H3L13 2l-1 7h6");
const DIE = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4") + dot(7.5, 7.5, 1.5) + dot(16, 7.5, 1.5) + dot(7.5, 16, 1.5);
const DART = line("M10 18l-2-6-6-3L21 2l-4 8M8 12l7-6");
const LOAF = line("M9.5 20H5v-9a3.5 3.5 0 0 1 0-7h13a3.5 3.5 0 0 1 2 6M9 9v3");
const FLAKE = line("M10 2v18M2 6.5l12 7M18 6.5 2 15.5M7 3l3 3 3-3M7 19l3-3");
const RAIN = line("M9 13H6a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5-1A3.5 3.5 0 0 1 20 9M5 17l-1 3M9 17l-1 3");

export const jewelStates = {
  ...cornered("gem", "宝石", GEM, ["plus", "minus", "check", "x", "search", "heart", "star", "lock", "yen"]),
  ...cornered("ring", "指輪", RING_BAND, ["plus", "check", "x", "search", "heart", "star", "yen"]),
  ...cornered("hat", "帽子", HAT, ["plus", "minus", "check", "x", "search", "heart", "star", "yen"]),
};
export const flowerStates = cornered("flower", "花", TULIP, ["plus", "minus", "check", "x", "search", "heart", "star", "clock", "yen", "alert"]);
export const diceStates = cornered("dice", "さいころ", DIE, ["plus", "minus", "check", "x", "lock", "star", "sync", "question"]);
export const planeStates = cornered("paper-plane", "紙飛行機", DART, ["plus", "check", "x", "alert", "search", "clock", "lock", "ai", "sync", "bell"]);
export const loafStates = cornered("bread", "食パン", LOAF, ["plus", "minus", "check", "x", "search", "heart", "star", "clock", "yen"]);
export const chorePieces = {
  ...cornered("bucket", "バケツ", BUCKET, ["plus", "minus", "check", "x", "alert", "search", "lock", "cog", "sync"]),
  ...cornered("ladder", "はしご", LADDER, ["plus", "check", "x", "alert", "search", "lock"]),
};
export const heavenStates = {
  ...cornered("lightning", "稲妻", BOLT_SHAPE, ["plus", "minus", "check", "x", "alert", "search", "clock", "lock", "cog", "bell", "yen", "ai"]),
  ...cornered("snow", "雪模様", FLAKE, ["plus", "minus", "check", "alert", "clock", "bell", "search"]),
  ...cornered("rain", "雨模様", RAIN, ["plus", "check", "alert", "clock", "bell", "search"]),
};
