// 枠の中に記号を1つ置いた、ボタンや状態表示の基本形。書式は controls.mjs と同じ
import { box, disc, fill, fiveStar, heart, hide, inverted, knockout, line, outline, solid } from "../parts.mjs";
import { BADGE_SHAPE, percent, SHIELD_SHAPE } from "../shapes.mjs";

// 記号の呼び名と、(12, 12) を中心にした線
const LINES = {
  plus: ["プラス", "M12 8v8M8 12h8"],
  minus: ["マイナス", "M8 12h8"],
  check: ["チェック", "M8 12l3 3 5-6"],
  x: ["バツ", "M9 9l6 6M15 9l-6 6"],
  alert: ["感嘆符", "M12 7v6M12 17h.01"],
  help: ["疑問符", "M9.5 9A2.5 2.5 0 1 1 12 12V13M12 17h.01"],
  info: ["情報", "M12 11v6M12 7h.01"],
  equal: ["イコール", "M8 10h8M8 14h8"],
  slash: ["斜線", "M8 16l8-8"],
  more: ["三点", "M8 12h.01M12 12h.01M16 12h.01"],
  menu: ["三本線", "M8 8h8M8 12h8M8 16h8"],
  code: ["コード", "M10 8l-4 4 4 4M14 8l4 4-4 4"],
  terminal: ["入力待ち", "M8 8l4 4-4 4M13 16h4"],
  parking: ["P", "M10 17V7h3A3 3 0 0 1 13 13H10"],
  power: ["電源", "M12 7v4M9 8.5A5 5 0 1 0 15 8.5"],
  activity: ["脈拍", "M6 12h3l2-5 3 10 2-5h2"],
};
// 塗りで描く記号
const SOLIDS = {
  play: ["再生", "M10 8l6 4-6 4Z"],
  pause: ["一時停止", "M8 8h3v8H8ZM13 8h3v8h-3Z"],
  stop: ["停止", "M8 8h8v8H8Z"],
  dot: ["点", disc(12, 12, 3)],
  user: ["人", `${disc(12, 9, 2.5)}M7 17a5 4 0 0 1 10 0Z`],
  heart: ["ハート", heart(12, 12.5, 4.5)],
  star: ["星", fiveStar(12, 12.3, 5)],
  bolt: ["稲妻", "M13 6l-6 7h4l-1 5 7-7h-4Z"],
  percent: ["パーセント", percent(12, 12)],
  bookmark: ["しおり", "M9 7h6v10l-3-2-3 2Z"],
};

const framed = (name, frame, shape, marks, extra = "") =>
  Object.fromEntries(marks.map((mark) => {
    const [label, d] = LINES[mark] ?? SOLIDS[mark];
    const draw = LINES[mark] ? inverted : knockout;
    return [`${name}-${mark}`, [`${frame}に${label}`, "未選択", "選択中", draw(shape, d, "12 12") + extra]];
  }));

// 輪郭が破線の四角。オンで中が塗られる
const DASHES = line("M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2M12 3h.01M12 21h.01M3 12h.01M21 12h.01");
const dashed = (marks) =>
  Object.fromEntries(marks.map((mark) => {
    const [label, d] = LINES[mark] ?? SOLIDS[mark];
    const [hole, plain] = LINES[mark] ? [outline(d), line(d)] : [d, solid(d)];
    return [`dashed-${mark}`, [`破線の枠に${label}`, "未選択", "選択中", fill(box(3, 3, 18, 18, 3) + hole, "12 12") + DASHES + hide(plain)]];
  }));

export const framedMarks = {
  ...framed("circle", "丸", disc(12, 12, 9.5), [
    "check", "x", "plus", "minus", "alert", "equal", "slash", "more", "menu", "code", "parking", "power", "activity",
    "pause", "stop", "dot", "user", "heart", "star", "bolt", "percent", "bookmark",
  ]),
  ...framed("square", "四角", box(2.5, 2.5, 19, 19, 3), [
    "check", "x", "plus", "minus", "alert", "help", "info", "equal", "slash", "more", "menu", "code", "terminal", "parking", "power", "activity",
    "play", "pause", "stop", "dot", "user", "heart", "star", "bolt", "percent", "bookmark",
  ]),
  ...framed("badge", "花形", BADGE_SHAPE, ["check", "x", "plus", "minus", "alert", "help", "info", "dot", "user", "heart", "star"]),
  ...framed("octagon", "八角形", "M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8Z", ["check", "x", "plus", "minus", "alert", "pause"]),
  ...framed("hexagon", "六角形", "M12 2l9 5v10l-9 5-9-5V7Z", ["x", "plus", "minus", "alert", "dot", "user", "star", "bolt", "code"]),
  ...framed("diamond", "ひし形", "M12 1.5 22.5 12 12 22.5 1.5 12Z", ["check", "x", "plus", "minus", "alert", "help"]),
  ...dashed(["check", "x", "plus", "minus", "help", "more", "menu", "code", "play", "dot", "user", "heart", "star", "bolt"]),
};

// 画面・電話・吹き出し・盾の中に記号を1つ置いたもの
export const monitorMarks = framed("monitor", "画面", box(1.5, 4, 21, 15, 2), [
  "play", "pause", "stop", "dot", "code", "terminal", "user", "star", "bolt", "activity", "more", "menu", "percent",
], line("M8 22h8M12 19v3"));
export const phoneMarks = framed("phone", "スマートフォン", box(5, 1.5, 14, 21, 3), ["play", "pause", "stop", "dot", "bolt", "bookmark", "more", "percent"]);
export const chatMarks = framed("chat-circle", "丸い吹き出し", "M12 2.5a9.5 9.5 0 1 1-4.5 17.9L2.5 21.5l1.1-5A9.5 9.5 0 0 1 12 2.5Z", [
  "check", "x", "plus", "minus", "alert", "help", "info", "more", "menu", "code", "play", "dot", "user", "heart", "star", "bolt", "percent",
]);
export const shieldMarks = framed("shield", "盾", SHIELD_SHAPE, ["help", "info", "more", "star", "bolt", "dot", "pause"]);
