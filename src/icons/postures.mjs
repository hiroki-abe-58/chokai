// 人の姿勢と、人が何かをする場面の追加分。書式は moves.mjs と同じ
import { circle, dot, draw, filled, filledCircle, filledRect, hide, line, move } from "../parts.mjs";

const pose = (label, body, off = "休憩中", on = "活動中") => [label, off, on, body];
const head = (x, y) => filledCircle(x, y, 2.5);
const small = (x, y) => filledCircle(x, y, 2);

export const postures = {
  "raising-hand": pose("手を挙げる", head(10, 5) + line("M10 9v7M10 16l-3 6M10 16l3 6M10 10l-4 5") + hide(line("M10 10l5 5")) + draw("M10 10l7-7"), "聞いている", "挙手"),
  cheering: pose("ばんざい", head(12, 6) + line("M12 10v6M12 16l-3 6M12 16l3 6") + hide(line("M12 11l-5 5M12 11l5 5")) + draw("M12 11 5 4") + draw("M12 11l7-7"), "普段", "ばんざい"),
  "pointing-person": pose("指し示す", head(8, 5) + line("M8 9v7M8 16l-3 6M8 16l3 6M8 10l-4 5") + hide(line("M8 10l4 5")) + draw("M8 11h8") + filled("M18 7.5v7l4-3.5Z", "19 11"), "待機", "案内中"),
  kneeling: pose("ひざをつく", head(10, 4) + line("M10 8v6h6v7M10 14l-2 7H3M10 10l5 1") + draw("M19 21h2")),
  crawling: pose("はって進む", head(19, 9) + line("M15 12H6l-3 4v4M15 12v8M7 12l3 4v4") + draw("M4 7h7") + draw("M7 3h6")),
  handstand: pose("逆立ち", head(12, 17) + line("M12 13V7M12 13l-5 3v5M12 13l5 3v5") + hide(line("M12 7V1")) + draw("M12 7 7 2") + draw("M12 7l5-5"), "足を閉じる", "足を開く"),
  "carrying-box": pose("箱を運ぶ", head(6, 5) + line("M6 9v7l-2 6M6 16l3 6M6 10l5 4") + filledRect(12, 7, 9, 8, 1), "空箱", "運搬中"),
  "hand-in-hand": pose("手をつなぐ", head(6, 5) + head(18, 5) + line("M6 9v7M6 16l-2 6M6 16l2 6M18 9v7M18 16l-2 6M18 16l2 6M6 10l-3 5M18 10l3 5") + draw("M6 10l6 4") + draw("M18 10l-6 4"), "離れている", "つないでいる"),
  "parent-and-child": pose("子どもの付き添い", head(8, 4.5) + small(18, 11) + line("M8 9v7M8 16l-3 6M8 16l3 6M8 10l-4 5M18 15v3M18 18l-2 4M18 18l2 4") + draw("M8 10l10 5"), "それぞれ", "付き添い中"),
  "throwing-ball": pose("球を投げる", head(8, 6) + line("M8 10v6M8 16l-4 6M8 16l4 6M8 11l-5 3M8 11l5-4") + move({ x: 4, y: -1 }, filledCircle(16, 5, 2)), "構え", "投げた"),
  "kicking-ball": pose("球を蹴る", head(9, 4) + line("M9 8l-1 7M8 15l-3 7M8 15l6 4M9 9l-5 2M9 9l5 2") + move({ x: 3, y: -4 }, filledCircle(18, 19, 2.5)), "構え", "蹴った"),
  "sweeping-person": pose("掃く人", head(6, 4) + line("M6 8v8l-2 6M6 16l2 6M6 10l7 2M16 4l-3 12") + filled("M10.5 16h5l2 6h-8Z", "13 19"), "開始前", "掃除中"),
  "person-with-umbrella": pose("傘を差す人", filled("M3 8a9 6 0 0 1 18 0Z", "12 5") + line("M17 8v7M10 16v2M10 16l7-1M10 18l-2.5 4M10 18l2.5 4") + small(10, 12.5), "雨の前", "雨の中"),
  "walking-dog": pose("犬の散歩", head(5, 4) + line("M5 8v7l-2 7M5 15l3 7M5 10l4 2M9 12l6 4") + filled("M14 16h5l1-3 2 2v3l-2 1v3h-1.5v-2h-3v2H14Z", "18 18"), "家の中", "散歩中"),
  "pushing-stroller": pose("ベビーカーを押す", head(4.5, 4) + line("M4.5 8v7l-2 7M4.5 15l3 7M4.5 10l6 2") + filled("M11 12h10a5 5 0 0 1-5 5h-2a4 4 0 0 1-3-5Z", "16 14") + filled("M16 12V6a6 6 0 0 1 5 6Z", "18 9") + dot(13, 21, 1.5) + dot(19, 21, 1.5), "空", "乗車中"),
  "measuring-height": pose("身長を測る", small(9, 7) + line("M9 11v6M9 17l-2 5M9 17l2 5M9 12l-3 4M9 12l3 4M19 2v20M19 7h-2M19 12h-2M19 17h-2") + move({ y: 2 }, line("M5 1h11")), "測る前", "測定中"),
  "sitting-on-floor": pose("床に座る", head(9, 6) + line("M9 10v8M9 18h7l4 3M9 12l5 3M3 22h18") + draw("M17 9h3") + draw("M16 5l2-2"), "立っている", "座っている"),
  "leaning-person": pose("壁にもたれる", line("M20 2v20") + move({ r: 14, o: "9 22" }, head(11, 4), line("M11 8v7M11 15l-2 7M11 15l2 7M11 9l-4 5")), "立っている", "もたれている"),
  "playing-tag": pose("追いかける", head(8, 5) + small(19, 7) + line("M7 9l-2 6 4 2-1 5M5 15l-3 3M7 10l5 2M18 11v5l-2 5M18 16l3 4") + draw("M1 8h2") + draw("M1 12h1"), "待て", "追跡中"),
  "standing-person": pose("立つ人", head(12, 4) + line("M12 8v7M12 15l-3 7M12 15l3 7M12 9l-4 5M12 9l4 5") + draw("M3 22h3") + draw("M18 22h3"), "不在", "起立"),
  "hula-hoop": pose("フラフープ", head(12, 4) + line("M12 8v7M12 15l-3 7M12 15l3 7M12 9l-5 2M12 9l5 2") + move({ r: 24, o: "12 15" }, line("M9 13.5c-4 .3-7 1-7 2.2 0 1.4 4 2.3 10 2.3s10-.9 10-2.3c0-1.2-3-1.9-7-2.2")), "止まっている", "回している"),
  "sitting-at-desk": pose("机に向かう", head(6, 5) + line("M6 9v7h5v6M2 11v11M2 17h4M6 11l6 2M11 14h11M20 14v8") + filledRect(14, 7, 6, 5, 0.5), "離席", "着席"),
  "looking-up": pose("見上げる", head(8, 8) + line("M8 12v5M8 17l-3 5M8 17l3 5M8 13l-4 4M8 13l4 4") + draw("M12 6l3-1") + draw("M12 9h3") + filledCircle(20, 4, 2)),
};

// 運動と習いごとの構え
export const athletePoses = {
  "archery-pose": pose("弓を引く", head(9, 4) + line("M9 8v7M9 15l-3 7M9 15l3 7M9 10h9M16 3c5 4 5 10 0 14") + hide(line("M16 3v14")) + draw("M16 3 6 10l10 7"), "構え", "引き絞る"),
  "bowling-pose": pose("ボウリングを投げる", head(10, 5) + line("M10 9l-2 6 5 3v4M8 15l-5 5M10 10l-5 4M10 10l4 3") + move({ x: 3 }, filledCircle(18, 19, 2.5)), "構え", "投球"),
  "boxing-pose": pose("拳を突き出す", head(8, 5) + line("M8 9v7M8 16l-4 6M8 16l4 6M8 11l4 2") + move({ x: 5 }, line("M8 10h5"), filledCircle(15.5, 10, 2.2)), "構え", "突き"),
  "tennis-pose": pose("ラケットを振る", head(9, 5) + line("M9 9v7M9 16l-4 6M9 16l4 6M9 11l-5 2") + move({ r: -30, o: "9 11" }, line("M9 11l6-2"), circle(18, 8, 3)) + dot(20, 17, 1.5), "構え", "振る"),
  "golf-pose": pose("ゴルフの構え", head(10, 5) + line("M10 9v6M10 15l-3 7M10 15l3 7") + move({ r: -70, o: "11 11" }, line("M10 10l3 4 5 7h3")) + dot(21, 17, 1.2), "構え", "打った"),
  "basketball-pose": pose("シュートを打つ", head(7, 8) + line("M7 12v5M7 17l-3 5M7 17l3 5M7 13l5-6M7 13l-4 3M17 9h5M18 9l.5 4h2.5l.5-4") + move({ x: 4, y: -1 }, filledCircle(14, 4, 2)), "構え", "打った"),
  "fencing-pose": pose("剣を突く", head(7, 5) + line("M7 9v6l5 2v5M7 15l-4 7M7 11l-4-2M7 11h5") + move({ x: 4 }, line("M10 11h8M11 9v4")), "構え", "突き"),
};
