// 秒数・倍速・音量・明るさ・罫線・道案内など、段階や向きを揃えた基本の組。書式は controls.mjs と同じ
import { box, circle, disc, draw, fill, filled, filledCircle, filledRect, hide, inverted, line, outline, rect } from "../parts.mjs";
import { spell } from "../lettering.mjs";

const REPLAY = "M3 13A9 9 0 1 0 5.5 6.8L3 9M3 4v5h4";
const FORWARD = "M21 13A9 9 0 1 1 18.5 6.8L21 9M21 4v5h-4";
const seek = (label, arrow, seconds) => {
  const digits = spell(String(seconds), 12, 13.5, 0.9);
  return [label, "そのまま", "移動した", line(arrow) + fill(disc(12, 13, 6.5) + outline(digits), "12 13") + hide(line(digits))];
};
const seekBy = (name, label, arrow) =>
  [5, 10, 15, 30].map((seconds) => [`${name}-${seconds}`, seek(`${seconds}秒${label}`, arrow, seconds)]);

const speed = (times) => [`${times}倍速`, "標準", "適用中", inverted(box(1, 4, 22, 16, 8), spell(`${times}X`, 12, 12, 1.6), "12 12")];
const shutter = (seconds) =>
  [`${seconds}秒後に撮影`, "オフ", "オン", line("M9 2h6M12 2v3M19 5l1 1") + inverted(disc(12, 14, 8.5), spell(String(seconds), 12, 14, seconds < 10 ? 1.4 : 1.1), "12 14")];

const SPEAKER = filled("M3 9h4l5-5v16l-5-5H3Z", "7 12");
const volume = (label, waves) => [label, "未選択", "選択中", SPEAKER + line(waves)];

// 光の線が段階ごとに増えて伸びる太陽
const sun = (label, r, rays) => [label, "未選択", "選択中", filledCircle(12, 12, r) + line(rays)];

export const playbackSteps = {
  ...Object.fromEntries([...seekBy("replay", "戻る", REPLAY), ...seekBy("forward", "進む", FORWARD)]),
  ...Object.fromEntries([2, 3, 4, 8].map((times) => [`speed-${times}x`, speed(times)])),
  "volume-low": volume("音量を小さく", "M16 9.5a4 4 0 0 1 0 5"),
  "volume-medium": volume("音量を中くらいに", "M15.5 9.5a4 4 0 0 1 0 5M18.5 6.5a8 8 0 0 1 0 11"),
  "volume-down": volume("音量を下げる", "M16 12h6"),
  "volume-up": volume("音量を上げる", "M16 12h6M19 9v6"),
};
export const shutterTimers = Object.fromEntries([3, 5, 10].map((seconds) => [`timer-${seconds}`, shutter(seconds)]));
export const lightLevels = {
  "brightness-low": sun("暗め", 3.5, "M12 5h.01M12 19h.01M5 12h.01M19 12h.01M7 7h.01M17 7h.01M7 17h.01M17 17h.01"),
  "brightness-medium": sun("ふつうの明るさ", 4, "M12 4V3M12 21v-1M4 12H3M21 12h-1M6.3 6.3l-.7-.7M18.4 18.4l-.7-.7M17.7 6.3l.7-.7M5.6 18.4l.7-.7"),
  "brightness-high": sun("明るめ", 5, "M12 4V1M12 23v-3M4 12H1M23 12h-3M6 6 4 4M20 20l-2-2M18 6l2-2M4 20l2-2"),
};

// 引く場所だけを帯で、ほかは点で示す罫線
const DOTS = [3, 7.5, 12, 16.5, 21];
const grid = (keep) => line(DOTS.flatMap((y) => DOTS.map((x) => [x, y])).filter(([x, y]) => (x % 9 === 3 || y % 9 === 3) && keep(x, y)).map(([x, y]) => `M${x} ${y}h.01`).join(""));
const border = (label, band, keep) => [label, "なし", "あり", filledRect(...band, 1) + grid(keep)];
export const borderSides = {
  "border-top": border("上の罫線", [3, 3, 18, 4], (_, y) => y > 9),
  "border-bottom": border("下の罫線", [3, 17, 18, 4], (_, y) => y < 15),
  "border-left": border("左の罫線", [3, 3, 4, 18], (x) => x > 9),
  "border-right": border("右の罫線", [17, 3, 4, 18], (x) => x < 15),
  "border-horizontal": border("横の罫線", [3, 10, 18, 4], (_, y) => y < 6 || y > 18),
  "border-vertical": border("縦の罫線", [10, 3, 4, 18], (x) => x < 6 || x > 18),
};

const guide = (label, arrow) => [label, "この先", "いまここ", inverted(box(2, 2, 20, 20, 4), arrow, "12 12")];
export const turnGuides = {
  "guide-straight": guide("直進の案内", "M12 18V6M8 10l4-4 4 4"),
  "guide-left": guide("左折の案内", "M17 18V10H7M11 6 7 10l4 4"),
  "guide-right": guide("右折の案内", "M7 18V10H17M13 6l4 4-4 4"),
  "guide-slight-left": guide("斜め左の案内", "M14 18V13L8 7M8 12V7h5"),
  "guide-slight-right": guide("斜め右の案内", "M10 18V13l6-6M16 12V7h-5"),
  "guide-sharp-left": guide("鋭く左へ曲がる案内", "M16 18V7L8 15M8 10v5h5"),
  "guide-sharp-right": guide("鋭く右へ曲がる案内", "M8 18V7l8 8M16 10v5h-5"),
  "guide-u-left": guide("左へ引き返す案内", "M16 18V10A4 4 0 0 0 8 10V16M5 13l3 3 3-3"),
  "guide-u-right": guide("右へ引き返す案内", "M8 18V10A4 4 0 0 1 16 10V16M13 13l3 3 3-3"),
  "guide-fork": guide("二手に分かれる案内", "M12 18V13L7 7M7 11V7h4M12 13l5-6M17 11V7h-4"),
  "guide-ramp-left": guide("左の側道へ入る案内", "M16 18V6M16 14 8 7M8 12V7h5"),
  "guide-ramp-right": guide("右の側道へ入る案内", "M8 18V6M8 14l8-7M16 12V7h-5"),
  "guide-merge": guide("合流の案内", "M12 18V6M8 10l4-4 4 4M7 18l5-5"),
  "guide-dead-end": guide("行き止まりの案内", "M12 18V8M7 7h10"),
};

const PERSON_HEAD = (x, y) => circle(x, y, 2);
const posture = (label, ...parts) => [label, "未選択", "選択中", parts.join("")];
export const seatPostures = {
  "seat-upright": posture("背もたれを起こす", PERSON_HEAD(10, 4), line("M10 9v6h6v6M10 11h5"), filled("M3 6h3v11h7v4H3Z", "3 21")),
  "seat-recline": posture("背もたれを倒す", PERSON_HEAD(8, 5), line("M9 9l3 6h6l2 5"), filled("M2 7l4 10h8v4H4L2 15Z", "2 21")),
  "seat-flat": posture("座席を平らにする", PERSON_HEAD(5, 9), line("M9 8h6l6 3v1H9Z"), filledRect(2, 15, 20, 4, 1)),
};

const direction = (label, lines, arrow) => [label, "未選択", "選択中", line(lines) + draw(arrow)];
export const readingDirections = {
  "text-ltr": direction("左から右へ書く", "M3 4h18M3 9h10M3 14h14", "M3 20h17M17 17l3 3-3 3"),
  "text-rtl": direction("右から左へ書く", "M3 4h18M11 9h10M7 14h14", "M21 20H4M7 17l-3 3 3 3"),
  "text-downward": direction("上から下へ書く", "M20 3v18M15 3v10M10 3v14", "M4 3v17M1 17l3 3 3-3"),
};

export const galleryViews = {
  "view-carousel": posture("横に送って見る", filledRect(7, 4, 10, 16, 1), line("M3 7v10M21 7v10")),
  "view-agenda": posture("大きく1件ずつ見る", filledRect(3, 3, 18, 8, 1), rect(3, 14, 18, 7, 1)),
  "view-stream": posture("帯で並べて見る", filledRect(3, 3, 18, 5, 1), line("M3 13h18M3 17h18M3 21h18")),
  "view-featured": posture("1件を大きく見る", filledRect(3, 3, 18, 11, 1), rect(3, 17, 5, 4, 1), rect(10, 17, 4, 4, 1), rect(16, 17, 5, 4, 1)),};
