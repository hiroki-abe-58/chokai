// 数字や略号を物の形に入れた組(日付・曜日・月・時刻・間取り・階数・用紙・言語・服のサイズ・順位)
import { box, disc, inverted, knockout, line, outline } from "../parts.mjs";
import { BUBBLE, percent } from "../shapes.mjs";
import { spell } from "../lettering.mjs";

const CENTER = "12 12";
const each = (entries, icon) => Object.fromEntries(entries.map((entry) => icon(...[entry].flat())));
const upTo = (n) => Array.from({ length: n }, (_, i) => i + 1);

const datebook = (word, k) =>
  line("M8 2v3M16 2v3") + inverted(box(2, 4, 20, 18, 2), `M5 9H19${spell(word, 12, 15.5, k)}`, "12 14");
export const datedCalendars = each(upTo(31), (day) => [`calendar-day-${day}`, [`${day}日`, "予定なし", "予定あり", datebook(String(day), 1.2)]]);
export const weekdays = each(
  [["mon", "月"], ["tue", "火"], ["wed", "水"], ["thu", "木"], ["fri", "金"], ["sat", "土"], ["sun", "日"]],
  (name, label) => [`weekday-${name}`, [`${label}曜日`, "未選択", "選択中", datebook(name.toUpperCase(), 1)]],
);
export const months = each(
  ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].map((name, i) => [name, i + 1]),
  (name, month) => [`month-${name}`, [`${month}月`, "未選択", "選択中", datebook(name.toUpperCase(), 1)]],
);

// 短針の先は、中心から4の距離に30度ずつ
const HOUR_HANDS = { 1: "L14 8.5", 2: "L15.5 10", 4: "L15.5 14", 5: "L14 15.5", 7: "L10 15.5", 8: "L8.5 14", 10: "L8.5 10", 11: "L10 8.5" };
export const clockHours = each(Object.entries(HOUR_HANDS), (hour, hand) => [
  `clock-${hour}`, [`${hour}時`, "予定", "その時刻", inverted(disc(12, 12, 9.5), `M12 5.5V12${hand}`, CENTER)],
]);

// 屋根のある枠に、部屋数と間取りを2段で書く
const GABLE = "M12 1 2 8v14h20V8Z";
export const roomLayouts = each(["1R", "1K", "1DK", "1LDK", "2K", "2DK", "2LDK", "3DK", "3LDK", "4LDK"], (plan) => [
  `layout-${plan.toLowerCase()}`,
  [`${plan} の間取り`, "候補", "希望", inverted(GABLE, spell(plan[0], 12, 9) + spell(plan.slice(1), 12, 17), CENTER)],
]);
export const floorSigns = each([["b1", "地下1階"], ["b2", "地下2階"], ...upTo(9).map((n) => [`${n}f`, `${n}階`]), ["rf", "屋上階"]], (name, label) => [
  `floor-${name}`, [`${label}の表示`, "通過", "停止", inverted(box(3, 2, 18, 20, 2), `${spell(name.toUpperCase(), 12, 9.5, 1.4)}M8 18H16`, CENTER)],
]);

const SHEET = "M5 2H15l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 1-2Z";
export const paperSizes = each(["A3", "A4", "A5", "B4", "B5"], (size) => [
  `paper-${size.toLowerCase()}`, [`${size} の用紙`, "未選択", "選択中", inverted(SHEET, spell(size, 12, 14, 1.3), CENTER)],
]);

export const languages = each(
  [
    ["ja", "日本語"], ["en", "英語"], ["zh", "中国語"], ["ko", "韓国語"], ["fr", "フランス語"], ["de", "ドイツ語"],
    ["es", "スペイン語"], ["pt", "ポルトガル語"], ["it", "イタリア語"], ["ru", "ロシア語"], ["ar", "アラビア語"],
    ["hi", "ヒンディー語"], ["id", "インドネシア語"], ["th", "タイ語"], ["vi", "ベトナム語"],
    ["nl", "オランダ語"], ["pl", "ポーランド語"], ["tr", "トルコ語"], ["uk", "ウクライナ語"], ["sv", "スウェーデン語"], ["da", "デンマーク語"], ["fi", "フィンランド語"], ["no", "ノルウェー語"],
    ["cs", "チェコ語"], ["hu", "ハンガリー語"], ["ro", "ルーマニア語"], ["el", "ギリシャ語"], ["he", "ヘブライ語"], ["fa", "ペルシア語"], ["ms", "マレー語"], ["tl", "タガログ語"],
    ["bn", "ベンガル語"], ["ta", "タミル語"], ["ur", "ウルドゥー語"], ["ne", "ネパール語"], ["my", "ミャンマー語"], ["km", "クメール語"], ["mn", "モンゴル語"], ["sw", "スワヒリ語"],
  ],
  (code, label) => [`lang-${code}`, [label, "未選択", "選択中", inverted(BUBBLE, spell(code.toUpperCase(), 12, 10.8, 1.2), CENTER)]],
);

const SHIRT = "M8 2a4 4 0 0 0 8 0l7 4-2 5-2-1v12H5V10l-2 1-2-5Z";
export const clothesSizes = each(["XS", "S", "M", "L", "XL"], (size) => [
  `size-${size.toLowerCase()}`, [`${size} サイズ`, "未選択", "選択中", inverted(SHIRT, spell(size, 12, 14, size.length > 1 ? 1 : 1.3), CENTER)],
]);

export const rankMedals = each([1, 2, 3], (place) => [
  `rank-${place}`, [`${place}位`, "未達", "獲得", line("M7 2l3 5M17 2l-3 5") + inverted(disc(12, 15, 7.5), spell(String(place), 12, 15, 1.4), "12 15")],
]);
export const discounts = each([10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90], (rate) => [
  `discount-${rate}`, [`${rate}%引き`, "適用前", "適用済み", knockout(box(2, 2, 20, 20, 4), outline(spell(String(rate), 12, 7.5)) + percent(12, 16), CENTER)],
]);
