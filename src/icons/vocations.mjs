// 美容の施術、鉄道の仕事、医療と介護、授業、特許と裁判、舞台、観光、釣りで抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { draw, line, move } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, PERSON, pictured, PLUS, seal, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const working = (label, off, on, tool, k = 0.85) => matter(label, off, on, PERSON + seal(tool, k));

export const salonTreatments = {
  "hair-dye": matter("白髪染め", "染める前", "染めた", about("brush", "drop", 1.45, 0.9)),
  "beauty-serum": matter("美容液", "未使用", "使用中", about("eyedrop", "flower", 1.45, 0.85)),
  "stone-spa": matter("岩盤浴", "空き", "利用中", about("onsen", "towel", 1.45, 0.8)),
  "esthetic-salon": matter("エステの予約", "空き", "予約済み", about("flower", "hand", 1.45, 0.8)),
  "hair-removal": matter("脱毛の施術", "施術前", "施術中", about("foot", "bolt", 1.45, 0.85)),
  "head-spa": matter("頭皮の手入れ", "空き", "施術中", about("shower", "comb", 1.45, 0.85)),
};

export const railwayJobs = {
  "train-driver": working("電車の運転士", "待機", "乗務中", "train"),
  "bus-driver": working("バスの運転手", "待機", "乗務中", "bus"),
  "station-staff": working("駅員", "不在", "窓口にいる", "bell"),
  "train-restroom": matter("車内のトイレ", "空き", "使用中", about("train", "restroom", 1.4, 0.8)),
  "train-wifi": matter("車内の無線 LAN", "圏外", "接続中", about("train", "wifi", 1.4, 0.85)),
  "train-outlet": matter("車内のコンセント", "なし", "使える", about("train", "outlet", 1.4, 0.85)),
};

export const treatmentTerms = {
  hemostasis: matter("止血", "出血", "止まった", about("bandage", "blood", 1.45, 0.85)),
  dialysis: matter("人工透析", "待機", "治療中", about("blood", "funnel", 1.45, 0.8)),
  "clinic-closed": matter("休診", "診療日", "休み", pictured("medical", CROSS)),
  "return-visit": matter("再診", "予約前", "受診", about("stethoscope", "calendar", 1.45, 0.8)),
  "medication-given": matter("投薬の記録", "これから", "投薬済み", pictured("syringe", CHECK)),
  "bath-assist": matter("入浴の介助", "これから", "介助中", about("bath", "hand", 1.4, 0.8)),
  "meal-assist": matter("食事の介助", "これから", "介助中", about("fork", "hand", 1.45, 0.8)),
  "patient-transfer": matter("車椅子への移乗", "ベッド", "車椅子", about("bed", "wheelchair", 1.4, 0.85)),
  "visiting-care": matter("訪問介護", "訪問前", "訪問中", about("house", "hand", 1.4, 0.8)),
  "dementia-care": matter("もの忘れの相談", "相談前", "相談中", about("brain", "question", 1.45, 0.85)),
  "care-level": matter("要介護度", "変わらず", "上がった", pictured("wheelchair", UP)),
  handrail: matter("手すり", "なし", "ある", line("M2 22V18H8V14H14V10H21") + draw("M4 14V9.5L16 1.5V6")),
};

export const lessonSubjects = {
  "classical-japanese": matter("古文の授業", "予習前", "学習中", about("book", "feather", 1.4, 0.9)),
  "japanese-history": matter("日本史の授業", "予習前", "学習中", about("book", "castle", 1.4, 0.85)),
  "world-history": matter("世界史の授業", "予習前", "学習中", about("book", "pyramid", 1.4, 0.85)),
  "music-lesson": matter("音楽の授業", "予習前", "学習中", about("book", "music", 1.4, 0.9)),
  "art-lesson": matter("美術の授業", "予習前", "学習中", about("book", "palette", 1.4, 0.85)),
  "seminar-room": matter("ゼミの教室", "空室", "開講中", about("school", "chat", 1.4, 0.85)),
  "leave-school": matter("退学の届け", "未提出", "受理", about("school", "door", 1.4, 0.85)),
  "transfer-school": matter("編入の手続き", "手続き中", "完了", about("school", "suitcase", 1.4, 0.8)),
};

export const patentTerms = {
  "utility-model": matter("実用新案", "出願中", "登録済み", about("gear", "stamp", 1.45, 0.8)),
  "patent-filing": matter("特許の出願", "準備中", "出願済み", about("bulb", "paperplane", 1.45, 0.85)),
  "patent-granted": matter("特許の登録", "審査中", "登録済み", about("bulb", "medal", 1.45, 0.8)),
  "patent-rejected": matter("出願の拒絶", "審査中", "拒絶", pictured("bulb", CROSS, 1.45)),
  "legal-objection": matter("異議の申し立て", "検討中", "申し立てた", pictured("gavel", ALERT, 1.45)),
  "appeal-court": matter("控訴", "判決待ち", "控訴した", pictured("gavel", UP, 1.45)),
  "criminal-complaint": matter("告訴状", "作成中", "提出済み", about("scales", "page", 1.45, 0.8)),
  "last-will": matter("遺言書", "未作成", "作成済み", about("house", "pen", 1.4, 0.9)),
  "legal-guardian": matter("成年後見", "申し立て中", "開始", about("user", "umbrella", 1.45, 0.85)),
};

export const theaterTerms = {
  "dressing-room-stage": matter("楽屋", "空き", "使用中", about("door", "star", 1.4, 0.9)),
  "stage-rehearsal": matter("稽古", "稽古前", "稽古中", pictured("clapper", CLOCK)),
  "stage-props": matter("小道具", "準備中", "そろった", about("box", "crown", 1.4, 0.85)),
  "stage-actor": working("俳優", "待機", "出演中", "star", 0.95),
  "voice-actor": working("声優", "待機", "収録中", "mic", 0.9),
  "stage-singer": working("歌手", "待機", "歌唱中", "music", 0.9),
  "stage-magician": working("手品師", "待機", "出演中", "wand", 0.9),
  "comedy-duo": matter("漫才", "出番前", "出演中", placedGlyph("couple", 7.5, 7.5, 1.45) + seal("mic", 0.9)),
  "flower-tribute": matter("楽屋への花", "手配中", "届いた", about("tulip", "star", 1.45, 0.9)),
};

export const sightseeing = {
  guesthouse: matter("民宿", "空きあり", "満室", about("house", "bed", 1.4, 0.85)),
  "hot-spring-inn": matter("温泉旅館", "空きあり", "満室", about("house", "onsen", 1.4, 0.85)),
  "sightseeing-boat": matter("遊覧船", "乗船前", "乗船中", about("ship", "binoculars", 1.4, 0.8)),
  "botanical-garden": matter("植物園", "開園前", "開園中", about("palmtree", "flower", 1.45, 0.9)),
  "world-heritage": matter("世界遺産", "未訪問", "訪問済み", about("globe", "pagoda", 1.45, 0.8)),
  "beach-day": matter("海水浴", "行く前", "満喫中", about("sun", "swimsuit", 1.45, 0.8)),
  "picture-postcard": matter("絵はがき", "書く前", "送った", about("mail", "mountain", 1.4, 0.8)),
  "shared-dorm": matter("相部屋", "空きあり", "満室", about("bed", "family", 1.4, 0.75)),
};

export const anglingTerms = {
  "boat-fishing": matter("船釣り", "出船前", "釣行中", about("sailboat", "fish", 1.45, 0.9)),
  "stream-fishing": matter("渓流釣り", "釣行前", "釣行中", about("mountain", "fish", 1.45, 0.9)),
  "fish-finder": matter("魚群探知機", "反応なし", "魚がいる", placedGlyph("tv", 7.5, 7.5, 1.4) + seal("fish", 0.9)),
  "fishing-log": matter("釣果の記録", "未記入", "記入済み", about("fish", "pen", 1.45, 0.9)),
  "tide-times": matter("潮の時刻表", "干潮", "満潮", pictured("wave", CLOCK, 1.45)),
  "fish-release": matter("釣った魚を逃がす", "手の中", "海へ", line("M1 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0 3 1 4 0") + move({ y: 6 }, placedGlyph("fish", 12, 8, 1.5))),
  "bait-box": matter("餌箱", "空", "補充済み", pictured("shrimp", PLUS, 1.45)),
};
