// 物流、診療、本づくり、通信で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, box, draw, filledRect, hide, line, rect, show, solid } from "../parts.mjs";
import { about, CHECK, CLOCK, CROSS, LOWER, pictured, seal, SHEET, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const freightTerms = {
  "delivery-complete": matter("配達の完了", "配達中", "お届け済み", pictured("truck", CHECK)),
  redelivery: matter("再配達", "不在", "再依頼", pictured("truck", CLOCK)),
  "chilled-delivery": matter("冷蔵便", "常温", "冷蔵", about("truck", "thermometer", 1.4, 0.8)),
  "frozen-delivery": matter("冷凍便", "常温", "冷凍", about("truck", "snow", 1.4, 0.85)),
  "do-not-stack": matter("上積み禁止", "重ねてよい", "重ねない", placedGlyph("box", 12, 18, 1.2) + hide(placedGlyph("box", 12, 6, 1)) + show(line("M7 2l10 8M17 2 7 10"))),
  "customs-clearance": matter("通関", "手続き前", "通過", about("ship", "stamp", 1.4, 0.8)),
  "import-goods": matter("輸入", "海の上", "到着", pictured("ship", LOWER)),
  "export-goods": matter("輸出", "積み込み前", "出港", pictured("ship", UP)),
  "shelf-location": matter("棚番", "未登録", "登録済み", line("M3 1v22M21 1v22M3 8h18M3 16h18") + block(6, 3, 4, 4, 0) + block(14, 11, 4, 4, 0) + show(block(6, 19, 4, 4, 0)) + draw("M14 21h4")),
  "awaiting-stock": matter("入荷待ち", "受付前", "予約済み", pictured("box", CLOCK)),
  "sold-out-item": matter("在庫切れ", "在庫あり", "売り切れ", pictured("box", CROSS)),
};

export const clinicTerms = {
  "medical-interview": matter("問診", "記入前", "記入済み", SHEET + line("M8 8h.01M11 8h4M8 12h.01M11 12h2") + seal("medical", 0.75)),
  "blood-test": matter("採血", "採血前", "採血済み", about("testtube", "blood", 1.4, 0.8)),
  "ecg-test": matter("心電図の検査", "測る前", "測定中", rect(1.5, 3, 21, 18, 2) + hide(line("M5 12h14")) + draw("M5 12h3l2-5 4 10 2-5h3")),
  "hearing-test": matter("聴力の検査", "開始前", "聞こえた", pictured("headphones", CHECK)),
  "medical-history": matter("既往歴", "未記入", "記入済み", SHEET + placedGlyph("heart", 9.5, 9.5, 0.8) + CLOCK),
  "medical-certificate": matter("診断書", "発行前", "発行済み", SHEET + placedGlyph("medical", 9.5, 9.5, 0.8) + seal("stamp", 0.8)),
  "isolation-room": matter("隔離", "通常", "隔離中", placedGlyph("bed", 12, 13, 1.3) + line("M2 2h20") + draw("M2 2v20") + draw("M22 2v20")),
  stomachache: matter("腹痛", "平気", "痛む", line("M6 2c0 5-2 6-2 11 0 4 1 6 2 9M18 2c0 5 2 6 2 11 0 4-1 6-2 9") + line("M12 17h.01") + show(solid("M13 5l-4 6h2.5L10.5 15l4.5-6h-2.5L14 5Z"))),
};

export const bookmaking = {
  "paper-type": matter("用紙の選択", "未選択", "選択中", filledRect(2, 7, 13, 15, 1) + line("M6 4h12v14M10 1h12v13")),
  "book-cover-design": matter("本の表紙", "作成中", "完成", engraved(box(4, 2, 16, 20, 1), "palette", 13, 10, 0.95) + line("M8 2v20")),
  "imprint-page": matter("奥付", "未記入", "記入済み", rect(3, 2, 18, 20, 1) + line("M7 12h10M7 17.5h6") + draw("M7 6.5h10")),
};

export const lineTerms = {
  "speed-test": matter("通信速度の測定", "測る前", "高速", placedGlyph("wifi", 7.5, 7.5, 1.4) + seal("stopwatch", 0.8)),
  "guest-wifi": matter("来客用の無線", "停止", "公開中", about("wifi", "user", 1.4, 0.75)),
  "secured-wifi": matter("鍵付きの無線", "鍵なし", "保護中", about("wifi", "lock", 1.4, 0.8)),
  "cafe-wifi": matter("店内の無線", "使えない", "使える", about("wifi", "cup", 1.4, 0.8)),
  "reconnect-wifi": matter("無線の再接続", "切断", "接続", pictured("wifi", CHECK)),
  "data-allowance": matter("データ容量の残り", "残りわずか", "十分", placedGlyph("smartphone", 6, 8, 1.4) + seal("piechart", 0.85)),
  "signal-repeater": matter("無線の中継器", "停止", "中継中", engraved(box(6, 9, 12, 13, 2), "wifi", 12, 15.5, 0.75) + draw("M3 3c-1.5 3-1.5 6 0 9") + draw("M21 3c1.5 3 1.5 6 0 9") + line("M12 9V3")),
  "call-forwarding": matter("電話の転送", "手元で受ける", "転送中", placedGlyph("handset", 8, 14, 1.5) + draw("M13 5h9M18 1.5 21.5 5 18 8.5")),
  "three-way-call": matter("三者通話", "二人", "三人", placedGlyph("handset", 12, 6, 1.1) + placedGlyph("user", 4.5, 18, 0.9) + placedGlyph("user", 12, 18, 0.9) + show(placedGlyph("user", 19.5, 18, 0.9))),
  speakerphone: matter("スピーカー通話", "受話口", "スピーカー", about("handset", "speaker", 1.45, 0.8)),
};
