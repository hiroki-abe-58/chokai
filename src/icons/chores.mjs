// 家事、庭仕事、食卓の飲み物と料理で抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { draw, line, move } from "../parts.mjs";
import { about, CHECK, pictured, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const houseChores = {
  "take-out-trash": matter("ごみ出し", "これから", "出した", about("trash", "runner", 1.4, 0.8)),
  "grocery-run": matter("食料の買い出し", "これから", "買った", about("basket", "carrot", 1.4, 0.85)),
  "window-cleaning": matter("窓拭き", "汚れ", "きれい", about("window", "spray", 1.4, 0.8)),
  "floor-mopping": matter("床の水拭き", "これから", "拭いた", about("bucket", "broom", 1.4, 0.85)),
  "bath-cleaning": matter("風呂掃除", "これから", "洗った", about("bath", "spray", 1.4, 0.8)),
  "toilet-cleaning": matter("トイレ掃除", "これから", "洗った", about("toilet", "spray", 1.4, 0.8)),
  "dish-washing": matter("皿洗い", "これから", "洗った", about("bowl", "drop", 1.45, 0.85)),
  "bed-making": matter("ベッドを整える", "起きたまま", "整えた", pictured("bed", CHECK)),
  "weekend-diy": matter("日曜大工", "計画中", "制作中", about("saw", "hammer", 1.45, 0.8)),
  "lock-up-house": matter("戸締まり", "未確認", "確認済み", about("door", "key", 1.4, 0.8)),
  "meal-duty": matter("炊事の当番", "当番の前", "担当中", about("apron", "pot", 1.45, 0.8)),
  "laundry-duty": matter("洗濯の当番", "当番の前", "担当中", about("washer", "user", 1.4, 0.75)),
};

export const gardenChores = {
  "kitchen-garden": matter("家庭菜園", "植える前", "育てている", about("house", "carrot", 1.4, 0.85)),
  pruning: matter("剪定", "伸び放題", "整えた", about("tree", "scissors", 1.45, 0.8)),
  weeding: matter("草むしり", "生えている", "抜いた", line("M1 21h22") + move({ y: -7 }, placedGlyph("sprout", 7, 15.5, 1.1)) + placedGlyph("mitten", 17.5, 9, 1.2)),
  repotting: matter("植え替え", "元の鉢", "新しい鉢", placedGlyph("potted", 6, 16, 1.2) + placedGlyph("potted", 18, 8, 1.2) + line("M6 7V4h4") + draw("M18 17v3h-5")),
  "pressed-flower": matter("押し花", "挟む前", "できあがり", about("book", "flower", 1.4, 0.9)),};

// 湯飲みや器の右下に、その中身の絵
const poured = (label, vessel, inside, k = 0.85) => matter(label, "頼む前", "いただく", placedGlyph(vessel, 7.5, 7.5, 1.45) + seal(inside, k));
export const refreshments = {
  "plum-wine": poured("梅酒", "winebottle", "flower", 0.9),
  "wheat-tea": poured("麦茶", "teapot", "wheat"),
  "lemon-tea": poured("レモンティー", "cup", "lemon"),
  "milk-tea": poured("ミルクティー", "cup", "milk", 0.8),  "honey-tea": poured("はちみつ入りの紅茶", "cup", "honey", 0.8),
  "seafood-bowl": poured("海鮮丼", "bowl", "fish"),
  "steak-bowl": poured("ステーキ丼", "bowl", "steak"),
  "shrimp-bowl": poured("天丼", "bowl", "shrimp"),
  "chicken-bowl": poured("唐揚げ丼", "bowl", "chicken"),
  "egg-bowl": poured("卵かけご飯", "bowl", "egg"),
  "chili-ramen": poured("辛いラーメン", "ramen", "chili"),
  "seafood-ramen": poured("海鮮ラーメン", "ramen", "shrimp"),
  "corn-soup": poured("コーンスープ", "pot", "corn"),
  "mushroom-soup": poured("きのこのスープ", "pot", "mushroom"),
  "fish-soup": poured("魚のスープ", "pot", "fish"),
  "tomato-soup": poured("トマトスープ", "pot", "tomato"),
  "pumpkin-soup": poured("かぼちゃのスープ", "pot", "pumpkin"),
  "crab-hotpot": poured("かに鍋", "pot", "crab"),
};
