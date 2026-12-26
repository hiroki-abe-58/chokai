// 人事・不動産・契約の用語で、まだ抜けていたもの。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, draw, hide, line, show } from "../parts.mjs";
import { about, CHECK, CLOCK, CROSS, PERSON, seal, SHEET, YEN_SEAL as YEN } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const paper = (name, sealed) => SHEET + placedGlyph(name, 9.5, 10, 0.85) + sealed;

export const workRules = {
  "holiday-shift": matter("休日出勤", "休み", "出勤", about("calendar", "briefcase", 1.4, 0.75)),
  "rotating-shift": matter("交代制の勤務", "日勤", "夜勤", placedGlyph("sun", 5.5, 6, 1.05) + placedGlyph("moon", 18.5, 18, 1.05) + line("M12 5h6v5") + draw("M12 19H6v-5")),
  "hiring-criteria": matter("採用の基準", "検討中", "決定", PERSON + seal("scales", 0.85)),
  "job-vacancy": matter("求人票", "募集前", "募集中", SHEET + line("M8 11h5M8 15h2") + block(8, 5.5, 4, 2, 0) + seal("user", 0.75)),
  "offer-declined": matter("内定の辞退", "返事待ち", "辞退", placedGlyph("mail", 8, 7.5, 1.4) + CROSS),
  "safety-committee": matter("安全衛生の取り組み", "未実施", "実施中", about("helmet", "medical", 1.5, 0.75)),
  "retirement-party": matter("送別会", "準備中", "開催中", PERSON + seal("flower", 0.9)),
  "work-anniversary": matter("勤続の祝い", "当日前", "お祝い", PERSON + seal("cake", 0.75)),
  "employee-meal": matter("食事の補助", "対象外", "支給", about("onigiri", "user", 1.5, 0.75)),
};

export const estateTerms = {
  "brokerage-fee": matter("仲介手数料", "未払い", "支払い済み", about("key", "percent", 1.4, 0.8)),
  "common-area-fee": matter("共益費", "未払い", "支払い済み", placedGlyph("office", 7.5, 8, 1.4) + YEN),
  "joint-inspection": matter("退去の立ち会い", "予定", "確認済み", placedGlyph("door", 6.5, 8, 1.4) + CHECK),
  "property-lien": matter("抵当権", "なし", "設定あり", about("house", "lock", 1.4, 0.8)),
  "listing-agreement": matter("媒介契約", "未締結", "締結済み", paper("house", seal("pen", 0.8))),
  "ground-survey": matter("地盤の調査", "調査前", "調査済み", placedGlyph("house", 12, 6, 1.1) + line("M2 13h20") + draw("M12 13v9") + line("M2 17.5h4M18 17.5h4M4 21.5h4M16 21.5h4")),
  "stigmatized-property": matter("事故物件", "告知なし", "告知あり", about("house", "ghost", 1.4, 0.8)),
  "pet-friendly-home": matter("ペットと住める物件", "不可", "可", about("house", "paw", 1.4, 0.8)),
  "instrument-allowed": matter("楽器を弾ける物件", "不可", "可", about("house", "piano", 1.4, 0.75)),
  "utility-start": matter("電気と水道の開始", "申し込み前", "利用中", placedGlyph("bolt", 6.5, 8, 1.35) + seal("drop", 0.85)),
};

export const clauseTerms = {
  "sales-contract": matter("売買契約", "未締結", "締結済み", paper("pricetag", CHECK)),
  "lease-contract": matter("賃貸借契約", "未締結", "締結済み", paper("key", CHECK)),
  "payment-deadline": matter("支払いの期日", "期日前", "期日", paper("yen", CLOCK)),
  "late-charge": matter("遅延損害金", "期限内", "発生", placedGlyph("hourglass", 7, 8, 1.4) + YEN),
  "contract-terminated": matter("契約の解除", "有効", "解除", SHEET + line("M8 8h6M8 12h4") + CROSS),
  "intellectual-property": matter("知的財産", "未登録", "保護中", about("bulb", "shield", 1.45, 0.8)),
  "antisocial-check": matter("反社会的勢力の確認", "確認前", "問題なし", engraved("M8 1l7 2.5v5c0 4.5-3 7-7 8.5-4-1.5-7-4-7-8.5v-5Z", "user", 8, 8.5, 0.75) + CHECK),
  "contract-amendment": matter("契約の変更", "元の条件", "変更後", SHEET + hide(line("M8 8h7M8 12h3")) + show(line("M8 12h3"), block(8, 6.5, 7, 3, 0)) + seal("pen", 0.8)),
  "arbitration": matter("仲裁", "争い中", "解決", placedGlyph("user", 4.5, 18, 0.85) + placedGlyph("user", 19.5, 18, 0.85) + placedGlyph("scales", 12, 7, 1.3) + draw("M10 19h4")),
};
