// 画風の見本、構図、写真の後処理、漫画の効果で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, box, circle, dot, dotted, draw, filled, filledCircle, hide, line, move, rect, show, solid } from "../parts.mjs";
import { MINUS, PHOTO, seal } from "../seals.mjs";
import { named } from "./chambers.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

// 絵の下に、色見本を3つ並べる
const SWATCHES = block(2, 19, 5, 4, 1) + block(9.5, 19, 5, 4, 1) + block(17, 19, 5, 4, 1);
export const styleSwatches = named("style", [
  "drop 水彩風", "palette 油絵風", "pen 線画風", "scissors 切り絵風", "thread 刺しゅう風", "blocks ブロック玩具風", "camera 実写風", "cube 立体模型風", "game ドット絵風", "clapper 映画風", "book 絵本風", "chat 漫画風", "pagoda 和風", "robot 未来風",
  "vinyl レトロ風", "bolt ネオン風", "moon 夜の雰囲気", "sunrise 夕焼けの雰囲気", "snow 冬の雰囲気", "flower 花柄", "leaf 自然の雰囲気", "castle 戦国風", "gem 高級感のある雰囲気", "candy ポップな雰囲気", "ghost 怪奇風", "rocket 宇宙の雰囲気", "stamp 版画風",
  "puzzle 抽象画風", "heart かわいい雰囲気", "sword 冒険物語風", "dinosaur 古代の雰囲気", "brush 水墨画風", "sun 夏の雰囲気", "glass 透明感のある雰囲気", "newspaper 新聞の挿絵風", "teddy ぬいぐるみ風",
], (name, label) => [`${label}の画風`, "未選択", "選択中", engraved(box(2, 2, 20, 14.5, 2), name, 12, 9.25, 1.1) + SWATCHES]);

export const shotFrames = {
  "shot-from-above": matter("真上から見下ろす構図", "正面", "見下ろす", placedGlyph("camera", 12, 5, 1) + draw("M12 11v4") + draw("M9.5 13 12 15.5l2.5-2.5") + filledCircle(12, 20, 2.5) + line("M4 20h2M18 20h2")),
  "shot-from-below": matter("下から見上げる構図", "正面", "見上げる", placedGlyph("camera", 5.5, 19, 0.95) + draw("M10 15l4-4M10.5 10.5H14.5V14.5") + placedGlyph("office", 18, 7, 1.1)),
};

export const retouchTerms = {
  "shadow-remove": matter("影を消す", "影あり", "影なし", filledCircle(9, 7, 5) + hide(solid("M9 15c6 0 10 1.5 10 3s-4 3-10 3-7-1.5-7-3 1-3 7-3Z")) + show(dotted("M2 18H20", 6))),
  "passerby-remove": matter("通行人を消す", "写り込み", "消した", PHOTO + placedGlyph("user", 6.5, 13, 0.75) + placedGlyph("runner", 14, 8, 0.7) + MINUS),
  "sky-swap": matter("空を差し替える", "元の空", "差し替えた空", rect(2, 3, 20, 18, 2) + line("M2 16h20") + hide(placedGlyph("cloud", 12, 9.5, 1)) + show(placedGlyph("sun", 12, 9.5, 1))),
  "season-change": matter("季節を変える", "春", "冬", placedGlyph("flower", 6.5, 6.5, 1.25) + placedGlyph("snow", 17.5, 17.5, 1.15) + line("M14 5h5v4") + draw("M10 19H5v-4")),
  "time-of-day": matter("時間帯を変える", "昼", "夜", line("M2 20h20") + move({ x: 12 }, dot(6, 20, 2.5)) + placedGlyph("sun", 6, 8, 1.1) + placedGlyph("moon", 18, 8, 1.1)),
  "petal-effect": matter("舞う花びら", "静か", "花びらが舞う", PHOTO + placedGlyph("user", 9, 12, 0.95) + seal("flower", 0.9)),
  "eye-bar": matter("目線を隠す", "そのまま", "隠す", circle(12, 12, 9.5) + line("M9 17h6") + hide(line("M8.5 10h.01M15.5 10h.01")) + show(block(1, 7.5, 22, 5, 0))),
  "white-border": matter("白い縁取り", "縁なし", "縁あり", solid("M12 6l5.5 5v7h-11v-7Z") + show(line("M12 1.5 21.5 10v12h-19V10Z"))),
};

export const comicEffects = {
  "focus-lines": matter("集中線", "静か", "強調", placedGlyph("smile", 12, 12, 0.9) + draw("M3 3l4 4") + draw("M21 3l-4 4") + draw("M3 21l4-4") + draw("M21 21l-4-4") + draw("M12 1v4") + draw("M12 23v-4") + draw("M1 12h4") + draw("M23 12h-4")),
  "speed-lines": matter("速さの効果線", "静止", "疾走", placedGlyph("car", 16, 12, 1.4) + draw("M1 7h7") + draw("M1 12h5") + draw("M1 17h7") + line("M10 20h12")),
  "shout-balloon": matter("叫びの吹き出し", "普通の声", "叫ぶ", filled("M12 2l2.5 3.5L19 4l-.5 4.5L23 11l-4 2.5.5 4.5-4.5-1L12 22l-2.5-5L5 18l.5-4.5L1 11l4.5-2.5L5 4l4.5 1.5Z", "12 11") + hide(line("M12 8v4M12 15h.01"))),
  "thought-balloon": matter("心の声の吹き出し", "黙る", "考える", filled("M7 15a4.5 4.5 0 0 1-1-9 6 6 0 0 1 11-1 5 5 0 0 1 1 10Z", "12 10") + dot(7.5, 19, 1.5) + dot(4, 22, 1)),
  "panel-break": matter("枠からはみ出す", "枠の中", "はみ出す", rect(2, 8, 20, 14, 0) + move({ y: -5 }, placedGlyph("user", 12, 15.5, 1.5))),
};
