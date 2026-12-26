// 契約制サービスの運用、化学、家のしつらえで抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { block, draw, erase, filledCircle, filledRect, hide, line, move, rect, show } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, pictured, PLUS, seal, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const saasTerms = {
  "quota-usage": matter("利用枠の残り", "余裕あり", "上限に到達", pictured("piechart", ALERT)),
  "billing-cycle": matter("請求の周期", "締め日前", "請求済み", about("calendar", "banknote", 1.4, 0.85)),
  "trial-period": matter("サービスの無料試用", "開始前", "試用中", about("gift", "hourglass", 1.4, 0.85)),
  "trial-ended": matter("試用の終了", "試用中", "終了", pictured("gift", CROSS)),
  chargeback: matter("支払いの取り消し請求", "受付前", "請求あり", about("card", "gavel", 1.4, 0.85)),
  "fraud-alert": matter("不正利用の警告", "異常なし", "検知", about("card", "siren", 1.4, 0.8)),
  "card-skimming": matter("カード情報の盗み取り", "安全", "被害", about("card", "skull", 1.4, 0.85)),
  "data-consent": matter("データ利用の同意", "未同意", "同意済み", pictured("database", CHECK)),
  "data-erasure": matter("個人データの消去", "保管中", "消去済み", about("database", "trash", 1.4, 0.8)),
  "shortcut-key": matter("キー操作の割り当て", "無効", "有効", about("keyboard", "bolt", 1.4, 0.85)),
  "numeric-pad": matter("数字のキーパッド", "閉", "入力中", rect(4, 2, 16, 20, 2) + line("M8.5 7h.01M12 7h.01M15.5 7h.01M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 15h.01M12 15h.01M15.5 15h.01") + hide(line("M12 19h.01")) + show(line("M8.5 19h7"))),
  "text-area": matter("複数行の入力欄", "空", "入力済み", rect(2, 4, 20, 16, 2) + line("M15 17l4-4M18.5 17l.5-.5") + hide(line("M6 8v4")) + draw("M6 8h11M6 12h7M6 16h5")),
  upsell: matter("上位プランの提案", "提案前", "提案済み", pictured("cart", UP)),
  "incident-review": matter("障害の振り返り", "未実施", "実施済み", about("bug", "search", 1.4, 0.85)),
  runbook: matter("運用の手順書", "未整備", "整備済み", about("book", "terminal", 1.4, 0.85)),
  stakeholders: matter("関係者", "未確認", "合意済み", about("couple", "scales", 1.4, 0.8)),
  "sprint-velocity": matter("開発の速さ", "計測前", "計測済み", about("runner", "trend", 1.45, 0.85)),
  "server-uptime": matter("稼働時間", "停止中", "稼働中", pictured("server", CLOCK)),
  "seat-limit": matter("利用人数の上限", "空きあり", "上限", pictured("couple", ALERT)),
  "add-on": matter("追加の機能", "未購入", "追加済み", pictured("puzzle", PLUS)),
};

export const chemistryTerms = {
  "melting-point": matter("融点", "固体", "溶けた", placedGlyph("cube", 12, 6.5, 1.1) + line("M3 21h18") + hide(line("M12 16h.01")) + show(block(5, 17, 14, 3, 1.5)) + draw("M12 13v2")),
  precipitate: matter("沈殿", "溶けている", "沈んだ", line("M6 2v17a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V2M4 2h16") + move({ y: 6 }, line("M10 7h.01M14 9h.01M10.5 12h.01")) + show(filledRect(7, 17, 10, 4, 2))),
  "reagent-bottle": matter("試薬の瓶", "未開封", "使用中", placedGlyph("jar", 7.5, 7.5, 1.4) + seal("flask", 0.85)),
  "combustion-test": matter("燃焼の実験", "点火前", "燃焼中", about("testtube", "flame", 1.4, 0.9)),  "chemical-bond": matter("化学結合", "離れている", "結合", move({ x: 1 }, filledCircle(5, 12, 4)) + move({ x: -1 }, filledCircle(19, 12, 4)) + draw("M9 10.5h6M9 13.5h6")),
};

export const houseFittings = {
  "insect-screen": matter("網戸", "開", "閉", rect(2, 2, 20, 20, 1) + line("M8 2v20M5 12h.01") + draw("M8 7h14M8 12h14M8 17h14M12.5 2v20M17 2v20")),  "house-breaker": matter("家のブレーカー", "切", "入", about("house", "switch", 1.4, 0.85)),
  "rain-gutter": matter("雨どい", "乾いている", "流れている", line("M2 9 12 2l10 7M18 9v13h-3") + draw("M13 13v3M8 13v3M3 13v3") + erase("M10 20h1")),
};
