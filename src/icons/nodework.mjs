// 生成ワークフローのノード、音声合成の調整、モデルの学習と運用。書式は controls.mjs と同じ
import { dot, draw, erase, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, slashed } from "../parts.mjs";

const step = (label, off, on, body) => [label, off, on, body];
/** 縦棒の並び(音の波形)。中心の高さ cy から上下に heights だけ伸ばす */
const bars = (heights, x = 3, cy = 12, gap = 3) => heights.map((h, i) => `M${x + i * gap} ${cy - h}v${2 * h}`).join("");

export const nodeWork = {
  "node-group": step("ノードをまとめる", "ばらばら", "一つの組", filledRect(5, 6, 5, 5, 1) + filledRect(14, 13, 5, 5, 1) + line("M10 8.5h3v7h1") + draw("M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z")),
  "node-bypass": step("ノードを飛ばす", "通る", "飛ばす", filledRect(7, 11, 10, 9, 1.5) + hide(line("M1 15.5h6M17 15.5h6")) + dot(2, 15.5, 1.3) + dot(22, 15.5, 1.3) + draw("M2 15.5V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8.5")),
  "node-mute": step("ノードを止める", "動かす", "止める", slashed(rect(6, 6, 12, 12, 2) + line("M1 12h5M18 12h5M10 10v4M14 10v4"))),
  "latent-decode": step("潜在表現を画像に戻す", "数値", "画像", rect(1, 8, 7, 8, 1) + line("M4.5 11h.01M4.5 14h.01") + rect(12, 4, 11, 16, 1.5) + draw("M12 17l4-5 3 3.5 2-2 2 2.5") + show(line("M16 8h.01"))),
  "latent-encode": step("画像を潜在表現にする", "画像", "数値", rect(1, 4, 13, 16, 1.5) + line("M1 17l4-5 3 3.5 2-2 4 4M5 8h.01") + filledRect(18, 8, 4, 8, 1)),
  "lora-stack": step("追加学習を重ねる", "一枚", "重ねる", filled("M12 2l10 5-10 5L2 7Z", "12 7") + draw("M2 12l10 5 10-5") + draw("M2 17l10 5 10-5") + hide(line("M2 12h.01M22 12h.01"))),
  "tile-render": step("分割して描く", "途中", "完成", rect(2, 2, 20, 20, 2) + line("M12 2v20M2 12h20") + filledRect(4.5, 4.5, 5, 5, .3) + show(dot(17, 7, 2.5), dot(7, 17, 2.5), dot(17, 17, 2.5))),
  "vram-usage": step("ビデオメモリの使用量", "余裕あり", "ほぼ満杯", rect(2, 6, 20, 11, 1.5) + line("M6 17v4M10 17v4M14 17v4M18 17v4M6 10v3") + draw("M10 10v3") + draw("M14 10v3") + draw("M18 10v3")),
  "camera-path": step("カメラの通り道", "固定", "動かす", rect(2, 13, 9, 7, 1) + line("M11 15.5l3-1.5v5l-3-1.5") + draw("M6 9c0-6 8-6 13-3M20 2v4.5h-4.5")),
  "motion-brush": step("動きを塗る", "静止", "動く", filled("M20 2l2 2-9 9-3-3ZM8.5 11.5l3 3c-1 4-5 5-8 4 2-1 1.5-4 5-7Z", "10 12") + draw("M14 20h8M19 17l3 3-3 3")),
};

export const speechWork = {
  "speech-speed": step("話す速さ", "ふつう", "速い", line(bars([3, 7, 4], 2)) + draw("M13 7l4 5-4 5") + draw("M18 7l4 5-4 5")),
  "speech-pitch": step("声の高さ", "低い", "高い", move({ y: -5 }, line(bars([2, 5, 3, 5], 3, 16))) + draw("M19 19V5M15.5 8.5 19 5l3.5 3.5")),
  "voice-sample": step("声の見本", "未登録", "登録済み", rect(2, 4, 20, 13, 2) + line(bars([1, 3, 2, 3, 1], 6, 10.5)) + hide(line("M9 21h6")) + draw("M9 20l2 2 4-3")),
  "breath-insert": step("息継ぎを入れる", "続けて話す", "間を置く", line(bars([3, 6, 4], 2, 10)) + line(bars([4, 6, 3], 16, 10)) + hide(line(bars([3], 12, 10))) + draw("M9 21l3-3 3 3")),
  "speaker-diarization": step("話した人を分ける", "混ざる", "分ける", filledCircle(4, 7, 2.5) + ring(4, 17, 2.5) + line("M10 7h4M18 7h4") + hide(line("M10 17h.01M14 17h.01M18 17h.01")) + draw("M10 17h1") + draw("M14 17h4")),
  "text-audio-align": step("文字と音をそろえる", "ずれあり", "そろった", line("M3 4h3M10 4h4M18 4h3") + line(bars([2, 4, 2, 5, 2, 4, 2], 3, 17)) + draw("M4.5 7v4") + draw("M12 7v2") + draw("M19.5 7v4")),
  "noise-suppress": step("雑音を抑える", "雑音あり", "静か", line(bars([1, 4, 7, 4, 1], 6)) + hide(line("M3 6h.01M21 6h.01M3 18h.01M21 18h.01M9 4h.01M15 4h.01M9 20h.01M15 20h.01")) + draw("M2 12h1") + draw("M21 12h1")),
  "voice-blend": step("声を混ぜる", "二つの声", "一つの声", line("M2 5v4M5 3v8M8 5v4M2 15v4M5 13v8M8 15v4") + draw("M11 7c3 0 3 5 5 5M11 17c3 0 3-5 5-5") + line("M19 8v8M22 10v4")),
};

export const trainingWork = {
  "network-pruning": step("不要な結び付きを減らす", "全部つなぐ", "減らした", filledCircle(5, 5, 2) + filledCircle(5, 19, 2) + filledCircle(19, 5, 2) + filledCircle(19, 19, 2) + line("M8 5h8M8 19h8") + erase("M7 7l10 10M17 7 7 17")),
  "gradient-clip": step("勾配の上限", "そのまま", "抑える", line("M3 2v19h19") + hide(line("M6 18c3 0 3-14 6-14s3 14 6 14")) + show(line("M6 18c2 0 2.5-5 3.5-8h5c1 3 1.5 8 3.5 8")) + draw("M6 6h13")),
  "training-epoch": step("学習の周回", "1周目", "くり返す", line("M12 3a9 9 0 1 1-8.5 6M12 1l3 2-3 2.5") + draw("M12 7v10M9.5 9 12 7")),
  "sampling-temperature": step("生成のゆらぎ", "手堅い", "自由", line("M2 21h20") + hide(line("M7 18c4 0 3-14 5-14s1 14 5 14")) + show(line("M2 18c5 0 5-7 10-7s5 7 10 7"))),
  "parallel-calls": step("同時に呼び出す", "順番に", "同時に", filledCircle(4, 12, 2.5) + line("M7 12h14M18 9l3 3-3 3") + draw("M5 9l4-4h12M18 2l3 3-3 3") + draw("M5 15l4 4h12M18 16l3 3-3 3")),
  "conversation-branch": step("会話の枝分かれ", "一本道", "枝分かれ", line("M2 2h12v8H8l-3 3v-3H2Z") + draw("M8 13v6h5M8 14h9") + filledRect(17, 11.5, 5, 4, .5) + filledRect(14, 18, 5, 4, .5)),
  "model-cascade": step("小さいモデルから試す", "小だけ", "大まで", filledRect(1, 14, 4, 4, .5) + filledRect(8, 11, 5, 7, .5) + filledRect(16, 6, 7, 12, 1) + draw("M2 22h19M18 20l3 2-3 1.5")),
  "knowledge-cutoff": step("学習データの締め切り", "以後は不明", "日付を表示", inverted("M2 4h12v16H2Z", "M5.5 9h5M5.5 13h5", "8 12") + line("M18 2v3M18 9v2M18 15v2M18 21v1") + draw("M22 9v7")),
};
