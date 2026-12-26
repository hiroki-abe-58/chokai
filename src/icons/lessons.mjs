// 料理の手順と火加減、物質の状態、楽譜の記号、競技の用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { spell, typeset } from "../lettering.mjs";
import { block, box, circle, disc, dot, draw, filledCircle, hide, inverted, line, move, rect, show } from "../parts.mjs";
import { CLOCK, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const POT = line("M3 9h18M5 9v10a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V9M1 13h4M19 13h4");
const PAN = line("M2 14h14a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5ZM16 14h7");
const steam = (...xs) => xs.map((x) => draw(`M${x} 6c-1.5-2 1.5-2.5 0-4.5`)).join("");

export const cookingSteps = {
  "chop-ingredients": matter("刻む", "切る前", "刻んだ", move({ y: 3 }, placedGlyph("knife", 12, 6, 1.5)) + line("M2 21h20") + show(block(3, 15, 3, 3, 0), block(18, 15, 3, 3, 0))),
  "boil-water": matter("ゆでる", "水", "沸く", POT + steam(8, 12, 16) + show(circle(9.5, 17, 1.2), circle(14.5, 14.5, 1.2))),
  "simmer-stew": matter("煮込む", "入れる前", "煮込み中", POT + placedGlyph("carrot", 12, 15.5, 0.85) + draw("M4 4.5c3-2.5 5-2.5 7 0s5 2.5 9 0")),
  "deep-fry": matter("揚げる", "入れる前", "揚げている", POT + placedGlyph("shrimp", 12, 15.5, 0.85) + show(dot(7, 4.5, 1.3), dot(12, 2.5, 1.3), dot(17, 4.5, 1.3), dot(12, 6, 1))),
  "stir-fry": matter("炒める", "入れたて", "あおる", PAN + move({ y: -4 }, placedGlyph("carrot", 5.5, 9.5, 0.6), placedGlyph("broccoli", 12.5, 9.5, 0.6)) + draw("M18 9c0-3-1-5-3-6")),
  "pan-sear": matter("焼く", "のせた", "焼き色", PAN + placedGlyph("steak", 9, 9, 0.95) + draw("M19 9c-1.5-2 1.5-2.5 0-4.5") + line("M4 22.5h10")),
  "cook-rice": matter("ご飯を炊く", "炊く前", "炊飯中", placedGlyph("ricecooker", 12, 15, 1.75) + steam(9, 15)),
  "preheat-oven": matter("オーブンの予熱", "予熱前", "温まった", rect(2, 2, 20, 20, 2) + line("M2 9h20M6.5 5.5h.01M10.5 5.5h.01M15 5.5h3") + draw("M8 12c-1.5 2 1.5 4 0 6.5") + draw("M12 12c-1.5 2 1.5 4 0 6.5") + draw("M16 12c-1.5 2 1.5 4 0 6.5")),
  "freeze-food": matter("食材を凍らせる", "生のまま", "冷凍済み", placedGlyph("steak", 7.5, 7.5, 1.4) + seal("snow", 0.85)),
  "thaw-food": matter("食材を解凍", "凍ったまま", "解凍済み", placedGlyph("steak", 7.5, 7.5, 1.4) + seal("drop", 0.85)),
  "taste-test": matter("味見", "調整中", "おいしい", placedGlyph("spoon", 7.5, 8, 1.5) + seal("smile", 0.85)),
  ferment: matter("発酵", "仕込み", "発酵中", block(5, 2, 14, 4, 1) + line("M7 6v2l-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10l-2-2V6") + show(circle(10, 17.5, 1.3), circle(14.5, 15, 1.3), dot(10.5, 12, 1.1))),
  "cooking-time": matter("調理の所要時間", "計る前", "計測中", placedGlyph("pot", 7.5, 8, 1.5) + CLOCK),
};

// 火加減。下の3本のうち、強さの数だけ太い
const heat = (label, level) => matter(label, "消火", "点火", engraved(disc(12, 9, 8), "flame", 12, 9, 1.1) + [3, 9.5, 16].map((x, i) => (i < level ? block(x, 19.5, 5, 3, 0) : line(`M${x + 1} 21h3`))).join(""));
export const heatLevels = { "heat-low": heat("弱火", 1), "heat-medium": heat("中火", 2), "heat-high": heat("強火", 3) };

const VESSEL = line("M3 3v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3");
const dots = (...points) => points.map(([x, y]) => dot(x, y, 1.5)).join("");
const ph = (label, x) => matter(label, "測定前", "測定済み", line(`${typeset("pH", 12, 6, 1.4, 14)}M2 18h20`) + hide(line(`M${x} 16v4`)) + show(dot(x, 18, 4)));
export const matterStates = {
  "state-solid": matter("固体", "低温", "結びつく", VESSEL + dots([8, 17], [12, 17], [16, 17], [8, 13], [12, 13], [16, 13]) + show(line("M8 13h8v4H8ZM12 13v4"))),
  "state-liquid": matter("液体", "静か", "流れる", VESSEL + move({ x: 2 }, dots([6.5, 17.5], [11, 17], [15.5, 17.5])) + move({ x: -2 }, dots([8.5, 13.5], [13, 13], [17.5, 13.5])) + draw("M4 9c2.5-2 5-2 8 0s5.5 2 8 0")),
  "state-gas": matter("気体", "集まる", "飛び回る", VESSEL + move({ x: -2, y: -5 }, dots([9, 12])) + move({ x: 2, y: -6 }, dots([15, 11])) + move({ x: -1, y: 1 }, dots([8, 16.5])) + move({ x: 1, y: 1 }, dots([16, 16])) + dots([12, 13])),
  evaporation: matter("蒸発", "水たまり", "蒸発中", line("M2 18.5c3-2 5-2 7 0s4 2 6 0 4-2 7 0M4 22.5h16") + draw("M6 13V5M3.5 7.5 6 5l2.5 2.5") + draw("M12 11V2M9.5 4.5 12 2l2.5 2.5") + draw("M18 13V5M15.5 7.5 18 5l2.5 2.5")),
  dissolve: matter("溶解", "かたまり", "溶けた", VESSEL + line("M3 9h18") + hide(block(9, 14, 6, 6, 1)) + show(dots([7.5, 13], [12, 12.5], [16.5, 13.5], [9, 17.5], [14, 17]))),
  "boiling-flask": matter("沸騰", "加熱前", "沸騰中", placedGlyph("flask", 12, 15, 1.6) + steam(9, 15)),
  wavelength: matter("波長", "計測前", "計測済み", line("M2 8c2-7 4.5-7 5 0s3 7 5 0 3-7 5 0 3 7 5 0") + draw("M4.5 19h10M4.5 16.5v5M14.5 16.5v5")),
  "ph-acidic": ph("酸性", 5),
  "ph-neutral": ph("中性", 12),
  "ph-alkaline": ph("アルカリ性", 19),
  "food-chain": matter("食物連鎖", "ばらばら", "つながる", placedGlyph("sprout", 5, 18, 0.9) + placedGlyph("rabbit", 12, 6, 0.95) + placedGlyph("fox", 19, 18, 0.95) + draw("M4 11c0-3 1.5-4.5 3-5") + draw("M20 11c0-3-1.5-4.5-3-5")),
};

const meter = (top, bottom) => [`time-signature-${top}-${bottom}`, matter(`${bottom}分の${top}拍子`, "未選択", "選択中", inverted(box(4, 1, 16, 22, 2), spell(String(top), 12, 7.5, 1.35) + spell(String(bottom), 12, 16.5, 1.35), "12 12"))];
const dynamics = (word, meaning) => [`dynamics-${word}`, matter(`強弱記号の ${word}(${meaning})`, "未選択", "選択中", inverted(box(1.5, 4, 21, 16, 2), typeset(word, 12, 12, 1.4, 13), "12 12"))];
export const scoreMarks = {
  ...Object.fromEntries([meter(2, 4), meter(3, 4), meter(4, 4), meter(6, 8)]),
  ...Object.fromEntries([dynamics("pp", "とても弱く"), dynamics("p", "弱く"), dynamics("mp", "やや弱く"), dynamics("mf", "やや強く"), dynamics("f", "強く"), dynamics("ff", "とても強く")]),
  "music-scale": matter("音階", "音なし", "上がっていく", filledCircle(4.5, 18.5, 2.5) + filledCircle(11.5, 14.5, 2.5) + filledCircle(18.5, 10.5, 2.5) + line("M7 18.5V9M14 14.5V5M21 10.5V2")),
  "chord-notes": matter("和音", "音なし", "重ねて鳴らす", filledCircle(10, 20, 2) + filledCircle(10, 13, 2) + filledCircle(10, 6, 2) + line("M13 20V1.5")),
  "slur-mark": matter("スラー", "切って弾く", "つなげて弾く", filledCircle(4.5, 19, 2.5) + filledCircle(17.5, 19, 2.5) + line("M7 19v-9M20 19v-9") + draw("M4 7c4-5.5 13-5.5 17 0")),
};

export const contestTerms = {
  "personal-best": matter("自己ベスト", "挑戦中", "更新", placedGlyph("stopwatch", 7.5, 8, 1.5) + seal("trophy", 0.75)),
  marathon: matter("マラソン", "出走前", "走行中", placedGlyph("runner", 7.5, 13, 1.5) + placedGlyph("racingflag", 18, 6, 1) + line("M2 22h7") + draw("M12.5 22H22")),
  "rocket-launch": matter("ロケットの打ち上げ", "発射前", "発射", move({ y: -3 }, placedGlyph("rocket", 12, 10, 1.5)) + draw("M8 18.5c-3 0-5 1-6 4") + draw("M16 18.5c3 0 5 1 6 4") + draw("M12 18v5")),
};
