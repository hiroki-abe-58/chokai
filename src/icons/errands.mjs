// 買い物、旅の手続き、基盤の運用、受験で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { spell } from "../lettering.mjs";
import { block, box, disc, dot, dotted, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const shoppingTerms = {
  "lottery-drum": matter("福引の抽選器", "回す前", "玉が出る", line("M5 21.5h14M7 21.5l4-9M15 21.5l-4-9") + move({ r: 60, o: "11 9" }, filled("M11 2l6 3.5v7L11 16l-6-3.5v-7Z", "11 9")) + show(dot(20.5, 16, 2))),
  "body-measure": matter("採寸", "未計測", "計測済み", placedGlyph("shirt", 12, 8, 1.6) + line("M2 17v5M22 17v5") + draw("M2 19.5h20")),
  "ingredient-label": matter("原材料の表示", "閉じる", "読む", rect(4, 2, 16, 20, 2) + placedGlyph("wheat", 12, 7.5, 0.9) + line("M8 14.5h8") + draw("M8 18h5")),
  "subscription-box": matter("定期便", "一回だけ", "毎月届く", placedGlyph("box", 12, 12, 1.15) + line("M3 11a9 9 0 0 1 15.5-5.5M19 1.5V6h-4.5") + draw("M21 13a9 9 0 0 1-15.5 5.5") + draw("M5 22.5V18h4.5")),
  "points-back": matter("ポイント還元", "対象外", "還元あり", inverted(disc(14.5, 14.5, 7.5), spell("P", 14.5, 14.5, 1.5), "14.5 14.5") + line("M3 13V4h9") + draw("M9 1l3 3-3 3")),
};

export const journeyTerms = {
  "transit-transfer": matter("電車からバスへ乗り継ぎ", "乗車中", "乗り継ぐ", placedGlyph("train", 5.5, 6.5, 1.15) + placedGlyph("bus", 18.5, 17.5, 1.15) + line("M13 6h5.5") + draw("M18.5 6v5M16 8.5l2.5 2.5L21 8.5")),
  "checked-baggage": matter("荷物を預ける", "手元", "預けた", move({ x: 4 }, placedGlyph("suitcase", 10, 9, 1.5)) + line("M2 17.5h20") + filledCircle(5, 20.5, 1.2) + filledCircle(12, 20.5, 1.2) + filledCircle(19, 20.5, 1.2)),
  immigration: matter("入国審査", "審査待ち", "許可", placedGlyph("passport", 8, 9, 1.6) + inverted(disc(17, 17, 5.5), "M14.5 17L16.5 19L20 15", "17 17")),
  breakfast: matter("朝食", "付かない", "朝食付き", move({ y: -1.5 }, placedGlyph("sun", 12, 6, 1)) + placedGlyph("bread", 6.5, 17, 1.15) + placedGlyph("cup", 18, 17, 1.05)),
  "hotel-check-in": matter("宿のチェックイン", "到着前", "入室済み", placedGlyph("bed", 14.5, 16.5, 1.4) + line("M2 5h7") + move({ x: 3 }, line("M7 2l3 3-3 3")) + placedGlyph("key", 18.5, 5, 0.85)),
  "hotel-check-out": matter("宿のチェックアウト", "滞在中", "出発済み", placedGlyph("bed", 9.5, 16.5, 1.4) + line("M15 5h7") + move({ x: 2 }, line("M17 2l3 3-3 3")) + placedGlyph("key", 5.5, 5, 0.85)),
  "shuttle-bus": matter("宿への送迎バス", "待機", "運行中", placedGlyph("bus", 6.5, 16, 1.35) + placedGlyph("office", 18.5, 7, 1.05) + draw("M14 19h4.5v-4")),
  "shrine-stamp": matter("御朱印", "白紙", "いただいた", rect(4, 2, 16, 20, 1) + placedGlyph("shrine", 12, 8, 0.95) + filledRect(9, 14.5, 6, 5, 0)),
  "rest-area": matter("高速道路の休憩所", "通過", "立ち寄る", inverted(box(2, 2, 9, 11, 1), spell("P", 6.5, 7.5, 1.1), "6.5 7.5") + engraved(box(13, 2, 9, 11, 1), "fork", 17.5, 7.5, 0.7) + line("M2 17h20M2 22h20M5 19.5h2M17 19.5h2") + draw("M11 19.5h2")),
};

export const systemTerms = {
  decrypt: matter("暗号を復号", "読めない", "読める", placedGlyph("key", 12, 6, 1.25) + rect(2, 13, 20, 9, 2) + hide(line("M6 17.5h.01M10 17.5h.01M14 17.5h.01M18 17.5h.01")) + show(line("M6 17.5h12"))),
  "certificate-authority": matter("認証局", "未発行", "証明書を発行", placedGlyph("bank", 8, 8, 1.4) + engraved(disc(17, 17, 5.5), "medal", 17, 17, 0.8)),
  "intrusion-detect": matter("侵入の検知", "外側", "侵入あり", dotted("M9 3H21V21H9Z", 20) + move({ x: 10.5 }, placedGlyph("user", 4.5, 12, 0.95))),
  "database-index": matter("データベースの索引", "索引なし", "索引あり", placedGlyph("database", 7, 12, 1.6) + line("M19 5h3M19 12h3M19 19h3") + show(block(14, 3.5, 3, 3, 0), block(14, 10.5, 3, 3, 0), block(14, 17.5, 3, 3, 0))),
  "find-replace": matter("検索して置き換え", "検索", "置き換え", placedGlyph("search", 7, 7, 1.35) + filledRect(13, 14, 9, 7, 1) + draw("M14 5h4.5v5M16 8l2.5 2.5L21 8")),
  "co-editing": matter("共同編集", "一人で編集", "二人で編集", line("M20 9V4a2 2 0 0 0-2-2H4v20h5M8 7h8") + placedGlyph("cursor", 11.5, 14, 0.9) + show(placedGlyph("cursor", 18.5, 18, 0.9))),
};

export const examTerms = {
  "entrance-exam": matter("入学試験", "受験前", "解答中", line("M18 9V2H3v20h7M7 15h4") + placedGlyph("school", 10.5, 8, 0.85) + move({ x: -2, y: 1 }, placedGlyph("pen", 18.5, 16.5, 1.2))),
};
