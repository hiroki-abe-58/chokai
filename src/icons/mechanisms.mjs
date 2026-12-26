// AI の仕組み。単語の区切り、探索、層の形、応答の速さ。書式は controls.mjs と同じ
import { dot, draw, filled, filledCircle, filledRect, hide, line, move, rect } from "../parts.mjs";

export const tokenWork = {
  tokenizer: ["単語に区切る", "区切り前", "区切り済み", move({ x: -3 }, rect(6, 8, 4, 8, 0.5)) + rect(10, 8, 4, 8, 0.5) + move({ x: 3 }, rect(14, 8, 4, 8, 0.5)) + line("M12 3v1M12 20v1")],
  "masked-token": ["伏せた単語の予測", "伏せたまま", "予測済み", line("M2 9h4v6H2ZM18 9h4v6h-4Z") + line("M9 6h.01M12 6h.01M15 6h.01M9 18h.01M12 18h.01M15 18h.01") + filledRect(9.5, 9, 5, 6, 0.5)],
  "speculative-decoding": ["先読みの生成", "下書き", "採用", line("M2 8h5v8H2Z") + filledRect(9.5, 8, 5, 8, 0.5) + line("M17 8h.01M20 8h.01M22 12h.01M20 16h.01M17 16h.01M17 12h.01") + draw("M9 21l2 1 4-3")],
  "context-squeeze": ["文脈の圧縮", "全文", "圧縮済み", move({ y: 2 }, line("M9 2l3 3 3-3M4 8h16")) + hide(line("M4 12h16")) + move({ y: -2 }, line("M9 22l3-3 3 3M4 16h16"))],
  "positional-encoding": ["単語の位置の情報", "なし", "付与済み", line("M2 15h5v6H2ZM9.5 15h5v6h-5ZM17 15h5v6h-5Z") + draw("M2 7c3-5 6-5 10 0s7 5 10 0") + line("M4 11h.01M12 11h.01M20 11h.01")],
  "top-k-sampling": ["上位から選ぶ", "すべて", "上位だけ", filledRect(2, 4, 3, 17, 0.5) + filledRect(8, 9, 3, 12, 0.5) + line("M18 15v6M22 18v3") + draw("M14.5 3v18")],
};

export const layerShapes = {
  "u-net": ["U 字型のネットワーク", "学習前", "学習済み", line("M3 3v10M7 7v8M12 13v8M17 7v8M21 3v10") + draw("M10 9h4") + draw("M6 4h12")],
  "residual-connection": ["層を飛び越える接続", "なし", "あり", line("M2 16h4M16 16h6") + filledRect(6, 12, 10, 8, 1.5) + draw("M3 16V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7")],
  pooling: ["特徴をまとめる", "まとめる前", "まとめた後", rect(2, 6, 11, 11, 1) + line("M7.5 6v11M2 11.5h11") + filledRect(17, 9, 5, 5, 0.5)],
  "image-patches": ["画像を小片に分ける", "未処理", "処理済み", rect(3, 3, 18, 18, 1.5) + line("M9 3v18M15 3v18M3 9h18M3 15h18") + filledRect(9, 9, 6, 6, 0) ],
  "mel-spectrogram": ["声の周波数図", "未変換", "変換済み", line("M3 3v18h18") + line("M7 17v-3M11 17V9M15 17v-6M19 17v-2") + draw("M7 10V9M11 5V4M15 7V5M19 11V9")],
  "noise-schedule": ["ノイズの減らし方", "一定", "段階的", line("M3 3v18h18") + hide(line("M7 6l13 11")) + draw("M7 6c8 0 5 11 13 11") + dot(7, 10, 1) + dot(9, 14, 1)],
  sigmoid: ["S 字の関数", "未適用", "適用済み", line("M2 21h20M12 3v18") + hide(line("M3 18 21 5")) + draw("M3 18c13 0 5-13 18-13")],
};

export const responseSpeed = {
  throughput: ["処理の量", "少ない", "多い", line("M3 12h15M14 8l4 4-4 4") + draw("M3 6h9") + draw("M3 18h9") + line("M22 4v16")],
  "cold-start": ["初回の起動待ち", "停止中", "起動済み", line("M2 12h8M6 8v8M3 9l6 6M9 9l-6 6") + filled("M14 6l8 6-8 6Z", "17 12")],
  "load-spread": ["混雑の分散", "集中", "分散済み", line("M12 2v12M12 8l-7 6M12 8l7 6") + [5, 12, 19].map((x) => filledCircle(x, 18, 2)).join("")],
};
