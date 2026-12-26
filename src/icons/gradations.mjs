// 番号や段階を器に入れた組(手順、レベル、評価、レンズ、解像度、血液型など)。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { inverted } from "../parts.mjs";
import { BADGE_SHAPE, DROP } from "../shapes.mjs";
import { sign } from "./lettered.mjs";

const family = (prefix, words, icon) => Object.fromEntries(words.map((word) => [`${prefix}-${String(word).toLowerCase()}`, icon(String(word))]));
const upTo = (n) => Array.from({ length: n }, (_, i) => i + 1);

export const stepNumbers = family("step", upTo(9), (n) => [`手順${n}`, "未完了", "完了", inverted("M2 4h14l6 8-6 8H2Z", spell(n, 10, 12, 1.8), "10 12")]);

const HEXAGON = "M12 2l9 5v10l-9 5-9-5V7Z";
export const levelNumbers = family("level", upTo(10), (n) => [`レベル${n}`, "未到達", "到達", inverted(HEXAGON, spell(n, 12, 12, n.length > 1 ? 1.4 : 1.8), "12 12")]);

export const gradeLetters = family("grade", ["S", "A", "B", "C", "D", "E", "F"], (letter) => [`${letter} 評価`, "未評価", "評価済み", inverted(BADGE_SHAPE, spell(letter, 12, 12, 1.6), "12 12")]);

// カメラに焦点距離の数字
export const focalLengths = family("focal", [14, 16, 20, 24, 28, 35, 40, 50, 70, 85, 100, 135, 200, 300, 400, 600], (n) => [
  `${n}mm のレンズ`, "未装着", "装着中", inverted("M2 7h5l2-4h6l2 4h5v14H2Z", spell(n, 12, 13.5, n.length > 2 ? 1 : 1.4), "12 13"),
]);

export const resolutions = family("quality", ["3K", "7K", "10K", "12K", "16K"], (word) => sign(`${word} 画質`, word, "未選択", "選択中"));

export const bloodTypes = family("blood", ["A", "B", "O", "AB"], (type) => [`${type} 型の血液`, "不足", "足りている", inverted(DROP, spell(type, 12, 14.5, type.length > 1 ? 0.9 : 1.5), "12 14")]);

const GARMENT = "M8 3h8l6 4-2 5-2-1v10H6V11l-2 1-2-5Z";
export const garmentSizes = family("wear-size", ["S", "M", "L"], (size) => [`${size} の服`, "未選択", "選択中", inverted(GARMENT, spell(size, 12, 13.5, 1.2), "12 13")]);
export const labelSizes = {
  "size-xxs": sign("XXS サイズ", "XXS", "未選択", "選択中"),
  "size-xxl": sign("XXL サイズ", "XXL", "未選択", "選択中"),
  "size-3l": sign("3L サイズ", "3L", "未選択", "選択中"),
  "size-ll": sign("LL サイズ", "LL", "未選択", "選択中"),
  "size-free": sign("フリーサイズ", "F", "未選択", "選択中"),
};
