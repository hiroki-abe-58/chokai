// 街のお店と施設。書式は controls.mjs と同じ
import {
  box, disc, dot, draw, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, ring, solid,
} from "../parts.mjs";

const spot = (label, body, off = "閉まっている", on = "開いている") => [label, off, on, body];
// ひさしの付いた店構え。看板の印 sign は (12, 5) 付近、店の中は y=11〜21
const shop = (inside) => filled("M4 3h16l2 7H2Z", "12 7") + line("M4 10v11h16V10") + inside;

export const town = {
  // お店
  cafe: spot("カフェ", shop(line("M8 14h6v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2ZM14 14h1a1 1 0 0 1 0 2h-1"))),
  bakery: spot("パン屋", shop(line("M8 18v-3a2 2 0 0 1 1-3h6a2 2 0 0 1 1 3v3Z"))),
  bookstore: spot("本屋", shop(line("M12 14v5M12 14c-1-1-3-1-4-1v5c1 0 3 0 4 1 1-1 3-1 4-1v-5c-1 0-3 0-4 1Z"))),
  "ramen-stall": spot("屋台", filled("M3 3h18l1 6H2Z", "12 6") + line("M4 9v9M20 9v9M2 14h20M6 18h12") + filledCircle(7, 20, 1.5) + filledCircle(17, 20, 1.5)),
  izakaya: spot("居酒屋", inverted("M8 5h8c3 2 4 4 4 7s-1 5-4 7H8c-3-2-4-4-4-7s1-5 4-7Z", "M9 10h6M12 10v6M9 16h6", "12 12") + line("M9 2h6M12 2v3M9 22h6"), "準備中", "営業中"),
  "game-center": spot("ゲームセンター", inverted(box(2, 8, 20, 13, 2), "M7 13v4M5 15h4M15 13h.01M18 16h.01","12 14") + line("M5 8l3-5h8l3 5")),

  // 遊ぶ・見る
  zoo: spot("動物園", filled("M12 12c3 0 5 3 5 5s-2 3-5 3-5-1-5-3 2-5 5-5Z", "12 16") + filledCircle(5, 11, 2) + filledCircle(9, 6, 2) + filledCircle(15, 6, 2) + filledCircle(19, 11, 2)),
  aquarium: spot("水族館", rect(2, 3, 20, 15, 1.5) + filled("M6 11c2-4 7-4 9 0-2 4-7 4-9 0ZM15 11l3-2v4Z", "11 11") + line("M4 18v3M20 18v3")),
  stadium: spot("スタジアム", line("M2 8v9c0 5 20 5 20 0V8M7 12v8M17 12v8M12 12v9") + filled("M2 8c0-5 20-5 20 0s-20 5-20 0Z", "12 8")),
  "movie-theater": spot("映画館の座席", filledRect(3, 3, 18, 8, 1) + [5, 12, 19].map((x) => line(`M${x - 2} 21v-4a2 2 0 0 1 4 0v4`)).join(""), "上映前", "上映中"),
  observatory: spot("天文台", filled("M3 14a9 9 0 0 1 18 0Z", "12 10") + line("M3 14v7h18v-7M12 14 18 4M10 21v-3h4v3")),
  "roller-coaster": spot("ジェットコースター", line("M2 21c3 0 4-14 9-14s4 9 11 9M6 15v6M11 7v14M16 14v7M21 16v5") + move({ x: 8, y: 5 }, solid(box(8, 2, 5, 3, 1))), "待機中", "走行中"),

  // 生活とインフラ
  supermarket: spot("スーパー", inverted("M3 5h18v7H3Z", "M7 8h10", "12 8") + line("M4 12v9h16v-9M10 21v-5h4v5")),
  "parking-garage": spot("立体駐車場", inverted("M2 8l10-6 10 6v13H2Z", "M10 18V9h3a2 2 0 0 1 0 5h-3", "12 13"), "満車", "空車"),
  "control-tower": spot("管制塔", filled("M5 4h14l-2 7H7Z", "12 7") + line("M9 11l-1 11h8l-1-11M12 4V1M3 22h18")),
  windmill: spot("風車", filled("M10 13h4l3 9H7Z", "12 18") + move({ r: 45, o: "12 9" }, line("M12 9 6 3M12 9l6-6M12 9l6 6M12 9l-6 6")) + dot(12, 9, 2), "止まっている", "回っている"),
  pagoda: spot("五重塔", filled("M12 2l6 5H6Z", "12 5") + filled("M7 10h10l3 4H4Z", "12 12") + line("M9 7v3M15 7v3M8 14v7M16 14v7M4 21h16"), "閉門", "開門"),
  "city-hall": spot("市役所", inverted("M2 9l10-6 10 6v12H2Z", "M7 12v6M12 12v6M17 12v6", "12 13")),
  nursery: spot("保育園", knockout("M2 10l10-7 10 7v11H2Z", heart(12, 14, 4), "12 13")),
  "public-bath": spot("銭湯", line("M4 21V8h16v13M2 8l4-5h12l4 5") + draw("M9 17c-2-2 2-2 0-5") + draw("M12 17c-2-2 2-2 0-5") + draw("M15 17c-2-2 2-2 0-5") + line("M2 21h20"), "準備中", "営業中"),
  "bus-stop": spot("バス停", inverted(disc(8, 7, 5.5), "M5 7h6", "8 7") + line("M8 13v9M4 22h8") + rect(15, 8, 7, 9, 1) + line("M17 12h3"), "未到着", "到着"),
  "taxi-stand": spot("タクシー乗り場", filledRect(8, 2, 8, 4, 1) + line("M4 18H2v-4l4-2 2-4h8l2 4 4 2v4h-2M9 18h6M6 12h12") + ring(6, 18, 2) + ring(18, 18, 2), "空車なし", "空車あり"),
};
