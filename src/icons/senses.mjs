// 味と手ざわり、店の札、困ったときの備え、連絡、機械学習、撮影の現場、移動のうち、漏れていた題材。書式は controls.mjs と同じ
import { about, CHECK, pictured, PLUS, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const tasteWords = {
  "taste-sour": matter("酸っぱい味", "ひかえめ", "強い酸味", pair("lips", "lemon")),
  "taste-salty": matter("塩辛い味", "うす味", "塩辛い", pair("lips", "salt")),
  "taste-bitter": matter("苦い味", "まろやか", "苦い", pair("lips", "coffeebean")),
  "taste-hot": matter("舌がやけるほど熱い", "ぬるい", "熱い", pair("lips", "flame")),
  "soft-touch": matter("柔らかい手ざわり", "ふつう", "柔らかい", pair("pillow", "feather")),
  "hard-touch": matter("硬い寝心地", "ふつう", "硬い", pair("pillow", "brickwall")),
};

export const shopLabels = {
  "lowest-price": matter("最安値", "通常の価格", "最安値", pair("pricetag", "medal")),
  "genuine-item": matter("正規品", "未確認", "正規品", pair("pricetag", "shield")),
  "next-day-delivery": matter("翌日の配達", "通常便", "翌日に届く", pair("truck", "sunrise")),};

export const readyKits = {
  "portable-toilet": matter("簡易トイレ", "しまってある", "設置済み", pair("toilet", "tent")),
  "emergency-broadcast": matter("緊急の速報", "平常", "速報を受信", pair("smartphone", "siren")),
  "relief-supplies": matter("救援物資", "準備中", "届いた", pair("box", "heart")),
  "stranded-commuter": matter("帰宅困難", "帰宅できる", "帰宅できない", pair("city", "foot")),
  "debris-removal": matter("がれきの撤去", "撤去前", "撤去中", pair("dumptruck", "brickwall")),
};

export const talkSettings = {
  "written-talk": matter("筆談", "声で話す", "書いて話す", pair("chat", "pen")),
  "large-letters": matter("大きな文字", "標準の大きさ", "大きい", pictured("letter", UP)),
  "reading-speed": matter("読み上げの速さ", "標準", "変更済み", pair("speaker", "gauge")),
  "read-receipt": matter("開封の確認", "未開封", "開封済み", pictured("openmail", CHECK)),
  "new-group": matter("グループの作成", "作成前", "作成済み", pictured("family", PLUS)),
  "airplane-mode": matter("機内モード", "通信中", "機内モード", pair("smartphone", "plane")),
};

export const learningWords = {
  "confidence-score": matter("判定の確信度", "未計算", "計算済み", pair("robot", "percent")),
  "box-detection": matter("物体の検出", "検出前", "検出済み", pair("crosshair", "box")),
  "machine-translation": matter("機械翻訳", "原文", "訳文", pair("robot", "globe")),
  "imitation-learning": matter("手本を見て学ぶ", "学習前", "学習中", pair("robot", "eye")),
  explainability: matter("判断の理由の説明", "分からない", "説明できる", pair("brain", "search")),
  "open-weights": matter("重みの公開", "非公開", "公開", pair("brain", "globe")),
  "time-series-forecast": matter("時系列の予測", "実績だけ", "予測つき", pair("trend", "crystalball")),
};

export const setDays = {
  "filming-location": matter("ロケ地", "未決定", "決定", pair("clapper", "mappin")),
  "filming-permit": matter("撮影の許可の申請", "申請中", "許可済み", pair("clapper", "stamp")),
  "crane-shot": matter("つり上げての撮影", "地上から", "上から", pair("videocam", "crane")),
  "table-read": matter("台本の読み合わせ", "読む前", "読み合わせ中", pair("clapper", "book")),
  "costume-fitting": matter("衣装合わせ", "未調整", "調整済み", pair("clapper", "shirt")),
  "scratch-voice": matter("仮の音声の収録", "音声なし", "仮音声あり", pair("filmstrip", "mic")),
  "sound-finishing": matter("映像の整音", "調整前", "調整済み", pair("filmstrip", "speaker")),
  "test-screening": matter("試写", "上映前", "試写中", pair("filmstrip", "eye")),
  "stage-greeting": matter("舞台挨拶", "登壇前", "登壇中", pair("filmstrip", "podium")),
};

export const rideWords = {
  "boarding-position": matter("電車の乗車位置", "離れている", "並んだ", pair("train", "foot")),
  "onboard-sales": matter("車内販売", "なし", "あり", pair("train", "cart")),
  "luggage-rack": matter("車内の荷物棚", "空き", "使用中", pair("train", "suitcase")),
  "airport-shuttle": matter("空港への送迎", "未予約", "予約済み", pair("van", "plane")),
  "entry-visa": matter("入国の査証", "未取得", "取得済み", pair("passport", "stamp")),
};
