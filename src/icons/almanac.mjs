// 記号そのものを並べたもの(惑星の記号、月の満ち欠け、地図記号、分数、ローマ数字、対象年齢、トランプ、30分刻みの時刻)。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { area, box, disc, fill, filled, heart, hide, inverted, line, outline, solid } from "../parts.mjs";
import { sign } from "./lettered.mjs";

const FACE = disc(12, 12, 10.5);
const each = (entries, icon) => Object.fromEntries(entries.map(icon));
// オフは記号だけ、オンで円の中に抜く
const symbol = (label, off, on, strokes) => [label, off, on, fill(FACE + outline(strokes), "12 12") + hide(line(strokes))];

const planet = (label, strokes) => symbol(`${label}の記号`, "影響なし", "影響あり", strokes);
export const planetSigns = {
  "planet-mercury": planet("水星", "M12 8A3 3 0 1 1 12 14A3 3 0 1 1 12 8M8.5 5A3.5 3.5 0 0 0 15.5 5M12 14V20M9.5 17H14.5"),
  "planet-venus": planet("金星", "M12 5A4 4 0 1 1 12 13A4 4 0 1 1 12 5M12 13V20M9 16.5H15"),
  "planet-mars": planet("火星", "M10.5 9A4 4 0 1 1 10.5 17A4 4 0 1 1 10.5 9M13.5 10.5L17.5 6.5M13.5 6.5H17.5V10.5"),
  "planet-jupiter": planet("木星", "M7 8.5A3 3 0 1 1 12 10.5L7 15H18M15 6V19"),
  "planet-saturn": planet("土星", "M9.5 4.5V17M7 7.5H13M9.5 12.5A3 3 0 0 1 15 14L13.5 18.5H16.5"),
  "planet-uranus": planet("天王星", "M7 6V12M17 6V12M7 9H17M12 5V14M12 14A2 2 0 1 1 12 18A2 2 0 1 1 12 14"),
  "planet-neptune": planet("海王星", "M6.5 6V8A5.5 5.5 0 0 0 17.5 8V6M12 5V19M9 16H15"),
  "planet-pluto": planet("冥王星", "M9 19V5H12.5A3.5 3.5 0 0 1 12.5 12H9M9 19H15"),
  ophiuchus: symbol("へびつかい座", "該当しない", "該当", "M8 5V14A4 4 0 0 0 16 14V5M5 12L8 9.5L16 12.5L19 10"),
};

const DAY_FACE = "M12 2A10 10 0 1 1 12 22A10 10 0 1 1 12 2Z";
const moon = (label, shade) => [label, "昼", "夜", area(DAY_FACE) + filled(shade, "12 12")];
export const moonPhases = {
  "new-moon": ["新月", "昼", "夜", filled(DAY_FACE, "12 12")],
  "crescent-moon": moon("三日月", "M12 2A10 10 0 0 1 12 22A13 13 0 0 0 12 2Z"),
  "first-quarter-moon": moon("上弦の月", "M12 2A10 10 0 0 1 12 22Z"),
  "last-quarter-moon": moon("下弦の月", "M12 2A10 10 0 0 0 12 22Z"),
  "gibbous-moon": moon("満月に近い月", "M12 2A10 10 0 0 1 12 22A13 13 0 0 1 12 2Z"),
};

const landmark = (label, strokes) => symbol(`地図記号の${label}`, "隠す", "表示", strokes);
export const mapMarks = {
  "map-mark-post": landmark("郵便局", "M7 7H17M7 11.5H17M12 11.5V18"),
  "map-mark-school": landmark("学校", "M12 5V8.5M6 8.5H18M15.5 8.5L8 18M8.5 8.5L16 18"),
  "map-mark-fire": landmark("消防署", "M12 19V12A5 5 0 0 1 7 7M12 12A5 5 0 0 0 17 7"),
  "map-mark-court": landmark("裁判所", "M12 5L6 10H18ZM12 10V19"),
  "map-mark-library": landmark("図書館", "M12 9V17M12 9A7 7 0 0 0 6 7.5V15.5A7 7 0 0 1 12 17A7 7 0 0 1 18 15.5V7.5A7 7 0 0 0 12 9"),
  "map-mark-museum": landmark("博物館", "M6 9L12 5.5L18 9ZM8.5 9V17M15.5 9V17M12 9V17M6 17H18"),
  "map-mark-shrine": landmark("神社", "M6 7H18M8 11H16M9 7V18M15 7V18"),
  "map-mark-harbor": landmark("港", "M12 5V18M9 8.5H15M6 12A6 6 0 0 0 18 12"),
  "map-mark-rice": landmark("田", "M9 7V17M15 7V17"),
  "map-mark-field": landmark("畑", "M7 8L12 16L17 8"),
  "map-mark-orchard": landmark("果樹園", "M12 9A4 4 0 1 1 12 17A4 4 0 1 1 12 9V6"),
  "map-mark-castle": landmark("城跡", "M6 16V8H10V12H14V8H18V16"),
  "map-mark-conifer": landmark("針葉樹林", "M12 5L7.5 13M12 5L16.5 13M12 5V18M9 18H15"),
  "map-mark-broadleaf": landmark("広葉樹林", "M12 6A4 4 0 1 1 12 14A4 4 0 1 1 12 6M8 18H16"),
  "map-mark-power": landmark("発電所", "M12 8A4 4 0 1 1 12 16A4 4 0 1 1 12 8M12 8V5M12 16V19M8 12H5M16 12H19"),
  "map-mark-triangulation": landmark("三角点", "M12 6L18 17H6ZM12 13.5H12.1"),
  "map-mark-benchmark": landmark("水準点", "M7 7H17V17H7ZM12 12H12.1"),
  "map-mark-city-hall": landmark("市役所", "M12 5A7 7 0 1 1 12 19A7 7 0 1 1 12 5M12 9.5A2.5 2.5 0 1 1 12 14.5A2.5 2.5 0 1 1 12 9.5"),
};

const TILE = box(1, 1, 22, 22, 4), CENTER = "12 12";
export const fractions = each([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 8], [1, 10]], ([top, bottom]) =>
  [`fraction-${top}-${bottom}`, [`${bottom}分の${top}`, "未選択", "選択中", inverted(TILE, `${spell(String(top), 12, 6.6)}M7 12H17${spell(String(bottom), 12, 17.4)}`, CENTER)]]);
export const romanNumerals = each(["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"].map((word, i) => [word, i + 1]), ([word, n]) =>
  [`roman-${n}`, sign(`ローマ数字の${n}`, word, "未選択", "選択中")]);
export const ageLimits = each([3, 6, 7, 12, 13, 15, 16, 18, 20], (age) =>
  [`age-${age}`, [`${age}歳以上`, "対象外", "対象", inverted(FACE, `${spell(String(age), age < 10 ? 9.5 : 9, 12, 1.1)}M17 10V14M15 12H19`, CENTER)]]);

// 札の上に数、下に絵柄
const SUITS = [
  ["spade", "スペード", "M12 12.2c1.5 2.3 4 3 4 5.2a1.9 1.9 0 0 1-3 1.5l.7 1.8h-3.4l.7-1.8a1.9 1.9 0 0 1-3-1.5c0-2.2 2.5-2.9 4-5.2Z"],
  ["heart", "ハート", heart(12, 16.4, 3.8)],
  ["diamond", "ダイヤ", "M12 12.2l3.5 4.3-3.5 4.3-3.5-4.3Z"],
  ["club", "クラブ", "M12 12.3a2 2 0 0 1 1.9 2.8 2 2 0 1 1-1 3.7l.7 1.9h-3.2l.7-1.9a2 2 0 1 1-1-3.7A2 2 0 0 1 12 12.3Z"],
];
const CARD = box(3, 1, 18, 22, 3), RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
export const playingCards = each(SUITS.flatMap(([suit, ja, mark]) => RANKS.map((rank) => [suit, ja, mark, rank])), ([suit, ja, mark, rank]) => {
  const word = spell(rank, 12, 7.2, 1.1);
  return [`card-${suit}-${rank.toLowerCase()}`, [`${ja}の${rank}`, "手札", "場に出した", area(CARD) + fill(CARD + outline(word) + mark, CENTER) + hide(line(word) + solid(mark))]];
});

const HOUR_LENGTH = 4.5;
const round = (n) => Number(n.toFixed(2));
export const halfHours = each(Array.from({ length: 12 }, (_, i) => i + 1), (hour) => {
  const angle = ((hour + 0.5) / 6) * Math.PI;
  const tip = `${round(12 + HOUR_LENGTH * Math.sin(angle))} ${round(12 - HOUR_LENGTH * Math.cos(angle))}`;
  return [`clock-${hour}-30`, [`${hour}時半`, "予定", "その時刻", inverted(disc(12, 12, 9.5), `M12 18.5V12L${tip}`, CENTER)]];
});
