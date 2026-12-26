// 読み取り枠の中に対象を置いたもの、画線、電波の強さ。書式は controls.mjs と同じ
import { area, dot, draw, fill, filled, filledCircle, filledRect, fiveStar, heart, hide, line } from "../parts.mjs";
import { SCAN_FRAME } from "../shapes.mjs";

const scan = (label, ...parts) => [`${label}を読み取る`, "読み取り前", "読み取り中", SCAN_FRAME + parts.join("")];
export const scanTargets = {
  "scan-user": scan("人物", filledCircle(12, 9, 2.5), filled("M7 17a5 4 0 0 1 10 0Z", "12 16")),
  "scan-heart": scan("心拍", filled(heart(12, 12.5, 5), "12 12")),
  "scan-star": scan("お気に入り", filled(fiveStar(12, 12, 5.5), "12 12")),
  "scan-eye": scan("視線", line("M6 12c3-6 9-6 12 0-3 6-9 6-12 0Z"), filledCircle(12, 12, 1.5), draw("M12 2v3"), draw("M12 19v3")),
  "scan-box": scan("荷札", filled("M12 6l5 3v6l-5 3-5-3V9Z", "12 12")),
  "scan-search": scan("対象", filledCircle(11, 11, 4), line("M14 14l3 3")),
  "scan-check": scan("合否", hide(dot(12, 12, 2)), draw("M7 12l4 4 6-8")),
  "scan-card": scan("カード", filledRect(6, 8, 12, 8, 1)),
  "scan-leaf": scan("植物の種類", filled("M7 17c-1-7 3-10 10-10 1 7-3 11-10 10Z", "12 12")),
  "scan-cup": scan("食事", filled("M7 8h8v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3Z", "11 12"), line("M15 9h1a2 2 0 0 1 0 4h-1")),
  "scan-car": scan("車のナンバー", line("M8 11l1-3h6l1 3"), filledRect(6, 11, 12, 5, 1)),
};

// 5本で一組の数え方
const BARS = ["M5 4v14", "M9 4v14", "M13 4v14", "M17 4v14", "M2 15 21 7"];
export const tallyMarks = Object.fromEntries([1, 2, 3, 4, 5].map((n) =>
  [`tally-${n}`, [`画線の${n}`, "集計前", "集計済み", line(BARS.slice(0, n).join("")) + draw("M2 22h20")]]));

// 電波の強さ。扇形のうち届いている範囲を塗る
const FULL = 5;
const fan = (level) => {
  const r = (level * 14) / FULL, x = level * 2, y = 20 - (level * 11) / FULL;
  return `M12 20 ${12 - x} ${y}A${r} ${r} 0 0 1 ${12 + x} ${y}Z`;
};
export const wifiStrength = Object.fromEntries([["weak", "弱い", 2], ["fair", "ふつう", 3], ["good", "良い", 4], ["strong", "強い", FULL]].map(([name, ja, level]) =>
  [`wifi-${name}`, [`Wi-Fi の電波が${ja}`, "未接続", "接続中", area(fan(FULL)) + (level < FULL ? area(fan(level)) : "") + fill(fan(level), "12 20")]]));
