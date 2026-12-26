// 抜けていた表情、環境と災害の用語、競技の種目。書式は controls.mjs と同じ
import { disc } from "../parts.mjs";
import { about, ALERT, CROSS, pictured } from "../seals.mjs";
import { EYES, face } from "../shapes.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const feeling = (label, lines, mark) => matter(label, "未選択", "選択中", face(lines, mark));

const HALF_LID = "M7.3 9.5h3.2M13.5 9.5h3.2";
const BROWS = "M7 7.8l3.2 1.6M17 7.8l-3.2 1.6";
const SQUEEZED = "M7.5 8.5 10 10l-2.5 1.5M16.5 8.5 14 10l2.5 1.5";
const LAUGHING = "M7.5 10a1.6 1.6 0 0 1 3 0M13.5 10a1.6 1.6 0 0 1 3 0";
const CLOSED = "M7.3 9.8a1.8 1.8 0 0 0 3.2 0M13.5 9.8a1.8 1.8 0 0 0 3.2 0";
export const subtleFaces = {
  bored: feeling("退屈", `${HALF_LID}M10.5 15.5h5`),
  tired: feeling("疲れた", `${SQUEEZED}M9 16.5a3.6 3.6 0 0 1 6 0`),
  disappointed: feeling("がっかり", `${CLOSED}M9 16.5a3.6 3.6 0 0 1 6 0`),
  confident: feeling("自信がある", `${BROWS}M8 14a4.6 4.6 0 0 0 8 0`),
  motivated: feeling("やる気がある", BROWS, "M7.8 13h8.4a4.2 4.2 0 0 1-8.4 0Z"),
  nervous: feeling("緊張している", `${EYES}M8 14H16V17H8ZM12 14V17`),
  enduring: feeling("我慢している", `${SQUEEZED}M7.7 15.8l2.1-1.5 2.2 1.5 2.2-1.5 2.1 1.5`),
  "at-a-loss": feeling("言葉が出ない", `${EYES}M8.2 15h.01M12 15h.01M15.8 15h.01`),
  "no-mouth": feeling("何も言えない", "M9 11.5v1M15 11.5v1"),
  "upside-down-face": feeling("さかさまの笑顔", "M9 14v.9M15 14v.9M8 10.5a4.6 4.6 0 0 1 8 0"),
  "money-eyes": feeling("お金に目がくらむ", "M7 7.5 8.6 9.6 10.2 7.5M8.6 9.6V12M13.8 7.5 15.4 9.6 17 7.5M15.4 9.6V12M9 15.5a3.6 3.6 0 0 0 6 0"),
  hopeful: feeling("期待している", "M9 15a3.6 3.6 0 0 0 6 0", disc(8.5, 10, 2.4) + disc(9.2, 9.3, 0.9) + disc(15.5, 10, 2.4) + disc(16.2, 9.3, 0.9)),
  "side-eye": feeling("疑いの目", "M9.5 16h5", disc(8.6, 9.8, 2.7) + disc(9.9, 9.8, 1.1) + disc(15.4, 9.8, 2.7) + disc(16.7, 9.8, 1.1)),
  "wry-smile": feeling("苦笑い", `${LAUGHING}M8.5 15.5l2 .8 5-2.3`),
};

export const earthMatters = {
  "carbon-emissions": matter("排出量", "削減前", "計測済み", about("factory", "cloud", 1.4, 0.85)),
  biodiversity: matter("生物多様性", "調査前", "保全中", about("tree", "butterfly", 1.45, 0.85)),
  "invasive-species": matter("外来種", "監視中", "発見", pictured("frog", ALERT)),
  "fair-trade": matter("公平な貿易", "通常品", "認証品", about("globe", "scales", 1.4, 0.8)),
  "local-produce": matter("地元の農産物", "産地未確認", "地元産", about("map", "carrot", 1.4, 0.85)),
  sustainable: matter("持続可能", "取り組み前", "取り組み中", about("leaf", "infinity", 1.45, 0.9)),
  "mining-ore": matter("鉱石の採掘", "採掘前", "採掘中", about("pickaxe", "gem", 1.45, 0.85)),
  "ground-liquefaction": matter("地面の液状化", "安定", "液状化", about("house", "wave", 1.4, 0.85)),
  "snow-slide": matter("雪崩", "安定", "発生", about("mountain", "snow", 1.45, 0.85)),
  "crop-frost": matter("霜の被害", "無事", "被害あり", about("sprout", "snow", 1.45, 0.85)),
  "forest-fire-risk": matter("山火事の危険", "低い", "高い", about("pinetree", "flame", 1.45, 0.9)),
  "water-shortage": matter("水不足", "足りている", "不足", pictured("faucet", ALERT)),
  "plastic-ban": matter("使い捨て容器の廃止", "使用中", "廃止", pictured("juice", CROSS, 1.45)),
};

export const sportEvents = {
  "water-polo": matter("水球", "試合前", "試合中", about("swimmer", "soccer", 1.45, 0.85)),
  equestrian: matter("馬術", "出番前", "演技中", about("horse", "medal", 1.4, 0.85)),
  "beach-volley": matter("砂浜の球技", "試合前", "試合中", about("palmtree", "basketball", 1.45, 0.85)),
  "relay-marathon": matter("駅伝", "出走前", "走行中", about("runner", "ribbon", 1.45, 0.85)),
  "bike-race": matter("自転車競技", "出走前", "走行中", about("bicycle", "racingflag", 1.4, 0.85)),
  "boat-race": matter("船の競走", "出走前", "競走中", about("sailboat", "racingflag", 1.45, 0.85)),
  "ball-toss-basket": matter("玉入れ", "開始前", "競技中", about("basket", "baseball", 1.4, 0.85)),
  "sent-off": matter("退場", "続行", "退場処分", about("runner", "card", 1.45, 0.8)),
  "pitching-form": matter("野球の投手", "投げる前", "投球", about("runner", "baseball", 1.45, 0.85)),
  "snow-race": matter("雪上の競走", "出走前", "滑走中", about("mountain", "racingflag", 1.45, 0.85)),
  "team-uniform": matter("競技のユニフォーム", "未配布", "着用中", about("shirt", "soccer", 1.4, 0.85)),
};
