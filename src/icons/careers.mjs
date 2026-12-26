// 人事、不動産、契約の追加分。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring } from "../parts.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const bust = (x, y) => `M${x - 4} ${y + 9}v-1a4 4 0 0 1 8 0v1`;
const HOME = line("M3 11l9-8 9 8M5 9v12h14V9");
const plank = (x) => `M${x} 21V7l2.5-3L${x + 5} 7v14Z`;

export const talent = {
  "talent-pool": item("候補者の蓄え", "登録前", "登録済み",
    filledCircle(12, 6, 3) + line("M7 15v-1a5 4 0 0 1 10 0v1M2 14c0 10 20 10 20 0") + draw("M6 19h12")),
  "recruiting-funnel": item("選考の歩留まり", "募集中", "採用",
    line("M2 3h20l-7 9H9Z") + dot(8, 6.5, 1.3) + dot(12, 6.5, 1.3) + dot(16, 6.5, 1.3) + filledCircle(12, 18.5, 3)),
  "candidate-compare": item("候補者の比較", "比較前", "比較中",
    filledCircle(6, 7, 3) + ring(18, 7, 3) + line(`${bust(6, 9)}${bust(18, 9)}`) + draw("M12 3v18")),
  "interview-feedback": item("面接の評価", "未記入", "記入済み",
    filledCircle(7, 9, 3) + line("M2 21v-1a5 5 0 0 1 10 0v1M13 3h9v10h-4l-3 3v-3h-2") + draw("M15.5 8l1.5 1.5 2.5-3")),
  "aptitude-test": item("適性検査", "受検前", "受検済み",
    line("M5 2h14v20H5ZM9 6h6M13 11h3M13 17h3") + draw("M7.5 11l1 1 2-2.5") + draw("M7.5 17l1 1 2-2.5") + line("M8.5 12h.01M8.5 18h.01")),
  "turnover-rate": item("離職率", "低い", "高い",
    line("M10 3H4v18h6") + filledCircle(12, 8, 2.5) + line("M9 17v-1a3 3 0 0 1 6 0v1") + draw("M17 12h5") + draw("M20 10l2 2-2 2")),
  "short-hours": item("時短勤務", "フルタイム", "時短",
    ring(12, 12, 9.5) + filled("M12 12V5a7 7 0 0 1 7 7Z", "14 10") + line("M12 12v5")),
  "comeback-hire": item("出戻り入社", "退職中", "復帰",
    filledCircle(14, 7, 3.5) + line("M8 21v-1a6 6 0 0 1 12 0v1") + draw("M2 13h6") + draw("M5 10l-3 3 3 3")),
  "nap-room": item("仮眠室", "空き", "使用中",
    line("M2 9v11M2 17h20v3M22 17v-3a3 3 0 0 0-3-3h-9v6") + filledCircle(6, 13, 2) + draw("M14 2h4l-4 5h4")),
  "coffee-corner": item("休憩コーナー", "空き", "利用中",
    filled("M4 9h12v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z", "10 14") + line("M16 11h2a2.5 2.5 0 0 1 0 5h-2M3 22h14") + draw("M8 3v3") + draw("M12 3v3")),
  "culture-fit": item("社風との相性", "未確認", "合っている",
    filled("M3 9h5a2 2 0 1 1 4 0h1v4a2 2 0 1 0 0 4v4H3Z", "8 15") + move({ x: -4 }, line("M18 9h5v12h-5v-4a2 2 0 1 1 0-4Z"))),
  "hiring-freeze": item("採用の停止", "募集中", "停止",
    filledCircle(9, 8, 4) + line("M2 21v-1a7 7 0 0 1 8-7") + inverted(disc(17, 17, 5), "M15.3 15v4M18.7 15v4", "17 17")),
};

export const homesite = {
  terrace: item("テラス席", "なし", "あり",
    line("M12 9v13M7 14h10M6 14v8M18 14v8") + filled("M2 9a10 7 0 0 1 20 0Z", "12 6")),
  "wood-fence": item("塀と柵", "なし", "あり",
    line("M1 10h1M1 16h1M22 10h1M22 16h1") + filled(plank(3), "5 13") + line(plank(9.5)) + filled(plank(16), "18 13")),
  "internet-ready": item("ネット無料", "なし", "完備",
    HOME + dot(12, 18, 1.3) + draw("M9.5 15a4 4 0 0 1 5 0") + draw("M7.5 12a7 7 0 0 1 9 0")),
  "walk-minutes": item("駅からの徒歩", "遠い", "近い",
    filledCircle(8, 4, 2) + line("M8 8v6l3 7M8 14l-3 7M4 12l4-4 4 3") + draw("M15 21h7") + draw("M15 17h4")),
  "price-history": item("価格の推移", "非表示", "表示中", HOME + draw("M8 17l3-3 2 2 3-4")),
  "sea-view": item("海が見える", "見えない", "見える",
    rect(2, 2, 20, 20, 1.5) + filledCircle(12, 9, 3) + line("M2 14c2-1.5 3-1.5 5 0s3 1.5 5 0 3-1.5 5 0 3 1.5 5 0") + draw("M6 18h12")),
  "mountain-view": item("山が見える", "見えない", "見える",
    rect(2, 2, 20, 20, 1.5) + filled("M2 18l6-8 4 5 3-4 7 7v4H2Z", "11 17") + ring(16, 7, 1.5)),
  "storage-room": item("納戸", "空", "収納中",
    line("M3 3h18v18H3ZM3 12h18") + filledRect(6, 7, 5, 5, 0.5) + filledRect(13, 15, 5, 6, 0.5)),
  "large-repair": item("大規模修繕", "予定なし", "工事中",
    line("M7 21V5h10v16M10 9h.01M14 9h.01M10 13h.01M14 13h.01M1 21h22") + draw("M3 2v19") + draw("M21 2v19") + draw("M3 7h4") + draw("M17 7h4") + draw("M3 14h4") + draw("M17 14h4")),
  "land-split": item("分譲地", "一筆", "区画分け",
    line("M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3Z") + draw("M9 3v15") + draw("M15 6v15") + draw("M2 13l7-2 6 2 7-2")),
};

export const lawdesk = {
  mediation: item("調停", "対立中", "和解",
    filledCircle(12, 5, 2.5) + line("M9 13v-1a3 3 0 0 1 6 0v1") + move({ x: 2 }, ring(4, 12, 2), line("M1 20v-1a3 3 0 0 1 6 0v1")) + move({ x: -2 }, ring(20, 12, 2), line("M17 20v-1a3 3 0 0 1 6 0v1"))),
  witness: item("証人", "出廷前", "証言中",
    filledCircle(12, 5, 3) + line("M7 13a5 4 0 0 1 10 0") + filled("M3 13h18v4H3Z", "12 15") + line("M5 17v5M19 17v5")),
  "privacy-policy": item("個人情報の扱い", "未同意", "同意済み",
    line("M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v3M8 8h4M8 12h2") + knockout("M17 12l5 2v3c0 3-2 4-5 5-3-1-5-2-5-5v-3Z", `${disc(17, 15.8, 1.2)}M14.7 19.5a2.3 2 0 0 1 4.6 0Z`, "17 17")),
  "bilingual-contract": item("二か国語の契約書", "日本語のみ", "二か国語",
    filled("M3 3h10v14H3Z", "8 10") + line("M17 7h4v14H11v-1") + draw("M15 11h3") + draw("M15 15h3")),
  "contract-compare": item("新旧の対照", "比較前", "比較中",
    rect(2, 3, 8, 18, 1) + rect(14, 3, 8, 18, 1) + line("M5 8h2M17 8h2") + draw("M5 12h2") + draw("M17 12h2") + draw("M4.5 16h3") + draw("M16.5 16h3") + draw("M12 2v20")),
  "signature-order": item("署名の順番", "未設定", "設定済み",
    filledCircle(5, 5, 3) + ring(5, 19, 3) + line("M5 10v4M12 5h9M12 19h3") + draw("M17 19c1-3 2-3 3 0l2-1")),
  "statute-book": item("条文", "未参照", "参照中",
    inverted("M5 2h14v20H5Z", "M14.5 7.5A2.6 2.6 0 0 0 9.5 7.5L14.5 12A2.6 2.6 0 0 1 9.5 12M9.5 16A2.6 2.6 0 0 0 14.5 16", "12 12")),
};
