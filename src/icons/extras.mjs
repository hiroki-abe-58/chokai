// ほかのアイコン集と突き合わせて見つかった抜けの続き(予定表、吹き出し、水位、停止、盤面と装置の状態)。書式は controls.mjs と同じ
import { area, block, circle, dot, draw, erase, fill, filled, filledCircle, inverted, line, move, rect } from "../parts.mjs";
import { SHIELD_SHAPE, TALK_SHAPE } from "../shapes.mjs";
import { cornered } from "./combos.mjs";
import { off } from "./switches.mjs";

const SHEET = rect(3, 4, 18, 18, 2) + line("M8 2v4M16 2v4M3 10h18");
export const calendarExtras = {
  "calendar-next": ["次の月へ", "今月", "次の月", SHEET + line("M8 13l3 3-3 3") + draw("M13 13l3 3-3 3")],
  "calendar-previous": ["前の月へ", "今月", "前の月", SHEET + line("M16 13l-3 3 3 3") + draw("M11 13l-3 3 3 3")],
  "calendar-dot": ["印のある日", "予定なし", "予定あり", SHEET + filledCircle(12, 16, 3.2)],
  "calendar-first-day": ["月の初日", "未選択", "選択中", SHEET + line("M14 14h3M14 18h3") + move({ s: 2.3, o: "6 13" }, block(6, 13, 2, 2, 0.3))],
  "calendar-last-day": ["月の末日", "未選択", "選択中", SHEET + line("M7 14h3M7 18h3") + move({ s: 2.3, o: "18 19" }, block(16, 17, 2, 2, 0.3))],
};

const talk = (label, lines, before = "未読", after = "既読") => [label, before, after, inverted(TALK_SHAPE, lines, "12 10.5")];
export const chatExtras = {
  "chat-reply": talk("発言に返事をする", "M10 7 7 10l3 3M7 10h10", "未返信", "返信済み"),
  "chat-text": talk("文章の発言", "M7 8h10M7 12h6"),
  "chat-diff": talk("変更点への意見", "M12 6v5M9.5 8.5h5M9.5 14h5", "未解決", "解決済み"),
  "chat-share": talk("発言を広める", "M12 14V7M9 10l3-3 3 3", "自分だけ", "共有済み"),
};

const swell = (y) => `M2 ${y}c2 0 2-2 5-2s3 2 5 2 2-2 5-2 3 2 5 2`;
export const sceneExtras = {
  "waves-up": ["水位の上昇", "平常", "上昇中", line(swell(20.5) + "M12 10V2M8.5 5.5 12 2l3.5 3.5") + draw(swell(15.5))],
  "waves-down": ["水位の低下", "平常", "低下中", line(swell(20.5) + "M12 2v8M8.5 6.5 12 10l3.5-3.5") + erase(swell(15.5))],
  houses: ["家並み", "空き", "入居中", filled("M2 12l5-5 5 5v9H2Z", "7 15") + line("M11 6l4-4 7 7v12h-6")],
  "building-complex": ["ビル群", "閉館", "開館", filled("M2 10h7v11H2Z", "5.5 15") + line("M9 6V2h13v19H13M13.5 7h.01M17.5 7h.01M13.5 11.5h.01M17.5 11.5h.01M13.5 16h.01M17.5 16h.01")],
  squiggle: ["手書きの波線", "下書き", "清書", line("M2 12c2-6 4-6 5 0s3 6 5 0") + draw("M12 12c2-6 4-6 5 0s3 6 5 0")],
  "shield-half": ["半分の盾", "片側だけ", "両側を保護", area("M12 2 4 5v6c0 5 3 9 8 11Z") + fill("M12 2l8 3v6c0 5-3 9-8 11Z", "12 12") + line(SHIELD_SHAPE)],
};

export const stoppedExtras = {
  "milk-off": off("乳製品を使わない", "使う", "不使用", line("M7 9l2-4h6l2 4M9 5V2h6v3M7 14h10"), rect(7, 9, 10, 13, 1.5)),
  "wine-off": off("酒類の提供を止める", "提供中", "停止中", line("M7 2h10l1 6a6 6 0 0 1-12 0ZM12 14v8M8 22h8M6 8h12")),
  "cursor-off": off("操作を受け付けない", "操作できる", "操作不可", line("M4 3l16 7-7 3-3 7Z")),
  "locate-off": off("現在地を使わない", "使用中", "停止中", circle(12, 12, 6), dot(12, 12, 2), line("M12 2v4M12 18v4M2 12h4M18 12h4")),
  "vibrate-off": off("振動を止める", "振動あり", "振動なし", rect(8, 3, 8, 18, 1.5), line("M4 8v8M20 8v8")),
  "brain-off": off("考えるのをやめる", "考え中", "休憩中", line("M12 5a3 3 0 0 0-6 0 4 4 0 0 0-3 6 4 4 0 0 0 1 6 4 4 0 0 0 8 1ZM12 5a3 3 0 0 1 6 0 4 4 0 0 1 3 6 4 4 0 0 1-1 6 4 4 0 0 1-8 1")),
};

// 右下を欠いた下絵に状態の印を添える
const GRID = line("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 9h18M9 3v18M15 3v6");
const KANBAN = line("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M8 7v9M12 7v3M16 7v2");
const HOURGLASS = line("M4 2h14M4 22h5M6 2v4l5 6-5 6v4M16 2v4l-3 3");
const CHIP = line("M9 18H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2M10 2v4M14 2v4M2 10h4M2 14h4M10 18v3");
const COLUMNS = line("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M9 3v18M15 3v6");
const BRAIN = line("M12 9V5a3 3 0 0 0-6 0 4 4 0 0 0-3 6 4 4 0 0 0 1 6 4 4 0 0 0 5 3.5M12 5a3 3 0 0 1 6 0 4 4 0 0 1 3 4");
export const boardExtras = {
  ...cornered("grid", "表の枠", GRID, ["ai", "plus", "check", "x", "search", "lock", "edit", "cog"]),
  ...cornered("kanban", "作業の看板", KANBAN, ["ai", "plus", "check", "x", "alert", "clock", "user", "cog"]),
  ...cornered("columns", "列の並び", COLUMNS, ["plus", "minus", "check", "x", "cog", "lock"]),
};
export const deviceExtras = {
  ...cornered("cpu", "処理装置", CHIP, ["ai", "check", "x", "alert", "clock", "cog", "lock", "up"]),
  ...cornered("hourglass", "待ち時間", HOURGLASS, ["plus", "minus", "check", "x", "alert", "cog"]),
  ...cornered("brain", "思考", BRAIN, ["ai", "plus", "check", "x", "alert", "heart", "search", "cog", "question"]),
};
