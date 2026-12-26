// 四角の中に一文字を入れた札の続き(案内に使う漢字、ギリシャ文字)。書式は syllabary.mjs と同じ
import { tiles } from "./syllabary.mjs";

const named = (kind) => (character, strokes) => [`${kind}の${character}`, strokes];
const kanji = named("漢字"), greek = named("ギリシャ文字");

export const kanjiPlaces = tiles("kanji", {
  east: kanji("東", "M5 6H19M7 9H17V15H7ZM7 12H17M12 3V21M12 15L5 20M12 15L19 20"),
  west: kanji("西", "M4 5H20M6 9H18V19H6ZM10 5V12L8 14M14 5V13H16"),
  south: kanji("南", "M5 6H19M12 3V9M5 20V9H19V20M9 12.5H15M9 16H15M12 12.5V19.5"),
  north: kanji("北", "M9 4V19M4 9H9M4 17L9 15M14 4V18H20V15M20 8L14 11"),
  inside: kanji("内", "M5 20V8H19V20M12 4V10L8.5 16M12 10L15.5 16"),
  outside: kanji("外", "M8 4L4 11M7 7H12L5 19M6 11L9 14M16 4V20M16 10L20 13"),
  city: kanji("市", "M12 3V7M4 7H20M6 17V11H18V17M12 7V21"),
  ward: kanji("区", "M19 5H5V19H20M9 8L16 16M16 8L9 16"),
  village: kanji("村", "M3 8H10M7 4V20M7 9L3 15M12 8H21M18 4V19L16 18M13 12L14.5 14"),
  gate: kanji("門", "M4 20V4H10V10H4M4 7H10M20 20V4H14V10H20M14 7H20"),
  temple: kanji("寺", "M6 6H18M12 3V10M4 10H20M4 14H20M15 10V20L13 19M8 17L10 19"),
  stone: kanji("石", "M4 5H20M11 5L4 14M9 12H18V20H9Z"),
});

export const kanjiStates = tiles("kanji", {
  allowed: kanji("可", "M4 6H20M17 6V19L15 18M6 10H13V16H6Z"),
  negative: kanji("不", "M5 5H19M12 5L4 14M12 10V20M14 11L19 15"),
  present: kanji("有", "M4 7H20M11 4L4 14M9 11V20M9 11H18V20M9 14H18M9 17H18"),
  "not-yet": kanji("未", "M6 7H18M4 12H20M12 3V21M12 12L5 18M12 12L19 18"),
  origin: kanji("元", "M7 5H17M4 10H20M10 10V14L5 20M14 10V19H20V16"),
  ahead: kanji("先", "M8 4L5 9M7 7H18M12 4V12M4 12H20M10 12V15L5 20M14 12V19H20V17"),
  early: kanji("早", "M7 4H17V12H7ZM7 8H17M4 16H20M12 12V21"),
  old: kanji("古", "M4 8H20M12 3V12M7 12H17V20H7Z"),
  now: kanji("今", "M12 3L4 11M12 3L20 11M9 11H15M7 15H17L13 20"),
  main: kanji("主", "M12 3V6M5 8H19M7 13H17M12 8V19M4 19H20"),
  public: kanji("公", "M9 4L4 11M15 4L20 11M11 11L7 19H17M14 15L18 20"),
  join: kanji("合", "M12 3L4 10M12 3L20 10M9 10.5H15M7 14H17V20H7Z"),
  same: kanji("同", "M5 20V4H19V20M9 8H15M9 12H15V17H9Z"),
  flat: kanji("平", "M5 5H19M8 8L9 11M16 8L15 11M4 14H20M12 5V21"),
  few: kanji("少", "M12 4V13M7 7L4 12M17 7L20 11M17 12L6 20"),
  thick: kanji("太", "M5 9H19M12 4V9L5 19M12 9L19 19M10 17L12 19"),
  round: kanji("丸", "M5 8H15V19H20V16M10 4V9L5 19M5 12L11 15"),
  times: kanji("回", "M4 4H20V20H4ZM9 9H15V15H9Z"),
  empty: kanji("空", "M12 2V6M4 9V6H20V9M9 7L7 11M15 7V10H18M7 14H17M12 14V20M5 20H19"),
  red: kanji("赤", "M6 6H18M12 3V10M4 10H20M10 10V14L7 20M14 10V20M6 13L4 17M18 13L20 17"),
  blue: kanji("青", "M6 5H18M6 8H18M4 11H20M12 3V11M7 20V14H17V20M7 17H17"),
  noon: kanji("午", "M8 4L5 9M7 7H18M4 13H20M12 7V21"),
  evening: kanji("夕", "M10 4L5 12M9 7H17V10L7 20M9 11L13 14"),
});

export const kanjiThings = tiles("kanji", {
  man: kanji("男", "M6 4H18V11H6ZM12 4V11M6 7.5H18M5 14H18V19L16 20M12 11V14L6 20"),
  child: kanji("子", "M6 5H17L12 9V19L10 18M4 12H20"),
  father: kanji("父", "M8 4L4 8M16 4L20 8M16 10L6 20M8 10L18 20"),
  mother: kanji("母", "M7 5H17L16 20M7 5L6 17H18M4 11H20M11.5 8V8.5M11.5 14V14.5"),
  mouth: kanji("口", "M6 6H18V18H6Z"),
  eye: kanji("目", "M7 4H17V20H7ZM7 9H17M7 15H17"),
  ear: kanji("耳", "M4 5H20M8 5V17M16 5V20M8 9H16M8 13H16M4 18L20 15"),
  hand: kanji("手", "M17 4L7 6M5 10H19M4 14H20M12 5V19L10 18"),
  car: kanji("車", "M5 5H19M7 8H17V15H7ZM7 11.5H17M4 18H20M12 3V21"),
  goods: kanji("品", "M8 4H16V10H8ZM4 14H10V20H4ZM14 14H20V20H14Z"),
  name: kanji("名", "M10 3L5 9M9 6H17L4 17M8 9L11 11M11 14H19V20H11Z"),
  character: kanji("字", "M12 2V6M4 9V6H20V9M7 10H16L12 13V20L10 19M4 15H20"),
  dog: kanji("犬", "M5 9H19M12 4V9L5 19M12 9L19 19M16 4L18 6"),
  bamboo: kanji("竹", "M7 4L4 10M6 8H11M8 8V20M15 4L13 9M14 8H20M17 8V19L15 18"),
  rice: kanji("米", "M4 12H20M12 4V20M7 5L9 9M17 5L15 9M12 12L5 19M12 12L19 19"),
  rain: kanji("雨", "M4 5H20M5 20V9H19V20M12 5V20M8.5 12V13M8.5 16V17M15.5 12V13M15.5 16V17"),
  jewel: kanji("玉", "M6 5H18M7 12H17M12 5V19M5 19H19M15 15L17 16"),
  stand: kanji("立", "M12 3V7M5 7H19M8 10L10 16M16 10L14 17M4 19H20"),
  see: kanji("見", "M7 3H17V14H7ZM7 7H17M7 10.5H17M10 14V16L5 20M14 14V19H20V17"),
});

export const greekLetters = tiles("greek", {
  alpha: greek("アルファ", "M18 7L14 14A4.5 4.5 0 1 1 14 10L18 17"),
  beta: greek("ベータ", "M8 20V7L10 4H13L15 6V9L12 11L16 13V16L14 18H11L8 16"),
  gamma: greek("ガンマ", "M6 6L12 14L18 6M12 14V20"),
  delta: greek("デルタ", "M16 5H9L14 10A4.5 4.5 0 1 1 10 10"),
  epsilon: greek("イプシロン", "M17 5H10L7 7V9L10 12H15M10 12L7 15V17L10 19H17"),
  eta: greek("イータ", "M7 6V16M7 10A4 4 0 0 1 15 10V20"),
  theta: greek("シータ", "M7 9A5 5 0 0 1 17 9V15A5 5 0 0 1 7 15ZM7 12H17"),
  mu: greek("ミュー", "M7 20V5M15 5V16H18M7 12L9 16H12L15 12"),
  rho: greek("ロー", "M8 20V10A4.5 4.5 0 1 1 12.5 14.5H8"),
  sigma: greek("シグマ", "M19 7H11.5A5 5 0 1 0 15 8.4"),
  tau: greek("タウ", "M6 7H18M12 7V15A3 3 0 0 0 15 18H16"),
  psi: greek("プサイ", "M12 4V20M5 6V8A7 7 0 0 0 19 8V6"),
  "capital-gamma": greek("大文字ガンマ", "M8 19V5H17"),
  "capital-delta": greek("大文字デルタ", "M12 5L19 19H5Z"),
  "capital-theta": greek("大文字シータ", "M5 12A7 7 0 1 1 19 12A7 7 0 1 1 5 12ZM9.5 12H14.5"),
  "capital-xi": greek("大文字クサイ", "M6 5H18M8 12H16M6 19H18"),
  "capital-pi": greek("大文字パイ", "M5 5H19M8 5V19M16 5V19"),
  "capital-sigma": greek("大文字シグマ", "M17 8V5H7L12 12L7 19H17V16"),
});
