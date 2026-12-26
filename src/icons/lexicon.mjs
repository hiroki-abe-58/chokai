// 英語の基本名詞と照らして抜けていた題材(学び、しごとと暮らし、場所、人の役)。書式は controls.mjs と同じ
import { about } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const studyNouns = {
  atlas: matter("世界の地図帳", "閉じている", "調べている", pair("book", "globe")),
  cookbook: matter("料理の本", "未読", "作っている", pair("book", "pot")),
  "mystery-novel": matter("推理小説", "未読", "読んでいる", pair("book", "question")),
  literature: matter("文学", "未読", "読んでいる", pair("book", "feather")),
  philosophy: matter("哲学", "問う前", "考え中", pair("brain", "question")),
  physics: matter("物理学", "学ぶ前", "学んでいる", pair("magnet", "bolt")),
  invention: matter("発明", "思いつき", "形になった", pair("bulb", "gear")),
  discovery: matter("発見", "探している", "見つけた", pair("search", "bulb")),
  laboratory: matter("研究所", "閉所", "実験中", pair("flask", "house")),
  clue: matter("手がかり", "探している", "見つけた", pair("search", "foot")),
};

export const lifeNouns = {
  antique: matter("骨董品", "見つけた", "買い取った", pair("teapot", "hourglass")),
  banquet: matter("宴会", "準備中", "開宴", pair("cloche", "wineglass")),
  betting: matter("賭け", "賭ける前", "賭けた", pair("dice", "yen")),
  dream: matter("夢", "眠る前", "夢の中", pair("pillow", "rainbow")),
  nightmare: matter("悪い夢", "静かな眠り", "うなされている", pair("bed", "ghost")),
  gossip: matter("うわさ話", "ここだけ", "広まった", pair("lips", "chat")),
  hunger: matter("空腹", "満腹", "空腹", pair("stomach", "fork")),
  "tree-decoration": matter("聖夜の飾りつけ", "飾る前", "飾った", pair("pinetree", "ribbon")),
  parade: matter("行進", "整列", "行進中", pair("drum", "flag")),
  luxury: matter("高級品", "普段づかい", "高級品", pair("gem", "crown")),
  lounge: matter("くつろぎの部屋", "空き", "利用中", pair("sofa", "cup")),
  "world-economy": matter("世界の経済", "横ばい", "成長中", pair("globe", "trend")),
  "air-pollution": matter("大気汚染", "きれいな空気", "汚れた空気", pair("factory", "cloud")),
  voyage: matter("船での世界旅行", "出航前", "航海中", pair("ship", "globe")),
  safari: matter("野生動物の見学", "出発前", "見学中", pair("lion", "camera")),
  "craft-workshop": matter("手づくりの体験教室", "申込前", "体験中", pair("palette", "family")),
};

export const siteNouns = {
  hangar: matter("飛行機の格納庫", "空", "格納中", pair("plane", "house")),
  quarry: matter("採石場", "休止", "採掘中", pair("mountain", "pickaxe")),
  reservoir: matter("山の貯水池", "渇水", "満水", pair("mountain", "drop")),
  ranch: matter("馬の牧場", "放牧前", "放牧中", pair("horse", "fence")),
  "livestock-pen": matter("家畜の囲い", "空", "飼育中", pair("cow", "fence")),
  vineyard: matter("ぶどう園", "実る前", "収穫期", pair("grape", "fence")),
  "crime-scene": matter("現場の保存", "立ち入れる", "封鎖中", pair("barrier", "foot")),
};

export const roleNouns = {
  celebrity: matter("有名人", "一般の人", "有名人", pair("user", "star")),
  champion: matter("優勝者", "挑戦者", "優勝者", pair("user", "trophy")),
  millionaire: matter("富豪", "普通の暮らし", "大金持ち", pair("user", "moneybag")),
  spy: matter("密偵", "素顔", "変装中", pair("user", "sunglasses")),
  bride: matter("新婦", "式の前", "式の最中", pair("dress", "ring")),
  groom: matter("新郎", "式の前", "式の最中", pair("bowtie", "ring")),
  jury: matter("陪審", "審理中", "評決", pair("gavel", "family")),
  lifeguard: matter("水辺の監視員", "待機中", "救助中", pair("swimmer", "lifebuoy")),
  shepherd: matter("羊飼い", "放牧中", "集めた", pair("sheep", "dog")),
  lawsuit: matter("訴訟", "提訴前", "係争中", pair("gavel", "page")),
};
