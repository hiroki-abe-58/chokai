// まだ無かった物を1つずつ描いたもの(昔の道具、暮らしの道具、建物まわり)。書式は controls.mjs と同じ
import { block, circle, dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const oldThings = {
  catapult: matter("投石機", "構えた", "放った", line("M2 21h20M6 21l6-9 6 9") + move({ r: 120, o: "12 12" }, line("M15 10 6 15") + filledCircle(4.5, 16, 2.5))),
  loom: matter("織り機", "糸だけ", "織っている", line("M3 2v20M21 2v20M3 4h18M3 20h18M8 4v16M12 4v16M16 4v16") + draw("M6 16h12") + draw("M6 12h12")),
  obelisk: matter("石の尖塔", "未訪問", "訪問済み", filled("M8 19 9.5 6 12 2l2.5 4L16 19Z", "12 12") + line("M4 21h16")),
  gravestone: matter("墓石", "参る前", "参った", inverted("M5 21V10a7 7 0 0 1 14 0v11Z", "M12 8v8M9 11h6", "12 14") + line("M2 21h20")),
  "stone-mill": matter("石うす", "止まっている", "挽いている", filledRect(4, 9, 16, 5, 1) + rect(2, 16, 20, 5, 1) + move({ x: -8 }, line("M17 9V4")) + line("M12 9V7")),
  "mortar-and-mallet": matter("餅つきのうす", "つく前", "ついている", filled("M3 12h12l-2 5 1 4H4l1-4Z", "9 17") + move({ r: -35, o: "22 11" }, line("M22 11 13 4") + block(8, 1, 5, 6, 1))),
  "weather-rooster": matter("風見鶏", "なぎ", "風あり", line("M12 14v8M7 22h10M12 17h6M16 15l2 2-2 2") + move({ r: 12, o: "12 13" }, filled("M4 4l3 3c2 2 5 2 7 0l2-4 4 2-2 2c0 4-2 6-6 6s-7-3-8-9Z", "12 9"))),
  "belt-buckle": matter("ベルトの留め金", "外れた", "留めた", rect(6, 5, 12, 14, 2) + line("M1 9h5M1 15h5M18 9h5M18 15h5") + move({ r: 40, o: "7 12" }, line("M7 12l8-7"))),
};

export const homeThings = {
  "boiler-tank": matter("給湯のボイラー", "停止中", "燃焼中", rect(4, 2, 16, 17, 3) + line("M8 19v3M16 19v3M9 6h6") + filled("M12 8c5 3.5 4 8.5 0 8.5S7 11.5 12 8Z", "12 13")),
  "cereal-bowl": matter("シリアル", "盛る前", "牛乳入り", filled("M2 12h20a10 9 0 0 1-20 0Z", "12 16") + circle(7, 7, 2) + circle(13, 5, 2) + circle(18, 8, 1.5)),
  "pottery-kiln": matter("陶芸の窯", "冷めている", "焼いている", line("M3 21v-7a9 9 0 0 1 18 0v7Z") + filled("M8 21v-4a4 4 0 0 1 8 0v4Z", "12 19") + line("M17 6V2h3v7")),
  radiator: matter("放熱器", "切", "暖房中", line("M4 11v10M8 11v10M12 11v10M16 11v10M20 11v10M4 13h16M4 19h16") + draw("M7 7c-1.5-2 1.5-3 0-5") + draw("M12 7c-1.5-2 1.5-3 0-5") + draw("M17 7c-1.5-2 1.5-3 0-5")),
  "recliner-chair": matter("リクライニングチェア", "起こした", "倒した", filledRect(7, 12, 10, 4, 1) + move({ r: -30, o: "8 15" }, line("M6 14V4")) + move({ r: -75, o: "17 15" }, line("M18 15v6")) + line("M12 16v4M8 21h8")),
  sombrero: matter("つばの広い帽子", "脱いだ", "かぶった", filled("M7 13c1-6 2-10 5-10s4 4 5 10Z", "12 9") + line("M1 12c1 6 5 8 11 8s10-2 11-8")),
  "tightrope-walk": matter("綱渡り", "立ち止まる", "渡っている", dot(12, 3, 2) + line("M12 7v7M12 14l-2 5M12 14l2 5M1 21h22") + move({ r: 30, o: "12 9" }, line("M3 12 21 6"))),
  "manhole-cover": matter("マンホール", "ふさいだ", "開けた", line("M2 17a10 4 0 1 0 20 0a10 4 0 1 0-20 0Z") + move({ x: 3, y: -8, r: 0 }, filled("M5 17a7 2 0 1 0 14 0a7 2 0 1 0-14 0Z", "12 17"))),
  "bamboo-blind": matter("すだれ", "巻き上げた", "下ろした", line("M2 3h20") + line("M4 7h16") + draw("M4 11h16") + draw("M4 15h16") + draw("M4 19h16") + line("M8 3v4M16 3v4") + draw("M8 7v12") + draw("M16 7v12")),
  "water-gate": matter("水門", "閉じた", "開いた", line("M3 2v19M21 2v19M3 4h18") + move({ y: -7 }, filledRect(6, 9, 12, 9, 0.5)) + line("M2 21c3-1.5 5 1 8 0s6 1 12 0")),
  "scaffold-frame": matter("建物の足場", "組む前", "組んだ", line("M4 2v20M20 2v20M4 6h16M4 14h16") + draw("M4 14 20 6") + draw("M4 22 20 14")),
};
