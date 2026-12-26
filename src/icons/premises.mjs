// 土地と建物の決まりごと、入居と退去、人事の制度。書式は controls.mjs と同じ
import { circle, dot, draw, erase, filled, filledCircle, filledRect, knockout, line, move, rect } from "../parts.mjs";
import { SMALL_YEN } from "../shapes.mjs";

export const landRules = {
  "building-coverage": ["建ぺい率", "敷地だけ", "建てる範囲を表示", rect(2, 2, 20, 20, 1) + filledRect(6, 6, 10, 10, 0.5) + line("M19 6v.01M19 10v.01M19 14v.01M6 19h.01M10 19h.01M14 19h.01")],
  "floor-area-ratio": ["容積率", "1階だけ", "全階を合計", line("M2 21h20") + filledRect(5, 15, 14, 3, 0.5) + filledRect(5, 9, 14, 3, 0.5) + filledRect(5, 3, 14, 3, 0.5)],
  "road-frontage": ["道に面した土地", "奥まっている", "道に面している", line("M2 17h20M5 21h3M11 21h3M17 21h3") + move({ y: 2 }, filledRect(6, 3, 12, 10, 0.5))],
  setback: ["道から下げて建てる", "線の上", "下げた", line("M2 21h20M4 17h.01M8 17h.01M12 17h.01M16 17h.01M20 17h.01") + move({ y: -3 }, filled("M6 14V9l6-4 6 4v5Z", "12 10"))],
  zoning: ["用途の区分", "未確認", "確認済み", line("M11 3h11v18H11M11 12h11M15 9V6h3v3M15 18h4M17 15v3") + knockout("M2 3h9v18H2Z", "M4 12l2.5-2.5L9 12v4H4Z", "6.5 12")],
  "corner-lot": ["角地", "一方だけ", "二方が道", line("M2 18h13a3 3 0 0 0 3-3V2M2 22h16a4 4 0 0 0 4-4V2") + filledRect(4, 4, 9, 9, 0.5)],
  "flag-lot": ["奥まった土地", "未確認", "確認済み", filled("M5 3h14v10H10v8H5Z", "12 8") + line("M2 21h20")],
};

const HOME = line("M2 11l7-7 7 7M4 10v10h10v-5");
export const movingHomes = {
  "move-in": ["入居", "入居前", "入居済み", HOME + line("M22 13H12") + move({ x: -1 }, line("M15 10l-3 3 3 3"))],
  "move-out": ["退去", "入居中", "退去済み", HOME + line("M11 13h10") + move({ x: 1 }, line("M18 10l3 3-3 3"))],
  "restore-room": ["元の状態に戻す", "傷あり", "修復済み", rect(3, 3, 18, 18, 1.5) + line("M3 16h18") + erase("M13 3l-3 4 4 2-2 4") + draw("M9 9l2 2 4-4")],
  "key-handover": ["鍵の受け渡し", "受け取り前", "受け取り済み", filledCircle(7, 6, 3) + line("M10 6h10M17 6v3M20 6v2M2 17l4-2h5l3 1h5a2 2 0 0 1 0 4h-8l-4-1H2")],
  "trunk-room": ["貸し倉庫", "空き", "契約中", line("M2 9l10-6 10 6v12H2Z") + filledRect(6, 12, 12, 9, 0.5) + line("M9 15h6M9 18h6")],
};

const PERSON = filledCircle(12, 8, 2.5) + line("M7.5 16a4.5 4.5 0 0 1 9 0");
export const staffSystems = {
  "feedback-360": ["周りからの評価", "受ける前", "集まった", PERSON + dot(12, 21, 1.5) + dot(3.5, 7, 1.5) + dot(20.5, 7, 1.5) + draw("M4 11a8 8 0 0 0 5 9M20 11a8 8 0 0 1-5 9M6 4a9 9 0 0 1 12 0")],
  "skill-matrix": ["技能の一覧表", "未評価", "評価済み", rect(2, 3, 20, 18, 1.5) + line("M8 3v18M2 9h20M2 15h20M5 6h.01") + dot(12, 12, 1.3) + dot(17, 18, 1.3) + draw("M17 12h.01M12 18h.01M12 6h.01M17 6h.01")],
  "minimum-wage": ["最低賃金", "下回る", "上回る", line("M2 20h20") + move({ y: -3 }, circle(12, 11, 7), line(`M12 11.5${SMALL_YEN}`))],
  "salary-band": ["給与の幅", "未設定", "設定済み", line("M3 21h18") + filledRect(3, 13, 4, 5, 0.5) + filledRect(10, 8, 4, 7, 0.5) + filledRect(17, 3, 4, 8, 0.5)],
  "work-interval": ["勤務と勤務の間隔", "短い", "十分", line("M2 5v14M22 5v14") + filled("M13 6a6 6 0 1 0 4 8 5 5 0 0 1-4-8Z", "10 13")],
  "job-transfer": ["部署の異動", "異動前", "異動後", rect(2, 12, 8, 9, 1) + rect(14, 12, 8, 9, 1) + move({ x: 12 }, filledCircle(6, 6, 2.5)) + line("M11 6h2")],
};
