// 大工道具、家のこまごました物、理科の道具の追加分。書式は controls.mjs と同じ
import { disc, dot, dotted, draw, erase, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, turn } from "../parts.mjs";

const tool = (label, body, off = "片付け済み", on = "使用中") => [label, off, on, body];

export const toolchest = {
  "hex-key": tool("六角レンチ", line("M5 3v13a4 4 0 0 0 4 4h11") + move({ x: -1, y: -1 }, filled("M18 3l3.5 2v4L18 11l-3.5-2V5Z", "18 7")) + dot(18, 7, 0.1), "外した", "締めた"),
  chisel: tool("のみ", turn(45, "12 12", filledRect(9, 1, 6, 8, 1.5), line("M10 9v11l4 3V9"))),
  "hand-plane": tool("かんな", filled("M2 13h20v6H2Z", "12 16") + line("M10 13l4-8 3 1-3 7") + draw("M7 13c-3 0-5-2-4-5s4-2 4 0")),
  mallet: tool("木づち", turn(45, "12 12", filledRect(5, 2, 14, 8, 1), line("M12 10v12M8 2v8M16 2v8"))),
  "nail-gun": tool("くぎ打ち機", filled("M3 3h11v5h5v5h-5l-2 9H7l1-9H3Z", "9 8") + draw("M22 10.5h.01") + line("M12 17h3v-4"), "停止中", "打ち込み中"),
  "circular-saw": tool("丸のこ", ring(12, 14, 7) + line("M2 14h20M12 7 9 3H4M12 7h6v3") + filledCircle(12, 14, 2) + draw("M19 18l2 1") + draw("M16 21l1 2"), "停止中", "切断中"),
  "plumb-bob": tool("下げ振り", line("M5 2h14M12 2v9") + filled("M8 11h8v4l-4 7-4-7Z", "12 15"), "測る前", "垂直"),
  "paint-tray": tool("塗料の受け皿", line("M2 8h20l-3 12H5Z") + filled("M4 13h16l-1.8 7H5.8Z", "12 17") + line("M17 8l3-6"), "空", "塗料入り"),
  scraper: tool("へら", turn(45, "12 12", filledRect(10, 1, 4, 8, 1.5), line("M10 9 6 21h12L14 9")) + draw("M3 13h3")),
  "caulking-gun": tool("すき間埋めの道具", filledRect(6, 5, 13, 6, 1) + line("M19 8h4M6 8H1M6 11v9h4l1-9") + draw("M22 13v.01") + draw("M22 17v.01"), "待機", "充填中"),
  sawhorse: tool("作業用の馬", line("M2 7h20M6 7 3 21M6 7l4 14M18 7l-4 14M18 7l3 14M5 15h3M16 15h3") + show(filledRect(7, 2, 10, 5, 0.5)), "空き", "作業中"),
  "gas-mask": tool("防毒マスク", line("M4 10a8 8 0 0 1 16 0c0 4-2 7-4 9M4 10c0 4 2 7 4 9") + ring(8.5, 10, 2) + ring(15.5, 10, 2) + filledCircle(12, 18, 4), "外した", "着用中"),
  "work-light": tool("作業灯", filledRect(6, 3, 12, 8, 1.5) + line("M12 11v4M12 15l-6 7M12 15l6 7M8 19h8") + draw("M2 4l1 1") + draw("M2 10l1-1") + draw("M22 4l-1 1") + draw("M22 10l-1-1"), "消灯", "点灯"),
  "cable-reel": tool("電工ドラム", ring(11, 10, 8) + filledCircle(11, 10, 3) + line("M5 17l-2 4h16l-2-4") + draw("M19 10v5l3 1"), "巻き取り済み", "引き出し中"),
  "portable-generator": tool("発電機", rect(2, 8, 20, 11, 1.5) + line("M6 8V4h12v4M5 19v2M19 19v2") + hide(line("M12 13.5h.01")) + draw("M13 10l-3 4h4l-3 3M6 12v3M18 12v3"), "停止中", "発電中"),
  "concrete-block": tool("コンクリートブロック", rect(2, 6, 20, 12, 1) + filledRect(5, 9, 5, 6, 0.5) + filledRect(14, 9, 5, 6, 0.5), "未使用", "積み済み"),
  "steel-beam": tool("鉄骨", inverted("M4 2h16v5h-5v10h5v5H4v-5h5V7H4Z", "M12 9v6", "12 12"), "搬入前", "設置済み"),
};

export const homeware = {
  clothesline: tool("物干しざお", line("M2 4h20M2 4v17M22 4v17") + filled("M6 7h3a1.5 1.5 0 0 0 3 0h3l3 3-2 2-1-1v7H7v-7l-1 1-2-2Z", "11 12"), "干す前", "干している"),
  squeegee: tool("窓用の水切り", filledRect(3, 3, 18, 4, 1) + line("M12 7v14") + draw("M5 11v3") + draw("M19 11v3") + draw("M8 11v6")),
  "shower-curtain": tool("シャワーカーテン", line("M2 4h20M5 4v16") + erase("M9 4v16") + move({ x: 9 }, line("M10 4v16")) + draw("M10 4v16") + draw("M14.5 4v16") + draw("M3 20h18"), "開いている", "閉じている"),
  cushion: tool("クッション", inverted("M4 4c5 1 11 1 16 0-1 5-1 11 0 16-5-1-11-1-16 0 1-5 1-11 0-16Z", "M12 11.9v.2M9 9l1 1M15 9l-1 1M9 15l1-1M15 15l-1-1", "12 12"), "未使用", "使用中"),
  "photo-album": tool("写真アルバム", rect(4, 2, 17, 20, 2) + line("M8 2v20M1.5 7h4M1.5 17h4") + filledRect(11, 7, 7, 7, 0.5), "空のページ", "写真入り"),};

export const sciencePieces = {
  "bar-magnet": tool("棒磁石", rect(2, 8, 20, 8, 1) + line("M12 8v8") + show(line("M2 8h10v8H2Z")) + filledRect(2, 8, 10, 8, 0.5) + draw("M5 4a10 10 0 0 1 14 0") + draw("M5 20a10 10 0 0 0 14 0"), "離れている", "引き合う"),
  "horseshoe-magnet": tool("馬てい形磁石", line("M4 14V10a8 8 0 0 1 16 0v4M9 14v-4a3 3 0 0 1 6 0v4") + filledRect(4, 14, 5, 5, 0) + filledRect(15, 14, 5, 5, 0) + draw("M4 22.5h5") + draw("M15 22.5h5"), "弱い", "引き付けている"),
  gyroscope: tool("ジャイロ", ring(12, 12, 9.5) + line("M12 2.5v19") + move({ r: 55, o: "12 12" }, line("M5 12a7 3 0 0 0 14 0 7 3 0 0 0-14 0")) + filledCircle(12, 12, 1.5), "止まっている", "回っている"),
  chromosome: tool("染色体", line("M7 3c0 5 3 6 3 9s-3 4-3 9M17 3c0 5-3 6-3 9s3 4 3 9M10 12h4") + draw("M5 7h3") + draw("M16 7h3") + draw("M5 17h3") + draw("M16 17h3"), "未観察", "観察中"),
  neuron: tool("神経細胞", filledCircle(8, 9, 3.5) + line("M5 6 2 3M8 5.5V2M4.5 10 1.5 12M6 12l-2 4M11 11l6 5M17 16h4M17 16v5M17 16l4-3") + draw("M15 7l2-2") + draw("M18 9h2") + draw("M14 4V2"), "静止", "反応中"),
  seismograph: tool("地震計", line("M3 3v18h18") + hide(line("M6 12h15")) + draw("M6 12h2l1.5-3 2 7 2.5-12 2 11 1.5-3H21"), "静か", "揺れを検知"),
  "geiger-counter": tool("放射線測定器", rect(2, 9, 14, 12, 1.5) + line("M5 17a4 4 0 0 1 8 0M16 12h3V3") + hide(line("M9 17l-2-2")) + draw("M9 17l2.5-2.5") + draw("M22 2v3") + draw("M5 5h8"), "正常", "検知"),
  "crystal-cluster": tool("結晶", filled("M12 2l4 5v14H8V7Z", "12 13") + line("M8 13l-3-2-3 3v7h6M16 13l3-2 3 3v7h-6"), "原石", "結晶化"),
  "light-refraction": tool("光の屈折", line("M2 12h20M4 3l8 9") + hide(dotted("M12 12l8 9", 5)) + draw("M12 12l3 9") + line("M12 16v.01M12 20v.01M12 8v.01M12 4v.01"), "直進", "屈折"),
  "wave-interference": tool("波の干渉", dot(4, 12, 1.5) + dot(20, 12, 1.5) + line("M8 8a6 6 0 0 1 0 8M16 8a6 6 0 0 0 0 8") + draw("M11 5a10 10 0 0 1 0 14") + draw("M13 5a10 10 0 0 0 0 14"), "弱い", "重なり"),
  "cell-division": tool("細胞分裂", hide(ring(12, 12, 8)) + show(ring(6.7, 12, 4.7), ring(17.3, 12, 4.7)) + move({ x: -4.8 }, dot(11.5, 12, 1.6)) + move({ x: 4.8 }, dot(12.5, 12, 1.6)), "分裂前", "分裂後"),
  "orbit-path": tool("周回軌道", filledCircle(12, 12, 4) + dotted(disc(12, 12, 9.5), 16) + move({ r: 120, o: "12 12" }, dot(12, 2.5, 2)), "待機", "周回中"),
  "concave-lens": tool("凹レンズ", filled("M7 3h10c-4 6-4 12 0 18H7c4-6 4-12 0-18Z", "12 12") + line("M1.5 12h4") + draw("M18 12h4.5") + draw("M18 8l4-2") + draw("M18 16l4 2"), "通す前", "光を広げる"),
  "concave-mirror": tool("凹面鏡", line("M16 3a13 13 0 0 1 0 18") + line("M2 7h12M2 17h12") + draw("M17 7l-8 5") + draw("M17 17l-8-5") + filledCircle(7, 12, 1.5), "当てる前", "光を集める"),
  hydrometer: tool("比重計", line("M5 3v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3M5 10h14") + move({ y: -3 }, line("M12 4v7"), filled("M10 11h4v5a2 2 0 0 1-4 0Z", "12 14")), "沈む", "浮く"),};
