// 空模様、自然、街、食べ物の名詞と状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { circle, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const SUN = circle(10, 10, 3.5) + line("M10 2v1M10 17v1M2 10h1M4.5 4.5l.5 .5M15.5 4.5l-.5 .5M4.5 15.5l.5-.5M17 10h1");
const MOON_ARC = line("M10 20a9 9 0 0 1 2-17 7 7 0 0 0 8 7");
const TREE = circle(9, 8, 6) + line("M9 8v13M6 21h4M9 11l2-2");
const TORII = line("M2 4c6 1 12 1 18 0M4 9h14M6 5v16M16 5v5");
const PUMP = line("M3 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6M2 21h8M3 9h10M16 5l3 2v3");
const GOBLET = line("M4 3h9v5a4.5 4.5 0 0 1-9 0ZM8.5 13v8M5 21h5");
const CONE = line("M3 10h10L8 21ZM3 10a5 5 0 0 1 10 0");
const TURBINE = circle(9, 9, 1) + line("M9 7V2M10.5 10l4.5 2M7.5 10 3 13M9 13v8M6 21h4");

export const skyStates = {
  ...cornered("sun", "日差し", SUN, ["plus", "minus", "check", "alert", "clock", "bell", "ai"]),
  ...cornered("moon", "月明かり", MOON_ARC, ["plus", "minus", "check", "x", "clock", "bell", "star", "lock"]),
};
export const treeStates = cornered("tree", "樹木", TREE, ["plus", "minus", "check", "x", "alert", "search", "heart", "clock", "yen"]);
export const toriiStates = cornered("shrine", "神社", TORII, ["plus", "check", "search", "heart", "clock", "star", "yen", "alert"]);
export const pumpStates = cornered("gas-pump", "給油機", PUMP, ["plus", "check", "x", "alert", "search", "clock", "yen"]);
export const treatStates = {
  ...cornered("wine", "ワイン", GOBLET, ["plus", "minus", "check", "x", "search", "heart", "star", "clock", "yen"]),
  ...cornered("ice-cream", "アイス", CONE, ["plus", "minus", "check", "x", "search", "heart", "star", "yen"]),
};
export const turbineStates = cornered("wind-turbine", "風力発電", TURBINE, ["plus", "check", "x", "alert", "search", "clock", "cog", "yen"]);
