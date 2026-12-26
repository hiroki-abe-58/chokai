// 日々の習慣、家の困りごと、祝日、配信と商談で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show, solid } from "../parts.mjs";
import { about, CHECK, CLOCK, CROSS, PERSON, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const drip = (x, y) => solid(`M${x} ${y}c-1.2 1.8-2 2.6-2 3.7a2 2 0 0 0 4 0c0-1.1-.8-1.9-2-3.7Z`);

export const dailyLife = {
  "early-rise": matter("早起き", "寝坊", "朝に起きる", placedGlyph("bed", 12, 17, 1.35) + move({ y: -3 }, placedGlyph("sun", 12, 8, 0.95)) + line("M2 11.5h4M18 11.5h4")),
  "morning-run": matter("朝のジョギング", "休む", "走る", placedGlyph("runner", 8.5, 13, 1.65) + placedGlyph("sun", 19, 5, 0.9) + line("M2 22.5h13") + draw("M17 22.5h5")),
  "intermittent-fasting": matter("時間を決めた断食", "食べる時間", "食べない時間", placedGlyph("fork", 7, 8, 1.45) + CLOCK),
  "home-cooking": matter("自炊", "外食", "家で作る", engraved("M12 2l10 8.5V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V10.5Z", "pot", 12, 14, 1.1)),
  "meal-prep": matter("作り置き", "空の容器", "詰めた", filledRect(3, 5, 18, 6, 1) + filledRect(3, 15, 18, 6, 1) + line("M2 3h20M2 13h20")),
  "futon-airing": matter("布団干し", "しまう", "干す", line("M2 9h20M3 9v13M21 9v13") + placedGlyph("sun", 18.5, 3.5, 0.65) + show(solid("M6 7.5h9a1 1 0 0 1 1 1V19H5V8.5a1 1 0 0 1 1-1Z"))),
  "wardrobe-change": matter("衣替え", "夏服", "冬服", placedGlyph("shirt", 6.5, 6.5, 1.2) + placedGlyph("sweater", 17.5, 17, 1.2) + line("M14 5h5v4") + draw("M10 19H5v-4")),
  declutter: matter("断捨離", "ためこむ", "手放す", line("M3 12v9h18v-9M1 12h6M17 12h6") + move({ y: -5 }, placedGlyph("shirt", 12, 13.5, 1.1))),
  "household-ledger": matter("家計簿", "未記入", "記入済み", line("M2 7h3M2 12h3M2 17h3") + inverted(box(5, 2, 16, 20, 2), "M10 5.5L13 9.5L16 5.5M13 9.5V14M10.5 11.5H15.5M9.5 18H16.5", "13 12")),
  "hometown-tax": matter("ふるさとへの寄付", "寄付前", "返礼品が届く", placedGlyph("mountain", 8, 6.5, 1.5) + seal("gift", 0.8)),
  "utility-bill": matter("光熱費", "未払い", "支払い済み", placedGlyph("bolt", 5, 6, 1) + placedGlyph("drop", 12, 6, 0.95) + placedGlyph("flame", 19, 6, 0.95) + filledRect(3, 14, 18, 7, 1)),
};

export const homeTroubles = {
  "drain-clog": matter("排水口の詰まり", "流れる", "詰まった", line("M2 4h20M5 4v5a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V4M12 13v9") + hide(line("M9 8h6")) + show(solid("M7 6h10v2a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z"))),
  "water-outage": matter("断水", "通水", "断水中", placedGlyph("faucet", 7.5, 7.5, 1.5) + CROSS),
  "gas-leak": matter("ガス漏れ", "正常", "漏れを検知", placedGlyph("flame", 6.5, 7, 1.3) + inverted("M15 10l8 12H7Z", "M15 15V17.5M15 20H15.01", "15 18")),
  "roof-leak": matter("雨漏り", "乾いている", "漏れている", line("M1.5 11 12 2l10.5 9M4 9v13h16V9") + show(drip(12, 8)) + line("M8.5 18.5h7")),
  "storage-shed": matter("物置", "閉める", "開ける", line("M2 7l3-4h14l3 4ZM4 7v15h16V7") + move({ x: 6 }, filledRect(5.5, 10, 6, 11, 0))),
  "storm-shutter": matter("雨戸", "開ける", "閉める", rect(2, 2, 20, 20, 1) + line("M12 2v20") + show(line("M5 6.5h4M5 10.5h4M5 14.5h4M5 18.5h4M15 6.5h4M15 10.5h4M15 14.5h4M15 18.5h4"))),
  "window-condensation": matter("結露", "乾いた窓", "水滴が付く", rect(3, 2, 18, 17, 1) + line("M12 2v17M1.5 22.5h21") + show(drip(7.5, 5), drip(16.5, 4.5), drip(7.5, 11.5), drip(16.5, 12))),
};

export const calendarFeasts = {
  "new-year-card": matter("年賀状", "書く前", "投函済み", rect(4, 2, 16, 20, 1) + placedGlyph("sunrise", 12, 9, 1.15) + line("M8 16h8") + draw("M8 19h8")),
  "mothers-day": matter("母の日", "準備中", "贈る", placedGlyph("tulip", 8, 9, 1.7) + seal("heart", 0.9)),
  "fathers-day": matter("父の日", "準備中", "贈る", placedGlyph("tie", 8, 9, 1.7) + seal("heart", 0.9)),
  "marine-day": matter("海の日", "なぎ", "波が立つ", placedGlyph("sun", 12, 6, 1.1) + draw("M2 15c3-2.5 5-2.5 7 0s4 2.5 6 0 4-2.5 7 0") + line("M2 21c3-2.5 5-2.5 7 0s4 2.5 6 0 4-2.5 7 0")),
};

export const audienceTerms = {
  "clip-video": matter("切り抜き動画", "元の動画", "切り抜き済み", rect(2, 2, 20, 12, 2) + placedGlyph("scissors", 12, 18.5, 0.9) + filled("M10.5 6l4 2-4 2Z", "12 8") + draw("M6 5.5v5") + draw("M18 5.5v5")),
  "go-viral": matter("話題が広がる", "投稿直後", "急拡散", dot(5, 12, 3) + line("M14 6 5 12l9 6") + dot(14, 6, 2.2) + dot(14, 18, 2.2) + show(line("M14 6l6-3M14 6l6 3M14 18l6-3M14 18l6 3"), dot(21, 3, 1.5), dot(21, 9, 1.5), dot(21, 15, 1.5), dot(21, 21, 1.5))),
  "profile-visitors": matter("足あと", "なし", "訪問あり", placedGlyph("foot", 7, 8, 1.4) + seal("eye", 0.85)),
  "unlisted-video": matter("限定公開の動画", "公開", "リンクを知る人だけ", placedGlyph("film", 8, 7.5, 1.45) + seal("link", 0.8)),
  "video-monetize": matter("動画の収益化", "対象外", "収益あり", placedGlyph("film", 8, 7.5, 1.45) + inverted(disc(17, 17, 5.5), "M15 14.5L17 17L19 14.5M17 17V20.5M15 18H19", "17 17")),
  "retention-curve": matter("視聴の維持率", "離脱が早い", "維持", line("M2 2v20h20") + hide(line("M6 5c1 9 5 12 14 13")) + show(line("M6 5c4 1 7 4 14 4")) + dot(6, 5, 1.5)),
};

export const dealStages = {
  "conversion-rate": matter("転換率", "計測中", "改善", placedGlyph("funnel", 8, 8, 1.6) + seal("percent", 0.8)),
  "case-study": matter("導入事例", "作成中", "公開", placedGlyph("office", 7, 8, 1.4) + engraved(disc(17, 17, 5.5), "thumbsup", 17, 17, 0.8)),
  "deal-won": matter("受注", "商談中", "成約", about("briefcase", "trophy", 1.5, 0.75)),
  "deal-lost": matter("失注", "商談中", "見送り", placedGlyph("briefcase", 8, 8, 1.5) + CROSS),
  ringi: matter("稟議書", "回覧中", "全員が承認", rect(3, 2, 18, 20, 1) + filledCircle(8, 7, 2) + filledCircle(16, 7, 2) + line("M7 13h10") + draw("M8 17l2 2 4-4")),
  "final-approval": matter("決裁", "申請中", "決裁済み", line("M20 9V2H4v20h6M8 6.5h8M8 10.5h3") + CHECK),
  "product-demo": matter("製品の実演", "準備中", "実演中", PERSON + engraved(box(12, 8, 11, 9, 1), "box", 17.5, 12.5, 0.75)),
};
