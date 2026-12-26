// 人事・不動産・契約・集客・進行管理で、まだ無かった用語。書式は controls.mjs と同じ
import { disc, draw, filled, inverted, line, rect, ring } from "../parts.mjs";
import { about, ALERT, BROWSER, CHECK, CLOCK, CROSS, FIRST, marked, MINUS, PERSON, pictured, REDO, seal, SHEET, SWAP, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const person = (badge) => PERSON + badge;
const paper = (badge) => SHEET + line("M8 8h4M8 12h3") + badge;
const browser = (badge) => BROWSER + badge;

export const employmentTerms = {
  "discretionary-hours": matter("裁量労働制", "対象外", "適用中", person(seal("infinity", 0.9))),
  "fixed-overtime-pay": matter("固定残業代", "含まない", "含む", about("clock", "yen", 1.4, 0.95)),
  "premium-wage": matter("割増賃金", "通常", "割増", pictured("banknote", UP)),
  "late-night-allowance": matter("深夜手当", "対象外", "支給", about("moon", "yen", 1.4, 0.95)),
  "corporate-pension": matter("企業年金", "未加入", "加入中", about("office", "piggy", 1.4, 0.9)),
  "employee-stock-plan": matter("従業員持株会", "未加入", "加入中", person(seal("trend", 0.95))),
  "employment-transfer": matter("転籍", "在籍中", "転籍先へ", about("office", "runner", 1.4, 0.9)),
  "solo-assignment": matter("単身赴任", "家族と同居", "赴任中", about("suitcase", "house", 1.45, 0.95)),
  "condolence-gift-money": matter("慶弔見舞金", "申請前", "支給済み", about("ribbon", "yen", 1.45, 0.95)),
  "offer-acceptance": matter("内定承諾", "返事待ち", "承諾", paper(seal("thumbsup", 0.9))),
  "joining-procedure": matter("入社手続き", "未完了", "完了", about("idcard", "door", 1.4, 0.95)),
  "leaving-procedure": matter("退職手続き", "未完了", "完了", pictured("idcard", CROSS)),
  "candidate-questions": matter("応募者からの質問", "受付前", "受付中", person(seal("question", 1))),
  "recruiting-agency": matter("人材紹介会社", "未契約", "契約中", about("office", "handset", 1.4, 0.9)),
  "candidate-pool": matter("応募者の母集団", "集める前", "形成中", about("funnel", "user", 1.4, 0.95)),
  "certification-support": matter("資格取得の支援", "対象外", "支援中", about("book", "medal", 1.4, 0.95)),
  "internal-posting": matter("社内公募", "募集前", "募集中", about("office", "megaphone", 1.4, 0.9)),
  "counseling-desk": matter("心の相談窓口", "受付前", "相談中", about("chat", "heart", 1.4, 0.95)),
};

export const housingTerms = {
  "guarantee-money": matter("保証金", "未納", "預かり中", about("shield", "yen", 1.4, 0.95)),
  "bath-reheating": matter("追い焚き機能", "なし", "あり", pictured("bath", REDO)),
  "separate-washstand": matter("独立洗面台", "なし", "あり", about("mirror", "faucet", 1.45, 0.9)),
  "old-quake-standard": matter("旧耐震の建物", "未確認", "該当", pictured("house", marked("M13.5 17H15L16 14.5L18 19.5L19 17H20.5"))),
  "official-land-price": matter("公示地価", "調べる前", "公表", about("map", "yen", 1.4, 0.95)),
  "land-category": matter("地目", "未確認", "確認済み", about("map", "sprout", 1.4, 0.95)),
  "private-road": matter("私道", "負担なし", "負担あり", line("M4 21 8 3M20 9V7l-1-4M12 4v2M12 10v2") + seal("house", 0.95)),
  "leased-land": matter("借地", "所有権", "借地権", about("house", "hourglass", 1.4, 0.9)),
  "no-rebuild": matter("再建築不可", "確認前", "該当", pictured("house", CROSS)),
  "ready-built-home": matter("建売住宅", "販売前", "販売中", pictured("house", CHECK)),
  "custom-home": matter("注文住宅", "相談前", "設計中", about("house", "ruler", 1.4, 0.95)),
  "income-property": matter("収益物件", "検討中", "保有中", about("office", "trend", 1.4, 0.95)),
  "master-lease": matter("一括借り上げ", "契約前", "契約中", about("office", "key", 1.4, 0.95)),
  refinance: matter("住宅ローンの借り換え", "検討中", "借り換え済み", pictured("house", SWAP)),
  "home-buyout": matter("住宅の買取", "査定待ち", "買取成立", about("house", "banknote", 1.4, 0.9)),
  "exclusive-listing": matter("専任媒介契約", "契約前", "契約中", paper(FIRST)),
  "open-listing": matter("一般媒介契約", "契約前", "契約中", paper(seal("infinity", 0.9))),
};

export const contractFlow = {
  "copyright-assignment": matter("著作権の譲渡", "譲渡前", "譲渡済み", paper(SWAP)),
  "letter-of-agreement": matter("合意書", "合意前", "合意済み", paper(seal("link", 0.95))),
  "master-agreement": matter("基本契約書", "未締結", "締結済み", paper(seal("crown", 0.95))),
  "individual-contract": matter("個別契約書", "未締結", "締結済み", paper(seal("pushpin", 0.95))),
  "red-pen-review": matter("契約書の赤入れ", "確認前", "修正中", SHEET + line("M8 12h3") + draw("M7 8c1-2 2 2 3 0s2 2 3 0") + seal("pen", 0.95)),
  "retention-deadline": matter("保管期限", "期限内", "期限切れ", about("drawers", "hourglass", 1.4, 0.9)),
};

export const trafficTerms = {
  backlink: matter("外部からのリンク", "未獲得", "獲得", about("globe", "link", 1.4, 0.9)),
  "inbound-traffic": matter("サイトへの流入", "計測前", "計測中", rect(8, 3, 14, 18, 2) + line("M1 12h8") + filled("M9 7l7 5-7 5Z", "12 12")),
  "bounce-rate": matter("直帰率", "計測前", "計測中", browser(seal("runner", 0.95))),
  "dwell-time": matter("滞在時間", "計測前", "計測中", browser(CLOCK)),
  "site-circulation": matter("サイト内の回遊", "計測前", "計測中", browser(seal("foot", 0.95))),
  "new-visitors": matter("新しい訪問者", "計測前", "計測中", person(seal("sprout", 0.95))),
  "returning-visitor": matter("再訪した人", "計測前", "計測中", person(REDO)),
  "ad-spend": matter("広告費", "未設定", "出稿中", about("megaphone", "yen", 1.4, 0.95)),
  "audience-reach": matter("届いた人数", "計測前", "計測中", about("megaphone", "user", 1.4, 0.95)),
  "saved-posts": matter("投稿の保存数", "未保存", "保存", about("heart", "folder", 1.4, 0.95)),
  "refer-friend": matter("友達招待", "招待前", "招待済み", about("couple", "gift", 1.4, 0.9)),
  "split-test": matter("分割テスト", "開始前", "比較中", pictured("flask", SWAP, 1.45)),
  "coupon-campaign": matter("期間限定の優待", "開始前", "開催中", pictured("coupon", CLOCK)),
};

export const progressTerms = {
  "change-request": matter("変更管理", "申請前", "承認済み", paper(REDO)),
  escalation: matter("上長への引き上げ", "担当内", "引き上げ済み", person(UP)),
  "task-handout": matter("担当の割り振り", "未定", "割り振り済み", about("clipboard", "user", 1.4, 0.95)),
  "definition-of-done": matter("完了の条件", "未定義", "定義済み", about("clipboard", "racingflag", 1.4, 0.95)),
  "awaiting-review": matter("レビュー待ち", "提出前", "確認待ち", about("eye", "hourglass", 1.45, 0.9)),
  "work-in-progress": matter("作業の進行中", "未着手", "進行中", about("clipboard", "gear", 1.4, 0.95)),
  "shelved-task": matter("棚上げ", "継続", "棚上げ中", pictured("clipboard", MINUS)),
  "ahead-of-schedule": matter("予定の前倒し", "予定どおり", "前倒し", pictured("calendar", marked("M20 17H14M16.5 14.5L14 17L16.5 19.5"))),
  "launch-day": matter("リリース日", "未定", "決定", about("calendar", "rocket", 1.4, 0.95)),
  "prior-consultation": matter("根回し", "相談前", "相談済み", about("chat", "sprout", 1.4, 0.95)),
  "overdue-task": matter("期限を過ぎた作業", "期限内", "期限切れ", pictured("clipboard", ALERT)),
};

export const visualTerms = {
  "face-consistency": matter("顔の一貫性", "ばらつく", "そろう", about("smile", "lock", 1.4, 0.95)),
  "frame-sequence": matter("連番の画像", "書き出し前", "書き出し済み", line("M6 6V2h16v14h-4") + rect(2, 6, 16, 16, 2) + inverted(disc(10, 14, 5), "M8.5 12.5L10.5 11V17", "10 14")),
  "voice-timbre": matter("声質", "未選択", "選択中", about("mic", "palette", 1.4, 0.95)),
  "color-cast": matter("色かぶりの補正", "補正前", "補正済み", about("camera", "drop", 1.4, 0.95)),
  bilevel: matter("白黒の二階調化", "元の階調", "二階調", ring(12, 12, 9.5) + filled("M12 2.5a9.5 9.5 0 0 1 0 19V16a4 4 0 0 0 0-8Z", "15 12") + draw("M12 8a4 4 0 0 0 0 8")),
  "color-profile": matter("カラープロファイル", "埋め込みなし", "埋め込み", paper(seal("palette", 0.95))),
  "water-pen": matter("水性ペン", "未選択", "選択中", about("pen", "drop", 1.45, 0.95)),
};
