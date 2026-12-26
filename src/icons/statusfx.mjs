// ゲームの効果と進行、試合の進め方、避難の警戒レベル。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { spell } from "../lettering.mjs";
import { dot, draw, filled, filledCircle, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const play = (label, off, on, body) => [label, off, on, body];
/** 左に能力の絵、右に矢印。オフは下向き、オンで半回転して上を向く */
const boost = (label, glyph) =>
  play(label, "下がっている", "上がっている", placedGlyph(glyph, 6.8, 12, 1.3) + move({ r: 180, o: "19 12" }, line("M19 4.5v15M15.5 16l3.5 3.5 3.5-3.5")));

export const statusEffects = {
  "attack-power": boost("攻撃力の増減", "sword"),
  "guard-power": boost("防御力の増減", "shield"),
  "agility-power": boost("素早さの増減", "boots"),
  "life-regen": play("少しずつ回復", "通常", "回復中", filled("M9 20S2 15 2 9.5a3.7 3.7 0 0 1 7-1.5 3.7 3.7 0 0 1 7 1.5C16 15 9 20 9 20Z", "9 13") + draw("M19.5 3v6M16.5 6h6") + draw("M20 14v3M18.5 15.5h3")),
  dozing: play("眠りの状態", "起きている", "眠り", line("M2 14c2 3 5 4 8 4s6-1 8-4M4 17l-1.5 2M10 18.5V21M16 17l1.5 2") + draw("M13 9h4l-4 4h4") + draw("M18 2h4l-4 4.5h4")),};

export const matchFlow = {
  "tournament-bracket": play("勝ち抜き表", "組み合わせ", "決勝", line("M2 3h5v6H2M2 15h5v6H2") + draw("M7 6h6v12H7") + draw("M13 12h5") + show(dot(20, 12, 2)) + hide(ring(20, 12, 1))),
  "league-table": play("総当たり表", "開幕前", "結果あり", rect(2, 2, 20, 20, 1.5) + line("M8 2v20M2 8h20M15 8v14M8 15h14") + show(dot(18.5, 11.5, 1.5), dot(11.5, 18.5, 1.5)) + line("M2 2l6 6")),
  "tactics-board": play("作戦板", "白紙", "指示あり", rect(2, 3, 20, 16, 2) + ring(6.5, 14.5, 1.5) + line("M15 6.5l3 3M18 6.5l-3 3M12 19v3") + draw("M8.5 12.5C10 9 12 9 13 11")),
  "match-point": play("あと1点の場面", "接戦", "王手", rect(1, 5, 22, 14, 2) + line("M12 5v14M6.5 9v6") + hide(line("M16 9h3v6h-3Z")) + show(line("M16 9h3v6M16 12h3M16 15h3")) + draw("M4 22h16")),
  "player-swap": play("選手の交代", "出場中", "交代", filledCircle(7, 6, 3) + line("M2 17v-1a5 5 0 0 1 10 0v1") + draw("M17 14V3M14.5 5.5 17 3l2.5 2.5") + draw("M21 10v11M18.5 18.5 21 21l2-2")),
  "free-kick": play("直接ねらう一蹴り", "構える", "蹴る", ring(5, 18, 3) + line("M12 21v-6M15.5 21v-6M19 21v-6") + draw("M7 14C9 5 15 3 21 6M18 3l3 3-3 3")),};

export const questFlow = {
  "difficulty-level": play("難しさ", "易しい", "難しい", filled("M2 21l4-7 4 7Z", "6 18") + draw("M9 14l4-6 5 9") + draw("M15 9l3-5 4 13") + line("M1 21h22")),
  "versus-mode": play("対戦", "待機中", "対戦中", filledCircle(5, 6, 3) + filledCircle(19, 6, 3) + line("M1 20v-3a4 4 0 0 1 8 0v3M15 20v-3a4 4 0 0 1 8 0v3") + draw("M13 7l-2.5 5h3l-2.5 5")),
  "co-op-mode": play("協力して遊ぶ", "一人で", "協力中", filledCircle(7, 6, 3) + filledCircle(17, 6, 3) + line("M2 20v-3a5 5 0 0 1 5-5M22 20v-3a5 5 0 0 0-5-5") + draw("M8 17l2.5-3h3l2.5 3") + line("M12 14v.01")),
  "mini-map": play("小さな地図", "隠す", "表示", ring(12, 12, 10) + line("M12 5V2M19 12h3M12 19v3M5 12H2") + move({ r: 60, o: "12 12" }, filled("M12 8l3.5 8-3.5-2-3.5 2Z", "12 12"))),
};

const levels = [["1", "災害への心構え"], ["2", "避難の確認"], ["3", "高齢者などは避難"], ["4", "全員が避難"], ["5", "命を守る行動"]];
export const evacuationLevels = Object.fromEntries(
  levels.map(([level, act]) => [
    `alert-level-${level}`,
    play(`警戒レベル${level}(${act})`, "解除", "発令中", inverted("M12 1.5 23 21H1Z", spell(level, 12, 14.5, 1.2), "12 14")),
  ]),
);
