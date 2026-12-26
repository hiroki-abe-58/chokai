// 経理、税、店の案内、学校と診療で、まだ無かった用語。書式は controls.mjs と同じ
import { filled, line } from "../parts.mjs";
import { about, ALERT, BROWSER, CHECK, CLOCK, CROSS, LOWER, marked, MINUS, PERSON, pictured, PLUS, seal, SHEET, UP, YEN_SEAL as YEN } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const paper = (badge) => SHEET + line("M8 8h4M8 12h3") + badge;
const EQUAL = marked("M14.5 15.5H19.5M14.5 18.5H19.5");

export const ledgerTerms = {
  "order-acceptance": matter("注文請書", "未発行", "発行済み", paper(seal("handset", 0.9))),
  "payment-notice": matter("支払通知書", "未送付", "送付済み", paper(seal("bell", 0.95))),
  "accounts-receivable": matter("売掛金", "回収待ち", "回収済み", pictured("banknote", LOWER)),
  "accounts-payable": matter("買掛金", "支払い待ち", "支払い済み", pictured("receipt", CLOCK, 1.45)),
  "income-statement": matter("損益計算書", "作成前", "作成済み", paper(seal("chart", 0.9))),
  "cash-flow-statement": matter("現金の流れの計算書", "作成前", "作成済み", paper(seal("wave", 0.95))),
  "trial-balance": matter("残高試算表", "照合前", "一致", about("calculator", "scales", 1.4, 0.85)),
  "general-ledger": matter("総勘定元帳", "未記帳", "記帳済み", about("book", "yen", 1.4, 0.95)),
  "account-title": matter("勘定科目", "未設定", "設定済み", about("book", "pricetag", 1.4, 0.9)),
  "monthly-closing": matter("月次決算", "締める前", "締めた", about("calendar", "calculator", 1.4, 0.9)),
  "tax-audit": matter("税務調査", "対象外", "調査中", about("bank", "search", 1.4, 0.9)),
  "blue-return": matter("青色申告", "未提出", "提出済み", paper(seal("paperplane", 0.9))),
  "reduced-tax": matter("軽減税率", "標準", "軽減", about("bread", "percent", 1.4, 0.95)),
  "corporate-tax": matter("法人税", "未納", "納付済み", about("office", "bank", 1.4, 0.9)),
  "tax-saving": matter("節税", "対策前", "対策済み", about("piggy", "percent", 1.4, 0.95)),
  "operating-profit": matter("営業利益", "集計前", "集計済み", about("briefcase", "trend", 1.4, 0.95)),
  "capital-increase": matter("増資", "計画中", "実施済み", pictured("bank", UP)),
  "equity-stake": matter("出資", "検討中", "出資済み", about("piechart", "banknote", 1.4, 0.9)),
  "credit-line": matter("与信枠", "未設定", "設定済み", about("card", "shield", 1.4, 0.9)),
  "bad-debt": matter("貸倒れ", "回収見込み", "回収不能", pictured("banknote", CROSS)),
  "inventory-asset": matter("棚卸資産", "数える前", "計上済み", about("box", "yen", 1.4, 0.95)),
  "allowance-reserve": matter("引当金", "計上前", "計上済み", about("jar", "yen", 1.4, 0.95)),
  "balance-match": matter("残高の一致", "差額あり", "一致", pictured("wallet", EQUAL)),
};

export const storeNotices = {
  "closed-shop": matter("閉店", "営業中", "閉店", pictured("shop", MINUS)),
  "opening-hours": matter("営業時間", "時間外", "営業中", pictured("shop", CLOCK)),
  "seat-available": matter("空席あり", "満席", "空席", pictured("chair", CHECK)),
  "counter-seat": matter("カウンター席", "選ばない", "希望する", filled("M1 3h22v5H1Z", "12 5.5") + line("M4 8v14M14 14v7M10 13h8M11 21.5h6")),
  "daily-special": matter("日替わり", "確認前", "本日の品", about("bowl", "sun", 1.4, 0.95)),
  "hold-item": matter("取り置き", "未依頼", "取り置き中", about("bag", "hand", 1.4, 0.95)),
  "half-price": matter("半額", "通常", "半額", filled("M12 2.5a9.5 9.5 0 0 0 0 19Z", "8 12") + line("M12 2.5a9.5 9.5 0 0 1 0 19M14 9l2.5 3L19 9M16.5 12v4M14.5 13.5h4")),
  "shipping-fee": matter("配送料", "無料", "有料", pictured("truck", YEN)),
  "shop-expansion": matter("出店", "計画中", "開店", pictured("shop", PLUS)),
  "stock-shortage": matter("品薄", "十分", "残りわずか", pictured("box", ALERT)),
};

export const schoolTerms = {
  "independent-study": matter("自由研究", "未着手", "完成", about("flask", "bulb", 1.45, 0.9)),
  "required-course": matter("必修科目", "未履修", "履修中", about("book", "star", 1.4, 0.9)),
  "elective-course": matter("選択科目", "未選択", "選択済み", about("book", "cursor", 1.4, 0.95)),
  "class-cancelled": matter("休講", "開講", "休講", pictured("school", CROSS)),
  "makeup-class": matter("補講", "未定", "決定", pictured("school", PLUS)),
  "quiz-time": matter("小テスト", "開始前", "解答中", about("pen", "question", 1.45, 0.95)),
  "student-card": matter("学生証", "未発行", "発行済み", about("idcard", "school", 1.4, 0.85)),
  "study-room": matter("自習室", "空き", "利用中", about("lamp", "book", 1.45, 0.9)),
  "student-council": matter("生徒会", "活動前", "活動中", about("school", "megaphone", 1.4, 0.9)),
  "open-class": matter("授業参観", "予定", "参観中", about("school", "eye", 1.4, 0.95)),
  "parents-meeting": matter("保護者会", "予定", "開催中", about("couple", "chat", 1.4, 0.95)),
  "cleaning-duty": matter("掃除当番", "当番外", "当番", PERSON + seal("broom", 0.95)),
  "school-rules": matter("校則", "未確認", "確認済み", about("school", "scales", 1.4, 0.85)),
  "reference-book": matter("参考書", "未購入", "学習中", about("book", "bulb", 1.4, 0.95)),
  "flipped-class": matter("反転学習", "予習前", "予習済み", about("tv", "book", 1.4, 0.95)),
  "recorded-class": matter("授業の録画", "録画前", "録画済み", about("school", "videocam", 1.4, 0.9)),
  "question-box": matter("質問箱", "受付前", "受付中", about("ballot", "question", 1.4, 0.95)),
  "peer-review": matter("査読", "審査前", "審査中", paper(seal("eye", 0.95))),
};

export const careTerms = {
  "online-consultation": matter("遠隔診療", "予約前", "診療中", about("laptop", "stethoscope", 1.4, 0.85)),
  "food-poisoning": matter("食中毒", "異常なし", "発生", about("bento", "skull", 1.4, 0.9)),
  "day-service": matter("日帰り介護", "利用前", "利用中", about("wheelchair", "sun", 1.4, 0.95)),
  "web-reservation": matter("画面からの予約", "空きを確認", "予約済み", BROWSER + seal("calendar", 0.9)),
  "ward-visit": matter("お見舞い", "面会前", "面会中", about("bed", "flower", 1.4, 0.95)),
};
