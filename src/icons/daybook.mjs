// 旅先、台所の下ごしらえ、健康の習慣、学校の用語のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { block, draw, fill, line, move, rect } from "../parts.mjs";
import { about, ALERT, CHECK, CROSS, MINUS, pictured, UP, YEN_SEAL } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const outingTerms = {
  "baggage-screening": matter("手荷物の検査", "検査前", "検査済み", pair("suitcase", "eye")),
  "baggage-cleared": matter("手荷物の通過", "検査待ち", "通過", pictured("suitcase", CHECK)),
  "guided-tour": matter("現地の案内つき見学", "申込前", "参加中", pair("flag", "camera")),
  "car-sharing": matter("車の共同利用", "空き", "利用中", pair("car", "network")),
  "fireworks-night": matter("花火大会の日", "開催前", "開催日", pair("calendar", "wand")),
  "trailhead-point": matter("登山道の入口", "出発前", "入山", pair("mountain", "signpost")),
  "summer-retreat": matter("避暑地", "暑い街", "涼しい高原", pair("mountain", "house")),
  "travel-diary": matter("旅の記録", "未記入", "記入済み", pair("notebook", "plane")),
  "travel-advisory": matter("渡航への注意", "安全", "注意あり", pictured("plane", ALERT)),
  "lost-baggage": matter("荷物が届かない", "到着", "行方不明", pair("suitcase", "question")),
  "mountain-hut": matter("山小屋の宿泊", "空きあり", "宿泊中", pair("mountain", "bed")),
};

export const kitchenPrep = {
  "midnight-snack": matter("夜食", "我慢", "食べた", pair("ramen", "moon")),
  leftovers: matter("食べ残し", "完食", "残っている", pictured("bento", ALERT)),
  "hot-water-bath": matter("湯せん", "加熱前", "温め中", pair("pot", "drop")),
  "peel-vegetable": matter("皮むき", "皮つき", "むいた", pair("carrot", "knife")),
  "plating-food": matter("盛り付け", "鍋の中", "盛り付け済み", pair("cloche", "flower")),
  "high-protein": matter("高たんぱくの食事", "通常", "高たんぱく", pictured("steak", UP)),
  "low-carb-diet": matter("糖質を控える食事", "通常", "控えめ", pictured("bread", MINUS)),
  "soft-meal": matter("介護食", "通常食", "やわらか食", pair("bowl", "heart")),
  "food-education": matter("食の学び", "学ぶ前", "学んだ", pair("apple", "book")),
  "fine-shred": matter("千切り", "切る前", "切った後", rect(2, 14, 20, 7, 2) + move({ y: -2 }, line("M3 9h14v-4H6a3 3 0 0 0-3 3ZM17 6h5")) + draw("M7 17v1") + draw("M10.5 17v1") + draw("M14 17v1") + draw("M17.5 17v1")),
  "kitchen-hygiene": matter("台所の衛生", "清掃前", "清掃済み", pair("knife", "soap")),
};

export const wellnessHabits = {
  "clinic-by-appointment": matter("予約制の診療", "予約なし", "予約済み", pair("stethoscope", "calendar")),
  "quit-drinking": matter("禁酒", "飲む", "飲まない", pictured("winebottle", CROSS)),
  "cycle-tracking": matter("体の周期の記録", "未記入", "記入済み", pair("calendar", "blood")),
  "medicine-stock": matter("常備薬の残り", "十分", "残りわずか", pictured("pill", MINUS)),
  "eye-strain": matter("目の疲れ", "平常", "疲れ目", pictured("eye", ALERT)),
  "sleep-goal": matter("睡眠時間の目標", "未達", "達成", pair("bed", "flag")),
  "step-goal": matter("歩数の目標", "未達", "達成", pair("shoe", "flag")),
};

export const classroomTerms = {
  "times-table": matter("九九", "覚える前", "覚えた", rect(3, 3, 18, 18, 2) + line("M8 8l3 3M11 8l-3 3") + block(14, 7, 4, 4, 0.6) + block(7, 14, 4, 4, 0.6) + fill("M13 13h8v6a2 2 0 0 1-2 2h-6Z", "17 17")),
  "term-exam": matter("期末試験", "試験前", "試験中", pair("page", "hourglass")),
  "first-choice-school": matter("志望校", "未定", "決定", pair("school", "heart")),
  "kanji-drill": matter("漢字の練習", "練習前", "練習済み", pair("notebook", "brush")),
  "correspondence-course": matter("通信教育", "申込前", "受講中", pair("book", "mail")),
  "academic-degree": matter("学位", "取得前", "取得済み", pair("agreement", "medal")),
  "lunch-fee": matter("給食費", "未納", "納付済み", pictured("bento", YEN_SEAL)),
  "school-counselor": matter("学校の相談室", "空き", "相談中", pair("school", "chat")),
  "school-supplies": matter("学用品の準備", "準備前", "準備済み", pair("backpack", "pen")),
};
