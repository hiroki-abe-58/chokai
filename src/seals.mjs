// 右下に重ねる丸い印と、印のために右下を空けた下絵。組んで「何の・どんな状態か」を表す
import { engraved, placedGlyph } from "./glyphs.mjs";
import { disc, filledCircle, inverted, line } from "./parts.mjs";

const SEAL = disc(17, 17, 5.5);
/** 線を抜いた印 */
export const marked = (d) => inverted(SEAL, d, "17 17");
/** 小さな絵を抜いた印 */
export const seal = (name, k = 0.85) => engraved(SEAL, name, 17, 17, k);
/** 左上の絵に、右下の印(marked や seal の結果)を添える */
export const pictured = (name, badge, k = 1.4) => placedGlyph(name, 7.5, 7.5, k) + badge;
/** 左上の絵と、右下の小さな絵の印 */
export const about = (name, sealed, k = 1.4, small = 0.85) => pictured(name, seal(sealed, small), k);

export const CLOCK = marked("M17 14V17.5H19.5");
export const CROSS = marked("M15 15L19 19M19 15L15 19");
export const CHECK = marked("M14.5 17L16.5 19L20 15");
export const MINUS = marked("M14.5 17H19.5");
export const PLUS = marked("M17 14V20M14 17H20");
export const LOWER = marked("M17 14V20M14.5 17.5L17 20L19.5 17.5");
export const UP = marked("M17 20V14M14.5 16.5L17 14L19.5 16.5");
export const ALERT = marked("M17 13.5V17.5M17 20.5H17.01");
export const YEN_SEAL = marked("M15 14.5L17 17L19 14.5M17 17V20.5M15 18H19");
export const SWAP = marked("M14 15.5H20L18 13.5M20 18.5H14L16 20.5");
export const REDO = marked("M14.5 17A2.5 2.5 0 1 0 17 14.5H14.5M16 13L14.5 14.5L16 16");
export const FIRST = marked("M15.5 15.5L17.5 14V20");

/** 右下を空けた下絵。人の胸から上、角を折った書類、写真の枠、ブラウザーの画面 */
export const PERSON = filledCircle(8, 6.5, 4) + line("M1.5 21v-1.5a6.5 6.5 0 0 1 7-6.5");
export const SHEET = line("M20 9V7l-5-5H4v20h7");
export const PHOTO = line("M20 9V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h6");
export const BROWSER = line("M20 9V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5M2 8h18");
