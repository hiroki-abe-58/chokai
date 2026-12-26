// 人事、不動産、契約で抜けていた用語の3回目。書式は controls.mjs と同じ
import { line } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, FIRST, PERSON, pictured, seal, SWAP, YEN_SEAL as YEN } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const SHEET = line("M20 9V7l-5-5H4v20h7M8 8h4M8 12h3");
const paper = (label, off, on, badge) => matter(label, off, on, SHEET + badge);

export const staffMilestones = {
  "first-interview": matter("一次面接", "予定", "通過", pictured("chat", FIRST)),
  "final-interview": matter("最終面接", "予定", "通過", about("chat", "crown", 1.4, 0.85)),
  "welcome-ceremony": matter("入社式", "準備中", "開催中", about("office", "ribbon", 1.4, 0.85)),
  "appointment-letter": paper("辞令", "未交付", "交付済み", seal("ribbon", 0.85)),
  "industrial-physician": matter("産業医", "予約前", "面談済み", about("office", "stethoscope", 1.4, 0.85)),
  "welcome-party": matter("歓迎会", "準備中", "開催中", about("beer", "balloon", 1.45, 0.85)),
  "farewell-flowers": matter("送別の花束", "準備中", "渡した", about("tulip", "hand", 1.45, 0.8)),
  "year-end-party": matter("忘年会", "日程の調整中", "開催中", about("beer", "calendar", 1.45, 0.8)),
  "salary-negotiation": matter("給与の交渉", "交渉前", "合意", about("banknote", "chat", 1.4, 0.85)),
  "side-job-permit": matter("副業の許可", "申請中", "許可", about("laptop", "stamp", 1.4, 0.8)),
  "job-hopping": matter("転職", "検討中", "転職した", pictured("briefcase", SWAP)),
  "company-trip": matter("社員旅行", "計画中", "出発", about("office", "plane", 1.4, 0.9)),
  "company-club": matter("会社の部活動", "募集中", "活動中", about("office", "soccer", 1.4, 0.85)),
  "staff-canteen": matter("社員食堂", "準備中", "営業中", about("office", "fork", 1.4, 0.85)),
  "skill-certificate": matter("資格手当", "申請前", "支給中", pictured("medal", YEN, 1.45)),
};

export const propertyTerms = {
  "lock-replacement": matter("鍵の交換", "交換前", "交換済み", pictured("lock", SWAP)),
  "used-house": matter("中古の家", "募集中", "成約", pictured("house", CLOCK)),
  "new-build": matter("新築の家", "建築中", "完成", about("house", "sprout", 1.4, 0.9)),
  "building-caretaker": matter("建物の管理人", "不在", "常駐", PERSON + seal("office", 0.85)),
  "rental-investment": matter("賃貸物件への投資", "検討中", "運用中", about("house", "trend", 1.4, 0.85)),
  "voluntary-sale": matter("任意売却", "相談中", "成立", about("house", "gavel", 1.4, 0.85)),
  "house-hunting": matter("家探し", "探し始め", "見つけた", about("house", "binoculars", 1.4, 0.85)),
  "south-facing": matter("南向きの部屋", "条件なし", "条件に追加", about("window", "sun", 1.4, 0.85)),
  "house-checkup": matter("住宅の診断", "診断前", "診断済み", about("house", "stethoscope", 1.4, 0.85)),
  "mail-room": matter("集合ポスト", "空", "届いている", about("office", "mail", 1.4, 0.85)),
  "ev-charger-home": matter("家の充電設備", "なし", "あり", about("house", "plug", 1.4, 0.85)),
  "soundproof-room": matter("防音の部屋", "標準", "防音", about("house", "speaker", 1.4, 0.85)),
  "barrier-free-home": matter("段差のない家", "標準", "対応済み", about("house", "wheelchair", 1.4, 0.85)),};

export const contractKinds = {
  "service-agreement": paper("業務委託契約書", "締結前", "締結済み", seal("briefcase", 0.85)),
  "contract-for-work": paper("請負契約書", "締結前", "締結済み", seal("hammer", 0.85)),
  "loan-contract": paper("金銭の貸し借りの契約書", "締結前", "締結済み", seal("banknote", 0.85)),
  "written-pledge": paper("誓約書", "未提出", "提出済み", seal("pen", 0.9)),
  "license-agreement": paper("利用許諾の契約書", "締結前", "締結済み", seal("key", 0.85)),
  "franchise-agreement": paper("加盟店の契約書", "締結前", "締結済み", seal("shop", 0.85)),
  "insurance-contract": paper("保険の契約書", "締結前", "締結済み", seal("umbrella", 0.85)),
  "music-license": paper("楽曲の使用許諾書", "未署名", "署名済み", seal("music", 0.9)),
  "ai-usage-clause": paper("AI 利用の条項", "未記載", "記載済み", seal("robot", 0.85)),
  "overseas-contract": paper("海外との契約書", "締結前", "締結済み", seal("globe", 0.85)),
  "contract-nonconformity": paper("契約不適合", "問題なし", "不適合あり", CROSS),
  "contract-deadline": paper("契約の期限管理", "余裕あり", "期限が近い", ALERT),
  "legal-check": matter("法務の確認", "依頼前", "確認済み", pictured("scales", CHECK, 1.45)),
};
