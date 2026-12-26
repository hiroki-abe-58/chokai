// 2つ以上の分類で使う形。パス文字列と、それを組み立てた部品
import { area, box, disc, draw, fill, filled, filledRect, hide, inverted, line, outline, ring, solid } from "./parts.mjs";

// 印と道具
export const HEART = "M12 20.5S3 15.3 3 8.9A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9 2.7C21 15.3 12 20.5 12 20.5Z";
export const SHIELD_SHAPE = "M12 3l7.5 2.7v5.6c0 4.6-3.1 8-7.5 9.7-4.4-1.7-7.5-5.1-7.5-9.7V5.7Z";
export const BADGE_SHAPE =
  "M19.4 15.1a3.6 3.6 0 0 1-4.3 4.3 3.6 3.6 0 0 1-6.2 0 3.6 3.6 0 0 1-4.3-4.3 3.6 3.6 0 0 1 0-6.2 3.6 3.6 0 0 1 4.3-4.3 3.6 3.6 0 0 1 6.2 0 3.6 3.6 0 0 1 4.3 4.3 3.6 3.6 0 0 1 0 6.2Z";
export const BELL = "M6 10a6 6 0 0 1 12 0c0 3.8 1 5.3 2 6.5H4c1-1.2 2-2.7 2-6.5Z";
export const HANDSET =
  "M6.5 3.5h2.3a1 1 0 0 1 1 .8l.7 3.4a1 1 0 0 1-.3 1L8.4 10.3a12 12 0 0 0 5.3 5.3l1.6-1.8a1 1 0 0 1 1-.3l3.4.7a1 1 0 0 1 .8 1v2.3a3 3 0 0 1-3 3A14 14 0 0 1 3.5 6.5a3 3 0 0 1 3-3Z";
export const BUBBLE =
  "M5.5 4.5h13A2.5 2.5 0 0 1 21 7v7.5a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 4v-4h-2A2.5 2.5 0 0 1 3 14.5V7a2.5 2.5 0 0 1 2.5-2.5Z";
// 円記号の線。中心を示す M に続けて書く
export const YEN = "m-3.5-5 3.5 5 3.5-5m-3.5 5v5m-3-4.7h6m-6 2.6h6";
export const SMALL_YEN = "m-2.7-4 2.7 3.7 2.7-3.7m-2.7 3.7v4.3m-2.4-2.2h4.8";
// 時計回りに追いかけ合う2本の矢印
export const CYCLE = line("M4 10.4a8.2 8.2 0 0 1 14.4-3.1L20 9M20 4.4V9h-4.6M20 13.6a8.2 8.2 0 0 1-14.4 3.1L4 15M4 19.6V15h4.6");
// 左回りに1周して戻る矢印
export const REWIND = line("M3.9 13a8.3 8.3 0 1 0 2.3-7.1L3.8 8.5M3.8 3.5v5h5");
// CYCLE や REWIND の輪の中に置く印。オンで内側が塗られ、線 d と塗りの印 mark が白抜きに変わる
export const core = (d, mark) =>
  fill([disc(12, 12, 6.2), d && outline(d), mark].filter(Boolean).join("")) + hide(...[d && line(d), mark && solid(mark)].filter(Boolean));
// 読み取り枠の四隅
export const SCAN_FRAME = line("M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2");
// 中心を指定するパーセント記号
export const percent = (cx, cy) => outline(`M${cx - 2.5} ${cy + 3}l5-6`) + disc(cx - 2.6, cy - 2.4, 1.4) + disc(cx + 2.6, cy + 2.4, 1.4);
// 稲妻。中心を示す M に続けて書く
export const BOLT = "m.9-3.5-3 4.1h1.9l-.7 3 3.1-4.2h-1.9Z";
// 上端が y の小さな錠。carved に渡す線と塗り
export const lockMark = (y) => [`M10.3 ${y - 1}a1.7 1.7 0 0 1 3.4 0`, box(9, y, 6, 4.3, 0.8)];

// 絵の右下に重ねる印。badge の線 d は (16.8, 16.6) を中心に書く
export const badge = (d) => inverted(disc(16.8, 16.6, 4.7), d, "16.8 16.6");
export const CORNER_LOCK = line("M14.3 16v-2a2.5 2.5 0 0 1 5 0") + draw("M19.3 14v2") + filledRect(12.3, 16, 9, 5.5, 1.2);
export const CORNER_LENS = line("M17.9 18.4l2.6 2.6") + filled(disc(15.5, 16, 3.4), "15.5 16");
export const CORNER_SYNC = line("M13 16a4 4 0 0 1 7-2M21 11v3h-3") + draw("M21 18a4 4 0 0 1-7 2") + draw("M13 23v-3h3");
export const CORNER_BELL = filled("M17 12a3 3 0 0 1 3 3v3l1 1h-8l1-1v-3a3 3 0 0 1 3-3Z", "17 16") + line("M16 22h2");
export const CORNER_PEN =filled("M12.5 21.5l.7-3.2 6-6a1.75 1.75 0 0 1 2.5 2.5l-6 6Z", "17 17");

// 中に絵や文字を入れる、大きめの吹き出し
export const TALK_SHAPE = "M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z";

// 顔。線 lines と塗り mark で表情を描く。オンで顔が塗られて白抜きになる
export const FACE = disc(12, 12, 9);
export const EYES = "M9 9.3v.9M15 9.3v.9";
export const face = (lines, mark = "") => fill(FACE + outline(lines) + mark) + area(FACE) + hide(line(lines), solid(mark));

// 上に物を載せる、差し出した手
export const HAND =
  "M2.5 14.8h2.8L8 13.5a3 3 0 0 1 2.4 0l3.4 1.5a1.6 1.6 0 0 1-.7 3h-3M13.9 17l5-2.3a1.7 1.7 0 0 1 1.6 3l-6.2 3.2a4 4 0 0 1-3 .1l-3.8-1.4h-5";

// 書類と建物
export const PAGE_SHAPE = "M6.5 3H14l5 5v11a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z";
export const PAGE = area(PAGE_SHAPE);
export const BOOK_SHAPE = "M7.5 2.5H19v19H7.5A2.5 2.5 0 0 1 5 19V5a2.5 2.5 0 0 1 2.5-2.5Z";
export const HOUSE_SHAPE = "M3.5 10.5 12 3.5l8.5 7V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z";

// 荷物と場所。truck は荷台に印を付けたトラックで、線 d は (8.3, 9.8) を中心に書く
export const truck = (d) =>
  inverted(box(2, 4, 12.5, 11.5, 1.5), d, "8 10") + line("M14.5 8.5h3.2l3.8 4v5h-1.5M8 17.5h7.5") + ring(6, 18, 2) + ring(17.5, 18, 2);
export const PARCEL = "M6.5 3.5h11l3 4.5v10.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V8Z";
export const PIN = "M12 21.5S4.5 15.4 4.5 10a7.5 7.5 0 0 1 15 0C19.5 15.4 12 21.5 12 21.5Z";

// 空と自然
export const CLOUD = "M7 19a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5 1.2A3.9 3.9 0 0 1 17.5 19Z";
export const MOON = "M20.5 13.2A8.58 8.58 0 1 1 10.8 3.5a7 7 0 0 0 9.7 9.7Z";
export const DROP = "M12 3S5.5 9.5 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.5 12 3 12 3Z";
export const CAT ="M5 4l4.4 3h5.2L19 4v9.5a7 7 0 0 1-14 0Z";
export const FLAME ="M12 2.5c.8 3.6 6 5.8 6 11.7A6 6 0 0 1 12 21a6 6 0 0 1-6-6.6c0-2.6 1.4-4.2 2.3-5.7.6 1.4 1.2 2 2 2.2C10 8.2 10.6 5 12 2.5Z";
