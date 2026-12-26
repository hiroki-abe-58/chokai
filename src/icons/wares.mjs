// 楽譜の記号、楽器、身近な道具、理科の実験、札と遊具。書式は controls.mjs と同じ
import { area, box, circle, disc, dot, draw, fill, filled, filledCircle, filledRect, heart, hide, inverted, line, move, rect, show, solid } from "../parts.mjs";
import { spell } from "../lettering.mjs";

const toggled = (off, on) => (label, ...parts) => [label, off, on, parts.join("")];

const notation = toggled("なし", "あり");
const HEAD = (cx, cy) => filled(`M${cx - 4} ${cy + 1}a4 3 0 0 1 8-2 4 3 0 0 1-8 2Z`, `${cx} ${cy}`);
export const musicSigns = {
  "half-note": ["二分音符", "付点なし", "付点あり", line("M15 17V3") + circle(11, 18, 4) + show(dot(20, 18, 2))],
  "quarter-note": notation("四分音符", line("M15 18V3"), HEAD(11, 18)),
  "eighth-note": notation("八分音符", line("M13 18V3c1 4 6 4 5 9"), HEAD(9, 18)),
  "sixteenth-note": notation("十六分音符", line("M13 18V2c1 4 6 3 5 8M13 7c1 4 6 3 5 8"), HEAD(9, 18)),
  "sharp-sign": notation("半音上げる記号", inverted(box(2, 2, 20, 20, 4), "M9 7V18M15 6V17M6 11L18 9M6 15L18 13", "12 12")),
  "flat-sign": notation("半音下げる記号", line("M8 2v18"), filled("M8 12c4-4 9-2 8 2-1 3-5 5-8 6Z", "8 16")),
  "natural-sign": notation("元の音に戻す記号", line("M8 2v15M16 7v15"), filled("M8 9l8-2v8l-8 2Z", "12 12")),
  "fermata": notation("フェルマータ", line("M3 15a9 9 0 0 1 18 0"), filledCircle(12, 15, 3.5)),
  "crescendo": notation("だんだん強く", line("M21 5 3 12l18 7"), draw("M21 10l-6 2 6 2")),
  "decrescendo": notation("だんだん弱く", line("M3 5l18 7-18 7"), draw("M3 10l6 2-6 2")),
  "quarter-rest": ["四分休符", "付点なし", "付点あり", line("M9 2l6 6-4 5 5 5c-4-2-7 0-4 4") + show(dot(19, 12, 2))],
  "staff-lines": notation("五線譜", line("M2 5h20M2 8.5h20M2 12h20M2 15.5h20M2 19h20"), show(dot(8, 13.8, 2.6)), draw("M10.5 13.5V3")),
};

const played = toggled("静か", "演奏中");
export const moreInstruments = {
  "gong": played("どら", line("M3 22V3h18v19M8 3v3M16 3v3"), inverted(disc(12, 12, 6.5), "M12 12h.01", "12 12")),
  "snare-drum": played("スネアドラム", filled("M3 11a9 3 0 0 1 18 0v7a9 3 0 0 1-18 0Z", "12 15"), line("M4 2l8 7M20 2l-8 7")),
  "ocarina": played("オカリナ", filled("M2 14c0-6 7-8 11-6l6-4 2 3-5 5c2 6-14 10-14 2Z", "9 14"), hide(line("M7 13h.01M11 13h.01"))),
  "cowbell": played("カウベル", line("M9 6V4a3 3 0 0 1 6 0v2"), filled("M8 6h8l4 13H4Z", "12 13"), line("M12 19v2")),
  "tuning-fork": played("音叉", line("M8 2v7a4 4 0 0 0 8 0V2M12 13v9"), draw("M4 3v5"), draw("M20 3v5")),
};

const used = toggled("未使用", "使用中");
export const handyWares = {
  "amphora": used("古い壺", filled("M9 2h6v4c7 4 4 12-1 16h-4C5 18 2 10 9 6Z", "12 13"), line("M9 4C4 3 3 8 6 10M15 4c5-1 6 4 3 6")),
  "chain-links": used("くさり", filled(box(2, 8, 9, 8, 4), "6 12"), rect(13, 8, 9, 8, 4), line("M8 12h8")),
  "ladder": used("はしご", line("M7 2v20M17 2v20M7 6h10M7 11h10M7 16h10"), draw("M2 22h20")),
  "sake-flask": used("とっくり", filled("M10 2h4v5c5 3 5 6 5 9a6 6 0 0 1-4 6H9a6 6 0 0 1-4-6c0-3 0-6 5-9Z", "12 15"), line("M8 2h8")),
  "teacup": used("湯のみ", filled("M5 8h14v8a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z", "12 15"), draw("M9 5V2"), draw("M15 5V2")),
  "hourglass": used("砂時計", line("M5 2h14M5 22h14M7 2c0 6 4 7 4 10s-4 4-4 10M17 2c0 6-4 7-4 10s4 4 4 10"), hide(solid("M9 7h6l-3 3Z")), show(solid("M12 15l4 6H8Z"))),
  "pc-case": used("パソコンの本体", rect(5, 2, 14, 20, 2), line("M9 6h6M9 10h6"), filledCircle(12, 16, 3.5)),
  "midi-port": used("MIDI 端子", inverted(disc(12, 12, 10), "M7 13h.01M8.5 9h.01M12 7h.01M15.5 9h.01M17 13h.01M10 19h4", "12 12")),
  "audio-jack": used("音声プラグ", filledRect(8, 12, 8, 7, 1), line("M12 19v3M10 12V8h4v4M11 8V4l1-2 1 2v4")),
  "wall-lamp": used("壁付けの明かり", line("M3 6v12M3 12h6V9"), filled("M6 9h12l3-6H9Z", "12 6"), draw("M10 13l-1 3"), draw("M14 13v3"), draw("M18 13l1 3")),
  "scrub-brush": used("たわし", filled("M4 12V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3Z", "12 9"), line("M5 12v5M9 12v5M13 12v5M17 12v5"), draw("M4 21h16")),
  "pennant": used("ペナント", line("M4 2v20"), filled("M4 4l18 6-18 6Z", "4 10")),
  "raw-egg": used("割った卵", line("M4 9a8 8 0 0 1 16 0l-3-2-2 3-3-3-3 3-2-3Z"), filled("M5 18c3-5 11-5 14 0 1 3-3 4-7 4s-8-1-7-4Z", "12 19")),
  "water-drops": used("水滴", filled("M8 4c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z", "8 13"), area("M18 10c2 3 4 5 4 7a4 4 0 0 1-8 0c0-2 2-4 4-7Z")),
};

const lab = toggled("実験前", "実験中");
export const scienceKit = {
  "lever": lab("てこ", filled("M12 13l4 8H8Z", "12 18"), line("M2 9l20 6"), filledRect(3, 3, 5, 5, 1)),
  "weight-mass": lab("分銅", circle(12, 5, 2.5), filled("M8 8h8l4 13H4Z", "12 15")),
  "convex-lens": lab("凸レンズ", filled("M12 2c5 6 5 14 0 20-5-6-5-14 0-20Z", "12 12"), line("M1 8h6M1 16h6"), draw("M17 9l5 3-5 3")),
  "bacteria": lab("細菌", filled("M4 15a5 5 0 0 1 0-7l4-3a5 5 0 0 1 7 0l5 5a5 5 0 0 1-1 8l-4 2a5 5 0 0 1-6 0Z", "12 12"), hide(dot(9, 10, 1.3), dot(14, 14, 1.3)), line("M3 5 1 3M12 3V1M22 9l1-1M6 19l-2 2M20 19l2 2")),
  "cell-structure": lab("細胞", circle(12, 12, 10), filledCircle(13, 12, 4), line("M7 8h.01M6 13h.01M9 18h.01M17 6h.01")),
  "ph-paper": lab("試験紙", filledRect(3, 2, 6, 20, 1), rect(13, 2, 8, 5, 1), rect(13, 9.5, 8, 5, 1), rect(13, 17, 8, 5, 1)),
  "lab-stand": lab("実験用スタンド", line("M5 2v19M2 21h12M5 6h8"), filled("M13 3h6v11a3 3 0 0 1-6 0Z", "16 12"), draw("M14 21c0-2 2-2 2-4")),
  "slope-ball": lab("坂を転がる球", area("M2 21V7l20 14Z"), move({ x: 9, y: 6 }, dot(7, 5, 2.5))),
  "periodic-element": lab("元素", inverted(box(3, 2, 18, 20, 2), `M7 6h.01${spell("H", 12, 14, 1.6)}`, "12 12")),
};

const dealt = toggled("手札", "場に出した");
const CARD = box(4, 2, 16, 20, 2);
const suit = (label, mark) => dealt(label, fill(CARD + mark, "12 12"), area(CARD), hide(solid(mark)));
export const cardSuits = {
  "card-spade": suit("スペードの札", "M12 6c2 3 5 4 5 7a2.5 2.5 0 0 1-4 2l1 3h-4l1-3a2.5 2.5 0 0 1-4-2c0-3 3-4 5-7Z"),
  "card-heart": suit("ハートの札", heart(12, 12, 5)),
  "card-diamond": suit("ダイヤの札", "M12 6l4.5 6-4.5 6-4.5-6Z"),
  "card-club": suit("クラブの札", "M12 6a2.7 2.7 0 0 1 2.5 4 2.7 2.7 0 1 1-1.5 5l1 3h-4l1-3a2.7 2.7 0 1 1-1.5-5A2.7 2.7 0 0 1 12 6Z"),
};

const fun = toggled("遊ぶ前", "遊んでいる");
export const funThings = {
  "arcade-cabinet": fun("ゲーム機の筐体", area("M5 2h12v8l3 4v8H5Z"), filledRect(8, 5, 6, 5, 0.5), line("M5 14h15M10 18h.01M14 18h.01")),
  "poker-chip": fun("チップ", circle(12, 12, 10), filledCircle(12, 12, 5), line("M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M19 5l-2.5 2.5M5 19l2.5-2.5M19 19l-2.5-2.5")),
  "block-tower": fun("積み木の塔くずし", rect(6, 2, 12, 5, 0.5), rect(6, 17, 12, 5, 0.5), area("M6 7h4v5H6ZM14 7h4v5h-4ZM10 7h4v5h-4Z"), rect(6, 12, 12, 5, 0.5), move({ x: 6 }, filledRect(6, 12, 12, 5, 0.5))),
  "marbles": fun("ビー玉", filledCircle(8, 9, 6), circle(17, 16, 5), line("M15.5 15l.5-.5")),
  "chess-king": fun("チェスのキング", line("M12 1v5M10 3h4"), filled("M12 7c3-3 8-1 7 3-1 3-3 3-3 6H8c0-3-2-3-3-6-1-4 4-6 7-3Z", "12 11"), area("M6 18h12v4H6Z")),
};
