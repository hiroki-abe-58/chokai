// 人が何かをしている場面(暮らし、仕事、運動)。書式は postures.mjs と同じ
import { dot, draw, filled, filledCircle, filledRect, hide, line, move } from "../parts.mjs";

const pose = (label, body, off = "休憩中", on = "活動中") => [label, off, on, body];
const head = (x, y) => filledCircle(x, y, 2.5);
const small = (x, y) => filledCircle(x, y, 2);

export const dailyFigures = {
  "waving-person": pose("手を振る人", head(9, 5) + line("M9 9v7M9 16l-3 6M9 16l3 6M9 10l-4 5") + hide(line("M9 10l4 5")) + draw("M9 10l6-3 1-4") + draw("M19 3c2 1 2 4 0 5"), "見送る前", "あいさつ中"),
  "talking-people": pose("話し合う人", head(5, 11) + head(19, 11) + line("M1 21a4 4 0 0 1 8 0M15 21a4 4 0 0 1 8 0") + draw("M6 4h.01") + draw("M10 4h.01") + draw("M14 4h.01") + draw("M18 4h.01"), "沈黙", "会話中"),
  "phone-call-person": pose("電話する人", head(9, 6) + line("M3 21v-2a6 6 0 0 1 12 0v2M14 4v5M14 9l1 6") + draw("M18 4c1 1 1 3 0 4") + draw("M21 2c2 2 2 6 0 8"), "待機", "通話中"),
  "singing-person": pose("歌う人", head(8, 5) + line("M8 9v7M8 16l-3 6M8 16l3 6M8 10l-4 4M8 11l4 2 2-4M15 6v3") + draw("M19 9V3l3 1") + draw("M18 9h.01"), "休憩中", "歌唱中"),
  "painting-person": pose("絵を描く人", head(5, 5) + line("M5 9v7l-2 6M5 16l3 6M5 11l7-1M14 22l2-6M22 22l-2-6") + filledRect(13, 4, 9, 11, 0.5), "構想中", "制作中"),
  "cooking-person": pose("料理する人", head(6, 7) + line("M3 4c0-3 6-3 6 0M6 11v6l-2 5M6 17l2 5M6 13l5 1M12 17h10v5") + filled("M11 11h8v3h-8Z", "15 12") + line("M19 12h3") + draw("M13 8V6") + draw("M16 8V6"), "準備中", "調理中"),
  "watering-person": pose("水をやる人", head(5, 5) + line("M5 9v7l-2 6M5 16l3 6M5 11l6 2") + filled("M10 10h5v5h-5Z", "12 12") + line("M15 12l3-2M16 22h6M19 22v-3") + draw("M19 12v.01") + draw("M20 15v.01"), "休憩中", "水やり中"),
  "eating-person": pose("食べる人", head(6, 5) + line("M6 9v7h5v6M2 11v11M6 11l6 2M12 17h10M17 17v5") + filled("M13 11h8c0 2-2 3-4 3s-4-1-4-3Z", "17 12") + draw("M15 8V6") + draw("M19 8V6"), "食前", "食事中"),
  "presenting-person": pose("発表する人", head(5, 6) + line("M5 10v6l-2 6M5 16l2 6M5 12l5-2M11 3h11v11H11M16 14v4") + draw("M14 11V9") + draw("M17 11V6"), "準備中", "発表中"),
  "taking-photo": pose("写真を撮る人", head(7, 6) + line("M7 10v6l-3 6M7 16l3 6M7 12l5-2") + filledRect(12, 6, 7, 5, 1) + draw("M22 5v-1") + draw("M22 9h1") + draw("M22 13v-1"), "構え", "撮影中"),
  "traveler": pose("旅行かばんを引く人", head(7, 4) + line("M7 8v8l-3 6M7 16l3 6M7 9l-3 5M7 10l5 3 3-1 2 5") + filledRect(15, 14, 6, 7, 1), "出発前", "移動中"),
  "lying-person": pose("横になる人", head(4.5, 13) + line("M8 15h13M8 11h4l3 4M2 19h20") + draw("M14 3h5l-5 5h5"), "起きている", "眠っている"),
  "shaking-hands": pose("握手する人", head(4.5, 5) + head(19.5, 5) + line("M4 9v7l-2 6M4 16l2 6M20 9v7l2 6M20 16l-2 6") + hide(line("M4 10l3 5M20 10l-3 5")) + draw("M4 11l8 2") + draw("M20 11l-8 2"), "初対面", "握手中"),
  "person-with-cane": pose("つえをつく人", move({ r: 6, o: "9 22" }, head(9, 4), line("M9 8v7M9 9l-3 5M9 10l5 3")) + line("M9 15l-2 7M9 15l3 7M16 22V13a2 2 0 0 1 4 0"), "立っている", "歩行中"),
  "pulling-person": pose("綱を引く人", move({ r: -12, o: "8 22" }, head(8, 5), line("M8 9v7M8 11h7")) + line("M8 16l-3 6M8 16l4 6M14 11h8"), "構え", "引いている"),
  "falling-person": pose("転ぶ人", move({ r: 25, o: "9 20" }, head(12, 4), line("M12 8l-1 7M12 9l5 1M12 9 7 8M11 15l-4 5M11 15l5 2")) + line("M2 22h20"), "ぐらつく", "転倒"),
};

export const activeFigures = {
  "pull-up": pose("懸垂", line("M2 3h20") + move({ y: -3 }, head(12, 10), line("M12 14v5M12 19l-2 3M12 19l2 3M12 14l-5-3M12 14l5-3")) + line("M7 3v7M17 3v7"), "下げる", "上げる"),
  plank: pose("プランク", head(20, 11) + line("M16 13 3 17M16 13v5h4M3 17v2M2 21h20") + draw("M8 9h5") + draw("M10 6h3"), "休憩中", "維持中"),
  "skateboarder": pose("スケートボードに乗る人", head(12, 4) + line("M12 8v5l-4 5M12 13l5 5M12 9 6 8M12 9l6 2M3 17l2 2h14l2-2") + dot(7, 22, 1.2) + dot(17, 22, 1.2) + draw("M1 12h3") + draw("M1 8h1"), "停止", "滑走中"),
  "surfer": pose("波に乗る人", head(12, 4) + line("M12 8v5l-4 4M12 13l5 3M12 9l-6 2M12 9l6-1") + line("M2 18c6 1 13 0 19-3") + draw("M2 22c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"), "波待ち", "波に乗る"),
  "rock-climber": pose("岩を登る人", line("M20 2l-3 6 3 5-4 9") + move({ y: -2 }, head(9, 8), line("M9 12v5M9 17l-3 5M9 17l5 1M9 12l5-4M9 12l-4 3")), "足場を探す", "登っている"),
  "angler": pose("釣りをする人", head(5, 6) + line("M5 10v6h5v6M5 12l5 1M2 22h10M10 13 18 4M18 4v11") + draw("M18 15a2 2 0 0 1-3 1") + draw("M14 21h8"), "待つ", "当たり"),
  "dancing-pair": pose("ふたりで踊る", head(8, 5) + head(16, 5) + line("M8 9l-1 7-3 6M7 16l3 6M16 9l1 7 3 6M17 16l-3 6M8 10l8 1") + hide(line("M8 10l-4 4M16 10l4 4")) + draw("M8 10 3 6") + draw("M16 10l5-4"), "待機", "踊っている"),
  "stretching-person": pose("体を伸ばす", move({ r: 20, o: "12 15" }, head(12, 6), line("M12 10v5M12 10 8 4M12 10l4-6")) + line("M12 15l-4 7M12 15l4 7"), "まっすぐ", "伸ばしている"),
  "swimming-crawl": pose("クロールで泳ぐ人", head(16, 11) + line("M13 13 4 15M12 13 9 7l5-1") + line("M2 18c2 0 2 1 4 1s2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1") + draw("M2 22h20"), "休憩中", "泳いでいる"),
  "relay-runner": pose("バトンを渡す人", head(8, 5) + line("M8 9l-1 6 4 3v4M7 15l-4 4M8 10l-4 2M8 10l5 2") + move({ x: 3 }, line("M15 9l2 5")), "渡す前", "渡した"),
  "balance-pose": pose("片足で立つ", head(12, 4) + line("M12 8v14M12 9 6 6M12 9l6-3") + hide(line("M12 15l2 7")) + draw("M12 15l5-2-4 6"), "両足", "片足"),
  "seated-stretch": pose("座って前に伸ばす", move({ r: 35, o: "7 18" }, head(7, 7), line("M7 11v7M7 12l5 2")) + line("M7 18h14v-3M2 22h20"), "背筋を伸ばす", "前に倒す"),};
