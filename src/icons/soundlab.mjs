// 音づくりの作業(録音、打ち込み、加工、つなぎ)のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { block, dot, draw, filled, filledCircle, hide, line, move, rect, ring, show } from "../parts.mjs";
import { pictured, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const soundEffects = {
  limiter: matter("音量の上限", "上限なし", "上限で抑える",
    line("M2 8h20M5 21v-4M10 21v-9M14 21v-9M19 21v-6") + hide(line("M10 4V2M14 4V2"))),
  "delay-effect": matter("やまびこの効果", "原音だけ", "くり返す",
    line("M4 4v16M9 12v.01M14 12v.01M19 12v.01") + draw("M9 7v10") + draw("M14 9v6") + draw("M19 11v2")),
  "chorus-effect": matter("音に厚みを出す効果", "一つの音", "重ねた音",
    line("M2 9c3-7 6-7 10 0s7 7 10 0") + show(line("M2 15c3-7 6-7 10 0s7 7 10 0"))),
  "sound-distortion": matter("音のひずみ", "澄んだ音", "ひずんだ音",
    hide(line("M2 12c3-10 7-10 10 0s7 10 10 0")) + show(line("M2 12l2-7h6l4 14h6l2-7"))),
  "envelope-curve": matter("音の立ち上がりと余韻", "未設定", "設定済み",
    line("M2 21h20") + filled("M4 17 8 4l3 6h5l4 7Z", "12 17")),
  "pitch-shift": matter("音の高さを上げる", "元の高さ", "上げた", pictured("music", UP)),};

export const beatMaking = {
  "piano-roll": matter("音符の打ち込み", "空", "入力済み",
    rect(2, 3, 20, 18, 2) + line("M8 3v18M2 9h6M2 15h6") + draw("M11 8h4") + draw("M14 12h5") + draw("M11 16h3")),
  "step-sequencer": matter("拍の並びの打ち込み", "空の拍", "鳴る拍",
    [4, 9, 15, 20].map((x) => [6, 12, 18].map((y) => dot(x, y, 1)).join("")).join("") + show(block(2, 4, 4, 4, 1) + block(13, 4, 4, 4, 1) + block(7, 10, 4, 4, 1) + block(18, 10, 4, 4, 1) + block(2, 16, 4, 4, 1) + block(13, 16, 4, 4, 1))),
  arpeggiator: matter("和音を分けて鳴らす", "同時に鳴らす", "順に鳴らす",
    line("M3 3v18") + move({ x: -4 }, block(10, 17, 5, 3, 1)) + move({ x: -1 }, block(10, 12, 5, 3, 1)) + move({ x: 3 }, block(10, 7, 5, 3, 1)) + move({ x: 7 }, block(10, 2, 5, 3, 1))),
  beatmatch: matter("二つの曲の拍を合わせる", "ずれている", "合った",
    line("M4 14v7M10 14v7M16 14v7") + move({ x: -3 }, line("M7 3v7M13 3v7M19 3v7"))),
  "punch-in": matter("一部だけの録り直し", "待機中", "録音中",
    line("M7 3H3v18h4M17 3h4v18h-4") + filledCircle(12, 12, 4)),
};

export const mixingDesk = {
  mixdown: matter("複数の音を一つにまとめる", "別々", "まとめた",
    line("M2 4c7 0 5 8 11 8M2 12h11M2 20c7 0 5-8 11-8") + draw("M13 12h9")),
  "patch-bay": matter("音の配線盤", "未配線", "配線済み",
    ring(5, 5, 2) + ring(12, 5, 2) + ring(19, 5, 2) + ring(5, 19, 2) + ring(12, 19, 2) + ring(19, 19, 2) + draw("M5 9c0 4 14 2 14 6")),
  crossfader: matter("二つの曲の切り替え", "左の曲", "右の曲",
    ring(6, 7, 4) + ring(18, 7, 4) + dot(6, 7, 1) + dot(18, 7, 1) + line("M2 18h20") + move({ x: 12 }, block(4, 15, 4, 6, 1))),
  "cue-point": matter("曲の頭出しの位置", "未設定", "設定済み",
    line("M3 16v2M7 13v8M12 12v10M17 14v6M21 16v2") + filled("M8 2h8v3l-4 4-4-4Z", "12 2")),
  "time-stretch": matter("音の長さを伸ばす", "元の長さ", "伸ばした",
    line("M12 3v12") + move({ x: -4 }, line("M9 6v6")) + move({ x: 4 }, line("M15 6v6")) + move({ x: -7 }, line("M10 20H9")) + move({ x: 7 }, line("M14 20h1")) + draw("M12 20h8") + draw("M12 20H4")),
};
