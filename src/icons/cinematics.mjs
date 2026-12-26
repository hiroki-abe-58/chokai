// 撮り方の一式。カメラの動き、画面に入れる範囲、見る高さ、光の来る向き、構図。書式は controls.mjs と同じ
import { box, disc, dotted, fill, filled, filledCircle, filledRect, knockout, line, rect, ring, turn } from "../parts.mjs";
import { sign } from "./lettered.mjs";

const moving = (label, camera, path, head, o) => [label, "固定", "動かす", camera + line(path) + filled(head, o)];
const ABOVE = filledRect(4, 2, 10, 8, 1.5) + line("M14 5l5-2v6l-5-2");
const BESIDE = filledRect(1, 8, 6, 8, 1.5) + line("M7 11l3-2v6l-3-2");
export const cameraMoves = {
  "camera-pan-right": moving("右へ首を振る", ABOVE, "M3 14c3 5 9 6 13 4", "M20 12l1 9-8-3Z", "18 17"),
  "camera-pan-left": moving("左へ首を振る", ABOVE, "M21 14c-3 5-9 6-13 4", "M4 12 3 21l8-3Z", "6 17"),
  "camera-truck-right": moving("右へ平行に動かす", ABOVE, "M3 18h11", "M14 14v8l7-4Z", "16 18"),
  "camera-truck-left": moving("左へ平行に動かす", ABOVE, "M21 18H10", "M10 14v8l-7-4Z", "8 18"),
  "camera-pedestal-up": moving("上へ持ち上げる", BESIDE, "M18 21V10", "M14 10h8l-4-7Z", "18 8"),
  "camera-pedestal-down": moving("下へ降ろす", BESIDE, "M18 3v11", "M14 14h8l-4 7Z", "18 16"),
  "camera-dolly-in": moving("被写体へ近づく", BESIDE, "M13 12h2M22 5v14", "M15 8v8l4-4Z", "16 12"),
  "camera-dolly-out": moving("被写体から離れる", BESIDE, "M19 12h-1M22 5v14", "M18 8v8l-4-4Z", "17 12"),
  "camera-orbit-right": moving("右まわりに回り込む", filledCircle(12, 12, 3), "M12 21a9 9 0 1 1 9-9", "M17 12h7l-4 6Z", "20 14"),
  "camera-orbit-left": moving("左まわりに回り込む", filledCircle(12, 12, 3), "M12 21a9 9 0 1 0-9-9", "M7 12H0l4 6Z", "4 14"),
  "camera-shake": ["手持ちで揺らす", "固定", "揺れる", filledRect(6, 7, 9, 10, 1.5) + line("M15 11l3-2v6l-3-2M3 7 2 9l1 3-1 3 1 2M21 5l1 2-1 1M21 19l1-2-1-1")],
};

const FRAME = box(2, 2, 20, 20, 2);
const shot = (label, figure) => [label, "未選択", "選択中", knockout(FRAME, figure, "12 12")];
export const shotSizes = {
  "shot-extreme-wide": shot("景色を広く入れる", disc(12, 11, 1.5) + box(11, 13, 2, 4, 0.5) + "M5 18h14v1H5Z"),
  "shot-full": shot("全身を入れる", disc(12, 6.5, 2) + "M9 10h6v5h-1v5h-4v-5H9Z"),
  "shot-knee": shot("ひざから上を入れる", disc(12, 7, 2.5) + "M8 11h8v6h-1v4H9v-4H8Z"),
  "shot-waist": shot("腰から上を入れる", disc(12, 8, 3) + "M7 21v-5a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v5Z"),
  "shot-bust": shot("胸から上を入れる", disc(12, 9, 4) + "M5 21a7 6 0 0 1 14 0Z"),
  "shot-eyes": shot("目もとだけを入れる", box(5, 8, 5, 1.6, 0.5) + box(14, 8, 5, 1.6, 0.5) + disc(7.5, 13, 2) + disc(16.5, 13, 2)),
};

const SUBJECT = ring(18, 9, 2.5) + line("M14 22v-3a4 4 0 0 1 8 0v3");
const angle = (label, camera, sight) => [label, "未選択", "選択中", SUBJECT + filled(camera, "5 12") + dotted(sight, 3)];
export const cameraHeights = {
  "angle-high": angle("高い位置から見下ろす", "M2 2h7v5H2Z", "M9 9l6 6"),
  "angle-eye-level": angle("目の高さで見る", "M2 7h7v5H2Z", "M12 10h4"),
  "angle-low": angle("低い位置から見上げる", "M2 17h7v5H2Z", "M10 15l5-4"),
};

const LIT = ring(12, 14, 6) + fill("M6 14a6 6 0 0 1 12 0Z", "12 11") + line("M8 2h8M12 2v2");
const lit = (way, label, deg) => [`light-from-${way}`, [label, "消灯", "点灯", turn(deg, "12 12", LIT)]];
export const lightWays = Object.fromEntries([
  lit("top", "真上からの光", 0), lit("top-right", "右上からの光", 45), lit("right", "右からの光", 90), lit("bottom-right", "右下からの光", 135),
  lit("bottom", "真下からの光", 180), lit("bottom-left", "左下からの光", 225), lit("left", "左からの光", 270), lit("top-left", "左上からの光", 315),
]);

const SCREEN = rect(2, 4, 20, 16, 2);
const composed = (label, body) => [label, "未選択", "選択中", SCREEN + body];
export const compositions = {
  "composition-center": composed("中央に置く構図", filled(disc(12, 12, 3), "12 12") + line("M12 4v2M12 18v2M2 12h3M19 12h3")),
  "composition-diagonal": composed("対角線の構図", line("M3 19 21 5") + fill("M3 19 21 5v13a1 1 0 0 1-1 1Z", "16 15")),
  "composition-triangle": composed("三角形の構図", filled("M12 8l5 8H7Z", "12 13")),
  "composition-symmetry": composed("左右対称の構図", line("M12 4v16") + filledRect(5.5, 8, 3, 8, 0.5) + filledRect(15.5, 8, 3, 8, 0.5)),
  "composition-frame": composed("額縁の構図", filledRect(7, 8, 10, 8, 1)),
  "composition-depth": composed("奥へ導く構図", filled("M4 20l6-9h4l6 9Z", "12 16")),
  "composition-sky": composed("空を広く取る構図", line("M2 15h20") + fill(box(2, 4, 20, 11, 2), "12 9")),
  "composition-ground": composed("地面を広く取る構図", line("M2 9h20") + fill(box(2, 9, 20, 11, 2), "12 15")),
};

export const clipLengths = Object.fromEntries([5, 8, 10, 15, 30, 60].map((s) => [`duration-${s}s`, sign(`長さ${s}秒`, `${s}S`, "未選択", "選択中")]));
export const gradientKinds = {
  "gradient-radial": ["円形グラデーション", "均一", "適用済み", ring(12, 12, 9.5) + dotted(disc(12, 12, 6.5), 12) + filled(disc(12, 12, 3), "12 12")],
  "gradient-angular": ["扇形グラデーション", "均一", "適用済み", ring(12, 12, 9.5) + line("M12 12V2.5M12 12l7-7M12 12h9.5") + fill("M12 12h9.5a9.5 9.5 0 0 1-19 0Z", "12 12")],
};
