// 雨具、びん、山、剣、ヨットと状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const UMBRELLA = line("M2 11a9 9 0 0 1 18 0H2ZM11 2v1M9 12v6a2 2 0 0 1-4 0");
const BOTTLE = line("M7 2h6M8 2v4l-3 4v9a2 2 0 0 0 2 2h2M12 2v4l2 3M5 13h4");
const PEAK = line("M9 20H2L11 4l5 7M8 10l3 2 2-3");
const SWORD = line("M20 2l-9 9M20 2h-5L6 11l3 4M4 10l7 7M7 15l-4 5");
const SAILBOAT = line("M11 2v12M11 3l6 7M8 5 3 14h7M2 17h8l-1 4H5Z");

export const weatherGear = cornered("umbrella", "傘", UMBRELLA, ["plus", "minus", "check", "x", "alert", "search", "bell", "clock", "yen"]);
export const bottleStates = cornered("bottle", "びん", BOTTLE, ["plus", "minus", "check", "x", "alert", "search", "heart", "star", "yen"]);
export const peakStates = cornered("mountain", "山", PEAK, ["plus", "check", "alert", "search", "heart", "clock", "star", "lock"]);
export const swordStates = cornered("sword", "剣", SWORD, ["plus", "minus", "check", "x", "search", "lock", "star", "up", "yen"]);
export const sailStates = cornered("boat", "ヨット", SAILBOAT, ["plus", "check", "x", "alert", "search", "clock", "yen", "user"]);
