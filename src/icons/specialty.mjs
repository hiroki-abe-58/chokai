// 写真・契約・人事・不動産の実務で抜けていたもの。書式は controls.mjs と同じ
import {
  carved, circle, disc, draw, fill, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, solid,
} from "../parts.mjs";
import { badge, BOLT, HOUSE_SHAPE, SMALL_YEN } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
// 右下に印を置くために欠いた書類と家
const CUT_PAGE = line("M10 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M14 3v5h5");
const CUT_HOUSE = line("M10 21H6a2 2 0 0 1-2-2v-9l8-7 8 7");
const LOW_PERSON = circle(8, 7, 3.5) + line("M2 21v-2a6 6 0 0 1 9-5");

export const photoCraft = {
  "iso-sensitivity": item("ISO 感度", "低感度", "高感度", inverted("M2 5h20v14H2Z", "M6 9v6M13 9h-3v3h3v3h-3M16 9h3v6h-3Z", "12 12")),
  "blown-highlights": item("白飛びの警告", "適正", "白飛び", line("M3 3h18v18H3ZM3 17l5-5 4 4 3-3 6 6") + draw("M12 5v5") + draw("M15.5 5v5") + draw("M19 5v5")),
  "crushed-shadows": item("黒つぶれの警告", "適正", "黒つぶれ", rect(3, 3, 18, 18, 2) + filledCircle(8, 8, 1.5) + filled("M3 19l7-8 4 5 2-2 5 5v2H3Z", "12 18")),
  "backlit-photo": item("逆光", "順光", "逆光", circle(17, 7, 3) + draw("M17 1v.01") + draw("M22 3v.01") + draw("M12 3v.01") + draw("M23 8v.01") + filledCircle(9, 11, 3) + filled("M3 22a6 6 0 0 1 12 0Z", "9 19")),
  "telephoto-lens": item("望遠レンズ", "外す", "装着", filled("M2 7h5v10H2Z", "4 12") + line("M7 8h7v8H7M14 6h8v12h-8ZM18 6v12")),
  "darkroom-tray": item("現像", "現像前", "像が出た", line("M2 13h20l-2 8H4Z") + rect(6, 3, 12, 8, 0.5) + draw("M8 9l3-3 2 2 1-1 2 2")),
  "highlight-shadow": item("明暗の調整", "標準", "調整済み", line("M3 7h18M3 17h18") + move({ x: 6 }, inverted(disc(9, 7, 3.5), "M9 7h.01", "9 7")) + move({ x: -6 }, filledCircle(15, 17, 3.5))),
  "reflection-remove": item("映り込みを消す", "映り込み", "除去済み", rect(3, 3, 18, 18, 2) + filled("M6 18l4-6 3 4 2-2 3 4Z", "12 16") + move({ x: 3, y: -3 }, line("M8 8l3-3"))),
  "photo-permission": item("掲載の許可", "未確認", "許可済み", line("M11 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v3M2 16l5-5 3 3") + circle(14, 8, 1) + badge("M14.5 16.5l1.5 1.5 3-3")),
};

export const contractDesk = {
  "personal-seal": item("印鑑", "押印前", "押印済み", filled("M9 2h6v7l1 6H8l1-6Z", "12 9") + line("M7 15h10v3H7Z") + draw("M4 22h16")),
  acceptance: item("検収", "検収前", "合格", line("M10 21H4V8l3-5h10l3 5v2M4 8h16M12 3v5") + badge("M14.5 16.5l1.5 1.5 3-3")),
  disclaimer: item("免責", "責任あり", "免責", line("M9 21c-3-2-5-5-5-9V6l8-3 8 3v3") + badge("M14.5 16.6h4.6")),
  "force-majeure": item("不可抗力", "平常", "発生", line("M7 14a4 4 0 0 1 0-8 6 6 0 0 1 11 1 3.5 3.5 0 0 1 0 7") + solid("M13 10l-4 6h3l-1 6 5-8h-3Z") + draw("M6 18l-2 4") + draw("M20 18l-2 4")),
  "exclusive-right": item("独占の権利", "非独占", "独占", carved("M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6Z", "M8 16h8", "M8 13V8l2 2 2-3 2 3 2-2v5Z", "12 12")),
  collateral: item("担保", "設定前", "設定済み", CUT_HOUSE + line("M9 14h1") + line("M14 16v-2a3 3 0 0 1 6 0v2") + filledRect(12, 16, 10, 6, 1)),
  "payment-terms": item("支払条件", "未定", "合意済み", line("M10 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v3M3 9h17M8 2v4M15 2v4") + badge(`M16.8 16.6${SMALL_YEN}`)),
  "work-order": item("業務委託", "依頼前", "依頼済み", CUT_PAGE + line("M8 12h3M8 16h1") + filledRect(12, 15, 10, 7, 1) + line("M15 15v-2h4v2")),
  "background-screening": item("取引先の審査", "審査前", "問題なし", line("M3 21V4h10v17M7 8h2M7 12h2M7 16h2M2 21h9") + badge("M14.5 16.5l1.5 1.5 3-3")),
};

export const peopleDesk = {
  "business-card": item("名刺", "受け取り前", "交換済み", inverted("M2 5h20v14H2Z", "M6 9h6M6 15h3M13 15h5", "12 12")),
  "leave-of-absence": item("休職", "在籍", "休職中", LOW_PERSON + badge("M15.3 15v3.2M18.3 15v3.2")),
  "return-to-work": item("復職", "休職中", "復帰", LOW_PERSON + badge("M19 16.6h-4.5M16.5 14.6l-2 2 2 2")),
  demotion: item("降格", "変更前", "変更済み", LOW_PERSON + badge("M16.8 14.5v4.2M14.8 16.7l2 2 2-2")),
  "disciplinary-notice": item("懲戒", "調査中", "処分済み", CUT_PAGE + line("M8 12h3M8 16h1") + badge("M16.8 14.3v2.7M16.8 19.2v.01")),
  "harassment-prevention": item("ハラスメント防止", "未実施", "実施中", line("M10 17H8l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4") + line("M9 8h6") + filled("M17 12l5 2v3c0 3-2 4-5 5-3-1-5-2-5-5v-3Z", "17 17")),
  "stress-check": item("ストレスチェック", "受検前", "受検済み", line("M9 21H6v-4a8 8 0 1 1 14-7") + draw("M8 9c2-3 4 3 6 0") + badge("M14.5 16.5l1.5 1.5 3-3")),
  dependents: item("扶養家族", "なし", "あり", circle(8, 6, 3.5) + line("M2 21v-3a6 6 0 0 1 12 0v3") + filledCircle(18, 12, 2) + filled("M15 21v-1a3 3 0 0 1 6 0v1Z", "18 20")),
  "social-insurance": item("社会保険", "未加入", "加入済み", line("M12 13v6a2 2 0 0 0 4 0M12 3V2") + filled("M2 13a10 10 0 0 1 20 0Z", "12 9") + circle(6, 18, 1.5) + line("M3 23a3 3 0 0 1 6 0")),
  "year-end-adjustment": item("年末調整", "未提出", "提出済み", CUT_PAGE + line("M8 8h2M8 12h3") + badge("M14.8 14.8h.01M18.8 18.4h.01M18.8 14.6l-4 4")),
  "part-timer": item("アルバイト", "休み", "勤務中", LOW_PERSON + badge("M16.8 14v2.6l1.7 1")),
  "temp-staff": item("派遣スタッフ", "待機中", "派遣中", LOW_PERSON + filled("M12 14h5v-3l6 6-6 6v-3h-5Z", "17 17")),
  "new-graduate": item("新卒採用", "募集前", "採用", filled("M12 2l10 4-10 4L2 6Z", "12 6") + line("M8 9v3a4 4 0 0 0 8 0V9M5 22a7 5 0 0 1 14 0")),
  "job-grade": item("等級", "現在", "上の等級", line("M2 21h20") + filledRect(3, 15, 4, 6, 0.5) + rect(10, 11, 4, 10, 0.5) + rect(17, 7, 4, 14, 0.5) + move({ x: 7, y: -4 }, line("M3 11l2-2 2 2"))),
};

export const estateDesk = {
  "land-registry": item("登記", "申請前", "登記済み", CUT_PAGE + line("M7 13l3-3 3 3M8 13v4h2") + badge("M14.5 16.5l1.5 1.5 3-3")),
  "estate-broker": item("仲介", "相談前", "仲介中", filled("M8 8l4-4 4 4v4H8Z", "12 9") + circle(4, 14, 2) + circle(20, 14, 2) + line("M1 21a3 3 0 0 1 6 0M17 21a3 3 0 0 1 6 0") + draw("M9 18h6")),
  "key-money": item("礼金", "なし", "あり", CUT_HOUSE + filled(heart(17, 17, 5), "17 17")),
  "lease-renewal-fee": item("更新料", "なし", "あり", line("M20 10a9 9 0 1 0-9 11M20 4v6h-6") + line(`M10 12${SMALL_YEN}`) + filledCircle(18, 18, 3)),
  "loft-room": item("ロフト", "なし", "付き", line("M3 22V8l9-6 9 6v14ZM3 13h9") + line("M12 13v9M16 13v9M12 16h4M12 19h4") + fill("M3 13V8l9-6v11Z", "8 10")),
  "duplex-room": item("メゾネット", "1階", "2階", line("M3 2h18v20H3ZM3 12h7M17 12h4M10 12v3h3v3h3v4") + move({ x: 0, y: -10 }, filledCircle(6.5, 17, 1.5))),
  "building-age": item("築年数", "新築", "築古", CUT_HOUSE + badge("M16.8 14v2.6l1.7 1")),
  "noise-level": item("騒音", "静か", "うるさい", CUT_HOUSE + filled("M10 15h3l4-3v10l-4-3h-3Z", "14 17") + draw("M20 14c2 2 2 4 0 6")),
  "exterior-paint": item("外壁塗装", "塗装前", "塗装済み", line("M3 10l9-7 9 7M5 9v12h7") + filledRect(12, 12, 9, 4, 1) + line("M16 16v5")),
  "house-insulation": item("断熱", "なし", "あり", line(HOUSE_SHAPE) + filled("M7 12l5-4 5 4v6H7Z", "12 14")),
  "home-battery": item("家庭用蓄電池", "放電", "充電済み", CUT_HOUSE + line("M16 11h3") + knockout("M13 12h9v10h-9Z", `M17.5 17${BOLT}`, "17.5 17")),
  "kids-room": item("子供部屋", "空き", "使用中", line("M3 10l9-7 9 7v11H3Z") + filledCircle(12, 11, 2) + filled("M8 18a4 4 0 0 1 8 0Z", "12 17")),
  hallway: item("廊下", "消灯", "点灯", line("M2 2h20v20H2ZM2 2l6 6M22 2l-6 6M2 22l6-6M22 22l-6-6") + filledRect(8, 8, 8, 8, 0)),
};
