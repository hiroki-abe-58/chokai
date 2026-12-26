// 人事、不動産、契約、動画編集の追加分。書式は controls.mjs と同じ
import { disc, dot, dotted, draw, erase, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";
import { HOUSE_SHAPE, PAGE_SHAPE, SMALL_YEN } from "../shapes.mjs";

const work = (label, body, off = "未着手", on = "完了") => [label, off, on, body];
const calendar = line("M3 5h18v16H3ZM3 9h18M8 2v4M16 2v4");
const person = (x, y) => filledCircle(x, y, 2.5);

export const staffMatters ={
  "maternity-leave": work("産前産後の休み", calendar + filledCircle(12, 13.5, 2) + filled("M7.5 21a4.5 3.5 0 0 1 9 0Z", "12 19"), "申請前", "取得中"),
  "review-meeting": work("評価面談", person(5, 9) + person(19, 9) + line("M2 20v-2a3 3 0 0 1 6 0v2M16 20v-2a3 3 0 0 1 6 0v2") + draw("M10 7V5") + draw("M12 7V3") + draw("M14 7V1") + line("M10 20h4"), "予定", "実施済み"),
  "goal-sheet": work("目標の記入用紙", line(PAGE_SHAPE) + ring(12, 13, 4.5) + show(dot(12, 13, 2)) + draw("M12 13l9-9M18 3v3h3"), "記入前", "提出済み"),
  "withholding-tax": work("源泉徴収", line(PAGE_SHAPE) + line(`M12 11${SMALL_YEN}`) + draw("M8 19h8"), "未処理", "天引き済み"),
  "mid-career-hire": work("中途採用", person(7, 5) + line("M2 20v-3a5 5 0 0 1 9-3") + filledRect(12, 14, 10, 7, 1) + line("M15 14v-2h4v2") + draw("M13 5h8M18 2l3 3-3 3"), "募集中", "入社"),
  "entry-form": work("応募フォーム", rect(3, 2, 18, 20, 2) + filledCircle(12, 8, 2.5) + line("M8 14a4 3 0 0 1 8 0M7 18h4") + filledRect(14, 16.5, 4, 3, 0.5), "未送信", "送信済み"),
  "commute-allowance": work("通勤の手当", filledRect(2, 3, 10, 12, 2) + line("M2 10h10M4 19l1-3M10 19l-1-3M15 11l3 4 3-4M18 15v7M15 17h6M15 20h6"), "申請前", "支給済み"),
  "travel-per-diem": work("出張の手当", filledCircle(7, 7, 3) + line("M7 1v1M7 12v1M1 7h1M12 7h1M3 3l.5.5M11 3l-.5.5M3 11l.5-.5M14 11l3 4 3-4M17 15v7M14 17h6M14 20h6"), "申請前", "支給済み"),
  "contract-employee": work("期間を決めて働く人", person(7, 6) + line("M2 20v-2a5 5 0 0 1 9-3") + filled("M13 9h9v13h-9Z", "17 15") + line("M16 13h3"), "契約前", "契約中"),
  "dual-role": work("兼務", person(12, 5) + line("M12 9v4M5 17v-4h14v4") + filledRect(2, 17, 6, 5, 1) + filledRect(16, 17, 6, 5, 1), "専任", "兼任"),
  "office-attendance": work("会社に出る日", line("M11 21V3h11v18ZM15 7h3M15 11h3M15 15h3") + person(4, 9) + line("M1 21v-3a3 3 0 0 1 6 0v3") + draw("M2 3h6M6 1l2 2-2 2"), "在宅", "出社"),
  "flexible-hours": work("始業と終業を選べる働き方", ring(12, 12, 9.5) + line("M12 7v5") + move({ r: 70, o: "12 12" }, line("M12 12l4 2")) + dotted("M12 6A6 6 0 0 1 18 12", 4), "固定", "選択中"),
};

export const estateMatters ={
  "sell-house": work("家を売る", line("M2 12 9 5l7 7v9H2Z") + draw("M14 3h7v7M21 3l-5 5") + filled("M7 21v-5h4v5Z", "9 18"), "所有中", "売却済み"),
  "house-appraisal": work("家の査定", line("M2 11l6-6 6 6v3M2 11v10h8") + ring(16, 17, 4) + line("M19 20l3 3") + show(dot(16, 17, 1.6)) + draw("M17 3h5") + draw("M17 7h5"), "依頼前", "査定済み"),
  "tenant-screening": work("入居の審査", person(7, 6) + line("M2 20v-2a5 5 0 0 1 10 0v2M15 5h7M15 12h7M15 19h7") + draw("M17 8l1 1 2-2") + draw("M17 15l1 1 2-2"), "審査前", "通過"),
  "common-area": work("共用の廊下", rect(2, 3, 20, 18, 1) + line("M2 9h20M2 15h20M9 3v6M15 3v6M9 15v6M15 15v6") + filledRect(2, 9, 20, 6, 0), "清掃前", "利用中"),
  "garbage-area": work("ごみの置き場", line("M2 21V4h20v17M2 8h20M6 4v4M10 4v4M14 4v4M18 4v4") + filled("M7 21v-5l2-3h6l2 3v5Z", "12 17") + line("M10 11h4"), "収集済み", "回収待ち"),
  "home-sharing": work("民泊", line(HOUSE_SHAPE) + filled("M7 13h10v4H7Z", "12 15") + line("M7 11v8M17 17v2"), "空き", "宿泊中"),
  sublease: work("また貸し", line("M1 10l5-5 5 5v7H1Z") + person(18, 5) + line("M14 13a4 4 0 0 1 8 0") + draw("M4 21h16M17 18l3 3-3 3"), "直接契約", "転貸中"),
  "double-window": work("二重の窓", rect(2, 2, 15, 15, 1) + line("M9 2v15") + draw("M20 6v14H6"), "一重", "二重"),
  "atrium-space": work("吹き抜け", line(HOUSE_SHAPE) + line("M3 15h5M16 15h5") + hide(line("M8 15h8")) + draw("M12 19V9M9 12l3-3 3 3"), "床あり", "吹き抜け"),
  "title-deed": work("家の権利書", line(PAGE_SHAPE) + filled("M8 14l4-4 4 4v5H8Z", "12 15"), "申請前", "取得済み"),
  "property-rounds": work("物件めぐり", line("M1 9l4-4 4 4v5H1ZM15 9l4-4 4 4v5h-8Z") + hide(dotted("M5 18V20H19V18", 7)) + draw("M5 17v3h14v-3") + show(dot(12, 20, 2)), "予定", "見学中"),
};

export const contractMatters ={
  "party-first": work("甲", inverted(disc(12, 12, 10), "M7 6h10v7H7ZM12 6v13M7 9.5h10", "12 12"), "未確認", "確認済み"),
  "party-second": work("乙", inverted(disc(12, 12, 10), "M7 7h9L9 14A3 3 0 0 0 11 18h6v-2", "12 12"), "未確認", "確認済み"),
  "seal-impression": work("印影", line("M20 9V7l-5-5H4v20h7M8 8h4M8 12h3") + filledCircle(16.5, 16.5, 4.5) + line("M16.5 14v5"), "押す前", "押した"),
  "joint-seal": work("ページをまたぐ印", rect(2, 2, 10, 20, 1) + rect(12, 2, 10, 20, 1) + line("M5 6h3M16 6h3") + filledCircle(12, 14, 4), "押す前", "押した"),
  "appendix-sheet": work("別紙", line("M14 22H3V2h9l4 4v3M7 8h4M7 12h3") + filled("M13 12h9v10h-9Z", "17 17"), "なし", "添付済み"),
  "contract-breach": work("契約違反", line("M4 9V2h11l5 5v2M4 15v7h16v-7") + hide(line("M4 9v6M20 9v6")) + draw("M2 12l4-3 4 5 4-5 4 5 4-3"), "履行中", "違反あり"),
  jurisdiction: work("裁判所の管轄", line("M2 9l7-5 7 5ZM4 9v8M9 9v8M2 20h10") + filled("M18 11a4 4 0 0 1 4 4c0 3-2 5-4 7-2-2-4-4-4-7a4 4 0 0 1 4-4Z", "18 15"), "未定", "合意済み"),
  injunction: work("差し止め", line("M12 22H4V2h11l5 5v3M8 8h4M8 12h3") + inverted("M15 13h5l3 3v4l-3 3h-5l-3-3v-4Z", "M15.5 18h4", "17 18"), "申し立て", "差し止め中"),
  "auto-renewal": work("契約の自動更新", line("M20 10V7l-5-5H4v20h7M8 8h4M8 12h3") + hide(line("M14 17h7")) + show(line("M13 16a4 4 0 0 1 7-2M21 18a4 4 0 0 1-7 2M21 11v3h-3M13 23v-3h3")), "手動", "自動"),
  "revision-history": work("改定の記録", line("M11 22H4V2h11l5 5v2M8 8h4M8 12h2") + ring(16.5, 16.5, 5.5) + hide(line("M14.5 16.5h4")) + draw("M16.5 13.5v3l2 1"), "初版", "改定あり"),
  "license-key-agreement": work("使用許諾", line(PAGE_SHAPE) + filledCircle(9, 15, 2.5) + line("M12 15h5v2M14 15v2") + draw("M8 8h6"), "同意前", "許諾済み"),};

export const videoMatters ={
  "easing-curve": work("動きの緩急", rect(2, 2, 20, 20, 2) + hide(line("M6 18 18 6")) + draw("M6 18c9 0 3-12 12-12") + dot(6, 18, 1.8) + dot(18, 6, 1.8), "一定", "緩急あり"),
  "cut-point": work("切る位置", filledRect(2, 8, 8, 8, 1) + filledRect(14, 8, 8, 8, 1) + line("M12 3v18M10 2h4") + hide(line("M10 9h4M10 15h4")), "つながっている", "切った"),
  "color-wheels": work("明るさ別の色合わせ", ring(6, 9, 4.5) + ring(18, 9, 4.5) + ring(12, 17, 4.5) + move({ x: 2, y: -1 }, dot(6, 9, 1.2)) + move({ x: -2, y: 1 }, dot(18, 9, 1.2)) + move({ x: 1, y: 2 }, dot(12, 17, 1.2)), "調整前", "調整済み"),
  "dolly-track": work("レールで動かす撮影", line("M1 21h22M5 19v3M10 19v3M14 19v3M19 19v3") + move({ x: 8 }, filledRect(2, 5, 9, 7, 1), line("M11 7l3-2v7l-3-2M4 12v3M9 12v3"), dot(4, 16.5, 1.3), dot(9, 16.5, 1.3)), "開始位置", "移動中"),
  "key-out-background": work("背景の色を抜く", rect(2, 3, 20, 18, 2) + filledCircle(12, 9, 2.5) + line("M7 21v-2a5 5 0 0 1 10 0v2") + erase("M5 6v12") + erase("M19 6v12") + show(dotted("M5 7V17", 4), dotted("M19 7V17", 4)), "背景あり", "抜いた"),
  "clip-stack": work("素材を重ねる", filledRect(6, 3, 16, 5, 1) + filledRect(2, 10, 12, 5, 1) + rect(8, 17, 14, 5, 1), "1 段", "重ねた"),
  "beat-cut": work("音に合わせて切る", line("M3 9v6M7 6v12M11 9v6M15 4v16M19 8v8") + draw("M7 2v.01") + draw("M15 1v.01") + draw("M2 22h20"), "ずれている", "そろっている"),
};
