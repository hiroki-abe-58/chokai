// ほかのアイコン集と突き合わせて見つかった抜け(図表、置き場、食卓、合図)。書式は controls.mjs と同じ
import { circle, dot, draw, erase, filled, filledCircle, hide, line, rect, show } from "../parts.mjs";
import { cornered } from "./combos.mjs";

export const chartGaps = {
  "horizontal-bar-chart": ["横棒グラフ", "見出しだけ", "値を表示", line("M4 2.5v19") + draw("M8 6h12") + draw("M8 12h7") + draw("M8 18h10") + erase("M8 6h2M8 12h2M8 18h2")],
  "grouped-bar": ["組み棒グラフ", "今年だけ", "前年と並べる", line("M2.5 21.5h19M5 21V9M12 21V5M19 21v-9") + draw("M8.5 21v-7") + draw("M15.5 21V11")],
  "bullet-chart": ["目標つき横棒", "目標だけ", "実績を表示", rect(2, 8, 20, 8, 1.5) + line("M17 5v14") + draw("M5 12h9")],
};

export const placeGaps = {
  "nested-folder": ["重ねたフォルダ", "閉じている", "選択中", filled("M7 4a1.5 1.5 0 0 1 1.5-1.5h3l2 2.5h7A1.5 1.5 0 0 1 22 6.5V14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z", "14.5 10") + line("M2.5 8v10.5a2 2 0 0 0 2 2H17")],
  "ship-wheel": ["操舵輪", "停泊中", "操船中", circle(12, 12, 7.5) + filledCircle(12, 12, 3.5) + line("M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4")],
  stopover: ["経由地", "直行", "経由する", dot(4, 16, 2) + dot(20, 16, 2) + line("M4.5 12a8 8 0 0 1 2-3M19.5 12a8 8 0 0 0-2-3") + filledCircle(12, 7, 3.2)],
  "flag-triangle": ["三角の旗", "未設置", "設置済み", line("M6 22V2") + filled("M6 3l14 6-14 6Z", "6 9")],};

export const tableGaps = {
  "ice-cream-cup": ["カップのアイス", "未注文", "注文済み", line("M3 12h18M5 12l1.5 7a2 2 0 0 0 2 1.5h7a2 2 0 0 0 2-1.5L19 12") + filled("M6 11.5a6 6 0 0 1 12 0Z", "12 11.5")],  "eye-closed": ["閉じた目", "閉じている", "開いている", hide(line("M2.5 9a10.5 10.5 0 0 0 19 0M12 15v3.5M6 13.5l-2 3M18 13.5l2 3")) + show(line("M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z") + dot(12, 12, 3))],
};

const HOOK = line("M14 7a3 3 0 1 0-4 2L6 15M9 18a3 3 0 1 1-4-3M14 7l3 3");
export const hookGaps = cornered("webhook", "外部への通知", HOOK, ["edit", "search", "cog", "sync", "view", "user","plus", "check", "x", "alert", "lock", "clock"]);
