// 「物+状態」の組の追加分(写しと履歴、食事と休憩、暮らしの設備、作業と掲示)。印と言葉は combos.mjs のものを使う
import { dot, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const COPIES = line("M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1M8.5 20V10a2 2 0 0 1 2-2H19a2 2 0 0 1 2 1.5");
const PAST = line("M3 4v5h5M4 9a9 9 0 0 1 16.5 .5M3 13a9 9 0 0 0 6.5 7.6M12 7v4");
const REPOSITORY = line("M9 17H6.5a2.5 2.5 0 0 0 0 5H9M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v7M8 6v.01M8 10v.01");
const NEWS = line("M9 20H5a2 2 0 0 1-2-2V3h15v6M18 7h3v2M7 7h7M7 11h4M7 15h2");
const SONGS = line("M3 4h8M3 9h7M3 14h5M19 8V2l3 1.5") + dot(17.5, 8, 2);
export const recordTrios = {
  ...cornered("copy", "写し", COPIES, ["plus", "minus", "check", "x", "alert", "lock", "edit", "linked"]),
  ...cornered("history", "履歴", PAST, ["plus", "check", "x", "alert", "search", "lock", "star", "down"]),
  ...cornered("repository", "リポジトリ", REPOSITORY, ["plus", "minus", "check", "x", "alert", "search", "lock", "star", "sync", "down", "up", "user"]),
  ...cornered("newspaper", "新聞", NEWS, ["plus", "check", "x", "alert", "search", "clock", "star", "yen"]),
  ...cornered("playlist", "再生リスト", SONGS, ["plus", "minus", "check", "x", "heart", "search", "clock", "lock", "edit", "play"]),
};

const MUG = line("M3 8h14v1M3 8v7a5 5 0 0 0 5 5h1M7 2v2.5M12 2v2.5M17 8.5h1a3 3 0 0 1 3 1");
const CUTLERY = line("M3 2v5a3 3 0 0 0 6 0V2M6 2v19M18 9V2c-3 1-5 4-5 8");
const TENT = line("M9.5 20H2L12 4l4 6M12 4l-1.5-2M12 4l1.5-2M8.5 20l2-4");
const STEIN = line("M9 21H5V8h11v1M5 8a2.5 2.5 0 0 1 0-5h1a4 4 0 0 1 7 0h2a2.5 2.5 0 0 1 1 5M9 12v5M16 9.5h4");
const CLOCHE = line("M2 15h8M4 15a8 8 0 0 1 14-5M12 7V4M10 3.5h4M2 19h7");
export const mealTrios = {
  ...cornered("coffee", "コーヒー", MUG, ["plus", "check", "x", "heart", "search", "clock", "star", "yen"]),
  ...cornered("meal", "食事", CUTLERY, ["plus", "minus", "check", "x", "alert", "heart", "search", "clock", "star", "yen", "user"]),
  ...cornered("tent", "キャンプ場", TENT, ["plus", "check", "x", "heart", "search", "clock", "star", "yen"]),
  ...cornered("beer", "ビール", STEIN, ["plus", "check", "x", "heart", "clock", "star", "yen"]),
  ...cornered("dish", "料理", CLOCHE, ["plus", "check", "x", "heart", "search", "clock", "star", "yen", "bell"]),
};

const DROPLET = line("M9.5 20.5A7 7 0 0 1 5 14c0-5 7-12 7-12s5 5 6.5 8M8.5 14a4 4 0 0 0 1.5 3");
const BLAZE = line("M9.5 21A7.5 7.5 0 0 1 4 14c0-5 6-6 6-12 4 2 6.5 5 7 7.5M9 15c-.5-2 1-3 2-4");
const SOLAR = line("M9 16H2L5 4h14l1.5 5M12 4l-1.5 8M3.5 10h9M6 16v5M3.5 21h6");
const PANE = line("M9 21H4V3h16v6M12 3v7M4 12h6M2 21h7");
const RECYCLING = line("M9.5 20H5a2 2 0 0 1-1.7-3L6 12M2.5 12.5 6 12l1.5 3.5M8 8l2.5-4.5a2 2 0 0 1 3 0L16 8M17 4.5 16 8l-3.5-.5");
export const homeTrios = {
  ...cornered("water", "水道", DROPLET, ["plus", "minus", "check", "x", "alert", "clock", "lock", "yen", "search"]),
  ...cornered("flame", "ガスの火", BLAZE, ["plus", "minus", "check", "x", "alert", "clock", "lock", "yen"]),
  ...cornered("solar", "太陽光発電", SOLAR, ["plus", "check", "x", "alert", "clock", "cog", "yen", "up"]),
  ...cornered("window", "窓", PANE, ["plus", "check", "x", "alert", "clock", "lock", "cog"]),  ...cornered("recycle", "再資源化", RECYCLING, ["plus", "check", "x", "alert", "clock", "yen"]),
};

const BOARD = line("M2 3h20M9 17H4V3M20 3v6M8 8h7M8 12h2M8 17l-3 5");
const HORSESHOE = line("M9.5 19.6A9 9 0 0 1 3 11V3h5v8a4 4 0 0 0 2 3.5M3 7h5M16 9V3h5v6M16 7h5");
const RACK = line("M4 2v20M20 2v7M4 9h13M4 17h5M8 9V4h4v5M16 9V6");
const RADIO = line("M9 20H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h14M6 9l12-6M6 16h3") + dot(7, 12.5, 1);
const HAMMER = line("M4 3h10l6 3v3h-6M4 3v5h5M9 8v13M13 8v2");
const ROLLER = line("M3 3h14v5H3ZM17 5.5h4V9H8v4M6 13h4v8H6Z");
export const workTrios = {
  ...cornered("book", "蔵書", line("M20 9V3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h2M4 18a3 3 0 0 1 3-3h2"), ["lock", "key", "down", "up", "star", "edit", "clock", "view", "linked", "ai", "return"]),
  ...cornered("cloud", "クラウドの領域", line("M9 19H7A5 5 0 0 1 6.3 9 6 6 0 0 1 17.6 8.2 5 5 0 0 1 21 10.5"), ["cog", "clock", "star", "edit", "search", "linked", "view"]),
  ...cornered("whiteboard","ホワイトボード", BOARD, ["lock", "star", "alert", "down", "view", "question","ai", "plus", "check", "x", "search", "clock", "edit", "user", "linked"]),
  ...cornered("magnet", "集客", HORSESHOE, ["plus", "check", "x", "star", "user", "yen", "up", "cog"]),
  ...cornered("shelf", "棚", RACK, ["plus", "minus", "check", "x", "alert", "search", "clock", "lock"]),
  ...cornered("radio", "ラジオ", RADIO, ["plus", "check", "x", "alert", "heart", "clock", "play"]),
  ...cornered("hammer", "大工仕事", HAMMER, ["plus", "check", "x", "alert", "clock", "yen", "user"]),
  ...cornered("roller", "塗装", ROLLER, ["plus", "check", "x", "alert", "clock", "yen", "user"]),};
