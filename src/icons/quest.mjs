// ゲームの進み具合と道具、空想の生き物。書式は controls.mjs と同じ
import {
  box, disc, dot, draw, filled, filledCircle, filledRect, fiveStar, heart, inverted, knockout, line, rect, ring, turn,
} from "../parts.mjs";

const play = (label, body, off = "未達成", on = "達成") => [label, off, on, body];

export const quest = {
  // 進み具合
  "quest-log": play("依頼の一覧", inverted("M6 3h13v15a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3Z", "M14 7v5M14 16h.01", "14 12") + line("M6 3a3 3 0 0 0-3 3v2h6")),
  achievement: play("実績", inverted("M12 2l9 5v10l-9 5-9-5V7Z", "M8 12l3 3 5-6", "12 12")),
  leaderboard: play("順位表", filledRect(9, 9, 6, 12, 0.5) + rect(2, 13, 7, 8, 0.5) + rect(15, 15, 7, 6, 0.5) + filled(fiveStar(12, 4, 3), "12 4")),
  mana: play("魔力", filled("M12 2l6 8-6 12-6-12Z", "12 11") + line("M6 10h12") + draw("M3 4v3") + draw("M21 15v3"), "空", "満タン"),
  "inventory-bag": play("持ち物袋", inverted("M8 8h8l5 6v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4Z", "M9 15h6", "12 15") + line("M8 8 6 3h12l-2 5"), "空", "所持中"),
  respawn: play("復活", line("M4 10a8 8 0 1 1 0 5M4 4v6h6") + filled(heart(12, 12, 4), "12 12"), "待機中", "復活"),
  "game-over": play("ゲームオーバー", inverted(box(2, 4, 20, 16, 2), "M6 8l3 3M9 8l-3 3M15 8l3 3M18 8l-3 3M8 16h8", "12 12"), "続行中", "終了"),
  "save-point": play("記録地点", filled("M12 2l5 7-5 7-5-7Z", "12 9") + line("M4 17c0 6 16 6 16 0") + draw("M4 8v2") + draw("M20 8v2"), "未記録", "記録済み"),
  "skill-tree": play("技能の樹", filledCircle(12, 4, 2.5) + filledCircle(5, 12, 2.5) + filledCircle(19, 12, 2.5) + line("M10 6 7 10M14 6l3 4M5 15v4M19 15v4") + ring(5, 20, 1.5) + ring(19, 20, 1.5), "未習得", "習得済み"),
  "party-members": play("仲間", filledCircle(12, 6, 3) + ring(5, 9, 2) + ring(19, 9, 2) + filled("M7 21v-3a5 5 0 0 1 10 0v3Z", "12 18") + line("M2 19v-2a3 3 0 0 1 3-3M22 19v-2a3 3 0 0 0-3-3"), "一人", "結成済み"),

  // 装備と仕掛け
  armor: play("よろい", inverted("M7 3l5 3 5-3 4 4-2 4v10H5V11L3 7Z", "M12 10v7M9 13h6", "12 13"), "外す", "装備中"),
  "war-hammer": play("戦槌", turn(45, "12 12", filledRect(5, 1, 14, 8, 1) + line("M12 9v14")), "しまう", "構える"),
  "round-shield": play("丸盾", knockout(disc(12, 12, 9.5), disc(12, 12, 2.5) + disc(12, 6, 1) + disc(12, 18, 1) + disc(6, 12, 1) + disc(18, 12, 1), "12 12"), "しまう", "構える"),
  torch: play("たいまつ", filled("M12 2c1 4 5 4 5 8a5 5 0 0 1-10 0c0-3 3-4 5-8Z", "12 10") + line("M8 15h8l-2 7h-4Z"), "消えている", "燃えている"),
  "wizard-hat": play("魔法使いの帽子", inverted("M14 2l4 15H6l4-9Z", "M8 13h9", "12 11") + line("M2 21c0-3 20-3 20 0Z") + draw("M5 5v4") + draw("M3 7h4"), "脱ぐ", "かぶる"),
  rune: play("ルーン文字の石", inverted("M7 2h10l4 7-2 11-7 2-7-2L3 9Z", "M10 17V7l4 3-4 3", "12 12"), "眠っている", "発動中"),
  "warp-gate": play("転送門", filled("M12 4c4 0 6 4 6 9v8H6v-8c0-5 2-9 6-9Z", "12 14") + line("M3 21V12C3 6 7 1 12 1s9 5 9 11v9M1 21h22"), "閉じている", "開いている"),
  unicorn: play("ユニコーン", filled("M7 21c0-5 4-6 4-9l-4 1-3-3 6-5h4c5 1 7 8 5 16Z", "13 14") + line("M11 5 7 1") + dot(11, 9, 0.8)),
};
