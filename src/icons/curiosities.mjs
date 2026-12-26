// 街角、店先、遊び道具で抜けていたもの。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, box, circle, disc, dotted, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show, solid } from "../parts.mjs";

const thing = (label, off, on, body) => [label, off, on, body];

export const streetside = {
  barricade: thing("バリケード", "通れる", "封鎖中", inverted(box(2, 5, 20, 7, 1), "M8 5L5 12M14 5L11 12M20 5L17 12", "12 8.5") + line("M6 12v9M18 12v9M3 21h6M15 21h6")),
  "shop-awning": thing("店先の日よけ", "巻き取る", "広げる", line("M3 3h18M5 7v15M19 7v15") + show(solid("M3 3h18l1.5 9h-4L16 9.5 13.5 12h-3L8 9.5 5.5 12h-4Z"))),
  jukebox: thing("ジュークボックス", "待機", "演奏中", engraved("M4 22V10a8 8 0 0 1 16 0v12Z", "music", 12, 10, 1, "M8 17.5H16")),
  "disco-ball": thing("ミラーボール", "消灯", "回転中", line("M12 1v5") + inverted(disc(12, 14, 8), "M5 11H19M5 17H19M9 7V21M15 7V21", "12 14") + draw("M3 3l2 2") + draw("M21 3l-2 2")),
  "flag-signal": thing("手旗信号", "下ろす", "掲げる", filledCircle(12, 4, 2) + line("M12 9v7l-3 6M12 16l3 6") + move({ r: 75, o: "12 9" }, line("M12 9l-6 4"), block(2, 12, 5, 5, 0)) + move({ r: -75, o: "12 9" }, line("M12 9l6 4"), block(17, 12, 5, 5, 0))),
};

export const keepsakes = {
  "chest-freezer": thing("冷凍庫", "閉じる", "開ける", rect(2, 9, 20, 12, 2) + placedGlyph("snow", 12, 15, 0.9) + move({ r: -14, o: "3 5" }, line("M2 5h20"))),
  "desk-telephone": thing("固定電話", "受話器を置く", "通話中", move({ y: -1.5 }, solid("M4 4h16a2 2 0 0 1 2 2v3h-5V7H7v2H2V6a2 2 0 0 1 2-2Z")) + inverted("M6 12h12l3 9H3Z", "M9 15h.01M12 15h.01M15 15h.01M9 18h.01M12 18h.01M15 18h.01", "12 17")),
  toothpaste: thing("歯みがき粉", "ふたを閉じる", "絞り出す", line("M2 5v11") + engraved(box(2, 6, 13, 9, 1), "tooth", 8.5, 10.5, 0.75) + block(15, 8, 4, 5, 1) + draw("M21.5 10.5c1 4-2 4-2 7s2 3 0 4.5")),
  "embroidery-hoop": thing("刺しゅう枠", "下絵", "縫い上げる", block(10, 1, 4, 4, 1) + circle(12, 13.5, 8.5) + hide(dotted("M12 9L16 13.5L12 18L8 13.5Z", 8)) + show(placedGlyph("flower", 12, 13.5, 1.25))),
  raft: thing("いかだ", "帆を下ろす", "帆を張る", filledCircle(4.5, 17, 2.5) + filledCircle(12, 17, 2.5) + filledCircle(19.5, 17, 2.5) + line("M2 13h20M11 13V2") + show(solid("M12 2l8 9h-8Z")) + line("M2 22h20")),
  clown: thing("ピエロ", "出番前", "出演中", inverted(disc(12, 14, 7), "M9.5 12h.01M14.5 12h.01M9 16.5L11 18H13L15 16.5", "12 14") + solid("M12 .5l3.5 5.5h-7Z") + filledCircle(3.5, 12, 2) + filledCircle(20.5, 12, 2)),
  spear: thing("槍", "構える", "突く", move({ x: 1.5, y: -1.5 }, line("M3 21 13 11"), filled("M12 7 20.5 3.5 17 12 14 10Z", "16 8"))),
  "pirate-hat": thing("海賊の帽子", "脱ぐ", "かぶる", engraved("M2 18c2-1 2.5-4 3.5-8 1.5-7 11.5-7 13 0 1 4 1.5 7 3.5 8-6 3-14 3-20 0Z", "skull", 12, 12.5, 0.95)),
  blowtorch: thing("ガスバーナー(手持ち)", "消火", "点火", filledRect(3, 11, 8, 11, 2) + line("M7 11V6h6") + block(12, 4, 3, 4, 0) + show(placedGlyph("flame", 19.5, 5.5, 0.9))),
  "postage-stamp": thing("切手", "未使用", "消印", dotted("M3 3H21V21H3Z", 24) + rect(6, 6, 12, 12, 0) + placedGlyph("mountain", 12, 12, 0.8) + draw("M7 21c2-2 4 2 6 0s4 2 6 0")),
  "filing-cabinet": thing("書類キャビネット", "閉じる", "引き出す", rect(4, 2, 16, 20, 1) + line("M4 12h16M10 7h4") + move({ y: 1 }, filledRect(7, 15, 10, 4, 1))),
  "bamboo-copter": thing("竹とんぼ", "手に持つ", "飛ばす", move({ y: -4 }, line("M12 8v13"), filled("M12 7c-3-3-7-3-10-1 3 2 7 3 10 1Z", "7 6"), filled("M12 7c3-3 7-3 10-1-3 2-7 3-10 1Z", "17 6"))),
  "toy-drum": thing("でんでん太鼓", "鳴らす前", "鳴らす", line("M12 15v8") + inverted(disc(12, 9, 6), "M12 9h.01", "12 9") + move({ y: -5 }, filledCircle(3, 15, 1.7), filledCircle(21, 15, 1.7))),
  "spiral-line": thing("らせん", "短い", "伸びる", line("M12 12a2 2 0 0 1 4 0a4 4 0 0 1-8 0") + draw("M8 12a6 6 0 0 1 12 0a8 8 0 0 1-16 0a10 10 0 0 1 8-9.8")),
};
