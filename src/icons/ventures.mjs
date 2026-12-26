// 売上と顧客、予定の調整、配信、仮想環境で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, box, dot, draw, filledCircle, filledRect, hide, line, rect, show, solid } from "../parts.mjs";
import { about, CHECK, CLOCK, CROSS, MINUS, PERSON, pictured, PLUS, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const revenueTerms = {
  "sales-amount": matter("売上", "集計前", "集計済み", about("trend", "yen", 1.4, 0.8)),
  "gross-margin": matter("粗利", "計算前", "計算済み", about("piechart", "yen", 1.45, 0.8)),
  "cost-price": matter("原価", "計算前", "計算済み", about("box", "calculator", 1.4, 0.8)),
  "year-over-year": matter("前年との比較", "昨年", "今年", filledRect(3, 12, 6, 10, 0) + block(14, 5, 6, 17, 0) + draw("M3 7 9 2M5 2h4v4")),
  "average-order": matter("客単価", "集計前", "集計済み", about("cart", "yen", 1.4, 0.8)),
  "new-customer": matter("新規の顧客", "見込み", "獲得", PERSON + PLUS),
  "dormant-customer": matter("休眠中の顧客", "利用中", "休眠", PERSON + seal("moon", 0.85)),
  "trade-show": matter("展示会への出展", "準備中", "出展中", line("M2 2h20v5H2ZM4 7v15M20 7v15M4 15h16") + placedGlyph("user", 12, 11, 0.55) + show(block(6, 17, 12, 5, 0))),
  "referral-bonus": matter("紹介の特典", "未獲得", "獲得", PERSON + seal("gift", 0.8)),
  "clearance-sale": matter("在庫処分", "通常価格", "値下げ", about("box", "percent", 1.4, 0.8)),
  "qualified-invoice": matter("適格請求書", "未登録", "登録済み", line("M20 9V2H4v20h6M8 6.5h8M8 10.5h3") + seal("medal", 0.8)),
  dismissal: matter("解雇", "在籍", "解雇", PERSON + MINUS),
};

export const planningTerms = {
  "schedule-poll": matter("日程の調整", "候補を出す", "決定", rect(2, 3, 20, 19, 2) + line("M7 1v4M17 1v4M2 9h20") + dot(7, 13, 1.3) + dot(12, 13, 1.3) + dot(17, 13, 1.3) + hide(dot(7, 18, 1.3), dot(12, 18, 1.3), dot(17, 18, 1.3)) + show(line("M9 17.5l2 2 4.5-4"))),
  "all-day-event": matter("終日の予定", "時間を指定", "終日", rect(2, 3, 20, 19, 2) + line("M7 1v4M17 1v4M2 9h20") + block(6, 13, 4, 5, 0) + show(block(6, 13, 12, 5, 0))),
  "scheduled-publish": matter("予約した公開", "下書き", "公開待ち", pictured("page", CLOCK)),
};

export const channelTerms = {
  "end-screen": matter("動画の終了画面", "なし", "表示中", rect(1.5, 3, 21, 18, 2) + show(block(5, 7, 6, 4.5, 0), block(5, 13.5, 6, 4.5, 0)) + filledCircle(16.5, 12.5, 2.5)),
  "video-trailer": matter("予告編", "作成中", "公開中", about("clapper", "megaphone", 1.4, 0.8)),
  "stem-split": matter("音源の分離", "ひとつの音", "分けた音", placedGlyph("music", 4.5, 12, 1) + draw("M13 12c4 0 4-7 9-7") + draw("M13 12h9") + draw("M13 12c4 0 4 7 9 7")),
  "video-description": matter("動画の概要欄", "閉じる", "開く", rect(2, 2, 20, 11, 2) + solid("M10 5l5 2.5-5 2.5Z") + line("M3 17h18") + draw("M3 21.5h12")),
};

export const virtualTerms = {
  "virtual-machine": matter("仮想マシン", "停止", "稼働中", line("M9 22h6M12 17v5") + engraved(box(1.5, 2, 21, 15, 2), "cube", 12, 9.5, 0.95)),
  "virtual-network": matter("仮想ネットワーク", "未接続", "接続中", placedGlyph("cloud", 12, 6, 1.3) + line("M4 18h.01M12 18h.01M20 18h.01") + filledRect(2, 17, 4, 5, 0) + filledRect(10, 17, 4, 5, 0) + filledRect(18, 17, 4, 5, 0) + draw("M12 13H4v2") + draw("M12 13h8v2") + line("M12 13v2")),
  "jump-host": matter("踏み台サーバー", "遮断", "経由する", about("server", "stairs", 1.4, 0.8)),
  "integration-test": matter("結合テスト", "未実行", "合格", pictured("puzzle", CHECK)),
  "test-failure": matter("テストの失敗", "実行中", "失敗", pictured("flask", CROSS)),
};
