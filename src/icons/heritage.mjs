// 和の暮らしと行事の道具、指の数の合図、端末の動かし方。書式は controls.mjs と同じ
import { box, draw, filled, filledCircle, inverted, line, move, rect } from "../parts.mjs";

const thing = (label, body, off = "未使用", on = "使用中") => [label, off, on, body];

export const heritage = {
  irori: thing("囲炉裏", line("M12 2v5M7 12a5 5 0 0 1 10 0") + filled("M6 12h12c0 3-2 5-4 5h-4c-2 0-4-2-4-5Z", "12 14") + line("M2 22l3-6M22 22l-3-6M2 22h20") + draw("M10 20v-.01") + draw("M14 20v-.01"), "消えている", "火が入っている"),
  byobu: thing("屏風", inverted("M2 6l5-3 5 3 5-3 5 3v12l-5 3-5-3-5 3-5-3Z", "M7 3v18M12 6v12M17 3v18", "12 12"), "未設置", "設置済み"),
  shimenawa: thing("しめ縄", filled("M2 4c5 4 15 4 20 0v4c-5 5-15 5-20 0Z", "12 8") + line("M7 12 5 15h4l-2 5M17 12l-2 3h4l-2 5M12 13v6"), "未設置", "飾っている"),
  kanzashi: thing("かんざし", line("M2 22 13 11") + filledCircle(16, 8, 4.5) + line("M20 11v3M16 13v3") + draw("M20 18v2") + draw("M16 20v2"), "外している", "挿している"),
  tetsubin: thing("鉄瓶", filled("M4 12h16c2 4 0 9-3 9H7c-3 0-5-5-3-9Z", "12 16") + line("M5 12a7 8 0 0 1 14 0M12 12v-2M20 14l3-3") + draw("M10 6V4") + draw("M14 6V4"), "さめている", "沸いている"),
  hachimaki: thing("はちまき", line("M5 8a7 7 0 0 1 14 0M5 13a7 7 0 0 0 14 0M9 15h.01M15 15h.01") + filled("M4 8h16v4H4Z", "12 10") + line("M20 9l3-2M20 11l3 2"), "気楽に", "気合い十分"),
  jubako: thing("重箱", filled(box(3, 9, 18, 5, 1) + box(3, 17, 18, 5, 1), "12 15") + line("M2 6h20M6 6V3h12v3"), "空", "詰めた"),
  kyusu: thing("急須", filled("M4 11h13c1 5-1 9-3 9H7c-2 0-4-4-3-9Z", "10 15") + line("M17 14h5M4 14l-3-3M7 11a4 4 0 0 1 7 0M10.5 8V6") + draw("M8 4V3") + draw("M13 4V3"), "空", "お茶が入っている"),
  "oni-mask": thing("鬼の面", line("M7 6 5 2M17 6l2-4") + inverted("M12 4c5 0 7 3 7 7 0 6-3 10-7 10S5 17 5 11c0-4 2-7 7-7Z", "M8 10l2 1M16 10l-2 1M9 15h6M10 15v2M14 15v2", "12 12"), "外している", "かぶっている"),
};

// 4本の指を左から順に、立てる(3)か折る(9)かで描く
const fingers = (count) => {
  const tops = Array.from({ length: 4 }, (_, i) => (i < count ? 4 : 11));
  const shape = tops.map((y, i) => `${i ? "V" : "M4 "}${y}a2 2 0 0 1 4 0`).join("") + "V17a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z";
  const gaps = tops.slice(1).map((y, i) => `M${8 + i * 4} ${Math.max(y, tops[i])}V14`).join("");
  return inverted(shape, gaps, "12 17");
};

export const fingerCounts = Object.fromEntries(
  ["one", "two", "three", "four"].map((word, i) => [`fingers-${word}`, [`指の合図で${i + 1}`, "未選択", "選択中", fingers(i + 1)]]),
);

const motion = (label, body, off = "停止", on = "操作中") => [label, off, on, body];

export const deviceMotions = {
  "tilt-device": motion("端末を傾ける", line("M3 22h18") + move({ r: 25, o: "12 19" }, rect(7, 3, 10, 16, 2), line("M11 16h2")), "まっすぐ", "傾けている"),
  "shake-device": motion("端末を振る", rect(7, 3, 10, 18, 2) + line("M11 18h2") + draw("M4 7 2 9l2 3-2 3 2 2") + draw("M20 7l2 2-2 3 2 3-2 2")),
  "three-finger-swipe": motion("3本指でスワイプ", filled(box(3, 10, 4, 11, 2) + box(10, 8, 4, 13, 2) + box(17, 10, 4, 11, 2), "12 15") + draw("M5 4h14") + draw("M16 1l3 3-3 3")),
  "edge-swipe": motion("画面の端からスワイプ", rect(6, 2, 15, 20, 3) + filledCircle(6, 12, 3) + draw("M11 12h6") + draw("M14 9l3 3-3 3")),
  "cursor-text": motion("文字用のカーソル", line("M9 3h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1M12 5v14M9 21h1a2 2 0 0 0 2-2 2 2 0 0 0 2 2h1") + draw("M3 12h5") + draw("M16 12h5"), "通常", "入力位置"),
  "cursor-blocked": motion("使えない場所のカーソル", filled("M3 2l11 5-5 2-2 5Z", "8 7") + line("M20.5 16.5A5 5 0 1 1 10.5 16.5A5 5 0 1 1 20.5 16.5") + draw("M12 13l7 7"), "操作可", "操作不可"),
  "rock-on": motion("ロックの合図", inverted("M4 5a2 2 0 0 1 4 0V11a2 2 0 0 1 4 0a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0V16a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z", "M8 11V14M12 11V14M16 11V14", "12 16"), "ひかえめ", "盛り上がる"),
};
