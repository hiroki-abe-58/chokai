// 旅先の用語、趣味、建築の図面と現場で、まだ無かったもの。書式は controls.mjs と同じ
import { draw, filled, filledRect, line, rect, show, solid } from "../parts.mjs";
import { about, FIRST, MINUS, pictured, seal, SHEET, YEN_SEAL } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const enjoying = (label, name, inside, k = 0.95) => matter(label, "今日はしない", "楽しむ", about(name, inside, 1.4, k));

export const tripTerms = {
  "direct-flight": matter("直行便", "経由あり", "直行", pictured("plane", FIRST, 1.45)),
  "excess-baggage": matter("荷物の超過料金", "範囲内", "超過", pictured("suitcase", YEN_SEAL)),
  "travel-insurance": matter("海外旅行保険", "未加入", "加入済み", about("plane", "shield", 1.45, 0.95)),
  "local-currency": matter("現地の通貨", "両替前", "両替済み", about("globe", "banknote", 1.4, 0.9)),
  "breakfast-included": matter("朝食付き", "食事なし", "朝食あり", about("bed", "egg", 1.4, 0.95)),
  "room-only-stay": matter("素泊まり", "食事あり", "食事なし", pictured("bed", MINUS)),
  "open-air-bath": matter("露天風呂", "なし", "あり", about("onsen", "tree", 1.4, 0.95)),
  "private-bath": matter("貸切風呂", "空き", "貸切中", about("onsen", "key", 1.4, 0.95)),
  "scenic-view": matter("絶景", "これから", "見た", about("mountain", "camera", 1.45, 0.95)),
  "hidden-gem-spot": matter("穴場", "知らない", "見つけた", about("map", "gem", 1.4, 0.95)),
  "highway-bus": matter("高速バス", "予約前", "予約済み", about("bus", "signpost", 1.4, 0.9)),
  "night-bus": matter("夜行バス", "予約前", "予約済み", about("bus", "moon", 1.4, 0.95)),
  "day-pass": matter("一日乗車券", "未購入", "購入済み", about("train", "coupon", 1.4, 0.9)),};

export const hobbies = {
  "movie-watching": enjoying("映画鑑賞", "clapper", "popcorn", 0.9),
  "music-listening": enjoying("音楽鑑賞", "headphones", "music"),
  "model-railway": enjoying("鉄道模型", "train", "wrench"),
  birdwatching: enjoying("野鳥の観察", "binoculars", "bird"),
  "insect-collecting": enjoying("昆虫採集", "butterfly", "search"),
  "hot-spring-tour": enjoying("温泉めぐり", "onsen", "car"),
  "food-walking": enjoying("食べ歩き", "dango", "foot"),
  "home-smoking": enjoying("燻製づくり", "fish", "cloud"),
  "sweets-making": enjoying("菓子づくり", "blender", "cupcake", 0.9),
  "video-hobby": enjoying("動画づくり", "videocam", "scissors"),
  cosplay: enjoying("衣装での仮装", "crown", "dress"),
  "fan-activity": enjoying("推し活", "megaphone", "heart"),
  "music-festival": enjoying("野外の音楽祭", "tent", "music"),
  "stamp-collecting": enjoying("切手収集", "mail", "book"),
  "cafe-hopping": enjoying("喫茶店めぐり", "cup", "bicycle", 0.9),
  "night-photography": enjoying("夜景の撮影", "camera", "moon"),
  "puzzle-time": enjoying("パズル遊び", "puzzle", "clock"),
  "fishing-trip": enjoying("釣り旅行", "fish", "suitcase", 0.9),
  "beach-combing": enjoying("貝拾い", "shell", "bucket"),
};

const PLAN = line("M3 2h18v20H3Z");
export const drawingSheets = {
  "floor-plan-sheet": matter("平面図", "作図中", "確定", PLAN + line("M3 11h7M14 11h7M12 2v9") + filled("M6 14h12v5H6Z", "12 16.5")),
  "elevation-drawing": matter("立面図", "作図中", "確定", line("M1 21h22M4 21V11h16v10") + filled("M2 11 12 3l10 8Z", "12 8") + line("M8 15v2M16 15v2")),
  "site-plan": matter("配置図", "作図中", "確定", rect(2, 2, 20, 20, 1) + filledRect(6, 6, 8, 8, 1) + line("M18 6v12M6 18h8")),
  "structural-drawing": matter("構造図", "作図中", "確定", line("M4 22V3h16v19M4 12h16M1 22h22") + draw("M4 12l8-9 8 9") + draw("M4 22l8-10 8 10")),
  "services-drawing": matter("設備図", "作図中", "確定", SHEET + line("M8 8h4M8 12h3") + seal("faucet", 0.95)),
  "wooden-frame": matter("木造の骨組み", "建てる前", "建て方完了", line("M3 22V10L12 3l9 7v12M3 13h18M9 13v9M15 13v9M1 22h22") + show(solid("M9 13h6v9H9Z"))),
  "lighting-plan": matter("照明計画", "検討中", "決定", SHEET + line("M8 8h4M8 12h3") + seal("bulb", 0.95)),
  "building-completion": matter("竣工", "工事中", "完成", about("office", "scissors", 1.4, 0.95)),
  "inspection-certificate": matter("検査済証", "検査前", "交付済み", SHEET + line("M8 8h4M8 12h3") + seal("house", 0.95)),
  "safety-harness": matter("墜落制止用器具", "未装着", "装着", about("helmet", "belt", 1.45, 0.9)),};
