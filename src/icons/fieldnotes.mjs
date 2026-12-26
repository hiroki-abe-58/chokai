// 農漁業、工場、エネルギー、防災、病棟で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, dotted, draw, filled, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";
import { about, CHECK, LOWER, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const farmTerms = {
  "rice-planting": matter("田植え", "苗を持つ", "植える", move({ y: 2 }, placedGlyph("sprout", 5, 9, 0.85), placedGlyph("sprout", 12, 9, 0.85), placedGlyph("sprout", 19, 9, 0.85)) + line("M2 17.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 8 0M2 22c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 8 0")),
  "seed-sowing": matter("種まき", "種を持つ", "まく", placedGlyph("hand", 12, 6, 1.15) + move({ y: 2 }, line("M7 14h.01M12 14h.01M17 14h.01")) + draw("M2 21c3-2 5-2 7 0s4 2 6 0 4-2 7 0")),
  "harvest-basket": matter("収穫かご", "空", "収穫済み", filled("M2 12h20l-2.5 10h-15Z", "12 17") + show(placedGlyph("carrot", 7, 6, 0.95), placedGlyph("apple", 16.5, 6, 0.95))),
  fertilizer: matter("肥料", "開封前", "使用中", engraved("M5 2h14l-1.5 3L20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9l2.5-4Z", "sprout", 12, 14, 1.05)),
  beekeeping: matter("養蜂", "巣箱", "採蜜", filledRect(3, 12, 18, 5, 1) + filledRect(3, 17, 18, 5, 1) + placedGlyph("bee", 7, 5, 0.95) + show(placedGlyph("honey", 18, 6, 0.85))),
  "fish-auction": matter("魚の競り", "開始前", "落札", placedGlyph("fish", 8, 6.5, 1.55) + move({ r: 30, o: "13 21" }, placedGlyph("gavel", 17, 15.5, 1.2)) + line("M11 22h11")),
  aquaculture: matter("魚の養殖", "網を張る", "育成中", dotted("M3 6H21V21H3Z", 20) + line("M1 3h22") + show(placedGlyph("fish", 12, 13.5, 1.3))),
  logging: matter("林業", "立ち木", "伐採", move({ r: -20, o: "7.5 20" }, placedGlyph("pinetree", 7.5, 11, 1.8)) + placedGlyph("saw", 17.5, 17.5, 1) + line("M2 22h20")),};

export const shopFloor = {
  "inspection-box": matter("検品", "検品前", "合格", placedGlyph("box", 8.5, 8.5, 1.55) + CHECK),
  "quality-control": matter("品質管理", "確認中", "基準達成", about("gear", "medal", 1.45, 0.8)),
  workwear: matter("作業服", "私服", "着用", about("jacket", "wrench", 1.5, 0.8)),
  "near-miss": matter("ヒヤリハット", "未報告", "報告済み", placedGlyph("helmet", 12, 6.5, 1.35) + inverted("M12 11l9.5 11h-19Z", "M12 15.5V17.5M12 20H12.01", "12 18")),
  "thermal-power": matter("火力発電", "停止", "発電中", placedGlyph("factory", 8, 8, 1.55) + seal("flame", 0.85)),
  "biomass-power": matter("バイオマス発電", "停止", "発電中", about("leaf", "bolt", 1.45, 0.85)),
  "transmission-tower": matter("送電鉄塔", "停電", "送電中", line("M12 2 6 22M12 2l6 20M5 7h14M3 12h18M8 16l8 6M16 16l-8 6") + draw("M5 7v2") + draw("M19 7v2") + draw("M3 12v3") + draw("M21 12v3")),
  "power-saving": matter("節電", "通常", "節電中", placedGlyph("bulb", 8, 8, 1.55) + LOWER),
  "endangered-species": matter("絶滅のおそれがある動物", "安定", "減少", placedGlyph("paw", 7.5, 8, 1.5) + LOWER),
  "ocean-cleanup": matter("海の清掃", "漂うごみ", "回収", placedGlyph("bottle", 6.5, 6.5, 1.1) + line("M2 14.5c3-2 5-2 7 0s4 2 6 0 4-2 7 0") + move({ y: -2 }, placedGlyph("trash", 17.5, 7.5, 1)) + line("M2 20.5c3-2 5-2 7 0s4 2 6 0 4-2 7 0")),
};

export const reliefWork = {
  "soup-kitchen": matter("炊き出し", "準備中", "配布中", placedGlyph("pot", 12, 15, 1.7) + draw("M8 6c-1.5-2 1.5-2.5 0-4.5") + draw("M12 6c-1.5-2 1.5-2.5 0-4.5") + draw("M16 6c-1.5-2 1.5-2.5 0-4.5")),
  "relief-goods": matter("支援物資", "準備中", "届いた", about("box", "heart", 1.5, 0.85)),
  "safety-confirmation": matter("安否確認", "未確認", "無事", placedGlyph("family", 9, 8, 1.6) + CHECK),
  "message-board": matter("伝言板", "空き", "書き込みあり", rect(2, 3, 20, 14, 1) + line("M7 17l-2 5M17 17l2 5M6 7.5h5") + show(block(14, 6, 5, 4, 0), line("M6 11.5h4"))),
  "temporary-housing": matter("仮設住宅", "建設中", "入居中", line("M1 9 7.5 4 12 7.5 16.5 4 23 9M2 21h20M3 10v11M12 10v11M21 10v11") + show(block(5.5, 13, 4, 8, 0), block(14.5, 13, 4, 8, 0))),  "disaster-radio": matter("防災無線", "待機", "放送中", line("M7 10v12M3 22h8") + placedGlyph("megaphone", 8, 7, 1.35) + draw("M17 4c2 2 2 5 0 7") + draw("M20.5 1.5c3.5 4 3.5 8 0 12")),
};

export const wardTerms = {
  "referral-letter": matter("紹介状", "未開封", "提出済み", about("mail", "medical", 1.5, 0.7)),
  "hospital-discharge": matter("退院", "入院中", "退院", placedGlyph("office", 6.5, 8, 1.3) + move({ x: 4 }, placedGlyph("runner", 14.5, 16, 1.1)) + line("M2 22.5h20")),
  anesthesia: matter("麻酔", "覚醒", "麻酔中", about("syringe", "moon", 1.4, 0.85)),
  "drug-interaction": matter("薬の飲み合わせ", "確認前", "注意あり", placedGlyph("pill", 6, 6.5, 1.15) + placedGlyph("orange", 18, 6.5, 1.1) + inverted("M12 11l9 11H3Z", "M12 15V17.5M12 20H12.01", "12 18")),
  "low-salt": matter("塩分控えめ", "通常", "減塩", placedGlyph("salt", 7.5, 8, 1.5) + LOWER),
  "low-sugar": matter("糖質控えめ", "通常", "控えめ", placedGlyph("cupcake", 7.5, 8, 1.5) + LOWER),
  "night-emergency": matter("夜間の救急", "閉まる", "受付中", placedGlyph("ambulance", 9, 15.5, 1.6) + placedGlyph("moon", 18.5, 5, 0.95) + draw("M19 14.5l3-1") + draw("M19 18h3")),
  "house-call": matter("往診", "予約前", "訪問中", about("house", "stethoscope", 1.45, 0.85)),
  "night-duty": matter("当直", "日勤", "当直中", hide(placedGlyph("sun", 18.5, 5, 0.95)) + show(placedGlyph("moon", 18.5, 5, 0.95)) + placedGlyph("stethoscope", 9, 13, 1.6)),
  "full-checkup": matter("人間ドック", "未受診", "受診済み", line("M16 4h2a2 2 0 0 1 2 2v3M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3") + block(8, 2, 8, 4, 1) + placedGlyph("user", 10, 11.5, 0.8) + CHECK),
};
