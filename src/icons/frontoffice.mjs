// 人事、不動産、契約の実務で抜けていたもの。書式は controls.mjs と同じ
import { SMALL_YEN } from "../shapes.mjs";
import { disc, dot, draw, filled, filledCircle, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const CORNER = disc(17.5, 17, 5.5);
const SHEET = "M20 9V7l-5-5H4v20h7";
const HOUSE = "M2 11 10 4l8 7M4 10v11h7";
const BUST = line("M2 21v-1a7 7 0 0 1 9-6.7");
const yen = (x, y) => `M${x} ${y}${SMALL_YEN}`;

export const peopleOps = {
  "performance-rating": matter("人事評価の査定", "評価前", "評価済み", filledCircle(8, 6, 3.5) + line("M2 21v-2a6 6 0 0 1 12 0v2") + line("M18 21v-3M22 21v-3") + draw("M18 18v-5M22 18V6")),
  "identity-screening": matter("身元の確認", "確認前", "確認済み", ring(8, 7, 4) + BUST + line("M20.5 20.5 23 23") + filledCircle(17, 17, 4.5)),
  "satisfaction-survey": matter("満足度の調査", "回答前", "回答済み", rect(2, 3, 20, 18, 2) + line("M7 9v.5M13 9v.5") + hide(line("M7 14h6")) + show(line("M6.5 13a4 4 0 0 0 7 0")) + line("M18 8v.01M18 12v.01M18 16v.01")),
  "leave-balance": matter("有給の残り日数", "残りわずか", "たっぷり", line("M3 5h18v16H3ZM3 10h18M8 2v5M16 2v5") + dot(8, 15.5, 1.6) + show(dot(12, 15.5, 1.6), dot(16, 15.5, 1.6)) + hide(line("M12 15.5h.01M16 15.5h.01"))),
  "visitor-record": matter("訪問者の記録", "受付前", "入館中", filledCircle(7, 6, 3.5) + line("M1.5 21v-2a5.5 5.5 0 0 1 11 0v2") + line("M16 4h6v17h-6M19 9h.01") + draw("M16 13h3M17.5 11l2 2-2 2")),
  "start-date": matter("入社日", "調整中", "決定", line("M3 5h18v7M3 5v16h7M3 10h18M8 2v5M16 2v5") + filledCircle(17, 15, 2.5) + filled("M12.5 22.5a4.5 3.5 0 0 1 9 0Z", "17 21")),
  "team-transfer": matter("別の部署へ移る", "いまの部署", "新しい部署", rect(1, 3, 9, 18, 1.5) + rect(14, 3, 9, 18, 1.5) + move({ x: 13 }, dot(5.5, 8, 2)) + draw("M4 15h14M15.5 12.5 18 15l-2.5 2.5")),};

export const propertyDesk = {
  "restore-original": matter("原状回復", "退去のまま", "元どおり", line(HOUSE) + draw("M22 17a5 5 0 1 1-2-4M21 9.5v4h-4") + dot(17, 17, 1.2)),
  "rent-overdue": matter("家賃の滞納", "期限内", "滞納中", line(HOUSE) + inverted(CORNER, "M17.5 14v3M17.5 20h.01", "17.5 17")),
  "important-matters": matter("重要事項の説明", "説明前", "説明済み", line(`${SHEET}M8 7h4`) + line("M8 11v3M8 17h.01") + inverted(CORNER, "M15 17l2 2 3.5-4", "17.5 17")),
  "base-isolation": matter("免震構造", "通常", "免震", move({ y: -2 }, line("M5 15V4h14v11ZM9 8h.01M15 8h.01M9 11.5h.01M15 11.5h.01")) + line("M2 22h20") + draw("M7 15l2 1.5-4 1.5 2 1.5V22") + draw("M17 15l2 1.5-4 1.5 2 1.5V22")),
  "repair-fund": matter("修繕の積立金", "積み立て前", "積み立て中", line("M3 21V3h10v5M3 21h6M7 7h2M7 11h1M7 15h1") + inverted(disc(16.5, 15.5, 6), yen(16.5, 15.5), "16.5 15.5")),
  "owners-meeting": matter("管理組合の集まり", "開催前", "開催中", line("M3 13V8l9-5 9 5v5M12 8v.01") + hide(line("M5 18h.01M12 18h.01M19 18h.01")) + show(dot(5, 17.5, 2.7), dot(12, 17.5, 2.7), dot(19, 17.5, 2.7)) + line("M2 22.5h6M9 22.5h6M16 22.5h6")),
};

export const contractCare = {
  "contract-period": matter("契約の期間", "期間外", "有効", line(`${SHEET}M8 8h4M8 12h2`) + line("M13 15v6M22 15v6") + draw("M13 18h9")),
  "seal-request": matter("押印の依頼", "依頼前", "押印済み", line("M20 9V7l-5-5H4v20h6M8 8h4M8 12h3") + move({ y: 2 }, filled("M15 12h5v3l1 3h-7l1-3Z", "17 15")) + draw("M13 22.5h9")),
  "contract-difference": matter("契約書の新旧比較", "旧版", "差分あり", rect(1, 3, 9, 18, 1) + rect(14, 3, 9, 18, 1) + line("M4 8h3M4 12h3M17 8h3M17 16h3") + hide(line("M17 12h3")) + draw("M17 12h3M18.5 10.5v3") + draw("M4 16h3")),
  "obligation-tracker": matter("契約上の義務の管理", "未対応", "対応済み", line(`${SHEET}M8 8h.01M8 12h.01M8 16h.01M12 8h3M12 12h1`) + rect(13, 13, 9, 9, 1) + draw("M15 17.5l2 2 3-3.5")),
  "grace-period": matter("猶予期間", "期限どおり", "猶予あり", ring(9, 12, 7) + line("M9 8v4l2.5 1.5") + hide(line("M20 8v8")) + draw("M17 12h6M20.5 9.5 23 12l-2.5 2.5")),
};
