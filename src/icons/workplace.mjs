// 人事・不動産・契約の追加分。書式は controls.mjs と同じ
import {
  box, circle, disc, draw, fill, filled, filledCircle, filledRect, heart, hide, inverted, knockout, line, move, rect, star,
} from "../parts.mjs";
import { CORNER_LENS, CORNER_LOCK, HOUSE_SHAPE, PAGE, SMALL_YEN } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
// 左上に寄せた小さな人。右側に印を置く
const PERSON = circle(8, 7, 3.5) + line("M2 20v-1a6 6 0 0 1 6-6h1");

export const workplaceHr = {
  // 採用
  "job-search": item("求人検索", "検索前", "検索中", line("M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M11 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3") + CORNER_LENS),
  "job-board": item("求人掲示板", "募集前", "掲載中", rect(2, 3, 20, 14, 1.5) + filledRect(5, 6, 5, 7, 0.5) + filledRect(14, 6, 5, 4, 0.5) + line("M7 17l-2 5M17 17l2 5M14 13h5")),
  "resume-search": item("候補者検索", "検索前", "検索中", PERSON + CORNER_LENS),
  "group-interview": item("集団面接", "面接前", "面接中", [5, 12, 19].map((x) => filledCircle(x, 6, 2.5)).join("") + line("M2 14a3 3 0 0 1 6 0M9 14a3 3 0 0 1 6 0M16 14a3 3 0 0 1 6 0M2 18h20M4 18v4M20 18v4")),
  shortlist: item("候補の絞り込み", "選考前", "通過", line("M12 6h9M12 12h9M12 18h9") + filledCircle(5, 6, 2) + circle(5, 18, 2) + draw("M3 12l2 2 3-4")),
  internship: item("職場体験", "募集中", "体験中", filled("M12 3l10 5-10 5L2 8Z", "12 8") + line("M6 11v5c3 3 9 3 12 0v-5M22 8v6")),
  "work-permit": item("就労許可", "申請中", "許可", inverted(box(3, 3, 18, 18, 2), "M7 8h10M7 12h4M14 16h3", "12 12")),

  // 勤務と給与
  payslip: item("給与明細", "未確認", "確認済み", inverted("M4 2h16v20l-4-2-4 2-4-2-4 2Z", `M12 11${SMALL_YEN}`, "12 11")),
  "commuter-pass": item("定期券", "期限切れ", "有効", rect(2, 5, 20, 14, 2) + line("M6 10h3M15 10h3M6 15h5") + draw("M10 10h4") + filledCircle(17, 15, 1.5)),
  "lunch-break": item("昼休み", "勤務中", "休憩中", inverted("M3 10h13v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z", "M7 14h5", "9 15") + line("M20 3v18M20 3c-3 1-3 7 0 9") + draw("M7 7V4") + draw("M12 7V4")),
  "smoking-area": item("喫煙所", "空き", "利用中", filledRect(2, 15, 13, 4, 0.5) + line("M18 15v4M22 15v4") + draw("M18 11c0-3-4-2-4-6") + draw("M22 11c0-5-4-4-4-8")),
  "dress-code": item("服装規定", "自由", "規定あり", filled("M12 7l3 3-1 9-2 3-2-3-1-9Z", "12 15") + line("M7 2l5 5 5-5M4 4v18M20 4v18")),
  hotline: item("内部通報", "未受理", "受理", filled("M4 9h3l8-5v14l-8-5H4Z", "9 11") + line("M7 14l1 6h3l-1-5") + draw("M19 8v3") + draw("M19 15h.01")),
  headcount: item("人員計画", "計画中", "確定", filledCircle(7, 6, 3) + line("M2 17v-1a5 5 0 0 1 10 0v1M2 21h20M16 5h5M16 9h5M16 13h5")),

  // 育成と関係
  mentor: item("相談役", "未設定", "設定済み", filledCircle(7, 6, 3.5) + circle(18, 10, 2.5) + line("M2 20v-2a5 5 0 0 1 10 0v2M15 20v-1a3 3 0 0 1 6 0v1") + draw("M12 4c2-1 4 0 5 2")),
  "career-path": item("キャリアの道筋", "検討中", "決定", filled("M3 21v-5h6v-5h6V6h6v15Z", "14 16") + line("M3 11l8-8M7 3h4v4")),
  "org-transfer": item("組織変更", "変更前", "変更後", filledRect(8, 2, 8, 5, 1) + rect(2, 17, 6, 5, 1) + rect(16, 17, 6, 5, 1) + line("M5 17v-4h14v4M12 7v6")),
  "team-building": item("チームづくり", "結成前", "結成", circle(12, 12, 3) + filledCircle(12, 4, 2) + filledCircle(19, 16, 2) + filledCircle(5, 16, 2) + draw("M7 6a9 9 0 0 0-4 6") + draw("M17 6a9 9 0 0 1 4 6") + draw("M8 21a9 9 0 0 0 8 0")),
};

export const workplaceEstate = {
  // 物件の状態
  "house-check": item("内見済みの物件", "未確認", "確認済み", inverted(HOUSE_SHAPE, "M8 14l3 3 5-6")),
  "house-plus": item("物件を追加", "未追加", "追加済み", inverted(HOUSE_SHAPE, "M12 11v6M9 14h6")),
  "house-x": item("成約済みの物件", "募集中", "成約", inverted(HOUSE_SHAPE, "M9 11l6 6M15 11l-6 6")),
  "house-heart": item("気になる物件", "未登録", "登録済み", knockout(HOUSE_SHAPE, heart(12, 14, 4))),
  "house-star": item("おすすめ物件", "通常", "おすすめ", knockout(HOUSE_SHAPE, star(12, 13.5, 5))),
  "house-question": item("物件の相談", "未相談", "相談済み", inverted(HOUSE_SHAPE, "M10 11a2 2 0 1 1 3 2l-1 1M12 18h.01")),
  "house-warning": item("告知事項", "告知なし", "告知あり", inverted(HOUSE_SHAPE, "M12 10v4M12 18h.01")),
  "house-yen": item("住まいの費用", "試算前", "試算済み", inverted(HOUSE_SHAPE, `M12 13${SMALL_YEN}`)),
  "vacant-room": item("空室", "満室", "空室", rect(5, 2, 14, 20, 1) + move({ sx: 0.6, o: "5 12" }, filled("M5 2h14v20H5Z", "12 12")) + line("M2 22h20")),

  // 設備とつくり
  "roof-tile": item("瓦屋根", "補修前", "補修済み", inverted("M12 3 22 13H2Z", "M8 11h.01M12 8v3M16 11h.01", "12 9") + line("M5 13v8h14v-8")),
  chimney: item("煙突", "停止中", "使用中", filled("M3 22v-8l8-6 8 6v8Z", "11 16") + line("M15 10V7h4v6") + draw("M17 4c-2-1 2-1 0-3") + draw("M21 5c-2-1 2-1 0-3")),
  "door-lock": item("玄関のかぎ", "施錠", "解錠", circle(12, 8, 5.5) + move({ r: 90, o: "12 8" }, line("M12 6v4")) + line("M9 13l-1 8h8l-1-8")),
  "house-key": item("家のかぎ", "未受け取り", "受け取り済み", knockout("M12 2l7 5v6H5V7Z", disc(12, 8, 1.6), "12 8") + line("M12 13v9M12 21h4M12 17h3")),
  "sliding-door": item("引き戸", "閉じる", "開ける", rect(2, 3, 20, 18, 1) + move({ x: -8 }, rect(12, 3, 10, 18, 0.5) + line("M15 11v3"))),
  "floor-tile": item("床材", "未施工", "施工済み", inverted(box(3, 3, 18, 18, 1), "M3 9h18M3 15h18M9 3v6M15 9v6M9 15v6")),
  wallpaper: item("壁紙", "張る前", "張った", filled("M8 3h13v16H8Z", "14 11") + line("M8 3a3 3 0 0 0-5 2v14a3 3 0 0 0 5 2V3")),
  "swimming-pool": item("プール", "休止中", "利用可", line("M7 15V5a2 2 0 0 1 4 0M17 15V5a2 2 0 0 0-4 0M7 9h10M7 13h10") + draw("M2 20c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0")),};

export const workplaceLegal = {
  "ink-pad": item("朱肉", "閉じる", "開ける", move({ y: -3 }, line("M4 9h16V6H4Z")) + filled("M3 13h18v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", "12 17")),
  "contract-search": item("契約書を探す", "検索前", "検索中", line("M11 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v3M8 8h3M8 12h3") + CORNER_LENS),
  "contract-lock": item("契約書の保護", "保護なし", "保護中", line("M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M8 8h3M8 12h2") + CORNER_LOCK),
  deadline: item("締め切り", "余裕あり", "期限切れ", line("M5 3h14M5 21h14M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9") + fill("M8 20c0-3 4-3 4-5 0 2 4 2 4 5Z", "12 20") + hide(line("M10 6h4"))),
  penalty: item("違約金", "なし", "発生", inverted("M12 2l10 18H2Z", `M12 14${SMALL_YEN}`, "12 14")),
  warranty: item("保証書", "期限切れ", "保証期間", rect(2, 3, 20, 15, 1.5) + line("M6 8h12M6 12h5") + filled("M14 12h5v10l-2-2-3 2Z", "16 16")),
  guarantor: item("連帯保証人", "未設定", "設定済み", circle(7, 7, 3) + circle(17, 7, 3) + line("M2 17a5 5 0 0 1 10 0M12 17a5 5 0 0 1 10 0") + draw("M4 21h16")),
  "power-of-attorney": item("委任状", "未作成", "作成済み", PAGE + line("M8 9h4") + draw("M8 13h8") + filledCircle(14, 17, 1.5)),
  negotiation: item("条件の交渉", "交渉中", "合意", inverted("M3 3h11v8H8l-3 3v-3H3Z", "M6 7h5", "8 7") + line("M17 8h4v9h-2v4l-4-4h-5v-3")),
  "cooling-off": item("契約の撤回", "期間内", "撤回", line("M4 9a9 9 0 1 1-1 5M4 4v5h5") + draw("M9 9l6 6") + draw("M15 9l-6 6")),
};
