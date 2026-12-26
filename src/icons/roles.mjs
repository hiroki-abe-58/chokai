// 役割と職業。書式は controls.mjs と同じ
import {
  area, block, box, circle, disc, dot, draw, fill, filled, fiveStar, heart, hide, inverted, knockout, line, outline, rect, show, solid,
} from "../parts.mjs";
import { badge, CORNER_LOCK, CORNER_PEN } from "../shapes.mjs";

// 右下に別の印を置くために肩を欠いた人
const CUT_PERSON = circle(9, 8, 3.8) + line("M2.5 19.5a6.5 6.5 0 0 1 8-6.3");
export const SHOULDERS = line("M4.5 21.5a7.5 5.5 0 0 1 15 0");
// 帽子の下に見える顔。y は帽子の縁の高さ
export const chin = (y) => line(`M8.3 ${y}v1.2a3.7 3.7 0 0 0 7.4 0V${y}`);
const NURSE_CAP = "M7.5 8l1-5.5h7l1 5.5Z";
// 並んでいる人。x は中心
const standing = (x) => dot(x, 7, 2.2) + block(x - 2, 10.5, 4, 7.5, 1.7);
// 肩から上の小さな人。x y は頭の中心
const bust = (x, y) => dot(x, y, 2.1) + solid(`M${x - 2.5} ${y + 7.5}V${y + 5.5}a2.5 2.5 0 0 1 5 0v2Z`);

export const roles = {
  // アカウントの状態
  "user-lock": ["アカウントをロック", "利用できる", "ロック中", CUT_PERSON + CORNER_LOCK],
  "user-edit": ["プロフィールを編集", "閲覧のみ", "編集中", CUT_PERSON + CORNER_PEN],
  "user-clock": ["承認待ちの人", "待機なし", "承認待ち", CUT_PERSON + badge("M16.8 14.1v2.6l1.6 1")],
  "user-star": ["リーダー", "メンバー", "リーダー", CUT_PERSON + knockout(disc(16.8, 16.6, 4.7), fiveStar(16.8, 16.8, 3.3), "16.8 16.6")],
  "user-question": ["担当者", "未定", "決定", CUT_PERSON + hide(line("M14.8 14a2.3 2.3 0 1 1 3.3 2.1c-.8.4-1.1.8-1.1 1.5M17 20.7h.01")) + draw("M13.5 17.3l2.7 2.7 5-5.5")],

  // 働く人
  developer: ["エンジニア", "手が空いている", "開発中",
    circle(12, 5.8, 3.3) + inverted(box(5, 12, 14, 8.5, 1.5), "M10.2 14.5l-1.7 1.7 1.7 1.7M13.8 14.5l1.7 1.7-1.7 1.7", "12 16") + line("M2.5 20.5h19")],
  teacher: ["先生", "授業前", "授業中",
    rect(9.5, 3, 12, 9, 1.5) + dot(5, 9, 2.4) + solid("M1.5 20.5v-3a3.5 3.5 0 0 1 7 0v3Z") + line("M7.5 15l4-3M15.5 12v8.5M12 20.5h7") + draw("M13 7.5h5")],
  student: ["学生", "対象外", "対象", filled("M12 2l8.5 3.5L12 9 3.5 5.5Z", "12 5.5") + line("M20.5 5.5v4") + chin(8.3) + SHOULDERS],
  doctor: ["医師", "不在", "診療中", circle(12, 6.5, 4) + inverted("M4 21.5V20a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1.5Z", "M12 15.7v4M10 17.7h4", "12 18")],
  nurse: ["看護師", "不在", "勤務中", fill(NURSE_CAP + outline("M12 3.8v3M10.5 5.3h3", 1.4), "12 5") + area(NURSE_CAP) + chin(8) + SHOULDERS],
  "police-officer": ["警察官", "非番", "勤務中", filled("M5 5.3 12 2l7 3.3L17 9H7Z", "12 6") + chin(9) + SHOULDERS],
  "construction-worker": ["作業員", "休憩中", "作業中", filled("M7 8a5 5 0 0 1 10 0Z", "12 6") + line("M5 8.5h14M12 3V1.8") + chin(8.5) + SHOULDERS],
  chef: ["料理人", "準備中", "調理中", filled("M8.3 9V7a2.6 2.6 0 0 1 .3-5 3.8 3.8 0 0 1 6.8 0 2.6 2.6 0 0 1 .3 5v2Z", "12 5") + chin(9) + SHOULDERS],
  farmer: ["農家", "休み", "作業中", filled("M7.8 7.5C7.8 4 9.3 2 12 2s4.2 2 4.2 5.5Z", "12 5") + line("M3 7.5c5.5 1.7 12.5 1.7 18 0") + chin(9) + SHOULDERS],
  astronaut: ["宇宙飛行士", "地上", "船外活動中", circle(12, 9, 6.5) + filled(box(7.8, 6.5, 8.4, 5.5, 2.5), "12 9") + line("M5 21.5A7 5.5 0 0 1 8 17M19 21.5a7 5.5 0 0 0-3-4.5")],
  ninja: ["忍者", "見えている", "隠れている",
    fill(disc(12, 9.5, 6.5) + box(7.5, 7.5, 9, 4, 1.5), "12 9.5") + circle(12, 9.5, 6.5) + rect(7.5, 7.5, 9, 4, 1.5) + dot(10.3, 9.5, 0.9) + dot(13.7, 9.5, 0.9) +
    line("M18 6.5 21.5 4M18.4 7.7l3.3.8M5 21.5a7 4.5 0 0 1 14 0")],
  lecturer: ["講演者", "登壇前", "講演中", circle(12, 5.5, 3.3) + filled("M4.5 12.5h15l-2 8.5h-11Z", "12 17") + line("M17 12.5v-3")],

  // 人の集まり
  crowd: ["混雑状況", "空いている", "混雑中", bust(6, 14) + bust(18, 14) + show(bust(12, 14), bust(9, 4), bust(15, 4))],
  "waiting-line": ["待ち行列", "待ちなし", "行列あり", line("M2.5 21h19") + standing(4.7) + show(standing(12), standing(19.3))],
  pregnant: ["妊娠中", "対象外", "対象",
    circle(10, 4.5, 2.5) + line("M10 10c-2 0-3 1.2-3 3v3.5h2v5M10 10c1.7 0 2.5 1 2.9 2.3 2 .3 3.3 1.7 3.3 3.5s-1.5 3-3.2 3v2.7") + show(solid(heart(19, 7, 2.6)))],
};
