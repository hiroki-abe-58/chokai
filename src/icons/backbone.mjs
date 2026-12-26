// 業務アプリの主要な名詞(作業、企画、予算など)と状態の組。言葉と印の形は combos.mjs が持つ。右下は印のために空ける
import { dot, line, solid } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const TASK = line("M9.5 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 9l3 3 6-6");
const PROJECT = line("M9.5 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M7 8h5M10 12h1M7 16h2M16 8h1");
const MILESTONE = line("M9 19 2 12l9-9 7 7M11 9v.01");
const INCIDENT = line("M9 20H4a2 2 0 0 1-2-3L9 4a2 2 0 0 1 4 0l3 5M11 9v4");
const BUDGET = line("M8 2h7l-2 4h-3ZM10 6c-5 3-7 7-7 11a4 4 0 0 0 4 4h3M13 6c2 1 4 3 5 4M7 14h4");
const METRIC = line("M3 3v16a2 2 0 0 0 2 2h5M7 14l4-5 3 2 6-7M16 4h4v4");
const WIDGET = line("M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM15 3h5a1 1 0 0 1 1 1v5M14 9V4M9 21H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h5");
const SENSOR = dot(11, 10, 2) + line("M6 5a7 7 0 0 0 0 10M16 5a7 7 0 0 1 2 5M3 2a11 11 0 0 0 0 16M19 2a11 11 0 0 1 3 8");
const NETWORK = dot(5, 5, 2) + dot(19, 5, 2) + dot(11, 11, 2) + dot(5, 19, 2) + line("M5 5l6 6 8-6M11 11l-6 8M5 5v14");
const GAUGE = line("M4 18a9 9 0 1 1 17-8M9 13l4-6");
const WAREHOUSE = line("M9 21H3V7l9-5 9 5v3M8 9h8M7 13h2M7 17h2");
const AVATAR = line("M10 20a9 9 0 1 1 11-10M7 17a5 5 0 0 1 4-3") + dot(12, 9, 3);
const REVIEW = line("M21 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16l4-3h3") + solid("M11 6l1 2.5h2.6l-2.1 1.6.8 2.5-2.3-1.5-2.3 1.5.8-2.5-2.1-1.6H10Z");
const VITAL = line("M2 8h3l3 10 4-15 2 5h8");
const VECTOR = line("M5 17C5 9 9 5 17 5M9 5H5M3 17h4v4H3ZM17 3h4v4h-4Z");

export const planningStates = {
  ...cornered("task", "作業", TASK, ["plus", "minus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "user", "sync", "question", "bell", "ai", "view", "forward", "linked", "yen"]),
  ...cornered("project", "企画", PROJECT, ["plus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "user", "cog", "sync", "view", "ai", "linked", "down", "yen"]),
  ...cornered("milestone", "節目", MILESTONE, ["plus", "check", "x", "alert", "edit", "clock", "star", "user", "bell", "linked"]),
  ...cornered("incident", "障害", INCIDENT, ["plus", "check", "search", "clock", "user", "bell", "edit", "view", "linked", "ai"]),
};

export const budgetStates = cornered("budget", "予算", BUDGET, ["plus", "minus", "check", "x", "alert", "edit", "lock", "clock", "user", "search", "ai", "up", "down", "view"]);
export const metricStates = cornered("metric", "指標", METRIC, ["plus", "check", "alert", "search", "edit", "star", "clock", "user", "cog", "view", "ai", "bell", "down"]);
export const widgetStates = cornered("widget", "画面の部品", WIDGET, ["plus", "minus", "check", "x", "alert", "edit", "cog", "lock", "search", "star", "sync"]);

export const deviceStates = {
  ...cornered("sensor", "感知器", SENSOR, ["plus", "check", "x", "alert", "cog", "search", "clock", "bell", "linked", "lock", "sync"]),
  ...cornered("network", "回線網", NETWORK, ["plus", "minus", "check", "x", "alert", "search", "lock", "cog", "sync", "view"]),
  ...cornered("gauge", "計器", GAUGE, ["plus", "check", "alert", "edit", "cog", "clock", "search"]),
};

export const warehouseStates = cornered("warehouse", "倉庫", WAREHOUSE, ["plus", "check", "x", "alert", "search", "lock", "clock", "user", "cog", "up", "down", "view", "yen"]);
export const avatarStates = cornered("avatar", "似顔絵", AVATAR, ["plus", "minus", "check", "x", "alert", "edit", "lock", "search", "star", "clock", "sync", "cog", "question"]);
export const reviewStates = cornered("review", "感想", REVIEW, ["plus", "check", "x", "alert", "search", "edit", "clock", "user", "ai", "view", "question", "bell"]);
export const vitalStates = cornered("vital", "心拍の記録", VITAL, ["plus", "check", "alert", "search", "clock", "down", "up", "sync", "bell", "user", "ai"]);
export const vectorStates = cornered("path", "曲線", VECTOR, ["plus", "minus", "check", "x", "edit", "lock", "linked"]);
