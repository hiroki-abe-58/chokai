// お金の手続き、物流、工場、防災、衣類、ペット、式と催しの用語のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { about, CHECK, CLOCK, CROSS, LOWER, pictured, PLUS, REDO, SWAP, UP, YEN_SEAL } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const moneyErrands = {
  "account-opening": matter("口座の開設", "申込前", "開設済み", pictured("bank", PLUS)),
  "balance-inquiry": matter("残高の照会", "照会前", "表示中", pair("bank", "eye")),
  "shareholder-perk": matter("株主優待", "対象外", "受け取り", pair("trend", "gift")),
  "foreign-deposit": matter("外貨預金", "円", "外貨", pair("piggy", "dollar")),
  "insurance-claim": matter("保険金の請求", "請求前", "請求済み", pair("umbrella", "yen")),
  "budget-request": matter("予算の申請", "申請前", "承認済み", pair("calculator", "pen")),
  "quote-compare": matter("見積もりの比較", "一社", "相見積もり", pair("calculator", "scales")),
  "electronic-ledger": matter("帳簿の電子保存", "紙", "電子", pair("notebook", "cloud")),
  "stop-loss-order": matter("損切り", "保有", "売却", pair("trend", "scissors")),
  "currency-swap": matter("通貨の交換", "手持ち", "交換済み", pictured("dollar", SWAP)),
};

export const cargoTerms = {
  "cargo-pickup": matter("集荷", "依頼前", "集荷済み", pair("truck", "hand")),
  "parcel-sorting": matter("荷物の仕分け", "混在", "仕分け済み", pair("box", "funnel")),
  "cargo-loading": matter("積み込み", "積む前", "積載済み", pictured("truck", UP)),
  "cargo-unloading": matter("荷下ろし", "積載中", "下ろした", pictured("truck", LOWER)),
  "tracking-number": matter("荷物の追跡番号", "未発行", "発行済み", pair("box", "hash")),
  "order-picking": matter("倉庫での品集め", "集める前", "集めた", pair("box", "checklist")),
  "stock-transfer": matter("在庫の移動", "元の場所", "移動済み", pictured("forklift", SWAP)),
  "customs-duty": matter("関税", "未払い", "支払い済み", pair("box", "globe")),
  "driving-log": matter("運転日報", "未記入", "記入済み", pair("steering", "notebook")),
  "payload-limit": matter("積載量", "余裕あり", "上限", pair("truck", "gauge")),
  "misdelivered-parcel": matter("誤配送", "正しい届け先", "届け先違い", pair("box", "question")),
  "drone-delivery": matter("ドローン配送", "地上", "空輸中", pair("drone", "box")),
  "last-mile": matter("届け先までの最後の区間", "輸送中", "配達中", pair("bicycle", "box")),
};

export const plantTerms = {
  "startup-check": matter("始業前の点検", "点検前", "点検済み", pair("clipboard", "sunrise")),
  "safety-first": matter("安全第一", "確認前", "よし", pictured("helmet", CHECK)),
  "metal-grinding": matter("研磨", "粗い", "なめらか", pair("anvil", "tire")),
  "product-assembly": matter("製品の組み付け", "部品", "完成", pair("puzzle", "wrench")),
  "line-stopped": matter("製造ラインの停止", "稼働中", "停止中", pictured("factory", CROSS)),
  "lot-traceability": matter("製造履歴の追跡", "不明", "追跡できる", pair("barcode", "search")),
  "work-manual": matter("作業の手順書", "未確認", "確認済み", pair("book", "wrench")),
  "dust-hazard": matter("粉じんの多い場所", "清浄", "要マスク", pair("mask", "cloud")),
  "factory-output": matter("工場の生産量", "通常", "増産", pictured("factory", UP)),
  "machine-schedule": matter("機械の稼働予定", "空き", "予定あり", pair("gear", "calendar")),
};

export const reliefTerms = {
  "water-truck": matter("給水車", "到着前", "給水中", pair("truck", "drop")),
  "relief-donation": matter("義援金", "募集中", "寄付済み", pair("moneybag", "heart")),
  "fire-drill": matter("消火の訓練", "訓練前", "訓練中", pair("extinguisher", "flame")),
  "evacuation-drill": matter("避難の訓練", "訓練前", "訓練中", pair("runner", "siren")),
  "seismic-retrofit": matter("耐震の補強", "補強前", "補強済み", pair("house", "wrench")),
  "furniture-anchor": matter("家具の固定", "未固定", "固定済み", pair("bookshelf", "lock")),
  "disaster-message": matter("災害時の伝言", "録音前", "録音済み", pair("handset", "chat")),
};

export const garmentTerms = {
  "hem-alteration": matter("裾上げ", "長いまま", "直した", pair("pants", "scissors")),
  "stain-removal": matter("染み抜き", "染みあり", "落ちた", pair("shirt", "drop")),
  "uv-protection": matter("紫外線よけの服", "対策なし", "対策あり", pair("shirt", "sun")),
  "breathable-fabric": matter("通気性のよい生地", "通さない", "風を通す", pair("shirt", "wind")),
  "antibacterial-fabric": matter("抗菌の生地", "未加工", "加工済み", pair("shirt", "virus")),
  "matching-outfits": matter("おそろいの服", "別々", "おそろい", pair("shirt", "couple")),
  "costume-rental": matter("貸し衣装", "返却済み", "貸出中", pair("dress", "calendar")),
  "shoe-polish": matter("靴磨き", "磨く前", "磨いた", pair("shoe", "brush")),
  "parasol-shade": matter("日傘", "閉じた", "差している", pair("umbrella", "sun")),
};

export const petErrands = {
  "pet-water-bowl": matter("ペットの水飲み", "空", "補充済み", pair("paw", "drop")),
  "pet-brushing": matter("ペットの毛づくろい", "手入れ前", "手入れ済み", pair("paw", "comb")),
  "pet-microchip": matter("ペットの識別チップ", "未装着", "装着済み", pair("paw", "chip")),
  "rescued-cat": matter("保護猫", "保護中", "譲渡済み", pair("cat", "house")),
  "dog-run-area": matter("犬の運動場", "閉場", "開放中", pair("dog", "fence")),
  "do-not-feed": matter("餌やり禁止", "えさあり", "禁止中", pictured("wheat", CROSS)),
  "pet-hair-cleanup": matter("抜け毛の掃除", "抜け毛あり", "掃除済み", pair("paw", "broom")),
  "dog-walk-time": matter("犬の散歩の時間", "まだ", "時間になった", pictured("dog", CLOCK)),
};

export const ceremonyTerms = {
  "celebration-speech": matter("祝辞", "準備中", "登壇中", pair("mic", "flower")),
  "party-performance": matter("余興", "出番前", "上演中", pair("mic", "hat")),
  "after-party": matter("二次会", "一次会", "二次会へ", pair("cocktail", "music")),
  "birthday-party": matter("誕生日会", "準備中", "開催中", pair("cake", "balloon")),
  "prize-draw": matter("抽選会", "抽選前", "当選", pair("coupon", "gift")),
  "merch-booth": matter("会場の物販", "販売前", "販売中", pair("shirt", "yen")),
  "same-day-ticket": matter("当日券", "売り切れ", "販売中", pair("coupon", "sun")),
  "advance-ticket": matter("前売り券", "発売前", "発売中", pair("coupon", "calendar")),
  "doors-open": matter("開場", "準備中", "入場できる", pair("door", "coupon")),
  "show-start": matter("開演", "開演前", "上演中", pair("theatermask", "clock")),
  "show-encore": matter("アンコール", "終演", "再登場", pictured("theatermask", REDO)),
  "event-teardown": matter("催しの撤収", "開催中", "撤収済み", pair("tent", "broom")),
  "event-budget": matter("催しの予算", "未定", "決定", pictured("tent", YEN_SEAL)),
  "speaker-lecture": matter("講演会", "開演前", "講演中", pair("mic", "chair")),
};
