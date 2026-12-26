// 景色、髪型、身だしなみの道具、見やすさの設定。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show, turn } from "../parts.mjs";
import { SCAN_FRAME } from "../shapes.mjs";

const scene = (label, body, off = "未訪問", on = "訪問済み") => [label, off, on, body];
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0-${rx * 2} 0Z`;
const tulip = (cx, cy) => `M${cx - 3} ${cy - 3}l1.5 1.5L${cx} ${cy - 4}l1.5 2.5L${cx + 3} ${cy - 3}v3a3 3 0 0 1-6 0Z`;

export const panoramas = {
  "mountain-range": scene("山なみ", line("M1 17l5-8 3 4M15 12l3-4 5 9") + filled("M4 20 12 5l8 15Z", "12 16")),
  "palm-island": scene("南の島", line("M13 15c0-5-1-7-3-9M10 6C8 4 5 4 3 6M10 6c2-2 5-2 7 0M10 6C8 7 6 8 6 11M10 6c3 0 5 2 5 4M2 21h20") + filled("M5 18c2-4 12-4 14 0Z", "12 17") + show(dot(20, 5, 2.5))),
  wetland: scene("湿原", filled(box(6, 3, 4, 7, 2) + box(14, 5, 4, 7, 2), "12 8") + line("M8 10v8M16 12v6M4 11v7M20 9v9") + draw("M2 21h20")),
  cairn: scene("石積みの目印", filled(oval(12, 19, 8, 2.5) + oval(12, 13, 6, 2.5) + oval(12, 7.5, 4, 2), "12 13") + line("M12 3h.01")),
  "flower-field": scene("花畑", filled(tulip(5, 11) + tulip(12, 7) + tulip(19, 11), "12 9") + line("M5 14v6M12 10v10M19 14v6M2 20h20")),
  "scenic-viewer": scene("観光望遠鏡", filled("M5 5h11l4-2v10l-4-2H5a3 3 0 0 1 0-6Z", "12 8") + line("M11 11v10M7 21h8"), "開始前", "見ている"),
  "cable-bridge": scene("斜張橋", filledRect(10, 2, 4, 19, 1) + line("M1 17h9M14 17h9M10 5 2 17M10 10l-4 7M14 5l8 12M14 10l4 7"), "通行止め", "通行可"),
  "limestone-cave": scene("鍾乳洞", filled("M2 3h20v3h-3l-2 6-2-6h-2l-2 8-2-8H7L5 10 4 6H2Z", "12 6") + filled("M3 21l4-4 3 3 3-1 4-4 4 6Z", "12 20")),
  "railway-bridge": scene("鉄橋", line("M2 11h20M3 11v10M12 11v10M21 11v10M3 21l9-10 9 10") + filledRect(5, 3, 14, 5, 1.5), "通過前", "通過中"),
  "bamboo-grove": scene("竹林", inverted(box(2, 2, 4, 20, 1) + box(10, 2, 4, 20, 1) + box(18, 2, 4, 20, 1), "M2 8h4M2 15h4M10 6h4M10 13h4M10 18h4M18 9h4M18 16h4", "12 12")),
};

const style = (label, hair, face = "") => [label, "未選択", "選択中", line(`M7 12v2a5 5 0 0 0 10 0v-2M10 14h.01M14 14h.01${face}`) + filled(hair, "12 7")];

export const hairstyles = {
  "short-hair": style("短い髪", "M5 13V9a7 7 0 0 1 14 0v4l-2-1c-2 0-3-1-4-3-1 2-4 3-6 3Z", "M8 21h8"),
  "long-hair": style("長い髪", "M3 21V10a9 9 0 0 1 18 0v11h-4v-9c-2 0-4-1-5-3-1 2-3 3-5 3v9Z"),
  "bob-cut": style("ボブの髪", "M3 16V10a9 9 0 0 1 18 0v6h-4v-5H7v5Z", "M9 21h6"),
  ponytail: style("ひとつ結び", "M5 12V9a7 7 0 0 1 13-3c4 0 5 5 3 11-2-2-2-5-2-8v3H5Z", "M8 21h8"),
  "twin-tails": style("ふたつ結び", `M6 11V9a6 6 0 0 1 12 0v2Z${oval(3.5, 13, 2, 5)}${oval(20.5, 13, 2, 5)}`, "M9 21h6"),
  "hair-bun": style("お団子の髪", `M5 12V11a7 7 0 0 1 14 0v1Z${disc(12, 2.5, 2)}`, "M8 21h8"),
  "curly-hair": style("巻き髪", "M7 12a3 3 0 0 1-3 3 3 3 0 0 1-1-5 3 3 0 0 1 2-5 4 4 0 0 1 7-2 4 4 0 0 1 7 2 3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-3-3c-3 0-4-1-5-2-1 1-2 2-5 2Z", "M9 22h6"),
};

const care = (label, body, off = "未使用", on = "使用中") => [label, off, on, body];

export const groomingGear = {
  eyeshadow: care("アイシャドウ", rect(2, 4, 20, 12, 2) + filled(disc(7, 10, 2) + disc(12, 10, 2) + disc(17, 10, 2), "12 10") + line("M5 20h14")),
  "face-roller": care("美顔ローラー", filled(disc(6, 6, 4) + disc(18, 6, 4), "12 6") + line("M8.8 8.8 12 12l3.2-3.2M12 12v10")),
  "nail-file": care("爪やすり", turn(45, "12 12", inverted(box(9, 1, 6, 22, 3), "M12 6h.01M12 10h.01M12 14h.01M12 18h.01", "12 12"))),
  hairpin: care("ヘアピン", line("M5 21V7a4 4 0 0 1 8 0v3l-2 2 2 2-2 2 2 2v2") + draw("M18 3c3 6 3 12 0 18"), "外している", "留めている"),
  "dental-floss": care("デンタルフロス", inverted(box(3, 9, 13, 12, 3), "M7 15h5", "9 15") + line("M12 9V5h4") + draw("M16 5c5-2 7 3 4 5s-2 5 1 6")),
  "makeup-pouch": care("化粧ポーチ", inverted("M4 10h16l2 9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z", "M7 14h10", "12 15") + line("M8 10V5l3-2v7M14 10V5h3v5"), "閉じている", "持参中"),
  "vanity-mirror": care("照明つきの鏡", line("M7 3h10v12H7ZM12 15v5M7 21h10M11 9l3-3") + line("M3 4h.01M3 9h.01M3 14h.01M21 4h.01M21 9h.01M21 14h.01") + show(...[4, 9, 14].flatMap((y) => [dot(3, y, 2.2), dot(21, y, 2.2)])), "消灯", "点灯"),
  "face-steamer": care("美顔スチーマー", filled("M5 21c-1-6 1-9 7-9s8 3 7 9Z", "12 17") + line("M9 12l1-3h4l1 3") + draw("M8 5V3") + draw("M12 5V2") + draw("M16 5V3"), "停止中", "蒸気が出ている"),
  "razor-blade": care("替刃", inverted("M3 7h3l2 1h8l2-1h3v10h-3l-2-1H8l-2 1H3Z", "M7 12h2M12 12h.01M15 12h2", "12 12")),
};

const setting = (label, body, off = "オフ", on = "オン") => [label, off, on, body];

export const readability = {
  "captions-size": setting("字幕を大きくする", rect(2, 4, 20, 16, 3) + hide(line("M10 16h4")) + show(line("M6 9h12M6 15h12"))),
  "captions-position": setting("字幕の位置", rect(2, 4, 20, 16, 3) + move({ y: -8 }, line("M7 16h10")), "下", "上"),
  "voice-control": setting("声で操作", filledRect(4, 2, 6, 10, 3) + line("M1 11a6 6 0 0 0 9 5M7 17v4") + filled("M13 12l9 4-4 1.5L16 22Z", "17 17")),
  "eye-tracking": setting("視線で操作", SCAN_FRAME + filled(`M5 12c3-6 11-6 14 0-3 6-11 6-14 0Z${disc(12, 12, 2)}`, "12 12")),
  "head-tracking": setting("頭の向きで操作", filledCircle(12, 9, 4) + line("M6 21a6 5 0 0 1 12 0") + draw("M5 6 2 9l3 3") + draw("M19 6l3 3-3 3")),
  "tactile-guide": setting("誘導の点字ブロック", inverted(box(3, 3, 18, 18, 2), "M8 7v10M12 7v10M16 7v10", "12 12"), "未設置", "設置済み"),
  "tactile-warning": setting("警告の点字ブロック", inverted(box(3, 3, 18, 18, 2), "M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01", "12 12"), "未設置", "設置済み"),
  "service-dog": setting("補助犬", filled("M2 11l3-4h3l2 3h8l3-3v4l-1 2v8h-3v-5h-6v5H8v-7L6 13H3Z", "12 12") + draw("M12 10l3-6h4"), "待機", "同伴中"),
  "hearing-loop": setting("聞こえの支援設備", line("M4 10a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0M7 10a2 2 0 0 1 4 0") + draw("M16 15h6") + draw("M19 15v6"), "なし", "あり"),
  ostomate: setting("オストメイト対応", dot(12, 4, 2.5) + inverted("M8 9h8a3 3 0 0 1 3 3v9H5v-9a3 3 0 0 1 3-3Z", "M12 12v6M9 15h6", "12 15"), "なし", "あり"),
  "sound-recognition": setting("音を聞き分ける", SCAN_FRAME + line("M8 12h.01M12 12h.01M16 12h.01") + draw("M12 8v8") + draw("M8 10v4") + draw("M16 10v4")),
  "one-handed-mode": setting("片手モード", rect(5, 2, 14, 20, 3) + filledRect(10, 11, 9, 11, 2)),
};
