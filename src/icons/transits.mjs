// 枠への出入り、重なりの上げ下げ、文字のそろえ方など、画面の細かな操作の追加分。書式は controls.mjs と同じ
import { disc, dotted, draw, erase, filled, filledCircle, filledRect, hide, line, move, rect, show, turn } from "../parts.mjs";

const control = (label, body, off = "オフ", on = "オン") => [label, off, on, body];

// 右上を基準に描き、回して残りの3方向を作る
const CORNERS = [["up-right", "右上", 0], ["down-right", "右下", 90], ["down-left", "左下", 180], ["up-left", "左上", 270]];
const corners = (prefix, icon) => Object.fromEntries(CORNERS.map(([side, ja, angle]) => [`${prefix}-${side}`, icon(ja, (...parts) => turn(angle, "12 12", ...parts))]));

const OPEN_BOX = "M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5";
const OPEN_RING = "M12 3A9 9 0 1 0 21 12";
const outward = move({ x: 3, y: -3 }, line("M10 14l8-8M12 6h6v6"));
const inward = move({ x: -3, y: 3 }, line("M21 3l-8 8M13 5v6h6"));

export const boxTransits = {
  ...corners("exit-box", (ja, aim) => control(`${ja}へ枠を出る`, aim(line(OPEN_BOX), outward), "枠の中", "枠の外")),
  ...corners("enter-box", (ja, aim) => control(`${ja}から枠に入る`, aim(line(OPEN_BOX), inward), "枠の外", "枠の中")),
  ...corners("exit-ring", (ja, aim) => control(`${ja}へ円を出る`, aim(line(OPEN_RING), outward), "円の中", "円の外")),
  ...corners("enter-ring", (ja, aim) => control(`${ja}から円に入る`, aim(line(OPEN_RING), inward), "円の外", "円の中")),
};

// 最終行だけ寄せ方が違う両端揃え
const justified = (label, last) => control(label, line(`M3 5h12M3 10h15M3 15h10${last}`) + draw("M15 5h6") + draw("M18 10h3") + draw("M13 15h8"), "不ぞろい", "両端揃え");

const layerSheet = (y) => `M12 ${y}l9 4-9 4-9-4Z`;

export const finePrint = {
  "justify-last-start": justified("両端揃えで最後の行は左", "M3 20h8"),
  "justify-last-center": justified("両端揃えで最後の行は中央", "M8 20h8"),
  "justify-last-end": justified("両端揃えで最後の行は右", "M13 20h8"),
  "layer-raise": control("重なりを一段上げる", line("M3 16l9 4 9-4") + move({ y: -4 }, filled(layerSheet(7), "12 11")) + line("M12 1v.01"), "元の段", "一段上"),
  "layer-lower": control("重なりを一段下げる", line("M3 8l9-4 9 4") + move({ y: 4 }, filled(layerSheet(8), "12 12")) + line("M12 23v-.01"), "元の段", "一段下"),
  "clock-ending": control("残り時間がわずか", dotted(disc(12, 12, 9.5), 16) + line("M12 7v5l3 2") + draw("M12 2.5a9.5 9.5 0 0 1 9.5 9.5"), "余裕あり", "まもなく終了"),
  "freeform-layout": control("自由な配置", filledRect(2, 3, 9, 7, 1) + rect(14, 2, 8, 11, 1) + rect(2, 14, 7, 8, 1) + filledRect(12, 16, 9, 6, 1), "決まった配置", "自由な配置"),
  "list-from-top": control("一覧を最初からやり直す", line("M3 5h18M3 12h7M3 19h7") + draw("M14 15a4 4 0 1 0 2-3") + draw("M13 11h4v-4"), "途中", "最初から"),
  "slider-pair": control("2本のつまみで調整", line("M2 8h20M2 16h20") + move({ x: 8 }, filledCircle(8, 8, 3)) + move({ x: -8 }, filledCircle(16, 16, 3)), "初期値", "調整済み"),
  "drag-from-corner": control("右下の角をつかんで広げる", hide(rect(3, 3, 11, 11, 1)) + show(rect(3, 3, 15, 15, 1)) + move({ x: 4, y: 4 }, filledRect(12, 12, 5, 5, 0.5)), "元の大きさ", "広げた"),
  "infinite-canvas": control("端のない作業面", filledRect(8, 8, 8, 8, 1) + draw("M12 5V1M10 3l2-2 2 2") + draw("M12 19v4M10 21l2 2 2-2") + draw("M5 12H1M3 10l-2 2 2 2") + draw("M19 12h4M21 10l2 2-2 2"), "固定", "広げられる"),
  "snap-to-pixel": control("ドットの升目に合わせる", dotted("M4 4h16", 5) + dotted("M4 12h4", 2) + dotted("M4 20h16", 5) + move({ x: -2, y: -2 }, filledRect(10, 10, 7, 7, 0.5)), "ずれている", "合っている"),
  "table-cell-merge": control("升をひとつにまとめる", rect(2, 4, 20, 16, 1.5) + line("M2 9h20") + erase("M9 9v11") + erase("M15 9v11") + show(line("M6 14h12")), "分かれている", "結合済み"),};
