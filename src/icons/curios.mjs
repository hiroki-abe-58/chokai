// 身近な物と動物の追加分。書式は controls.mjs と同じ
import { circle, disc, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring, turn } from "../parts.mjs";

const thing = (label, body, off = "使用前", on = "使用中") => [label, off, on, body];
const animal = (label, body, off = "おやすみ中", on = "活動中") => [label, off, on, body];

export const furnishings = {
  armchair: thing("ひじ掛け椅子", line("M5 11V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M6 19v2M18 19v2") + filled("M3 11a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v8H3Z", "12 16"), "空席", "着席"),
  bench: thing("ベンチ", filledRect(2, 5, 20, 4, 1) + line("M2 14h20M5 9v11M19 9v11"), "空席", "着席"),
  barrel: thing("たる", inverted("M6 2h12c3 6 3 14 0 20H6C3 16 3 8 6 2Z", "M5 8h14M5 16h14", "12 12"), "空", "満杯"),
  chandelier: thing("シャンデリア", line("M12 2v9M3 13c0 4 4 5 9 5s9-1 9-5M12 11v11") + filled("M1.5 10h3l-.5 3H2Z", "3 11") + filled("M19.5 10h3l-.5 3h-2Z", "21 11") + filled("M10.5 8h3l-.5 3h-2Z", "12 9") + draw("M3 6v1") + draw("M21 6v1"), "消灯", "点灯"),
  doorbell: thing("玄関のベル", rect(6, 2, 12, 20, 3) + filledCircle(12, 15, 3) + line("M10 6h4") + draw("M2 11v8") + draw("M22 11v8"), "静か", "来客"),
  escalator: thing("エスカレーター", line("M2 20h5L18 9h4M2 15h3L16 4h6") + filledCircle(6, 7, 2.5) + draw("M9 21h11"), "停止中", "運転中"),
  fishbowl: thing("金魚鉢", line("M7 4h10M8 4c-4 2-6 5-6 9a10 8 0 0 0 20 0c0-4-2-7-6-9") + filled("M7 13c2-3 6-3 8 0l3-2v4l-3-2c-2 3-6 3-8 0Z", "12 13"), "空", "飼育中"),
  statue: thing("彫像", circle(12, 5, 3) + line("M7 16v-3a5 4 0 0 1 10 0v3") + filled("M5 16h14v6H5Z", "12 19"), "制作前", "公開中"),
};

export const handyItems = {
  umbrella: thing("傘", filled("M2 13a10 10 0 0 1 20 0Z", "12 9") + line("M12 3V2M12 13v6a2.5 2.5 0 0 0 5 0"), "閉じる", "さす"),
  bandana: thing("バンダナ", inverted("M2 5h20L12 21Z", "M8 9h.01M12 9h.01M16 9h.01M10 13h.01M14 13h.01M12 17h.01", "12 11")),
  "top-hat": thing("シルクハット", filled("M6 3h12v15H6Z", "12 10") + line("M2 18h20M6 14h12"), "脱ぐ", "かぶる"),
  "baseball-cap": thing("野球帽", filled("M3 15a8 9 0 0 1 16 0Z", "11 11") + line("M3 15h17a3 3 0 0 1 3 3H12M11 6V5"), "脱ぐ", "かぶる"),
  goggles: thing("ゴーグル", inverted("M4 8h16a2 2 0 0 1 2 2v5a3 3 0 0 1-3 3h-3l-2-3h-4l-2 3H5a3 3 0 0 1-3-3v-5a2 2 0 0 1 2-2Z", "M6 12l2-1M15 12l2-1", "12 12"), "外す", "着ける"),
  "handheld-fan": thing("携帯扇風機", ring(12, 9, 7) + move({ r: 120, o: "12 9" }, line("M12 9V5M12 9l3.5 2M12 9l-3.5 2")) + filled("M10 16h4v6h-4Z", "12 19"), "停止", "送風中"),
  "sewing-needle": thing("縫い針", line("M21 3 9 15M19 5l2-2") + ring(6.5, 17.5, 2.5) + draw("M6 17C2 13 5 8 9 9s5-3 3-6"), "糸なし", "糸を通した"),
  funnel: thing("じょうご", filled("M2 4h20l-7 9v2H9v-2Z", "12 8") + line("M9 15h6l-1 7h-4Z")),
  "water-pitcher": thing("水差し", line("M5 4h11l2 18H5ZM17 8c4 0 5 7 1 8") + filled("M5 12h12l1 10H5Z", "11 17"), "空", "入っている"),
  "honey-dipper": thing("はちみつ棒", turn(45, "12 12", filled("M9 1h6c2 3 2 7 0 10H9C7 8 7 4 9 1Z", "12 6"), line("M8 6h8M12 11v12")), "しまう", "使用中"),
  "pipe-wrench": thing("パイプレンチ", turn(45, "12 12", line("M8 2h8v3h-5v3h5v3H8Z"), filled("M10 11h4v12h-4Z", "12 17"))),
  rake: thing("熊手", line("M12 2v13M4 21v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M9.5 15v6M14.5 15v6") + draw("M2 11c2-2 4 0 3 1") + draw("M19 12c0-2 3-2 3 0")),
  "garden-spade": thing("園芸用シャベル", line("M9 2h6M12 2v10") + filled("M6 12h12v4c0 3-3 5-6 6-3-1-6-3-6-6Z", "12 17")),
  "lawn-mower": thing("芝刈り機", filled("M6 11h13a3 3 0 0 1 3 3v4H6Z", "14 15") + line("M6 13 2 3") + circle(9, 19.5, 2) + circle(19, 19.5, 2) , "停止", "作業中"),
};

export const outdoorGoods = {
  "life-ring": thing("救命浮環",inverted(disc(12, 12, 9.5) + disc(12, 12, 4), "M5.5 5.5l3 3M18.5 5.5l-3 3M5.5 18.5l3-3M18.5 18.5l-3-3", "12 12"), "しまう", "使用中"),
  "ice-skate": thing("アイススケート", filled("M6 3h7v6l6 2a3 3 0 0 1 2 3v2H6Z", "11 11") + line("M9 16v4M17 16v4M4 20h16c1 0 2-1 2-1"), "脱ぐ", "履く"),
  "roller-skate": thing("ローラースケート", filled("M6 2h7v6l6 2a3 3 0 0 1 2 3v3H6Z", "11 10") + circle(8, 19.5, 2) + circle(18, 19.5, 2), "脱ぐ", "履く"),
  "row-boat": thing("手こぎボート", filled("M2 12h20l-4 7H6Z", "12 15") + move({ r: 20, o: "12 12" }, line("M8 3l8 13")) , "停泊中", "こぐ"),
  surfboard: thing("サーフボード", turn(30, "12 12", inverted("M12 1c4 5 5 9 4 14l-2 7h-4l-2-7C7 10 8 6 12 1Z", "M12 7v10", "12 12")), "しまう", "波乗り中"),
  "bowling-ball": thing("ボウリングの球", inverted(disc(12, 12, 9.5), "M11 7h.01M15 8h.01M12 11h.01", "12 12"), "待機中", "投球中"),
  "boxing-glove": thing("グローブ", filled("M6 15C3 12 4 3 11 3h2c5 0 7 3 7 6s-1 5-3 6Z", "12 9") + line("M7 15h10v6H7ZM5 10h6"), "外す", "着ける"),
  cannon: thing("大砲", turn(-20, "12 10", filled("M6 6h14v7H6a3.5 3.5 0 0 1 0-7Z", "12 10")) + circle(9, 18, 3.5) + draw("M22 2v.01") + draw("M23 6v.01"), "待機中", "発射"),
  igloo: thing("イグルー", inverted("M2 20a10 12 0 0 1 20 0Z", "M12 8v4M7 12h10M5 16h3M16 16h3", "12 15"), "留守", "在宅"),
  "toy-pinwheel": thing("かざぐるま", move({ r: 90, o: "12 9" }, filled("M12 9V2l5 3ZM12 9h7l-3 5ZM12 9v7l-5-3ZM12 9H5l3-5Z", "12 9")) + line("M12 16v6"), "止まっている", "回っている"),
  "hand-puppet": thing("指人形", circle(12, 6, 4) + line("M10.5 6h.01M13.5 6h.01") + filled("M8 11h8l5 3-1 3-4-1v6H8v-6l-4 1-1-3Z", "12 16"), "休演中", "公演中"),
  wagon: thing("荷車", filled("M3 8h15l-1 8H4Z", "10 12") + line("M18 9l4-5") + circle(7, 19, 2.5) + circle(14, 19, 2.5), "空", "積載中"),
  "snow-crystal": thing("雪の結晶", line("M12 2v20M3.5 7l17 10M20.5 7l-17 10") + draw("M9 3l3 3 3-3") + draw("M9 21l3-3 3 3") + draw("M4 11l3-2-1-4") + draw("M20 13l-3 2 1 4") + draw("M20 11l-3-2 1-4") + draw("M4 13l3 2-1 4"), "やんだ", "降雪中"),
};

export const moreAnimals = {
  "polar-bear": animal("しろくま", filled("M3 12c0-3 3-5 7-5h3c1-2 3-2 4 0l4 2v3l-3 2v6h-3v-4H9v4H5v-4c-1 0-2-2-2-4Z", "11 12") + line("M1 22h22")),};
