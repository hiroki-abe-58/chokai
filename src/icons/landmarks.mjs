// 窓と扉まわり、庭のつくりもの、備えつけの道具。書式は controls.mjs と同じ
import { circle, filled, filledCircle, line, move, rect, solid } from "../parts.mjs";

export const movingGates = {
  "revolving-door": ["回転ドア", "止まる", "回る", line("M5 5a10 10 0 0 1 14 0M5 19a10 10 0 0 0 14 0") + move({ r: 45, o: "12 12" }, line("M12 6v12M6 12h12"))],
  "roller-blind": ["巻き上げ式の日よけ", "上げた", "下ろした", line("M2 3h20M4 3v18h16V3") + move({ sy: 2.6, o: "12 5" }, solid("M7 5h10v4H7Z"))],
  "vertical-blind": ["縦型の日よけ", "開けた", "閉めた", line("M2 3h20") + [4, 9, 15, 20].map((x) => move({ sx: 2, o: `${x} 12` }, solid(`M${x - 1} 6h2v15h-2Z`))).join("")],
};

export const gardenBuilds = {
  gazebo: ["庭のあずまや", "空いている", "使用中", line("M5 10v11M19 10v11M3 21h18M5 16h4M15 16h4") + filled("M2 9l10-6 10 6Z", "12 7")],
  "water-well": ["井戸", "使わない", "使う", filled("M3 7l9-5 9 5Z", "12 5") + line("M5 7v7M19 7v7M12 7v2") + solid("M10 9h4v3h-4Z") + rect(3, 15, 18, 7, 1)],
  "bird-nest": ["鳥の巣", "空", "卵がある", line("M2 13h20c0 5-4 8-10 8S2 18 2 13ZM7 17h4M14 17h3") + filled("M5 13v-2a3.5 4 0 0 1 7 0v2Z", "8 11") + filled("M12 13v-2a3.5 4 0 0 1 7 0v2Z", "16 11")],
  "tree-stump": ["切り株", "切る前", "切った後", line("M4 8v9l-2 4h20l-2-4V8M9 16v2M14 15v3") + filled("M4 7a8 4 0 0 1 16 0a8 4 0 0 1-16 0Z", "12 7")],
};

export const fittedTools = {
  "road-roller": ["ローラー車", "停車", "舗装中", filledCircle(6, 17, 4.5) + circle(18, 18.5, 3) + line("M6 12V9h5V3h9M18 3v7l3 3M11 9v5h2")],
  "water-cooler": ["給水機", "空", "補充済み", filled("M8 2h8v5l-2 3h-4L8 7Z", "12 5") + line("M6 10h12v12H6ZM10 14h4M12 14v2")],
  "key-rack": ["鍵かけ", "貸出中", "返却済み", rect(2, 3, 20, 4, 1) + line("M7 7v3M17 7v3M7 16v5M7 19h2M17 16v5M17 19h2") + filledCircle(7, 13, 3) + filledCircle(17, 13, 3)],
};
