// 「物+状態」の組。名前は「物-印」でそろえ、言葉と印の形はここで一度だけ決める
import { box, circle, disc, dot, draw, filled, filledCircle, fiveStar, heart, inverted, knockout, line, solid, star } from "../parts.mjs";
import { badge, BOOK_SHAPE, CLOUD, CORNER_BELL, CORNER_LENS, CORNER_LOCK, CORNER_PEN, CORNER_SYNC, HEART, HOUSE_SHAPE, PIN, SHIELD_SHAPE } from "../shapes.mjs";

const WORDS = {
  plus: [(noun) => `${noun}を追加`, "追加前", "追加済み"],
  minus: [(noun) => `${noun}を減らす`, "元のまま", "減らした"],
  check: [(noun) => `${noun}の確認`, "未確認", "確認済み"],
  x: [(noun) => `${noun}を取り消す`, "残す", "取り消し済み"],
  alert: [(noun) => `${noun}の異常`, "正常", "要対応"],
  heart: [(noun) => `お気に入りの${noun}`, "未登録", "登録済み"],
  search: [(noun) => `${noun}を探す`, "検索前", "検索中"],
  lock: [(noun) => `${noun}を保護`, "誰でも", "保護中"],
  edit: [(noun) => `${noun}を書き換える`, "表示のみ", "編集中"],
  clock: [(noun) => `${noun}の時間指定`, "指定なし", "指定済み"],
  star: [(noun) => `注目の${noun}`, "ふつう", "注目"],
  down: [(noun) => `${noun}を取り込む`, "取り込み前", "取り込み済み"],
  up: [(noun) => `${noun}を送り出す`, "送る前", "送信済み"],
  user: [(noun) => `${noun}の担当者`, "未定", "決定"],
  cog: [(noun) => `${noun}の設定`, "初期値", "変更済み"],
  sync: [(noun) => `${noun}を同期`, "同期前", "同期済み"],
  question: [(noun) => `${noun}の質問`, "未回答", "回答済み"],
  bell: [(noun) => `${noun}の通知`, "オフ", "オン"],
  key: [(noun) => `${noun}の利用権限`, "なし", "あり"],
  ai: [(noun) => `${noun}を AI に任せる`, "自分で", "AI に任せる"],
  yen: [(noun) => `${noun}の料金`, "未払い", "支払い済み"],
  view: [(noun) => `${noun}を見る`, "未読", "閲覧中"],
  forward: [(noun) => `${noun}を引き渡す`, "手元", "引き渡し済み"],
  return: [(noun) => `${noun}を戻す`, "手元", "戻した"],
  linked: [(noun) => `${noun}をつなぐ`, "未接続", "接続済み"],
  play: [(noun) => `${noun}を再生`, "停止中", "再生中"],
  pause: [(noun) => `${noun}を一時停止`, "進行中", "停止中"],
};

// 絵の中央に置く印。中心は整数で渡す
const INNER = {
  plus: (x, y) => `M${x} ${y - 3}v6M${x - 3} ${y}h6`,
  minus: (x, y) => `M${x - 3} ${y}h6`,
  check: (x, y) => `M${x - 3} ${y}l2 2 4-4`,
  x: (x, y) => `M${x - 2} ${y - 2}l4 4M${x + 2} ${y - 2}l-4 4`,
  alert: (x, y) => `M${x} ${y - 3}v3M${x} ${y + 3}h.01`,
};

// 絵の右下に重ねる印
const CORNER = {
  plus: badge("M16.8 14.4v4.4M14.6 16.6H19"),
  minus: badge("M14.6 16.6H19"),
  check: badge("M14.7 16.7l1.5 1.5 2.7-2.9"),
  x: badge("M15.2 15l3.2 3.2M18.4 15l-3.2 3.2"),
  alert: badge("M16.8 14.2v2.3M16.8 19h.01"),
  heart: knockout(disc(16.8, 16.6, 4.7), heart(16.8, 16.7, 2.6), "16.8 16.6"),
  search: CORNER_LENS,
  lock: CORNER_LOCK,
  edit: CORNER_PEN,
  clock: badge("M16.8 14.2v2.6l1.7 1"),
  star: knockout(disc(16.8, 16.6, 4.7), fiveStar(16.8, 16.8, 3), "16.8 16.6"),
  down: knockout(disc(16.8, 16.6, 4.7), "M15.8 13.8h2v2.7h2l-3 3.2-3-3.2h2Z", "16.8 16.6"),
  up: knockout(disc(16.8, 16.6, 4.7), "M15.8 19.4h2v-2.7h2l-3-3.2-3 3.2h2Z", "16.8 16.6"),
  user: knockout(disc(16.8, 16.6, 4.7), `${disc(16.8, 15, 1.4)}M14 19.2a2.8 2.2 0 0 1 5.6 0Z`, "16.8 16.6"),
  cog: filledCircle(17, 17, 3.7) + line("M17 11.8v.5M17 21.7v.5M11.8 17h.5M21.7 17h.5M13.3 13.3l.4.4M20.3 20.3l.4.4M20.7 13.3l-.4.4M13.7 20.3l-.4.4"),
  sync: CORNER_SYNC,
  question: badge("M15.3 15A1.5 1.5 0 1 1 16.8 16.6V17M16.8 19.4h.01"),
  bell: CORNER_BELL,
  key: filledCircle(14.8, 18.2, 3.4) + line("M17.3 15.7l4-4M20 13l2 2"),
  ai: filled(star(17, 17, 5.5), "17 17"),
  yen: badge("M14.8 14l2 2.6 2-2.6M16.8 16.6V19.5M15.2 17.5h3.2"),
  view: knockout("M11 17A6.6 6.6 0 0 1 23 17A6.6 6.6 0 0 1 11 17Z", disc(17, 17, 1.7), "17 17"),
  forward: knockout(disc(16.8, 16.6, 4.7), "M13.8 15.6h2.8v-2l3.2 3-3.2 3v-2h-2.8Z", "16.8 16.6"),
  return: knockout(disc(16.8, 16.6, 4.7), "M19.8 15.6H17v-2l-3.2 3 3.2 3v-2h2.8Z", "16.8 16.6"),
  linked: line("M14.5 14H14a3 3 0 0 0 0 6h.5M19.5 14h.5a3 3 0 0 1 0 6h-.5") + draw("M14 17h6"),
  play: knockout(disc(16.8, 16.6, 4.7), "M15.2 13.9l4.2 2.7-4.2 2.7Z", "16.8 16.6"),
  pause: knockout(disc(16.8, 16.6, 4.7), "M14.5 14.4h1.6v4.4h-1.6ZM17.5 14.4h1.6v4.4h-1.6Z", "16.8 16.6"),
};

const inner = (shape, x, y, rest = "") => (kind) =>
  (kind === "heart" ? knockout(shape, heart(x, y, 3.5), `${x} ${y}`) : inverted(shape, INNER[kind](x, y), `${x} ${y}`)) + rest;
const corner = (base) => (kind) => base + CORNER[kind];

export const cornered = (name, noun, base, kinds) => combos(name, noun, corner(base), kinds);
const combos = (name, noun, art, kinds) =>
  Object.fromEntries(kinds.map((kind) => {
    const [label, off, on] = WORDS[kind];
    return [`${name}-${kind}`, [label(noun), off, on, art(kind)]];
  }));

// 右下を欠いた枠。上端 top と下端 bottom を渡す
const cutFrame = (top, bottom) =>
  `M9.5 ${bottom}H5a2 2 0 0 1-2-2V${top + 2}a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3`;

const IMAGE = line(`${cutFrame(3, 20)}M3 16l5-5 2 2`) + dot(15, 7.5, 1.5);
const CLIP = line(cutFrame(3, 20)) + solid("M8 7v7l6-3.5Z");
const DRUM = line("M3 6a8 3 0 0 1 16 0 8 3 0 0 1-16 0v12c0 1 2 2 6 3M19 6v3M3 12c0 1 2 2 6 3");
const RACK = line("M21 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h5M9 21H5a2 2 0 0 1-2-2v-4M7 7h.01M7 17h.01");
const CARD = line("M9.5 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M2 9h20");
const CART = line("M2 3h3l2 11h3M6 7h15l-.5 3") + dot(8, 19, 1.7);
const TIME = line("M20.5 10A9 9 0 1 0 10 20.5M11.5 6.5v5L9 14");
const LINES = line("M3 5h18M3 11h8M3 17h6");
const PERSON = circle(9, 8, 3.8) + line("M2.5 19.5a6.5 6.5 0 0 1 8-6.3");
const TICKET = "M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z";
const KEY = circle(16, 6, 3.5) + line("M13.5 8.5 3 19v2h3M6 16l2 2");
const TAG = line("M9.5 18.5 3 12V3h9l7 7") + dot(7.5, 7.5, 1.4);
const WALLET = line("M9.5 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v4M3 8h16a2 2 0 0 1 2 2");
const TRUCK = line("M3.5 17H2V5h12v5M14 8h4l3 3") + circle(6.5, 18, 2.2);
const CAMERA = line("M9.5 19H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3l2-3h6l2 3h3a2 2 0 0 1 2 2v2M10 15.4A3.5 3.5 0 1 1 15.1 11");
const GLOBE = line("M20.9 10A9 9 0 1 0 10 20.8M3 12h7M12 3c-4 4-4.5 11-2 18M12 3c2 2 3 4 3.5 6.5");
const LAYERS = line("M12 2 2 7l10 5 10-5ZM2 12l8 4M2 17l8 4");
const TABLE = line(`${cutFrame(3, 20)}M3 8h18M9 8v12M3 14h6`);
const CHART = line("M3 3v18h7M7.5 16v-5M12 11V7M17 10V4");
const MIC = line("M6 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM3 11a6 6 0 0 0 7 6M9 18v3M6 21h4");
const BRIEFCASE = line("M9.5 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h8");
const RECEIPT = line("M9.5 20.5 8 19l-2 2-2-2V3h15v7M8 8h7M8 13h2");
const FOLDED_MAP = line("M9 20l-6 2V5l6-3 6 3 6-3v8M9 2v18M15 5v5");
const PRINTER = line("M9.5 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2M6 9V3h12v6M6 13h3");
const WIFI = line("M2 8.5a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 7-2.5") + dot(9, 18, 1.6);
const CAR = line("M9.5 17H3v-6l2.5-6h13L21 10M3 11h18M6 14h.01M5 17v3");
const BUILDING = line("M9.5 21H4V3h13v7M8 7h.01M13 7h.01M8 11h.01M8 15h.01M8 21v-2");
const ROBOT = line("M9.5 20H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2M12 7V4") + dot(12, 3, 1.4) + dot(8, 11, 1.2) + dot(13, 10.5, 1.2);
const CONTRACT = line("M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M8 8h3M8 12h2");
const CALENDAR = line("M9.5 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 9h18M8 2v4M16 2v4");
const FOLDER = line("M9.5 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v1");
const PAPER = line("M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M14 3v5h5");
const MESSAGE = line("M9 18l-5 3v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4M7 9h7");

export const shopCombos = {
  ...combos("cart", "カートの商品", corner(CART), ["search", "lock", "alert", "yen", "user", "star", "question","plus", "minus", "check", "x", "heart", "clock"]),
  ...combos("bag", "買い物袋の品", inner("M4 8h16l1 13H3Z", 12, 14, line("M8 8V6a4 4 0 0 1 8 0v2")), ["plus", "check", "x", "heart"]),
  ...combos("card", "カード情報", corner(CARD), ["minus", "plus", "check", "x", "alert", "lock", "edit", "clock", "user"]),
  ...combos("ticket", "チケット購入", inner(TICKET, 12, 12), ["plus", "minus", "check", "x"]),
  ...combos("wallet", "支払い元の財布", corner(WALLET), ["alert", "search", "yen", "user", "star", "linked","plus", "minus", "check", "x", "lock", "down", "up"]),
  ...combos("receipt", "領収書", corner(RECEIPT), ["view", "forward", "ai", "plus", "check", "x", "search", "alert", "edit", "clock", "down", "up"]),
  ...combos("tag", "分類タグ", corner(TAG), ["cog", "lock", "clock", "alert", "sync", "linked", "user","plus", "minus", "check", "x", "search", "edit", "star"]),
};

export const estateCombos = {
  ...combos("house", "登録した家", inner(HOUSE_SHAPE, 12, 14), ["minus"]),
  ...combos("building", "建物", corner(BUILDING), ["yen", "view", "forward", "plus", "check", "x", "search", "lock", "heart", "alert", "edit", "clock", "star", "user"]),
  ...combos("key", "合鍵", corner(KEY), ["forward", "return", "plus", "check", "x", "alert", "clock", "user"]),
};
export const contractCombos = combos("contract", "契約書", corner(CONTRACT),
  ["ai", "plus", "check", "x", "alert", "heart", "edit", "clock", "star", "down", "up", "user", "view", "forward", "return"]);
export const jobCombos = combos("briefcase", "職務", corner(BRIEFCASE), ["linked", "yen", "alert", "view", "lock", "forward", "return","ai", "plus", "check", "x", "search", "heart", "edit", "clock", "star", "user"]);
export const truckCombos = combos("truck", "配送便", corner(TRUCK), ["forward", "return", "cog", "view", "question", "bell","yen", "plus", "check", "x", "alert", "search", "clock", "user"]);
export const folderCombos = {
  ...combos("folder", "フォルダ", corner(FOLDER), ["view", "forward", "linked", "ai", "edit", "clock", "up", "user", "cog", "sync", "bell", "key"]),
  ...combos("file", "ファイル", corner(PAPER), ["alert", "bell", "view", "forward", "return", "linked", "ai", "clock", "up", "user", "heart", "cog", "sync", "key"]),
};
export const messageCombos = combos("message", "伝言", corner(MESSAGE), ["ai", "edit", "clock", "search", "user", "alert", "question", "bell", "cog"]);
export const photoCombos = combos("camera", "撮影機材", corner(CAMERA), ["search", "star", "cog", "user", "yen", "sync","ai", "plus", "check", "x", "alert", "lock", "clock"]);
export const layerCombos = combos("layers", "レイヤー", corner(LAYERS), ["alert", "search", "cog", "user", "heart","view", "linked", "ai", "plus", "minus", "check", "x", "lock", "edit", "star", "down", "up"]);
export const audioCombos = combos("mic", "音声入力", corner(MIC), ["star", "user", "cog", "clock", "search", "question","ai", "plus", "check", "x", "alert", "lock"]);
export const robotCombos = combos("robot", "AIの担当", corner(ROBOT), ["cog", "search", "linked", "yen", "question", "view", "sync", "minus","plus", "check", "x", "alert", "heart", "lock", "edit", "clock", "star", "user"]);
export const tableCombos = combos("table", "集計表", corner(TABLE), ["star", "user", "cog", "sync", "alert","view", "forward", "linked", "ai", "plus", "minus", "check", "x", "search", "lock", "edit", "clock", "down", "up"]);
export const chartCombos = combos("chart", "グラフ", corner(CHART), ["user", "cog", "sync", "yen", "question", "forward","view", "linked", "ai", "plus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "down"]);
export const carCombos = combos("car", "車両", corner(CAR), ["yen", "forward", "return", "plus", "check", "x", "alert", "search", "clock", "user"]);

const MEDIA_KINDS = ["ai", "plus", "minus", "check", "x", "alert", "search", "lock", "heart", "edit", "clock", "star", "down", "up", "user"];
export const imageCombos = combos("image", "画像", corner(IMAGE), [...MEDIA_KINDS, "view", "forward", "linked", "yen"]);
export const clipCombos = combos("clip", "動画素材", corner(CLIP), [...MEDIA_KINDS, "view", "forward", "linked", "pause", "yen"]);

export const dataCombos = {
  ...combos("database", "データベース", corner(DRUM), ["view", "linked", "ai", "plus", "minus", "check", "x", "alert", "search", "lock", "edit", "clock", "down", "up", "user", "cog", "sync", "key"]),
  ...combos("server", "サーバー", corner(RACK), ["view","linked", "star", "down", "up", "yen", "ai","plus", "minus", "check", "x", "search", "lock", "edit", "clock", "user", "cog", "sync", "key"]),
  ...combos("cloud", "クラウドの保存先", inner(CLOUD, 12, 14), ["plus", "minus", "x"]),
};

export const guardCombos = combos("shield", "保護機能", inner(SHIELD_SHAPE, 12, 11), ["plus", "minus", "check", "x", "alert", "heart"]);

export const deviceCombos = {
  ...combos("monitor", "画面", inner(box(2, 3, 20, 14, 2), 12, 10, line("M12 17v4M8 21h8")), ["plus", "check", "x", "alert", "heart"]),
  ...combos("phone", "携帯端末", inner(box(6, 2, 12, 20, 2.5), 12, 12), ["plus", "x", "alert", "heart"]),
  ...combos("printer", "プリンター", corner(PRINTER), ["cog", "lock", "user", "yen", "search", "question","plus", "check", "x", "alert", "clock"]),
  ...combos("wifi", "無線接続", corner(WIFI), ["edit", "user","question", "plus", "linked", "yen","check", "x", "alert", "search", "lock", "cog", "sync", "key"]),
  ...combos("globe", "公開サイト", corner(GLOBE), ["view", "linked", "plus", "check", "x", "alert", "search", "lock", "edit", "clock", "star", "user", "cog", "sync"]),
};

export const documentCombos = {
  ...combos("clipboard", "控え", inner("M5 4h14v18H5Z", 12, 14, line("M9 2h6v4H9Z")), ["plus", "minus", "check", "x", "alert", "heart"]),
  ...combos("list", "一覧の項目", corner(LINES), ["up", "cog", "view", "forward", "yen", "sync", "linked","ai", "check", "x", "minus", "alert", "search", "heart", "lock", "edit", "clock", "star", "down", "user"]),
};

export const socialCombos = {
  ...combos("bookmark", "しおりの登録", inner("M5 3h14v18l-7-5-7 5Z", 12, 9), ["plus", "minus", "check", "x"]),
  ...combos("heart", "いいね", inner(HEART, 12, 11), ["plus", "minus", "check", "x"]),
};

export const placeCombos = {
  ...combos("location", "場所", inner(PIN, 12, 10), ["plus", "minus", "check", "x", "alert", "heart"]),
  ...combos("map", "地図", corner(FOLDED_MAP), ["minus", "x", "user", "alert", "clock", "view", "linked", "heart","plus", "check", "search", "lock", "edit", "star", "down"]),
};
export const bookCombos = combos("book", "本", inner(BOOK_SHAPE, 12, 11), ["plus", "minus", "check", "x", "alert", "heart"]);
export const clockCombos = {
  ...combos("clock", "予定時刻", corner(TIME), ["star", "down", "up", "forward", "return", "bell", "question", "sync", "yen","plus", "minus", "check", "x", "heart", "edit", "user", "lock"]),
  ...combos("calendar", "予定表", corner(CALENDAR), ["ai", "edit", "lock", "down", "up", "cog", "sync", "question", "bell"]),
};
export const personCombos = combos("user", "メンバー", corner(PERSON), ["x", "forward", "return", "linked", "yen", "view", "check", "alert", "heart", "cog", "sync", "bell", "key", "down", "up"]);
