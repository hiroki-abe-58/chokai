// 人の動きと姿勢。書式は controls.mjs と同じ
import { dot, draw, filled, filledCircle, filledRect, line, move, rect } from "../parts.mjs";

const pose = (label, body, off = "休憩中", on = "活動中") => [label, off, on, body];
const head = (x, y) => filledCircle(x, y, 2.5);

export const moves = {
  running: pose("走る", head(16, 4) + line("M14 9l-4 5 4 2v6M10 14l-6 1M14 9l-5-1-3 3M14 9l2 4h4") + draw("M2 5h5") + draw("M1 19h5")),
  jumping: pose("跳ぶ", move({ y: -3 }, head(12, 6), line("M12 10v5M12 15l-4 4M12 15l4 4M12 11 6 8M12 11l6-3")) + line("M5 22h14")),
  dancing: pose("踊る", move({ r: 14, o: "12 21" }, head(12, 4), line("M12 8v6M12 14l-4 7M12 14l5 3-2 4M12 9l-6 1-2-4M12 9l6 2 2-4")) + draw("M3 14v2") + draw("M21 14v2")),
  sitting: pose("座る", line("M5 10v11M5 18h9M14 18v3") + move({ x: -2, y: 2 }, head(12, 3), line("M12 7v7h5v5M12 10h4")), "座る前", "座っている"),
  "yoga-pose": pose("ヨガ", head(12, 4) + line("M12 8v6M12 10l-7 4M12 10l7 4") + filled("M3 20c3-6 15-6 18 0Z", "12 18")),
  hiking: pose("山歩き", head(12, 4) + line("M12 8v6l-3 7M12 14l3 3v4M12 9l5 3M19 9v12") + filled("M5 8h4v7H5Z", "7 11")),
  "climbing-stairs": pose("階段を上る", line("M2 22h5v-4h5v-4h5v-4h5") + move({ x: 5, y: -4 }, head(8, 5), line("M8 9v3l-2 3M8 12l2 2")), "1階", "2階"),
  "weight-lifting": pose("重量挙げ", move({ y: -4 }, line("M3 8h18"), filledRect(3, 5, 3, 6, 0.5), filledRect(18, 5, 3, 6, 0.5)) + dot(12, 11, 2) + line("M8 8l1 6h6l1-6M10 14l-2 8M14 14l2 8"), "構え", "挙げた"),
  "reading-person": pose("読書する人", head(12, 5) + line("M4 21v-4a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v4") + filled("M12 16c-1-1-3-1-5-1v5c2 0 4 0 5 1 1-1 3-1 5-1v-5c-2 0-4 0-5 1Z", "12 18"), "休憩中", "読書中"),
  "push-cart": pose("台車を押す", head(5, 5) + line("M5 9v6l-2 6M5 15l3 6M5 10l5 2M10 10l2 8h9") + filledRect(13, 9, 7, 6, 0.5) + dot(13, 21, 1.2) + dot(20, 21, 1.2), "空", "運搬中"),
  hugging: pose("抱き合う", head(7, 5) + head(17, 5) + line("M3 21v-7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7M9 15h6") + draw("M12 4v.01") + draw("M12 7v.01"), "離れている", "一緒"),
  "phone-user": pose("スマートフォンを使う人", head(9, 5) + line("M3 21v-4a5 5 0 0 1 5-5h2l4 3") + filledRect(14, 9, 7, 11, 1.5), "未使用", "使用中"),
  "restroom-men": pose("男性用", head(12, 4) + filled("M8 9h8v7h-2v6h-4v-6H8Z", "12 15"), "空き", "使用中"),
  "restroom-women": pose("女性用", head(12, 4) + filled("M10 9h4l4 8h-4v5h-4v-5H6Z", "12 15"), "空き", "使用中"),
  "fitting-room": pose("試着室", rect(3, 3, 18, 18, 1) + move({ x: -6 }, line("M15 3v18")) + dot(12, 9, 2) + line("M9 17v-2a3 3 0 0 1 6 0v2"), "空き", "使用中"),
};
