// 和の道具と文化。書式は controls.mjs と同じ
import {
  box, circle, disc, draw, fill, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, turn,
} from "../parts.mjs";

const thing = (label, body, off = "しまってある", on = "使用中") => [label, off, on, body];

export const wafu = {
  // 武具と面
  katana: thing("刀", turn(45, "12 12", filled("M10 14V3l4-2v13Z", "12 8") + line("M7 14h10M12 14v8")), "さやの中", "抜いた"),
  shuriken: thing("手裏剣", move({ r: 90, o: "12 12" }, knockout("M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z", disc(12, 12, 1.8))), "構えている", "投げた"),
  "noh-mask": thing("能面", knockout("M12 2c5 0 7 4 7 9 0 6-3 11-7 11s-7-5-7-11c0-5 2-9 7-9Z", "M7 10h4v1.5H7ZM13 10h4v1.5h-4ZM10 16h4v2h-4ZM8 6h2v1.5H8ZM14 6h2v1.5h-2Z"), "外す", "着ける"),

  // 住まいと店先
  noren: thing("のれん", line("M2 4h20") + inverted("M4 4h16v14H4Z", "M9 8v10M15 8v10", "12 10"), "準備中", "営業中"),
  andon: thing("あんどん", rect(6, 3, 12, 16, 1) + line("M6 8h12M6 14h12M8 19v3M16 19v3") + fill("M6 8h12v6H6Z", "12 11"), "消灯", "点灯"),
  kokeshi: thing("こけし", circle(12, 6, 4) + inverted("M8 11h8l1 11H7Z", "M9 15h6M9 18h6", "12 16") + line("M10 6h.01M14 6h.01"), "飾る前", "飾った"),
  furoshiki: thing("ふろしき", filled("M5 11h14c2 4 2 7 0 10H5c-2-3-2-6 0-10Z", "12 16") + line("M12 11C8 10 6 7 7 3c3 1 5 4 5 8 0-4 2-7 5-8 1 4-1 7-5 8Z"), "広げた", "包んだ"),
  "sake-barrel": thing("酒だる", inverted("M4 4h16l-1 16H5Z", "M4 9h16M5 15h14M12 11v2", "12 12"), "開く前", "鏡開き"),
  zabuton: thing("ざぶとん", filled("M4 4c4 2 12 2 16 0-2 4-2 12 0 16-4-2-12-2-16 0 2-4 2-12 0-16Z") + line("M12 11v2M11 12h2")),

  // 身に着ける
  geta: thing("げた", inverted("M5 3h14a2 2 0 0 1 2 2v3H3V5a2 2 0 0 1 2-2Z", "M12 5h.01", "12 6") + line("M7 8v7M17 8v7") + draw("M4 19h6") + draw("M14 19h6"), "脱ぐ", "履く"),
  tabi: thing("足袋", inverted("M8 3h8v11l5 4v3h-9l-1-2-1 2H6v-6l2-3Z", "M12 6h4M12 9h4", "12 13"), "脱ぐ", "履く"),
  magatama: thing("勾玉", knockout("M13 3a7 7 0 0 1 6 8c0 6-5 10-12 10 3-2 4-4 4-6-3 0-5-2-5-5 0-4 3-7 7-7Z", disc(12.5, 9.5, 1.8), "13 11"), "外す", "着ける"),

  // 文化と遊び
  haniwa: thing("はにわ", knockout("M12 2a5 5 0 0 1 5 5v5h3V8h2v7h-5v7H7v-6H3v-5h2v2h2V7a5 5 0 0 1 5-5Z", disc(10, 7, 0.9) + disc(14, 7, 0.9) + disc(12, 10, 1), "12 13"), "埋まっている", "発掘された"),
  "matcha-bowl": thing("抹茶", filled("M3 9h18c0 6-3 10-6 10H9c-3 0-6-4-6-10Z", "12 14") + line("M9 22h6") + draw("M9 6V4") + draw("M15 6V4"), "点てる前", "点てた"),
  chasen: thing("茶せん", filled("M8 13h8v7a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z", "12 17") + line("M8 13C6 9 6 5 7 2M16 13c2-4 2-8 1-11M12 13V2M7 7h10")),
  makimono: thing("巻物", rect(6, 5, 12, 14, 0.5) + filledRect(3, 3, 3, 18, 1.5) + filledRect(18, 3, 3, 18, 1.5) + draw("M10 9h4") + draw("M10 13h4"), "閉じている", "開いている"),
  temari: thing("てまり", inverted(disc(12, 12, 9.5), "M12 3v18M4 8l16 8M4 16l16-8"), "飾る前", "飾った"),
  hanafuda: thing("花札", knockout(box(5, 2, 14, 20, 2), `${disc(14, 8, 2.5)}M7 20v-7c5 0 9 2 10 7Z`), "裏", "表"),
  ikebana: thing("生け花", filled("M5 17h14l-3 5H8Z", "12 19") + line("M12 17V8M12 14c-4 0-6-3-7-6M12 12c3 0 5-2 6-5") + filledCircle(12, 5, 2.5) + filledCircle(5, 6, 1.5), "生ける前", "生けた"),
  mikoshi: thing("おみこし", filled("M12 3l8 5H4Z", "12 6") + rect(7, 8, 10, 7, 0.5) + line("M2 18h20M7 15v3M17 15v3M12 3V1") + draw("M5 21h.01") + draw("M12 21h.01") + draw("M19 21h.01"), "待機中", "担いでいる"),
  "mount-fuji": ["富士山", "くもり", "晴れ", line("M2 20C6 17 8 10 9 5h6c1 5 3 12 7 15Z") + filled("M9 5h6l2 6-2 1-1-1-2 2-2-2-1 1-2-1Z", "12 8")],
};
