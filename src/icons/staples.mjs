// 制作と集客の主要な名詞(絵コンテ、見出し画像、割引券など)と状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { circle, dot, line, ring, solid } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const STORYBOARD = line("M10 11H3V3h7ZM14 9V3h7v6M3 15h6M3 19h5");
const THUMBNAIL = line("M9.5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4M2 21h7") + solid("M10 6v6l5-3Z");
const COUPON = line("M9.5 19H2V5h11a2 2 0 0 0 4 0h5v4M5 15l5-6") + dot(5.5, 9.5, 1.2) + dot(9.5, 14.5, 1.2);
const PIPELINE = circle(5, 5, 2.5) + circle(18, 5, 2.5) + circle(5, 18, 2.5) + line("M8 5h7M5 8v7M7 7l4 4");
const SURVEY = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M12 8h5M12 12h.01") + ring(7.5, 8, 1) + dot(7.5, 14, 1.5);
const LENS_GLASS = line("M10 20.8A9 9 0 1 1 20.8 10M9.5 15.5A4.5 4.5 0 1 1 15.5 9.5");
const PANEL = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 6v12M12 6v4M17 6v2") + dot(7, 10, 2) + dot(12, 8, 2);

export const boardStates = cornered("storyboard", "絵コンテ", STORYBOARD, ["plus", "minus", "check", "x", "alert", "search", "edit", "clock", "user", "ai", "view", "lock", "star", "down", "linked"]);
export const thumbnailStates = cornered("thumbnail", "見出し画像", THUMBNAIL, ["plus", "check", "x", "alert", "search", "edit", "star", "ai", "view", "down", "up", "lock"]);
export const couponStates = cornered("coupon", "割引券", COUPON, ["plus", "check", "x", "alert", "search", "edit", "clock", "star", "user", "lock", "forward", "bell"]);
export const flowStates = cornered("pipeline", "処理の流れ", PIPELINE, ["plus", "check", "x", "alert", "search", "edit", "clock", "cog", "user", "lock", "play", "pause", "sync", "ai", "view"]);
export const surveyStates = cornered("survey", "調査票", SURVEY, ["plus", "check", "x", "alert", "search", "edit", "clock", "user", "forward", "view", "ai", "lock", "down"]);
export const lensStates = cornered("lens", "レンズ", LENS_GLASS, ["plus", "check", "x", "alert", "search", "cog", "star", "sync", "lock"]);
export const mixerStates = cornered("adjustment", "調整つまみ", PANEL, ["plus", "minus", "check", "x", "lock", "star", "ai", "sync", "clock", "down", "up"]);
