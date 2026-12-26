// 生き物と植物と空模様の追加分。書式は animals.mjs と同じ
import { draw, filled, filledCircle, hide, inverted, line, move, ring } from "../parts.mjs";
import { CLOUD } from "../shapes.mjs";

const animal = (label, body, off = "見つける前", on = "見つけた") => [label, off, on, body];
const plant = (label, body, off = "育成中", on = "見ごろ") => [label, off, on, body];
const weather = (label, body, off = "予報なし", on = "予報あり") => [label, off, on, body];

export const fieldAnimals = {
  hamster: animal("ハムスター", ring(6, 6, 2.5) + ring(18, 6, 2.5) + inverted("M12 4a9 8 0 0 1 9 9 9 8 0 0 1-18 0 9 8 0 0 1 9-9Z", "M8.5 11v.2M15.5 11v.2M12 14v2", "12 13") + line("M1 14h2M21 14h2")),
  chick: animal("ひよこ", inverted("M12 3a7 7 0 0 1 7 7c2 3 2 11-7 11S3 13 5 10a7 7 0 0 1 7-7Z", "M9 9v.2M15 9v.2M11 12h2", "12 12") + line("M12 3V1M9 21v2M15 21v2")),
  grasshopper: animal("ばった", filled("M3 13a4 4 0 0 1 4-4h12l3 4-4 2H7a4 3 0 0 1-4-2Z", "12 12") + line("M5 9 3 3M8 9V3M9 15l-2 5M13 15l-1 5M15 9l3-6 2 17")),
  mole: animal("もぐら", inverted("M5 19v-7a7 7 0 0 1 14 0v7Z", "M9 9v.2M15 9v.2M10 13h4", "12 13") + line("M1 20h22M5 16l-3 1M19 16l3 1")),
  skunk: animal("スカンク", line("M4 21v-6c0-3 2-4 5-4h5l2-3 4 2v3l-3 1v7M8 21v-4h5v4") + filled("M4 14C0 12 1 3 7 2c4 0 4 5 1 6-2 1-2 3-4 6Z", "5 7") + draw("M8 11h6"), "おとなしい", "警戒中"),
  reindeer: animal("トナカイ", line("M8 9 4 6V2M4 5 1 4M8 8V3M16 9l4-3V2M20 5l3-1M16 8V3") + inverted("M7 9h10l-1 8-2 5h-4l-2-5Z", "M9.5 12v.2M14.5 12v.2M11 18h2", "12 15")),
  alpaca: animal("アルパカ", filled("M6 3l3 1h3l3-1v4c0 2-1 3-1 4h6l2 3v3h-2v5h-3v-4h-5v4H9v-8L7 9Z", "12 11")),
  bison: animal("バイソン", filled("M2 12c0-6 5-8 9-6l6 3c3 0 5 3 4 7l-1 5h-3v-4h-6l-1 4H7l-1-4c-3 0-4-2-4-5Z", "11 11") + line("M3 9 1 6")),
  meerkat: animal("ミーアキャット", filled("M9 9h6l1 8-2 5h-4l-2-5Z", "12 15") + filledCircle(12, 5, 3.5) + line("M9 12l2 3M15 12l-2 3M3 22h18M16 19c3 0 4-1 4-4"), "巣の中", "見張り中"),
};

export const morePlants = {
  "four-leaf-clover": plant("四つ葉のクローバー", filled("M12 11C8 11 5 9 6 6c1-2 4-3 6 0 2-3 5-2 6 0 1 3-2 5-6 5Z", "12 7") + filled("M12 11c-4 0-7 2-6 5 1 2 4 3 6 0 2 3 5 2 6 0 1-3-2-5-6-5Z", "12 14") + line("M12 16c0 3 1 5 4 6"), "探している", "見つけた"),
  fern: plant("しだ", line("M12 22V3") + filled("M12 8 6 5c-1 3 2 6 6 6ZM12 8l6-3c1 3-2 6-6 6ZM12 15l-8-3c0 4 4 6 8 6ZM12 15l8-3c0 4-4 6-8 6Z", "12 12")),
  "hibiscus-flower": plant("ハイビスカス", filled("M12 12C8 11 6 6 9 4s6 1 3 8c1-5 6-8 8-5s-1 6-8 5c6 0 9 3 7 6s-6 1-7-6c1 6-2 9-5 8s-3-6 5-8c-6 2-9 1-9-3s5-4 9 3Z", "12 12") + line("M12 12l8 8M18 20h4")),
  "pitcher-plant": plant("虫を食べる植物", line("M12 23v-9") + filled("M12 14C6 14 3 10 4 5c4 0 8 3 8 9ZM12 14c6 0 9-4 8-9-4 0-8 3-8 9Z", "12 9") + line("M4 5 2 3M7 6 6 3M10 8 9 5M20 5l2-2M17 6l1-3M14 8l1-3"), "開いている", "捕まえた"),
  seaweed: plant("海藻", line("M7 22c-3-3 3-5 0-8s2-5 0-9M17 22c3-3-3-5 0-8s-2-4 0-7") + filled("M12 22c-4-4 3-6 0-10-2-3 2-5 1-9 5 4 1 6 3 10 2 5-2 5-1 9Z", "13 13") + line("M2 22h20")),
  firewood: plant("まきの束", filledCircle(7, 17, 3.5) + filledCircle(17, 17, 3.5) + filledCircle(12, 8.5, 3.5) + line("M1 12h4M19 12h4M1 22h22"), "乾燥中", "使える"),
};

export const skyScenes = {
  "milky-way": weather("天の川", line("M2 17C8 16 14 10 17 2M7 22C14 20 20 14 22 7") + draw("M8 17h.01") + draw("M12 15h.01") + draw("M15 11h.01") + draw("M18 7h.01") + draw("M12 19h.01") + draw("M17 14h.01") + line("M4 6h.01M9 4h.01"), "見えない", "見える"),
  "sand-storm": weather("砂嵐", line("M2 7h13a3 3 0 1 0-3-3M2 12h18M2 17h11a3 3 0 1 1-3 3") + draw("M18 8h.01") + draw("M22 8h.01") + draw("M17 17h.01") + draw("M21 16h.01") + draw("M19 20h.01")),
  "snow-blizzard": weather("吹雪", line("M2 8h12a3 3 0 1 0-3-3M2 13h17a3 3 0 1 1-3 3") + draw("M4 18h.01") + draw("M9 17h.01") + draw("M6 22h.01") + draw("M12 21h.01") + draw("M19 6h.01") + draw("M22 9h.01")),
  "sun-shower": weather("天気雨", line("M7 1v1M1 7h1M3 3l.5.5M11 3l-.5.5M4.5 9a3.5 3.5 0 1 1 5-5") + filled("M9 16a4 4 0 0 1 0-8 5 5 0 0 1 9 1 3.5 3.5 0 0 1 0 7Z", "13 12") + draw("M9 19l-1 3") + draw("M14 19l-1 3") + draw("M19 19l-1 3")),
  "thunder-cloud": weather("雷雲", inverted(CLOUD, "M13 8l-3 5h4l-2 4", "12 12"), "発達前", "接近中"),
  "moon-rise": weather("月の出", hide(line("M2 16h20")) + line("M2 21h20") + move({ y: -5 }, filled("M14 13A6 6 0 0 1 8 6a7 7 0 1 0 6 7Z", "8 12")) + draw("M18 12V4M15 7l3-3 3 3"), "沈んでいる", "昇った"),
  "rising-tide": weather("満ち潮と引き潮", line("M20 2v20M17 6h3M17 11h3M17 16h3") + move({ y: -9 }, line("M2 18c2 0 2-1 4-1s2 1 4 1 2-1 4-1")) + draw("M8 21v-6M5 18l3-3 3 3"), "引き潮", "満ち潮"),
};
