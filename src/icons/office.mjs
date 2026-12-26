// 人事と職場、不動産、契約の追加分。書式は controls.mjs と同じ
import { box, carved, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring, turn } from "../parts.mjs";
import { badge, BOOK_SHAPE, HOUSE_SHAPE, PAGE_SHAPE, percent, SMALL_YEN } from "../shapes.mjs";

const hr = (label, body, off = "未対応", on = "対応済み") => [label, off, on, body];
const bust = (x, y) => filledCircle(x, y, 2.5) + line(`M${x - 4} ${y + 9}a4 4 0 0 1 8 0`);

export const staffing = {
  "employee-handbook": hr("従業員ハンドブック", knockout(BOOK_SHAPE, disc(12, 8, 2) + "M8 16a4 4 0 0 1 8 0Z", "12 11"), "未読", "確認済み"),
  "org-announcement": hr("社内発表", filled("M3 9h4l7-5v14l-7-5H3Z", "9 11") + line("M5 14l1 6h3l-1-5") + draw("M18 8l3-2") + draw("M18 12h4") + draw("M18 16l3 2"), "公開前", "公開中"),
  "suggestion-box": hr("目安箱", inverted(box(3, 10, 18, 12, 1.5), "M8 14h8", "12 16") + move({ y: 3 }, line("M8 8V2h8v6M11 5h2")), "投函前", "投函済み"),
  "onboarding-kit": hr("入社キット", filled("M3 11h18v10H3Z", "12 16") + line("M6 11V4h6v7M15 11V6h3v5M8 7h2"), "準備中", "渡した"),
  "shift-swap": hr("シフト交代", filledCircle(5, 6, 2.5) + ring(19, 6, 2.5) + line("M1 15a4 4 0 0 1 8 0M15 15a4 4 0 0 1 8 0") + draw("M10 4h4l-1.5-2") + draw("M14 8h-4l1.5 2") + line("M6 20h12"), "相談中", "交代成立"),
  "time-off-request": hr("休暇申請", inverted(PAGE_SHAPE, "M8 17h8M12 17v-6M7 12A5 5 0 0 1 17 12Z", "12 13"), "申請前", "承認済み"),
  "phone-booth": hr("電話ブース", inverted(box(5, 2, 14, 20, 1.5), "M5 7h14M15 13v3", "12 14") + line("M9 4.5h6"), "空き", "使用中"),
  "standing-desk": hr("昇降デスク", move({ y: -4 }, line("M2 12h20"), filledRect(8, 5, 8, 5, 0.5), line("M12 10v2")) + line("M6 21v-7M18 21v-7M4 21h4M16 21h4"), "座る", "立つ"),
  "hot-desk": hr("フリーアドレス", line("M2 11h20M5 11v9M19 11v9") + filledRect(8, 4, 8, 5, 0.5) + line("M12 9v2") + draw("M12 15v5") + draw("M9.5 17.5 12 15l2.5 2.5"), "空席", "利用中"),
  "ergonomic-chair": hr("オフィスチェア", filled("M6 2h9v9H6Z", "10 6") + filled("M5 13h13v3H5Z", "11 14") + line("M12 16v4M7 22l5-2 5 2M18 13v-3h2"), "空席", "在席"),
  "stock-option": hr("株式報酬", inverted("M3 4h18v14H3Z", "M7 14l3-4 3 2 4-5M14 7h3v3", "12 11") + line("M7 22h10"), "付与前", "付与済み"),
  severance: hr("退職金", inverted(disc(9, 14, 7.5), `M9 14${SMALL_YEN}`, "9 14") + line("M14 3h7v18h-4") + draw("M17 12h.01"), "支給前", "支給済み"),
  "nine-box": hr("人材マップ", rect(3, 3, 18, 18, 1.5) + line("M9 3v18M15 3v18M3 9h18M3 15h18") + move({ x: 6, y: -6 }, dot(12, 12, 1.8)), "標準", "高評価"),
  "language-skill": hr("語学力", inverted("M3 3h12v9H8l-3 3v-3H3Z", "M7 10l2-5 2 5", "9 8") + line("M12 16h9v5h-2l-2 2v-2h-5Z"), "未登録", "登録済み"),
  "cover-letter": hr("添え状", inverted(PAGE_SHAPE, "M8 8h4M8 12h8M8 16h8", "12 13") + draw("M2 6v14"), "未添付", "添付済み"),
  portfolio: hr("作品集", line("M8 6V3h8v3") + inverted(box(2, 6, 20, 15, 2), "M6 17l4-5 3 3 2-2 3 4M16 10h.01", "12 14"), "未提出", "提出済み"),
  "job-fair": hr("合同説明会", line("M2 9l2-6h16l2 6ZM4 9v12M20 9v12M2 21h20") + filledCircle(12, 13, 2) + filled("M8 21a4 4 0 0 1 8 0Z", "12 19"), "申込前", "参加中"),
  "company-housing": hr("社宅", inverted("M4 3h16v18H4Z", "M9 21v-4h6v4M8 7h.01M12 7h.01M16 7h.01M8 11h.01M16 11h.01M12 11h.01", "12 12"), "未入居", "入居中"),
  "work-from-anywhere": hr("ワーケーション", filledRect(3, 11, 12, 8, 1) + line("M1 21h16M19 21c1-5 1-8-1-11M18 10c-3-1-5 0-6 2M18 10c2-1 4 0 5 2M18 10c0-3-2-5-5-5M18 10c1-3 2-5 4-5"), "出社", "旅先で勤務"),
  "family-allowance": hr("家族手当", filledCircle(6, 6, 2.5) + filledCircle(18, 6, 2.5) + filledCircle(12, 13, 2) + line("M2 20v-5a4 4 0 0 1 5-4M22 20v-5a4 4 0 0 0-5-4M8 21a4 4 0 0 1 8 0"), "未申請", "支給中"),
  "manager-approval": hr("上長の承認", bust(7, 5) + line("M2 18h10") + inverted(disc(17, 16, 5), "M14.5 16l2 2 3-4", "17 16"), "承認待ち", "承認済み"),
};

const place = (label, body, off = "条件なし", on = "条件あり") => [label, off, on, body];
export const housing = {
  "land-price": place("地価", filled("M2 17l10-4 10 4-10 5Z", "12 17") + line(`M12 7${SMALL_YEN}`), "公示前", "公示済み"),
  "building-permit": place("建築確認", inverted(PAGE_SHAPE, "M12 9l4 4v4H8v-4Z", "12 13"), "申請中", "許可済み"),
  "sunny-room": place("日当たり良好", rect(3, 3, 18, 18, 1) + line("M12 3v18M3 12h18") + filledCircle(12, 12, 3.5) + draw("M7 7l1 1") + draw("M17 7l-1 1") + draw("M7 17l1-1") + draw("M17 17l-1-1")),
  "corner-room": place("角部屋", rect(3, 3, 18, 18, 1) + line("M3 12h18M12 3v18") + filled("M12 3h8a1 1 0 0 1 1 1v8h-9Z", "17 7")),
  "top-floor": place("最上階", rect(5, 3, 14, 19, 1) + filled("M5 3h14v6H5Z", "12 6") + line("M5 15h14M9 19h.01M15 19h.01M9 12h.01M15 12h.01")),
  "first-floor": place("1階", rect(5, 3, 14, 19, 1) + filled("M5 16h14v6H5Z", "12 19") + line("M5 9h14M9 6h.01M15 6h.01M9 12.5h.01M15 12.5h.01")),
  furnished: place("家具付き", line("M3 11 12 3l9 8M5 10v11h14V10") + filled("M8 13h8v3h1v3H7v-3h1Z", "12 16")),
  "music-allowed": place("楽器可", carved(HOUSE_SHAPE, "M11 14.2V10l4-1v3.2", disc(9.7, 17, 1.8) + disc(13.7, 15, 1.8), "12 13")),
  "pet-allowed": place("ペット可", knockout(HOUSE_SHAPE, disc(8, 12, 1.3) + disc(12, 10, 1.3) + disc(16, 12, 1.3) + "M12 13c2 0 4 2 4 4 0 1-2 1-4 1s-4 0-4-1c0-2 2-4 4-4Z", "12 13")),
  "management-fee": place("管理費", inverted("M3 3h12v18H3Z", "M7 7h.01M11 7h.01M7 11h.01M11 11h.01M7 15h.01M11 15h.01", "9 12") + inverted(disc(18, 17, 5), `M18 17${SMALL_YEN}`, "18 17"), "込み", "別途"),
  "deposit-refund": place("敷金の返還", inverted(disc(12, 9, 6.5), `M12 9${SMALL_YEN}`, "12 9") + line("M21 14v3a4 4 0 0 1-4 4H4M7 18l-3 3 3 3"), "精算前", "返還済み"),
  "property-tax": place("固定資産税", knockout(HOUSE_SHAPE, percent(12, 13), "12 13"), "未納", "納付済み"),
  "open-house": place("内覧会", line("M3 11 12 3l9 8M5 10v11h14V10") + move({ sx: 0.5, o: "9 17" }, filledRect(9, 13, 6, 8, 0.3)), "閉", "開催中"),
  "virtual-tour": place("オンライン内見", rect(2, 3, 20, 14, 2) + line("M8 21h8M12 17v4") + filled("M7 10l5-4 5 4v4H7Z", "12 11"), "予約前", "内見中"),
  "home-staging": place("ホームステージング", filled("M4 13h12v5H4Z", "10 15") + line("M6 13v-3h8v3M4 18v3M16 18v3M20 21V9M17 9h6l-1-4h-4Z"), "空室", "演出済み"),
  "school-district": place("学区", line("M2 21h20M12 11V3h5v4h-5") + inverted("M4 11h16v10H4Z", "M10 21v-5h4v5M7 15h.01M17 15h.01", "12 16")),
  "floor-heating": place("床暖房", filled("M2 17h20v4H2Z", "12 19") + draw("M6 13c-2-3 2-5 0-9") + draw("M12 13c-2-3 2-5 0-9") + draw("M18 13c-2-3 2-5 0-9") + line("M2 13h.01M22 13h.01"), "オフ", "オン"),
  "bathroom-dryer": place("浴室乾燥", rect(4, 3, 16, 5, 1) + line("M7 5.5h6") + draw("M7 11v3") + draw("M12 11v3") + draw("M17 11v3") + line("M3 18h18v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"), "オフ", "オン"),
  "two-generation-house": place("二世帯住宅", line("M2 11l6-6 4 4 4-4 6 6") + filled("M4 10h7v11H4Z", "8 16") + filled("M13 10h7v11h-7Z", "16 16")),
  "single-story": place("平屋", inverted("M1 12 6 6h12l5 6h-3v8H4v-8Z", "M10 20v-5h4v5M1 12h22", "12 14")),
  "private-garden": place("専用庭", line("M2 21h20M3 21V9l5-5 5 5v12") + filledCircle(18, 12, 3.5) + line("M18 15v6M7 21v-5h2v5")),
  "kitchen-island": place("カウンターキッチン", filled("M2 12h20v9H2Z", "12 17") + line("M6 12V9M4 9h4M15 12V7a2 2 0 0 1 4 0")),
};

export const contracts = {
  "contract-draft": hr("契約書の下書き", inverted(PAGE_SHAPE, "M8 16l1-3 5-5 2 2-5 5Z", "12 13"), "下書き", "完成"),
  "contract-history": hr("契約の履歴", line("M19 10V8l-5-5H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3") + badge("M16.8 14.1v2.6l1.6 1"), "表示前", "表示中"),
  "contract-amount": hr("契約金額", inverted(PAGE_SHAPE, `M12 14${SMALL_YEN}`, "12 13"), "未定", "確定"),
  "joint-signature": hr("連名の署名", line("M3 20h7M14 20h7") + draw("M3 16c1-5 3-5 3-2s2 2 4-1") + draw("M14 16c1-5 3-5 3-2s2 2 4-1") + rect(3, 2, 18, 6, 1), "未署名", "署名済み"),
  "liability-limit": hr("責任の上限", line("M3 5h18") + move({ y: -5 }, filled("M12 11l5 5h-3v6h-4v-6H7Z", "12 17")), "上限なし", "上限あり"),
  confidential: hr("社外秘", rect(3, 3, 18, 18, 2) + turn(-20, "12 12", filledRect(5, 9, 14, 6, 0.5)), "公開可", "社外秘"),
  "id-card-copy": hr("本人確認書類の写し", line("M6 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-1") + carved(box(2, 8, 16, 12, 1.5), "M12 12h2M12 16h2", disc(7, 14, 2), "10 14"), "未提出", "提出済み"),
};
