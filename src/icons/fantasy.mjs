// ゲームと冒険。書式は controls.mjs と同じ
import {
  area, box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, ring, show, solid, star, turn,
} from "../parts.mjs";
import { BOOK_SHAPE } from "../shapes.mjs";

const item = (label, body, off = "未入手", on = "入手済み") => [label, off, on, body];
// 点で描いたハート。1点は2単位四方
const PIXEL_HEART = "M4 5h6v2h4V5h6v2h2v6h-2v2h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4v-2H2V7h2Z";

export const fantasy = {
  // 装備と道具
  sword: item("剣", turn(45, "12 12", filled("M9 14V4l3-4 3 4v10Z", "12 8"), line("M5 15h14M12 15v8"))),
  dagger: item("短剣", turn(45, "12 12", filled("M10 13V6l2-4 2 4v7Z", "12 9"), line("M7 14h10M12 14v5"), dot(12, 21, 1.5))),
  "magic-staff": item("魔法のつえ", line("M12 11v12") + filledCircle(12, 6, 3) + line("M6 4a6 6 0 0 0 6 7 6 6 0 0 0 6-7") + draw("M3 13l1-1") + draw("M21 13l-1-1")),
  potion: item("魔法の薬", line("M9 2h6M10 2v6M14 2v6") + knockout("M10 8h4l5 8c1 3-1 6-4 6H9c-3 0-5-3-4-6Z", disc(10, 17, 1.2) + disc(14, 15, 1), "12 17"), "空", "満タン"),
  "treasure-chest": ["宝箱", "閉じている", "開いている", move({ r: -18, o: "3 11" }, area("M3 11V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v3Z")) + filled("M3 13h18v8H3Z", "12 17") + line("M12 13v3"), true],
  "crystal-ball": item("水晶玉", inverted(disc(12, 10, 8), "M8 9a4 4 0 0 1 4-4", "12 10") + line("M6 21h12M8 18l-2 3M16 18l2 3"), "見えない", "見えた"),
  "magic-lamp": item("魔法のランプ", filled("M2 9c4 0 5 3 8 3h7c0 4-2 6-5 6H9c-4 0-4-6-7-9Z", "10 14") + line("M17 13c5 0 5-5 1-4M8 21h7M9 9h6l-3-3Z") + draw("M12 4V2"), "こする前", "こすった"),
  "spell-book": item("魔法書", knockout(BOOK_SHAPE, star(12.5, 9, 5) + box(7, 17, 10, 1.5, 0.7))),
  "treasure-map": item("宝の地図", line("M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM7 9v.01M9 12v.01M12 13v.01") + draw("M14 9l4 4") + draw("M18 9l-4 4")),
  bomb: ["爆弾", "不発", "点火", filled(disc(10, 14, 7.5), "10 14") + line("M15 8l2-2c1-1 3-1 3 1") + draw("M22 3l-1 1") + draw("M17 2v1") + draw("M23 8h-1")],
  horseshoe: item("幸運の馬てい", inverted("M3 3h6v9a3 3 0 0 0 6 0V3h6v9a9 9 0 0 1-18 0Z", "M6 7h.01M18 7h.01M12 18h.01M7 14h.01M17 14h.01", "12 17")),
  "knight-helmet": item("騎士のかぶと", knockout("M12 2c5 0 7 3 7 8v11l-7 1-7-1V10c0-5 2-8 7-8Z", "M7 10h10v2h-4v7h-2v-7H7Z"), "外す", "着ける"),

  // 敵と場所
  slime: ["スライム", "眠っている", "現れた", knockout("M12 2c1 4 9 7 9 13 0 4-4 6-9 6s-9-2-9-6C3 9 11 6 12 2Z", `${disc(9, 13, 1.3)}${disc(15, 13, 1.3)}M9 16h6a3 2 0 0 1-6 0Z`, "12 14")],
  cauldron: ["魔女の大鍋", "冷えている", "煮えたぎる", line("M3 8h18M7 20l-1 2M17 20l1 2") + filled("M5 8h14c3 6 0 12-5 12h-4C5 20 2 14 5 8Z", "12 14") + draw("M9 4h.01") + draw("M14 2h.01") + draw("M15 5h.01")],
  coffin: ["棺おけ", "閉じている", "目覚めた", inverted("M8 2h8l4 6-3 14H7L4 8Z", "M12 6v8M9 9h6", "12 11")],
  "dungeon-gate": ["地下迷宮", "閉ざされている", "入れる", area("M3 22V11a9 9 0 0 1 18 0v11Z") + move({ y: -8 }, line("M8 13v6M12 13v6M16 13v6M6 16h12")) + line("M1 22h22")],

  // 遊び方と成績
  "pixel-heart": ["残りの命", "空", "満タン", filled(PIXEL_HEART, "12 12")],
  "level-up": ["レベルアップ", "成長中", "上がった", filled("M12 2l8 8h-4v6H8v-6H4Z", "12 9") + line("M8 20h8")],
  "dice-20": ["20面ダイス", "振る前", "振った", inverted("M12 2l9 5v10l-9 5-9-5V7Z", "M12 7l5 8H7ZM12 3v4M4 7l8 0 8 0M7 15l-3 1M17 15l3 1")],
  "capsule-toy": ["カプセルトイ", "回す前", "出てきた", filled("M4 11a8 8 0 0 1 16 0Z", "12 8") + area("M4 11h16v11H4Z") + line("M8 16h3") + filledCircle(16, 17, 2)],
  "arcade-machine": ["ゲーム筐体", "空き", "対戦中", inverted("M6 2h12v9l3 4v7H3v-7l3-4Z", "M9 6h6v3H9ZM7 16h4M15 16h.01M18 16h.01")],
  joystick: ["ジョイスティック", "待機中", "操作中", filledRect(3, 15, 18, 6, 2) + move({ r: 20, o: "12 16" }, line("M12 15V9"), solid(disc(12, 5, 3.5)))],
  maze: ["迷路", "迷っている", "抜けた", line("M15 3H3v18h18V3M16 16V8H8v8h3") + hide(dot(12, 12, 1.5)) + show(dot(18, 4, 1.5))],
  bingo: ["ビンゴ", "あと1つ", "そろった", rect(3, 3, 18, 18, 2) + dot(7, 7, 1.5) + dot(12, 12, 1.5) + line("M17 7h.01M7 17h.01M12 7h.01M12 17h.01M7 12h.01M17 12h.01") + show(dot(17, 17, 1.5)) + draw("M6 6l12 12")],
  "tic-tac-toe": ["三目並べ", "対戦中", "勝負あり", line("M9 3v18M15 3v18M3 9h18M3 15h18") + dot(6, 6, 1.5) + dot(12, 12, 1.5) + show(dot(18, 18, 1.5)) + draw("M3 3l18 18")],
  dartboard: ["ダーツ", "投げる前", "命中", ring(11, 13, 9) + ring(11, 13, 4) + draw("M11 13l9-9") + draw("M17 7V4l3-3") + draw("M17 7h3l3-3")],

  // 宇宙
  "space-shuttle": ["スペースシャトル", "準備中", "打ち上げ", inverted("M12 1c3 3 4 6 4 9l4 6v3h-5l-1 2h-4l-1-2H4v-3l4-6c0-3 1-6 4-9Z", "M12 7v3M12 14v3", "12 12") + draw("M12 23v.01")],
  "lunar-lander": ["月面着陸船", "周回中", "着陸", inverted("M8 3h8l3 5-3 5H8L5 8Z", "M10 8h4", "12 8") + line("M8 13l-4 7M16 13l4 7M2 20h4M18 20h4M12 13v4")],
  rover: ["探査車", "待機中", "探査中", filledRect(4, 11, 14, 4, 1) + line("M8 11V6M5 5h6M18 12h3v-3") + filledCircle(5, 19, 2) + filledCircle(11, 19, 2) + filledCircle(17, 19, 2)],
  "space-station": ["宇宙ステーション", "無人", "滞在中", filledCircle(12, 12, 3) + line("M12 9V6M12 15v3M9 12H7M15 12h2") + rect(1, 7, 5, 10, 0.5) + rect(18, 7, 5, 10, 0.5) + line("M9 4h6M9 20h6")],
  "solar-system": ["太陽系", "停止中", "公転中", filledCircle(12, 12, 3.5) + ring(12, 12, 9) + move({ r: 135, o: "12 12" }, dot(12, 3, 2.5))],
  meteorite: ["いん石", "接近中", "落下", knockout(disc(9, 15, 7), disc(7, 13, 1.5) + disc(11, 17, 1.8), "9 15") + line("M14 6l5-4M18 10l4-4")],
};
