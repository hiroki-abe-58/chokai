// 図面で使う記号と向き、紙面の設定。上から見た形で描く。書式は controls.mjs と同じ
import { box, disc, fill, filled, filledRect, inverted, knockout, line, move, rect, solid, turn } from "../parts.mjs";
import { spell } from "../lettering.mjs";

const plan = (label, body, off = "未配置", on = "配置済み") => [label, off, on, body];
export const planSymbols = {
  "plan-door": plan("片開きの戸の図記号", line("M2 20h3M19 20h3") + filled("M5 20V6a14 14 0 0 1 14 14Z", "9 16"), "閉", "開"),
  "plan-double-door": plan("両開きの戸の図記号", line("M2 18h1M21 18h1") + filled("M3 18V9a9 9 0 0 1 9 9Z", "6 15") + filled("M21 18V9a9 9 0 0 0-9 9Z", "18 15"), "閉", "開"),
  "plan-sliding-door": plan("引き違い戸の図記号", rect(2, 7, 12, 4, 0.5) + filledRect(10, 14, 12, 4, 0.5), "閉", "開"),
  "plan-window": plan("窓の図記号", line("M2 5v14M22 5v14M2 12h20") + filledRect(5, 9, 14, 6, 0.5)),
  "plan-stairs": plan("階段の図記号", rect(2, 4, 20, 10, 1) + line("M7 4v10M12 4v10M17 4v10") + move({ sx: -1, o: "12 19" }, line("M3 19h18M18 16l3 3-3 3")), "下り", "上り"),
  "plan-toilet": plan("便器の図記号", rect(6, 2, 12, 5, 1) + filled("M8 10h8v5a4 7 0 0 1-8 0Z", "12 15")),
  "plan-bathtub": plan("浴槽の図記号", rect(2, 5, 20, 14, 2) + knockout("M5.5 8.5H15a3.5 3.5 0 0 1 0 7H5.5Z", disc(8.5, 12, 1), "12 12")),
  "plan-sink": plan("流し台の図記号", rect(2, 4, 20, 16, 1) + filled(box(6, 10, 12, 6, 2), "12 13") + line("M12 4v3")),
  "plan-bed": plan("寝台の図記号", rect(4, 2, 16, 20, 2) + line("M8 6h8") + fill("M4 10h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z", "12 16") + line("M4 10h16")),
  "plan-table": plan("食卓の図記号", filled(disc(12, 12, 5), "12 12") + line("M9 3h6M9 21h6M3 9v6M21 9v6")),
  "plan-closet": plan("収納の図記号", inverted(box(2, 5, 20, 14, 1), "M7 9v6M12 9v6M17 9v6", "12 12"), "空", "使用中"),
  "plan-column": plan("柱の図記号", filledRect(8, 8, 8, 8, 0.5) + line("M2 12h6M16 12h6M12 2v6M12 16v6")),
};

// 丸から外へ突き出た矢じりが、部屋の向く方角を指す。文字は回さない
const facing = (way, ja, deg, word) => {
  const [x, y] = [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)].map((n) => Math.round(n * 15) / 10);
  const cx = 12 - x, cy = 12 - y;
  return [`facing-${way}`, [`${ja}向き`, "未選択", "選択中", inverted(disc(cx, cy, 7.5), spell(word, cx, cy, word.length > 1 ? 0.9 : 1.4), `${cx} ${cy}`) + turn(deg, "12 12", line("M9 3l3-2 3 2"))]];
};
export const roomFacings = Object.fromEntries([
  facing("north", "北", 0, "N"), facing("north-east", "北東", 45, "NE"), facing("east", "東", 90, "E"), facing("south-east", "南東", 135, "SE"),
  facing("south", "南", 180, "S"), facing("south-west", "南西", 225, "SW"), facing("west", "西", 270, "W"), facing("north-west", "北西", 315, "NW"),
]);

const paper = (label, body, off = "未設定", on = "設定済み") => [label, off, on, body];
export const pageSetups = {
  "page-portrait": paper("縦向きの紙", inverted(box(5, 2, 14, 20, 2), spell("A", 12, 12, 1.4), "12 12"), "未選択", "選択中"),
  "page-landscape": paper("横向きの紙", inverted(box(2, 5, 20, 14, 2), spell("A", 12, 12, 1.4), "12 12"), "未選択", "選択中"),
  "page-two-up": paper("1枚に2ページ", rect(2, 4, 20, 16, 2) + filledRect(5.5, 8, 5, 8, 0.5) + filledRect(13.5, 8, 5, 8, 0.5)),
  "page-margins": paper("紙の余白", rect(4, 2, 16, 20, 2) + filledRect(8, 6, 8, 12, 0.5)),  "page-booklet": paper("冊子にして印刷", line("M12 4v16") + filled("M12 4 3 2v16l9 2Z", "8 11") + line("M12 4l9-2v16l-9 2")),
};

// 文字の並ぶ向き。A を傾け、進む方へ矢印を添える
const turned = (label, deg, arrow, head, o) => [label, "適用前", "適用済み", turn(deg, "9 9", line("M4 14 9 4l5 10M6 11h6") + fill("M9 4l3.5 7h-7Z", "9 9")) + line(arrow) + filled(head, o)];
export const textTurns = {
  "text-rotate-up": turned("文字を上へ向ける", -90, "M19 21V9", "M15 9h8l-4-6Z", "19 7"),
  "text-rotate-down": turned("文字を下へ向ける", 90, "M19 3v12", "M15 15h8l-4 6Z", "19 17"),
};

const pane = (label, half, x, y) => [label, "出勤", "休み", rect(3, 4, 18, 17, 2) + line("M8 2v4M16 2v4M3 21 21 4") + solid(disc(x, y, 1.5)) + fill(half, `${x} ${y}`)];
export const halfDays = {
  "half-day-morning": pane("午前だけ休む", "M3 21V6a2 2 0 0 1 2-2h16Z", 8, 10),
  "half-day-afternoon": pane("午後だけ休む", "M3 21h16a2 2 0 0 0 2-2V4Z", 16, 16),
};
