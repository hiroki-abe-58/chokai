// 名前で探されやすいのに抜けていた基本の形(性別の記号、マウスのボタン、枠の予定地、通貨別の領収書と札)。書式は controls.mjs と同じ
import { box, disc, dotted, fill, filled, inverted, line, rect, solid } from "../parts.mjs";
import { BADGE_SHAPE } from "../shapes.mjs";
import { CURRENCY_SIGNS } from "./directions.mjs";

const chosen = (label, body) => [label, "未選択", "選択中", body];
export const genderSigns = {
  "gender-female": chosen("女性の記号", filled(disc(12, 8, 6), "12 8") + line("M12 14v8M8 18h8")),
  "gender-male": chosen("男性の記号", filled(disc(9, 15, 6), "9 15") + line("M13.5 10.5 21 3M15 3h6v6")),
  "gender-non-binary": chosen("性別を問わない記号", filled(disc(12, 16, 6), "12 16") + line("M12 10V2M8.5 4l7 4M15.5 4l-7 4")),
  "gender-transgender": chosen("トランスジェンダーの記号", filled(disc(12, 13, 5), "12 13") + line("M12 18v4M9.5 20h5M15.5 9.5 21 4M17 4h4v4M8.5 9.5 2 3M2 7V3h4M5 9l3-3")),
};

const MOUSE = rect(5, 2, 14, 20, 7) + line("M5 10h14M12 2v8");
export const mouseButtons = {
  "mouse-left": ["左クリック", "離す", "押す", MOUSE + solid(disc(8.8, 6.8, 1.2)) + fill("M5 10V9a7 7 0 0 1 7-7v8Z", "9 7")],
  "mouse-right": ["右クリック", "離す", "押す", MOUSE + solid(disc(15.2, 6.8, 1.2)) + fill("M19 10V9a7 7 0 0 0-7-7v8Z", "15 7")],
};

const reserved = (label, path, half) => [label, "未定", "確定", rect(3, 3, 18, 18, 2) + dotted(path, 5) + fill(half, "12 12")];
export const reservedPanels = {
  "panel-left-dashed": reserved("左の枠の予定地", "M10 6v12", "M5 3h5v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"),
  "panel-right-dashed": reserved("右の枠の予定地", "M14 6v12", "M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5Z"),
  "panel-top-dashed": reserved("上の枠の予定地", "M6 10h12", "M5 3h14a2 2 0 0 1 2 2v5H3V5a2 2 0 0 1 2-2Z"),
  "panel-bottom-dashed": reserved("下の枠の予定地", "M6 14h12", "M3 14h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"),
};

const boxed = (label, lines) => chosen(label, inverted(box(2.5, 2.5, 19, 19, 3), lines, "12 12"));
export const boxedChevrons = {
  "square-chevron-up": boxed("四角に上向きの山形", "M8 14l4-4 4 4"),
  "square-chevron-down": boxed("四角に下向きの山形", "M8 10l4 4 4-4"),
  "square-chevron-left": boxed("四角に左向きの山形", "M14 8l-4 4 4 4"),
  "square-chevron-right": boxed("四角に右向きの山形", "M10 8l4 4-4 4"),
};
export const evenGrids = {
  "columns-four": ["4列", "1列", "4列", rect(2, 4, 20, 16, 2) + line("M7 4v16M12 4v16M17 4v16") + fill(box(2, 4, 5, 16, 1), "4 12")],
  "rows-four": ["4行", "1行", "4行", rect(4, 2, 16, 20, 2) + line("M4 7h16M4 12h16M4 17h16") + fill(box(4, 2, 16, 5, 1), "12 4")],
  "grid-three-by-two": ["3列2行", "空", "選択中", rect(2, 4, 20, 16, 2) + line("M9 4v16M15 4v16M2 12h20") + fill(box(2, 4, 7, 8, 1), "5 8")],
};

const BILL = "M4 2l3 2 2-2 3 2 3-2 2 2 3-2v20l-3-2-2 2-3-2-3 2-2-2-3 2Z";
export const currencyReceipts = Object.fromEntries(
  CURRENCY_SIGNS.map(([name, ja, d]) => [`receipt-in-${name}`, [`${ja}の領収書`, "未発行", "発行済み", inverted(BILL, d, "12 12")]]),
);
export const currencyBadges = Object.fromEntries(
  CURRENCY_SIGNS.map(([name, ja, d]) => [`badge-in-${name}`, [`${ja}の印`, "未選択", "選択中", inverted(BADGE_SHAPE, d, "12 12")]]),
);
export const currencyNotes =Object.fromEntries(
  CURRENCY_SIGNS.map(([name, ja, d]) => [`note-in-${name}`, [`${ja}の紙幣`, "未選択", "選択中", inverted(box(1, 4, 22, 16, 2), `${d}M4 7v.01M20 17v.01`, "12 12")]]),
);
