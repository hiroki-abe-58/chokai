// 宣伝と営業。書式は controls.mjs と同じ
import { block, box, carved, circle, disc, draw, filled, filledRect, fiveStar, heart, inverted, knockout, line, move, rect, show, solid } from "../parts.mjs";
import { PAGE_SHAPE } from "../shapes.mjs";

const CURSOR = "M12 11l9 4-4 2-2 4Z";
// 小さな人。x は中心、y は頭の中心
const bust = (x, y) => `${disc(x, y, 2)}M${x - 3} ${y + 6}a3 3 0 0 1 6 0Z`;

export const marketing = {
  // 広告
  "ad-banner": ["広告バナー", "停止中", "配信中", inverted(box(2, 5, 20, 14, 2), "M6 15l2-6 2 6M7 13h2M14 9v6h1a3 3 0 0 0 0-6Z")],
  billboard: ["屋外広告", "募集中", "掲出中", inverted(box(2, 3, 20, 11, 1.5), "M6 7h7M6 10h4", "12 8") + line("M7 14v7M17 14v7M4 21h16") + show(solid(fiveStar(17, 8.5, 2.6)))],
  flyer: ["ちらし", "作成中", "配布中", knockout(box(4, 2, 16, 20, 2), `${fiveStar(12, 8.5, 3.8)}M8 14h8v2H8Z`)],
  "sandwich-board": ["立て看板", "しまう", "出している", inverted("M7 3h10l3 16H4Z", "M9 8h6M9 12h6", "12 11") + line("M6 19v2M18 19v2")],
  "target-audience": ["届けたい相手", "未設定", "設定済み", line("M12 1v3M12 20v3M1 12h3M20 12h3") + knockout(disc(12, 12, 8), bust(12, 10))],
  influencer: ["発信者", "依頼前", "協力中", circle(9, 11, 3.5) + line("M2 21a7 6 0 0 1 14 0") + filled(heart(18, 6, 4), "18 6")],

  // 集客
  "landing-page": ["ランディングページ", "下書き", "公開中", rect(3, 3, 18, 18, 2) + line("M3 8h18") + filledRect(7, 12, 10, 5, 1)],
  "cta-button": ["行動ボタン", "未クリック", "クリック", line("M9 13H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v2M7 9h6") + filled(CURSOR, "15 15")],
  impressions: ["表示回数", "少ない", "多い", line("M2 9c5-7 15-7 20 0") + filled(disc(12, 9, 2)) + move({ sy: 2, o: "12 21" }, block(5, 18, 3, 3, 0.5), block(11, 17, 3, 4, 0.5), block(17, 18, 3, 3, 0.5))],
  referral: ["紹介", "紹介前", "紹介済み", solid(bust(6, 6)) + filled(bust(18, 14), "18 16") + line("M12 6h3a3 3 0 0 1 3 3") + draw("M12 18H9a3 3 0 0 1-3-3")],
  "lead-magnet": ["見込み客を集める", "少ない", "多い", line("M5 21v-8a7 7 0 0 1 14 0v8h-4v-8a3 3 0 0 0-6 0v8ZM5 17h4M15 17h4") + draw("M12 1v2") + draw("M4 3l1 2") + draw("M20 3l-1 2")],
  "pricing-table": ["料金表", "比較前", "選択済み", rect(1, 7, 6, 12, 1) + filledRect(9, 3, 6, 18, 1) + rect(17, 7, 6, 12, 1)],

  // 営業
  proposal: ["提案書", "作成中", "提出済み", carved(PAGE_SHAPE, "M9 17h5", fiveStar(11.5, 11, 3.6), "12 13")],
  "open-sign": ["営業中の札", "準備中", "営業中", line("M7 9l5-6 5 6") + inverted(box(2, 9, 20, 11, 2), "M6 13h5M6 16h3M15 13l3 3", "12 14")],
};
