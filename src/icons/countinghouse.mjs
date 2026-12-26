// 買い物の売り場と、お金の出入り。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledRect, hide, inverted, line, move, rect } from "../parts.mjs";

const deal = (label, off, on, body) => [label, off, on, body];
const coin = (cx, cy, r = 5.5) => inverted(disc(cx, cy, r), `M${cx - 2} ${cy - 2.5}l2 2.5 2-2.5M${cx} ${cy}v3M${cx - 1.5} ${cy + 1}h3`, `${cx} ${cy}`);
const BANK = "M2 9 12 3l10 6ZM4 21h16";

export const salesFloor = {
  "coupon-code": deal("割引の番号", "未入力", "適用済み", line("M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z") + dot(8, 12, 1.2) + hide(dot(12, 12, 1.2), dot(16, 12, 1.2)) + draw("M11 12l2 2 4-4")),
  "self-checkout": deal("セルフレジ", "待機中", "読み取り中", rect(3, 3, 12, 9, 1.5) + line("M9 12v3M3 21v-6h12v6M1 21h22") + line("M20 9v12") + filledRect(17.5, 4, 5, 5, 1) + draw("M6 7.5h6")),
  "back-in-stock": deal("再入荷", "品切れ", "再入荷", line("M3 9h18v13H3ZM3 9l3-6h12l3 6") + hide(line("M9.5 13l5 5M14.5 13l-5 5")) + draw("M8 15.5l3 3 5-5.5")),
  "parcel-locker": deal("荷物の受け取りロッカー", "空き", "荷物あり", rect(2, 2, 20, 20, 2) + line("M12 2v20M2 12h20M9 7h.01M9 17h.01M19 7h.01") + filledRect(14, 14, 6, 6, .5)),
  "return-label": deal("返送用の札", "未発行", "発行済み", rect(2, 4, 20, 16, 1.5) + line("M15 8v8M18 8v8") + draw("M11 15a3.5 3.5 0 0 0 0-6H6M8 6.5 5.5 9 8 11.5")),
};

export const cashier = {
  "tap-card-pay": deal("かざして支払う", "かざす前", "支払い済み", filledRect(2, 9, 13, 10, 1.5) + line("M2 13h13") + draw("M17 9a5 5 0 0 1 0 7") + draw("M20 6a9 9 0 0 1 0 13")),
  "pay-later": deal("後払い", "今すぐ", "後で払う", rect(2, 4, 20, 14, 2) + line("M2 9h20") + inverted(disc(17, 17, 5.5), "M17 14v3h2", "17 17")),
  "auto-debit": deal("自動引き落とし", "手動", "自動", line(`${BANK}M6 12v6M11 12v6`) + inverted(disc(17.5, 16.5, 5), "M15.5 16.5h4M18 15l1.5 1.5-1.5 1.5", "17.5 16.5")),
  "atm-withdraw": deal("ATM で引き出す", "待機中", "引き出し", line("M7 10H2V3h20v7h-5M5 7h14") + move({ y: 2 }, filled("M7 7h10v12H7Z", "12 13")) + draw("M12 15v6M10 19l2 2 2-2")),
  "credit-score": deal("信用の点数", "低い", "高い", line("M3 16a9 9 0 0 1 18 0") + move({ r: 100, o: "12 16" }, line("M12 16 6 11")) + dot(12, 16, 1.8) + line("M5 21h14")),
  "price-inflation": deal("物価の上昇", "横ばい", "上昇中", filled("M2 9h7l5 5-7 7-5-5Z", "7 15") + line("M6 13h.01") + draw("M14 9l7-7M15 2h6v6")),
  "over-budget": deal("予算を超えた", "予算内", "超過", line("M4 22V12h4v10M10 22V9h4v13M2 22h20") + filled("M16 22V12h4v10Z", "18 22") + line("M2 6h3M8 6h3M14 6h3M20 6h2") + draw("M18 9V2M16 4l2-2 2 2")),
  "invoice-overdue": deal("請求書の支払い遅れ", "期限内", "期限切れ", line("M19 9V3L16.5 5 14 3l-2.5 2L9 3 6.5 5 4 3v18l2.5-2L9 21M8 9h7M8 13h3") + inverted(disc(17.5, 17, 5), "M17.5 14.5v2.5M17.5 19.5h.01", "17.5 17")),
  "tax-refund": deal("税金の還付", "申告前", "還付済み", line("M19 8V7l-5-5H4v20h6M8 9h3M8 13h2") + coin(17, 16, 5)),
};
