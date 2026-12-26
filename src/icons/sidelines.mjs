// 珈琲、新幹線と消防車、盤上の遊び、水まわりの不具合、農場と衣類のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { about, ALERT, CHECK, CLOCK, CROSS, MINUS, pictured, PLUS, REDO, SWAP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const coffeeWork = {
  "coffee-roasting": matter("コーヒー豆の焙煎", "生豆", "焙煎済み", pair("coffeebean", "flame")),
  "coffee-grinding": matter("コーヒー豆を挽く", "豆のまま", "挽いた", pair("coffeebean", "gear")),
  "coffee-decaf": matter("カフェインなしの豆", "通常の豆", "カフェインなし", pictured("coffeebean", MINUS)),
  "coffee-freshness": matter("コーヒー豆の鮮度", "煎りたて", "飲みごろ", pictured("coffeebean", CLOCK)),
  "coffee-subscription": matter("コーヒー豆の定期便", "一回だけ", "定期便", pictured("coffeebean", REDO)),
  "coffee-origin": matter("コーヒー豆の産地", "指定なし", "産地を指定", pair("coffeebean", "globe")),
  "coffee-drip": matter("コーヒーを淹れる", "淹れる前", "抽出中", pair("coffeebean", "drop")),
};

export const expressRides = {
  "express-reserved": matter("新幹線の予約", "未予約", "予約済み", pictured("bullettrain", CHECK)),
  "express-delayed": matter("新幹線の遅れ", "定刻", "遅延", pictured("bullettrain", CLOCK)),
  "express-cancelled": matter("新幹線の運休", "運転中", "運休", pictured("bullettrain", CROSS)),
  "express-transfer": matter("新幹線の乗り換え", "直通", "乗り換えあり", pictured("bullettrain", SWAP)),
  "express-seat": matter("新幹線の座席", "未指定", "指定済み", pair("bullettrain", "chair")),
  "express-meal": matter("新幹線で食べる弁当", "買う前", "買った", pair("bullettrain", "bento")),
  "express-luggage": matter("新幹線の大きな荷物", "手荷物だけ", "大きな荷物あり", pair("bullettrain", "suitcase")),
  "express-network": matter("新幹線の車内の通信", "未接続", "接続中", pair("bullettrain", "wifi")),
  "fire-dispatch": matter("消防の出動", "待機中", "出動中", pair("firetruck", "siren")),
  "fire-brigade": matter("地域の消防団", "未加入", "加入済み", pair("firetruck", "family")),
  "fire-water-supply": matter("消火用の水", "不足", "十分", pair("firetruck", "drop")),
};

export const boardMatches = {
  "shogi-computer": matter("将棋の機械との対局", "人と対局", "機械と対局", pair("shogi", "robot")),
  "shogi-clock": matter("将棋の持ち時間", "残りあり", "秒読み", pictured("shogi", CLOCK)),
  "shogi-title": matter("将棋のタイトル", "挑戦中", "獲得", pair("shogi", "crown")),
  "shogi-puzzle": matter("詰将棋", "解く前", "解けた", pair("shogi", "question")),
  castling: matter("チェスの入城", "元の位置", "入城した", pictured("rook", SWAP)),
  "chess-attack": matter("チェスの王手", "安全", "王手", pictured("rook", ALERT)),
  "mahjong-online": matter("麻雀の通信対戦", "卓を囲む", "通信対戦", pair("mahjong", "wifi")),
  "mahjong-scoring": matter("麻雀の点数計算", "計算前", "計算済み", pair("mahjong", "calculator")),
  "mahjong-table-full": matter("麻雀の面子", "募集中", "そろった", pair("mahjong", "family")),
  "archery-hit": matter("弓の的中", "はずれ", "的中", pair("bowarrow", "target")),
};

export const pipeTroubles = {
  "pipe-leak": matter("配管の水もれ", "もれなし", "水もれ", pair("pipe", "drop")),
  "pipe-frozen": matter("配管の凍結", "流れている", "凍結", pair("pipe", "snow")),
  "pipe-clogged": matter("配管のつまり", "流れている", "つまった", pictured("pipe", CROSS)),
  "pipe-noise": matter("配管の異音", "静か", "異音あり", pair("pipe", "speaker")),
  "pipe-inspection": matter("配管の中の点検", "点検前", "点検中", pair("pipe", "camera")),
  "pipe-hot-water": matter("給湯の配管", "水", "お湯", pair("pipe", "flame")),
};

export const barnLife = {
  "chick-hatching": matter("ひよこのふ化", "卵のまま", "かえった", pair("chick", "egg")),
  "chick-warming": matter("ひよこの保温", "保温なし", "保温中", pair("chick", "bulb")),
  "chick-feeding": matter("ひよこのえさ", "空", "給餌済み", pair("chick", "wheat")),
  "barn-storage": matter("納屋での穀物の保管", "空", "保管中", pair("barn", "wheat")),
  "wardrobe-insects": matter("衣類の虫よけ", "対策なし", "対策済み", pair("wardrobe", "bug")),
  "wardrobe-humidity": matter("衣類の湿気取り", "湿気あり", "乾燥中", pair("wardrobe", "drop")),
  "wardrobe-new-item": matter("たんすへの服の追加", "追加前", "追加済み", pictured("wardrobe", PLUS)),
  "summer-fan-festival": matter("夏祭りのうちわ", "祭りの前", "祭りの日", pair("uchiwa", "lantern")),
};
