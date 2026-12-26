// 天気予報、防災、駅と空港、免許と選挙、銀行の用語で抜けていたもの。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { block, circle, dot, draw, line, move, show } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, MINUS, PERSON, pictured, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
// 上の空模様から下の空模様へ
const turning = (from, to) => placedGlyph(from, 6, 6, 1.15) + placedGlyph(to, 17.5, 17.5, 1.15) + line("M14 5h5v4") + draw("M10 19H5v-4");

export const weatherTerms = {
  "rain-chance": matter("降水確率", "発表前", "発表済み", about("umbrella", "percent", 1.45, 0.8)),
  "high-temperature": matter("最高気温", "予報", "更新", about("thermometer", "sun", 1.45, 0.85)),
  "low-temperature": matter("最低気温", "予報", "更新", about("thermometer", "snow", 1.45, 0.85)),
  "feels-like": matter("体感温度", "予報", "更新", about("thermometer", "wind", 1.45, 0.8)),
  "weather-advisory": matter("気象の注意報", "解除", "発表中", pictured("cloud", ALERT, 1.5)),
  "sun-then-rain": matter("晴れのち雨", "予報", "確定", turning("sun", "umbrella")),
  "rain-then-sun": matter("雨のち晴れ", "予報", "確定", turning("umbrella", "sun")),
  "cloud-then-snow": matter("曇りのち雪", "予報", "確定", turning("cloud", "snow")),
  "wave-height": matter("波の高さ", "穏やか", "高い", line("M2 18.5c2.5-2.5 5-2.5 7.5 0") + move({ y: -5 }, line("M2 13c2.5-3 5-3 7.5 0s5 3 7.5 0")) + line("M20.5 3v18M18.5 3h4M18.5 21h4")),
};

export const hazardTerms = {
  "fault-line": matter("断層", "動く前", "ずれた", move({ y: -3 }, line("M1 9h9M1 14h9M1 19h9")) + move({ y: 2 }, line("M14 9h9M14 14h9M14 19h9")) + line("M12 2v20")),
  epicenter: matter("震源", "静か", "揺れ", dot(12, 12, 2.5) + line("M12 2v3M12 19v3M2 12h3M19 12h3") + show(circle(12, 12, 6)) + show(circle(12, 12, 10))),
  "storm-surge": matter("高潮", "平常", "浸水のおそれ", placedGlyph("house", 17, 8, 1.2) + move({ y: -5 }, line("M1 20c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0")) + line("M1 22.5h22")),
  "emergency-stockpile": matter("災害への備蓄", "不足", "備え済み", about("box", "can", 1.4, 0.8)),
  stretcher: matter("担架", "空き", "搬送中", line("M1 15h22M5 15l-1 5M19 15l1 5") + show(block(8, 10, 12, 3, 1), dot(5, 11.5, 2))),
  "rescue-dog": matter("災害救助犬", "待機", "出動", about("dog", "medical", 1.45, 0.75)),
  "lava-flow": matter("溶岩の流れ", "静か", "流出", placedGlyph("volcano", 12, 9, 1.7) + draw("M3 20c3-2 5-2 8 0s6 2 10-1")),
};

export const terminalTerms = {
  "route-map": matter("路線図", "未選択", "経路を表示", placedGlyph("train", 7.5, 7.5, 1.4) + seal("map", 0.8)),
  "mild-aircon-car": matter("弱冷房車", "通常", "弱冷房", about("train", "fan", 1.45, 0.8)),
  "women-only-car": matter("女性専用車", "時間外", "実施中", about("train", "highheel", 1.45, 0.8)),
  "ticket-counter": matter("切符売り場", "閉鎖", "発売中", about("coupon", "yen", 1.4, 0.8)),
  "train-bento": matter("駅弁", "選ぶ前", "購入", about("bento", "train", 1.4, 0.8)),
  "hanging-strap": matter("つり革", "空き", "使用中", line("M1 3h22") + move({ r: 14, o: "12 3" }, line("M12 3v6l-5.5 9.5h11L12 9"))),
};

export const civicTerms = {
  "drivers-license": matter("運転免許証", "未取得", "取得済み", about("idcard", "car", 1.4, 0.8)),
  "license-renewal": matter("免許の更新", "期限前", "更新中", pictured("idcard", CLOCK)),
  "vehicle-inspection": matter("車検", "受ける前", "合格", pictured("car", CHECK)),
  "parking-certificate": matter("車庫証明", "申請中", "交付済み", about("car", "stamp", 1.4, 0.8)),
  "vote-count": matter("開票", "集計前", "集計中", about("ballot", "calculator", 1.4, 0.8)),
  "election-candidate": matter("立候補", "届け出前", "届け出済み", PERSON + seal("flag", 0.85)),
  "bank-account": matter("銀行口座", "開設前", "開設済み", about("bank", "idcard", 1.4, 0.8)),
  "time-deposit": matter("定期預金", "預ける前", "預け入れ中", pictured("piggy", CLOCK)),
  "bank-loan": matter("銀行の融資", "申し込み前", "融資決定", about("bank", "banknote", 1.4, 0.8)),
  "bank-fee": matter("銀行の手数料", "無料", "有料", about("bank", "percent", 1.4, 0.8)),
  "tax-accountant": matter("税理士", "未契約", "契約中", PERSON + seal("calculator", 0.75)),
  "payment-received": matter("入金の確認", "未確認", "確認済み", pictured("yen", CHECK, 1.5)),
  "advance-payment": matter("仮払い", "精算前", "精算済み", pictured("yen", CLOCK, 1.5)),
  "unbilled-item": matter("請求漏れ", "気づく前", "指摘", pictured("receipt", ALERT)),
  "written-off": matter("帳簿から外す", "残す", "外した", pictured("receipt", MINUS)),
};
