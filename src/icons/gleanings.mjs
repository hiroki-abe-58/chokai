// 飲み物、手のしぐさ、集計、宇宙、産地、くらしの記録など、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { dot, draw, fill, filled, inverted, line, move } from "../parts.mjs";
import { about, ALERT, CLOCK, CROSS, MINUS, pictured } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const drinkTerms = {
  "mineral-water": matter("飲み水のボトル", "空", "入っている", line("M10 2h4v4l3 4v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V10l3-4Z") + fill("M7 13h10v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1Z", "12 22")),
  "beer-bottle": matter("瓶ビール", "空き瓶", "中身あり", inverted("M10 2H14V7L17 11V22H7V11L10 7Z", "M7 14H17M7 18H17", "12 16")),
  "sake-cup": matter("おちょこ", "空", "注いだ", line("M4 8h16l-3 9H7ZM8 21h8") + fill("M4 8h16l-3 9H7Z", "12 17") + draw("M12 2v2")),
  "carbonated-water": matter("炭酸水", "気が抜けた", "はじけている", line("M5 3h14l-2 19H7Z") + dot(12, 17, 1.2) + move({ y: -4 }, dot(10, 15, 1.2), dot(14, 13, 1.2)) + draw("M6 9h12")),
  "canned-coffee": matter("缶コーヒー", "冷たい", "温かい", pair("can", "cup")),
  "alcohol-free": matter("ノンアルコール", "お酒", "酒なし", pictured("beer", CROSS)),
  "refill-bottle": matter("水筒への給水", "空", "補充済み", pair("faucet", "drop")),
};

export const handSigns = {
  "rhythm-clap": matter("手拍子", "静か", "鳴らしている", pair("hand", "music")),
  "rock-paper-scissors": matter("じゃんけん", "勝負前", "勝負中", pair("hand", "scissors")),
  "pinky-promise": matter("約束の指切り", "約束前", "約束した", pair("hand", "heart")),
  "hand-hygiene": matter("手の消毒", "未消毒", "消毒済み", pair("hand", "spray")),
};

export const tallyTerms = {
  "survey-tally": matter("アンケートの集計", "回答待ち", "集計済み", pair("checklist", "piechart")),
  "cross-tabulation": matter("クロス集計", "単純集計", "掛け合わせた", pair("grid", "piechart")),
  "ranking-table": matter("順位の一覧", "未集計", "確定", pair("checklist", "crown")),
  "target-value": matter("目標の数値", "未設定", "設定済み", pair("chart", "flag")),
  "seasonal-change": matter("季節による変動", "通年", "季節別", pair("chart", "maple")),
  "budget-actual": matter("予算と実績の管理", "予算のみ", "実績も入力", pair("chart", "calculator")),
  "random-sampling": matter("無作為に選ぶ", "全員", "抽出済み", pair("dice", "user")),
  "hypothesis-test": matter("仮説の検証", "仮説", "検証済み", pair("bulb", "flask")),
  "expected-value": matter("期待値", "計算前", "計算済み", pair("dice", "calculator")),
  "moving-average": matter("移動平均", "毎日の値", "ならした線", line("M3 17l3-8 3 6 3-9 3 7 3-8 3 5") + draw("M3 21c6 0 12-3 18-6")),
};

export const spaceTerms = {
  "launch-pad": matter("ロケットの発射台", "準備中", "打ち上げ", line("M3 22h18M18 22V6h-4") + move({ y: -3 }, filled("M9 5c3 3 3 6 3 12H6c0-6 0-9 3-12Z", "9 13")) + draw("M9 18v2")),
  asteroid: matter("小惑星", "遠い", "接近中", filled("M9 9l6-2 5 4-1 7-6 3-6-3-1-5Z", "13 14") + draw("M3 3l3 3") + draw("M10 2l1 2") + draw("M2 10l2 1")),
  "space-food": matter("宇宙食", "地上", "宇宙", pair("planet", "fork")),
  "planet-hunt": matter("惑星の観測", "探索中", "見つけた", pair("telescope", "planet")),
  "satellite-image": matter("衛星写真", "撮影前", "撮影済み", pair("satellite", "picture")),
  "satellite-link": matter("衛星の通信", "圏外", "接続中", pair("satellite", "dish")),
};

export const producerTerms = {
  "harvest-festival": matter("収穫祭", "開催前", "開催中", pair("wheat", "lantern")),
  "farm-direct": matter("産地からの直送", "収穫待ち", "発送済み", pair("carrot", "truck")),
  "fish-market": matter("魚の市場", "閉場", "開場", pair("fish", "shop")),
  "farm-machine-care": matter("農機具の手入れ", "整備前", "整備済み", pair("tractor", "wrench")),
  "net-fishing": matter("網での漁", "投網前", "漁の最中", pair("fish", "grid")),
  "rice-drying": matter("稲の天日干し", "刈りたて", "乾いた", pair("wheat", "sun")),
  "crop-price": matter("作物の値段", "未定", "決定", pair("carrot", "pricetag")),
};

export const recordTerms = {
  "medicine-schedule": matter("薬を飲む時間", "まだ", "時間になった", pictured("pill", CLOCK)),
  "blood-pressure-log": matter("血圧の記録", "未記入", "記入済み", pair("heartbeat", "notebook")),
  "workout-log": matter("運動の記録", "未記入", "記入済み", pair("dumbbell", "notebook")),
  "passport-application": matter("旅券の申請", "申請前", "申請済み", pair("passport", "pen")),
  "counterfeit-warning": matter("偽物への注意", "正規品", "偽物の疑い", pictured("bag", ALERT)),
  "limited-stock-item": matter("数量限定の品", "通常品", "残りわずか", pictured("box", MINUS)),
  "gift-message": matter("贈り物に添えるカード", "なし", "あり", pair("gift", "pen")),
  "recruit-publicity": matter("採用の広報", "告知前", "告知中", pair("briefcase", "megaphone")),
  "misleading-listing": matter("実在しない物件広告", "正常", "要注意", pair("house", "ghost")),
  "key-handover-day": matter("鍵を渡す日", "未定", "決定", pair("key", "calendar")),
};
