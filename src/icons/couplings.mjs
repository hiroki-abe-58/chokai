// 「物+状態」の組の追加分(制作の素材・計算資源・建物・乗り物・暮らし)。印と言葉は combos.mjs のものを使う
import { circle, line } from "../parts.mjs";
import { spell } from "../lettering.mjs";
import { cornered } from "./combos.mjs";

// 制作の素材
const FONT = line("M3 19 9 4l3 8M5.5 13H11");
const BRUSH = line("M19 2l3 3-8 6-3-3ZM10 11c-4-1-6 1-6 4 0 2-1 4-2 4 3 2 6 1 7-1");
const ARTBOARD = line("M6 2v16H2M2 6h16v3M6 18h3M18 2v4h4");
const SCENE = line("M9 21H3V10h18M3 10V6l17-4 1 4L3 10M8 5l3 3M14 3l3 4");
const EFFECT = line("M2 16h7M2 20h5") + line(spell("FX", 8, 6, 1.6));
const TIMELINE = line("M2 3v18M6 5h9M19 5h2M6 11h4M6 17h2");
const FILM = line("M9 20H3V4h18v5M7 4v16M3 9h4M3 15h4M17 4v5");
const HASHTAG = line("M9 3 6 20M17 3l-1 6M4 8h16M3 15h6");
const CUBE = line("M9 20l-6-3V7l9-5 9 5v2M3 7l9 5 9-5M12 12v-.01");

// 計算資源
const GPU = line("M9 19H5V5h14v4M9 2v3M15 2v3M5 9H2M5 15H2M9 22v-3M9 12V9h4");
const CONTAINER = line("M9 19H2V5h20v4M6 9v6M10 9v3M14 5v4M18 5v4M6 5v4M10 5v4");
const NOTEBOOK = line("M9 21H5V3h14v6M3 7h4M3 12h4M3 17h4M11 7h4");

// 建物
const BANK = line("M9 21H2M2 8l10-6 10 6ZM6 11v7M10 11v1");
const FACTORY = line("M9 21H2V9l6 4V9l5 3M16 9V3h4v6M6 17h2");
const SCHOOL = line("M9 21H3V11l9-5 9 4M12 6V2h5v2h-5M7 14v3M11 11v.01");
const HOTEL = line("M9 21H4V3h16v6M8 7v5M12 7v3M8 9h4M16 7h.01M8 16h.01");
const PARKING = line("M9 21H3V3h18v6M8 17V7h4a2.5 2.5 0 0 1 0 5H8");

// 乗り物
const SHIP = line("M9 19c-2 1-3 1-5 0l-2-6h8M6 13V8h12v1M10 8V4h4v4");
const BICYCLE = circle(6, 16, 4) + line("M6 16l3-7h7M9 9 8 6M6 6h4M14 5h2l1 4M9 9l2 4");
const DRONE = circle(5, 5, 3) + circle(19, 5, 3) + circle(5, 19, 3) + line("M7 7l3 3h4l3-3M7 17l3-3v-4");
const STROLLER = line("M3 10h17a8 8 0 0 0-8-8v8M3 10c0 4 2 6 6 6M3 10 2 6") + circle(7, 20, 1.5);

// 暮らし
const RECIPE = line("M9 20H7a3 3 0 0 1-3-3V9h16M2 9h20M9 2c-1 1 1 2 0 3M15 2c-1 1 1 2 0 3");
const DINING = line("M4 2v5a3 3 0 0 0 6 0V2M7 2v19M18 9V2c-3 2-4 4-4 8");
const PLANT = line("M9 21H7l-1-7h5M11 14V8M11 8c0-3-2-5-6-5 0 3 2 5 6 5M11 10c0-3 3-5 8-5 0 2-1 3-2 4");
const UMBRELLA = line("M22 9a10 9 0 0 0-20 2h9M10 11v8a2 2 0 0 1-4 0");
const PASSPORT = line("M9 21H5V3h14v6M8 9h7M8 17h1") + circle(11.5, 9, 3.5);
const LUGGAGE = line("M9 20H4V7h16v2M9 7V3h6v4M8 11v5");
const HANGER = line("M9 5a3 3 0 1 1 3 3v2M12 10 2 16v3h7");
const TOOTH = line("M9 21c-2 0-2-3-2-6-2-3-3-5-3-7 0-5 5-6 8-4 3-2 8-1 8 4");
const LIGHT = line("M8 2h8l3 7H5ZM10 9v12M9 21H5");

export const makingCouplings = {
  ...cornered("font", "書体", FONT, ["ai", "plus", "check", "x", "search", "heart", "star", "down", "up", "alert"]),
  ...cornered("brush", "筆先", BRUSH, ["ai", "plus", "check", "x", "search", "heart", "star", "edit", "down", "cog"]),
  ...cornered("artboard", "描画面", ARTBOARD, ["ai", "plus", "minus", "check", "x", "lock", "edit", "down"]),
  ...cornered("cube", "立体", CUBE, ["ai", "plus", "minus", "check", "x", "search", "lock", "edit", "star", "down", "up"]),
};
export const footageCouplings = {
  ...cornered("scene", "場面", SCENE, ["ai", "plus", "minus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "user", "play", "view"]),
  ...cornered("effect", "視覚効果", EFFECT, ["ai", "plus", "minus", "check", "x", "search", "edit", "star", "down", "cog", "view"]),
  ...cornered("timeline", "時間軸", TIMELINE, ["down", "up", "user", "star", "linked", "ai", "plus", "minus", "check", "x", "alert", "search", "lock", "edit", "cog", "play", "sync"]),
  ...cornered("movie", "映画", FILM, ["plus", "check", "x", "search", "heart", "clock", "star", "down", "up", "play", "yen", "lock"]),
};
export const postCouplings = cornered("hashtag", "ハッシュタグ", HASHTAG, ["ai", "plus", "minus", "check", "x", "search", "star", "up"]);
export const resourceCouplings = {
  ...cornered("gpu", "計算資源", GPU, ["plus", "minus", "check", "x", "alert", "search", "lock", "clock", "up", "user", "cog", "yen", "pause"]),
  ...cornered("container", "実行の容器", CONTAINER, ["plus", "minus", "check", "x", "alert", "search", "lock", "clock", "up", "down", "cog", "sync", "play", "pause", "linked"]),
  ...cornered("notebook", "実験ノート", NOTEBOOK, ["ai", "plus", "check", "x", "alert", "search", "lock", "edit", "star", "down", "up", "user", "play", "view"]),
};
export const buildingCouplings = {
  ...cornered("bank", "取引銀行", BANK, ["view", "user", "linked","plus", "check", "x", "alert", "search", "lock", "clock", "sync"]),
  ...cornered("factory", "工場", FACTORY, ["plus", "check", "x", "alert", "search", "clock", "user", "cog"]),
  ...cornered("school", "学校", SCHOOL, ["plus", "check", "x", "alert", "search", "heart", "clock", "star", "user", "yen"]),
  ...cornered("hotel", "宿", HOTEL, ["plus", "check", "x", "alert", "search", "heart", "clock", "star", "yen"]),
  ...cornered("parking", "駐車場所", PARKING, ["plus", "check", "x", "alert", "search", "heart", "lock", "clock", "user", "yen"]),
};
export const rideCouplings = {
  ...cornered("ship", "船便", SHIP, ["check", "x", "alert", "search", "clock", "yen"]),
  ...cornered("bicycle", "自転車", BICYCLE, ["plus", "check", "x", "alert", "search", "lock", "clock", "yen", "return"]),
  ...cornered("drone", "無人機", DRONE, ["check", "x", "alert", "search", "clock", "cog"]),
  ...cornered("luggage", "荷物", LUGGAGE, ["plus", "minus", "check", "x", "alert", "search", "lock", "clock", "yen", "forward", "return"]),
  ...cornered("passport", "旅券", PASSPORT, ["check", "x", "alert", "clock", "user"]),
};
export const diningCouplings = {
  ...cornered("recipe", "レシピ", RECIPE, ["ai", "plus", "check", "x", "search", "heart", "edit", "clock", "star", "up", "view"]),
  ...cornered("dining", "飲食店", DINING, ["plus", "check", "x", "search", "heart", "clock", "star", "user", "yen"]),
};
export const plantCouplings = cornered("plant", "植物", PLANT, ["plus", "check", "x", "alert", "search", "heart", "clock"]);
export const babyCouplings = cornered("baby", "赤ちゃん", STROLLER, ["plus", "check", "alert", "heart", "clock", "bell"]);
export const clothesCouplings = cornered("clothes", "服", HANGER, ["ai", "plus", "minus", "check", "x", "search", "heart", "star", "yen", "return"]);
export const lampCouplings = cornered("lamp", "照明", LIGHT, ["ai", "plus", "check", "x", "alert", "clock", "cog", "sync"]);
export const toothCouplings = cornered("tooth", "歯", TOOTH, ["plus", "check", "x", "alert", "search", "clock", "yen"]);
export const policyCouplings = cornered("insurance", "保険", UMBRELLA, ["plus", "minus", "check", "x", "alert", "search", "edit", "clock", "user", "yen", "view"]);
