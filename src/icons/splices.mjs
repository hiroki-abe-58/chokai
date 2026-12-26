// 場面のつなぎ方と、色や画面の仕上げ。書式は controls.mjs と同じ
import { circle, dot, draw, erase, fill, filled, filledCircle, filledRect, hide, line, move, rect } from "../parts.mjs";
import { EYES, face } from "../shapes.mjs";

const SCREEN = rect(2, 4, 20, 16, 2);
const passage = (label, body) => [label, "切り替えなし", "適用済み", body];
export const sceneChanges = {
  "wipe-transition": passage("端から塗り替えて切り替え",fill("M12 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8Z", "2 12") + SCREEN + line("M12 4v16M15 12h4M17 10l2 2-2 2")),
  "slide-transition": passage("スライドで切り替え", rect(2, 4, 13, 16, 2) + line("M10 9l-3 3 3 3") + move({ x: -3 }, line("M19 4h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-1"))),
  "push-transition": passage("押し出して切り替え", line("M12 4v16M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6") + filled("M12 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8Z", "22 12") + line("M8 9l-3 3 3 3")),
  "iris-transition": passage("円で切り替え", SCREEN + filledCircle(12, 12, 4.5)),
  "clock-wipe": passage("時計回りのワイプ", SCREEN + filled("M12 12V7a5 5 0 1 1-5 5Z", "12 12")),
  "page-peel": passage("ページめくり", line("M22 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9") + filled("M22 11l-9 9v-7a2 2 0 0 1 2-2Z", "17 15")),
  "dissolve-transition": passage("溶けるように切り替え", SCREEN + dot(6, 8, 1.2) + dot(6, 12, 1.2) + dot(6, 16, 1.2) + dot(10, 10, 1.2) + dot(10, 14, 1.2) + dot(14, 12, 1.2) + draw("M14 8v.01M14 16v.01M18 8v.01M18 12v.01M18 16v.01")),
  "zoom-transition": passage("寄りながら切り替え", SCREEN + move({ s: 1.5, o: "12 12" }, rect(9, 10, 6, 4, 0.5)) + line("M3 5l3 2M21 5l-3 2M3 19l3-2M21 19l-3-2")),
};

const PICTURES = line("M2 4h7v6H2ZM15 4h7v6h-7Z");
export const soundCuts = {
  "j-cut": ["音を先に入れる", "同時", "音が先", line("M2 3h9v7H2ZM15 3h7v7h-7ZM2 14h4v7H2Z") + filledRect(10, 14, 12, 7, 1)],
  "l-cut": ["音を後まで残す", "同時", "音が残る", line("M2 3h7v7H2ZM13 3h9v7h-9ZM18 14h4v7h-4Z") + filledRect(2, 14, 12, 7, 1)],
  "match-cut": ["形をそろえてつなぐ", "ずれている", "そろえた", rect(2, 4, 9, 16, 1.5) + rect(13, 4, 9, 16, 1.5) + filledCircle(6.5, 12, 2.2) + filledCircle(17.5, 12, 2.2)],
  "slide-edit": ["隣を詰めて動かす", "元の位置", "動かした", line("M2 7h4v10H2M22 7h-4v10h4") + move({ x: 1.5 }, filledRect(9, 7, 4.5, 10, 0.5)) + line("M9 21h6M9 3h6")],
  "beat-sync": ["拍に合わせる", "ずれている", "合っている", line("M4 14v7M12 14v7M20 14v7M8 17v4M16 17v4") + filledRect(2, 3, 7, 7, 1) + filledRect(15, 3, 7, 7, 1)],
  "speed-curve": ["速さの曲線", "一定", "緩急つき", line("M3 3v18h18") + hide(line("M7 13h12")) + draw("M7 17c5 0 3-10 7-10s2 6 6 6")],
  "sound-cue": ["効果音の合図", "未配置", "配置済み", PICTURES + line("M9 7h6") + filled("M8 17h2l3-3v8l-3-3H8Z", "11 18") + draw("M16 16c1 1 1 3 0 4")],
};

export const finishing = {
  dehaze: ["かすみの除去", "かすみあり", "すっきり", line("M2 20l6-9 4 6 3-4 7 7Z") + erase("M3 4h11") + erase("M9 8h12")],
  "skin-smooth": ["肌をなめらかに", "元の肌", "なめらか", face("M8.5 15a5 5 0 0 0 7 0", EYES) + hide(dot(6.5, 12.5, 0.9), dot(17.5, 13, 0.9), dot(12, 6, 0.9))],
  "panorama-stitch": ["写真をつないで広く", "別々", "つないだ", rect(8, 5, 8, 14, 1) + move({ x: 3 }, line("M4 5H2v14h2")) + move({ x: -3 }, line("M20 5h2v14h-2"))],
  "hdr-merge": ["明暗の合成", "3枚", "合成済み", move({ x: 3, y: 3 }, line("M3 14V4a1 1 0 0 1 1-1h10")) + rect(8, 8, 13, 13, 1.5) + filledCircle(14.5, 14.5, 3)],
  "split-tone": ["明暗を別の色に", "単色", "二色", circle(12, 12, 9) + fill("M3 12a9 9 0 0 1 18 0Z", "12 12") + line("M3 12h18M8 16h.01M12 16h.01M16 16h.01")],
  "title-safe": ["文字が切れない範囲", "非表示", "表示", SCREEN + draw("M6 8h12v8H6Z") + line("M10 12h4")],
  "before-look": ["仕上がりの見比べ", "元の色", "仕上げ後", SCREEN + fill("M12 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8Z", "12 12") + line("M12 2v20")],
};
