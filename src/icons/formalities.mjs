// 冠婚葬祭と季節のならわし、会社の手続き、連絡の用語。書式は controls.mjs と同じ
import { about, ALERT, pictured, seal, PERSON, SWAP, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const customs = {
  "ring-exchange": matter("指輪の交換", "交換前", "交換した", pictured("ring", SWAP)),
  honeymoon: matter("新婚旅行", "計画中", "旅行中", pair("plane", "heart")),
  "engagement-gift": matter("結納", "準備中", "納めた", pair("gift", "ring")),
  matchmaker: matter("仲人", "紹介前", "縁がまとまった", pair("couple", "heart")),
  "partner-search": matter("婚活", "休止中", "活動中", pair("heart", "search")),
  "wedding-vow": matter("誓い", "誓う前", "誓った", pair("hand", "ring")),
  "celebration-money": matter("ご祝儀", "包む前", "渡した", pair("banknote", "ribbon")),
  "funeral-wake": matter("通夜", "支度中", "執り行い中", pair("candle", "moon")),
  "condolence-money": matter("香典", "包む前", "渡した", pair("banknote", "candle")),
  "incense-offering": matter("焼香", "順番待ち", "供えた", pair("candle", "hand")),
  "obon-lantern": matter("お盆", "支度中", "迎えた", pair("lantern", "candle")),
  "equinox-visit": matter("お彼岸", "支度中", "参った", pair("flower", "candle")),
  "school-entry-gift": matter("入学祝い", "選んでいる", "贈った", pair("gift", "school")),
  "newborn-gift": matter("出産祝い", "選んでいる", "贈った", pair("gift", "baby")),
  "housewarming-gift": matter("引っ越し祝い", "選んでいる", "贈った", pair("gift", "house")),
  "recovery-gift": matter("快気祝い", "療養中", "全快", pair("gift", "medical")),
  "blossom-picnic": matter("花見", "つぼみ", "見頃", pair("flower", "bento")),
  "autumn-leaf-trip": matter("紅葉狩り", "色づく前", "見頃", pair("maple", "backpack")),
  "new-year-calligraphy": matter("書き初め", "書く前", "書いた", pair("brush", "sunrise")),
  "flowing-noodles": matter("流しそうめん", "流す前", "すくった", pair("bamboo", "bowl")),
  "root-digging": matter("芋掘り", "掘る前", "掘れた", pair("shovel", "radish")),
  "summer-greeting": matter("暑中見舞い", "書く前", "出した", pair("mail", "sun")),
};

export const officeSteps = {
  "room-booking": matter("会議室の予約", "空き", "予約済み", pair("door", "calendar")),
  "receipt-submit": matter("領収書の提出", "手元", "提出済み", pictured("receipt", UP)),
  "business-card-file": matter("名刺の管理", "ばらばら", "整理済み", pair("idcard", "folder")),
  "customer-database": matter("顧客の管理", "未登録", "登録済み", pair("database", "user")),
  "deal-board": matter("案件の管理", "未整理", "整理済み", pair("briefcase", "kanban")),
  "sales-notes": matter("商談の記録", "未記入", "記入済み", pair("chat", "notebook")),
  "price-revision": matter("価格の改定", "今の価格", "新価格", pair("pricetag", "pen")),
  "stock-adjustment": matter("在庫数の調整", "ずれている", "合わせた", pair("box", "sliders")),
  "shift-request": matter("勤務の希望", "未提出", "提出済み", pair("calendar", "hand")),
  "missed-punch": matter("打刻の漏れ", "記録あり", "漏れ", pictured("clock", ALERT)),
  "overtime-request": matter("残業の申請", "申請前", "承認済み", pair("moon", "page")),
  "harassment-hotline": matter("ハラスメントの相談", "一人で悩む", "相談した", pair("handset", "shield")),
  "closing-meeting": matter("終礼", "勤務中", "解散前", pair("couple", "moon")),
  "seat-change": matter("席替え", "今の席", "新しい席", pictured("chair", SWAP)),
  "company-briefing": matter("会社説明会", "受付中", "開催中", pair("office", "megaphone")),
  "offer-ceremony": matter("内定式", "開式前", "開式", pair("ribbon", "briefcase")),
  "newcomer-training": matter("新人研修", "受講前", "受講中", pair("sprout", "notebook")),
  "award-ceremony": matter("表彰式", "開式前", "表彰中", pair("medal", "mic")),
  "event-organizer": matter("主催者", "参加者", "主催者", PERSON + seal("megaphone", 0.95)),
};

export const contactTerms = {
  "mail-recipient": matter("メールの宛先", "未入力", "入力済み", pair("mail", "idcard")),
  "mail-cc": matter("メールの同報", "一人だけ", "複数人", pair("mail", "couple")),
  "group-chat": matter("グループの会話", "一対一", "大勢", pair("chat", "couple")),
  "call-recording": matter("通話の録音", "録音なし", "録音中", pair("handset", "mic")),
  "invite-link": matter("招待のリンク", "作成前", "送信済み", pair("link", "mail")),
  "meeting-waiting-room": matter("会議の待機室", "入室前", "待機中", pair("chair", "hourglass")),
  "emergency-contact": matter("緊急の連絡先", "未登録", "登録済み", pair("siren", "handset")),
  "mass-mailing": matter("一斉送信", "送信前", "送信済み", pair("megaphone", "mail")),
  "after-hours-call": matter("営業時間外の電話", "時間内", "時間外", pair("handset", "moon")),
  "location-share": matter("現在地の共有", "非公開", "共有中", pair("mappin", "network")),
  "contact-exchange": matter("連絡先の交換", "交換前", "交換した", pictured("idcard", SWAP)),
};
