// AI 開発。モデルを学習し、評価し、動かすための絵。書式は controls.mjs と同じ
import {
  area, block, box, circle, disc, dot, draw, erase, fill, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, show, solid, spark, turn,
} from "../parts.mjs";
import { BUBBLE, core, CYCLE } from "../shapes.mjs";

const HEXAGON = "M12 3l8 4.5v9L12 21l-8-4.5v-9Z";
const NODES = [[5, 5], [5, 12], [5, 19], [12, 8.5], [12, 15.5], [19, 12]];
const head = (x, y) => `M${x} ${y}h5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z`;

export const ml = {
  // 学習する
  "neural-network": ["ニューラルネットワーク", "学習前", "学習済み",
    line("M6.8 5.9l3.4 1.7M6.8 11.1l3.4-1.7M6.8 12.9l3.4 1.7M6.8 18.1l3.4-1.7M13.8 9.4l3.4 1.7M13.8 14.6l3.4-1.7") + NODES.map(([x, y]) => filledCircle(x, y, 2)).join("")],
  dataset: ["データセット", "未整理", "整理済み", line("M8 3h8M5.5 7h13") + inverted(box(3, 11, 18, 10, 2), "M3 16h18M9 11v10M15 11v10", "12 16")],
  annotation: ["ラベル付け", "未付与", "付与済み",
    filledRect(3, 2.5, 11, 4, 1) + line("M3 13v-3h3M18 10h3v3M21 18.5v3h-3M6 21.5H3v-3") + filledCircle(12, 15.7, 2.8)],
  segmentation: ["領域分割", "分割前", "分割済み",
    fill("M3 14c3-3 6 0 9-2s5-5 9-3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z", "12 18") + rect(3, 4, 18, 16, 3) + line("M3 14c3-3 6 0 9-2s5-5 9-3") + circle(8, 8.5, 1.5)],
  "model-training": ["モデルを学習", "停止中", "学習中",
    move({ r: 180 }, CYCLE) + filled("M12 8.5l3 1.7v3.6l-3 1.7-3-1.7v-3.6Z", "12 12")],
  "loss-curve": ["学習曲線", "学習データ", "検証データも表示", line("M3 3v18h18M7 5c1 7 4 10.5 13 11") + draw("M7 5c2 5 6 7 13 2")],
  "fine-tuning": ["微調整", "調整前", "調整済み", line("M8 3v7a4 4 0 0 0 8 0V3M12 14v7.5") + draw("M4.5 5a7 7 0 0 0 0 5") + draw("M19.5 5a7 7 0 0 1 0 5")],
  checkpoint: ["途中経過を保存", "未保存", "保存済み", inverted(HEXAGON, "M8 12l3 3 5-6", "12 12")],

  // 軽くする・評価する
  quantization: ["量子化", "元の精度", "量子化済み", hide(line("M3 20C10 20 11 4 21 4")) + show(line("M3 20h4v-5h4v-5h4V4h6"))],
  distillation: ["蒸留", "大きいモデル", "小さいモデル",
    filledRect(3, 3, 11, 11, 2) + hide(solid(box(3, 3, 11, 11, 2))) + line("M18 7h1a2 2 0 0 1 2 2v3") + filledRect(15.5, 15.5, 5.5, 5.5, 1)],
  benchmark: ["性能を比較", "測定前", "測定済み",
    line("M4 3v18") + move({ sx: 1.2, o: "4 5" }, block(4, 4, 9, 3.6, 0.6)) + move({ sx: 2, o: "4 12" }, block(4, 10.2, 8.5, 3.6, 0.6)) + move({ sx: 0.8, o: "4 18" }, block(4, 16.4, 7, 3.6, 0.6))],
  "confusion-matrix": ["混同行列", "未集計", "集計済み",
    rect(7, 7, 14, 14, 1.5) + line("M14 7v14M7 14h14M3 10.5h.01M3 17.5h.01M10.5 3h.01M17.5 3h.01") + fill(box(7, 7, 7, 7, 1) + box(14, 14, 7, 7, 1), "14 14")],
  hallucination: ["事実と異なる出力", "検出なし", "検出あり", inverted(BUBBLE, "M13.2 10.3a1.6 1.6 0 0 1-3.2 0 3.2 3.2 0 0 1 6.4 0 4.8 4.8 0 0 1-8.2 3.4", "12 11")],

  // 言葉を数で扱う
  token: ["トークン", "1つの文", "分割済み", rect(2.5, 7, 19, 10, 2) + draw("M9 7v10") + draw("M15 7v10") + fill("M9 7h6v10H9Z", "12 12") + hide(line("M7 12h10"))],
  "context-window": ["文脈の長さ", "短い", "長い",
    line("M8 5h8M8 9.7h8M8 14.3h8M8 19h5M3 8.5v2.4M21 8.5v2.4") + draw("M3 9.7V2.5h3") + draw("M3 9.7v11.8h3") + draw("M21 9.7V2.5h-3") + draw("M21 9.7v11.8h-3")],
  embedding: ["ベクトル化", "言葉", "ベクトル",
    line("M7 4H4v16h3M17 4h3v16h-3M12 8h.01M12 12h.01M12 16h.01") + draw("M12 8h4") + draw("M12 12H8") + draw("M12 16h2")],
  "vector-search": ["ベクトル検索", "検索前", "近いものを発見",
    circle(10.5, 10.5, 7.5) + line("M20.5 20.5l-4.7-4.7") + dot(10, 11, 1.7) + dot(7.5, 7.8, 1.1) + dot(13.8, 8.2, 1.1) + dot(12.6, 14.2, 1.1) + draw("M10 11 7.5 7.8") + draw("M10 11l3.8-2.8") + draw("M10 11l2.6 3.2")],
  "attention-map": ["注意の重み", "非表示", "表示中",
    [4, 9.3, 14.7, 20].map((x) => dot(x, 18, 2)).join("") + line("M20 13a2.7 2.7 0 0 0-5.3 0") + draw("M20 13a5.4 5.4 0 0 0-10.7 0") + draw("M20 13a8 8 0 0 0-16 0")],

  // 動かす
  inference: ["推論を実行", "停止中", "実行中",
    knockout(box(6, 6, 12, 12, 2), "M10.3 9v6l4.7-3Z", "12 12") + line("M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3")],
  "gpu-cluster": ["GPUクラスタ", "待機中", "並列計算中",
    line("M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4") + [[3, 3], [14, 3], [3, 14], [14, 14]].map(([x, y]) => filledRect(x, y, 7, 7, 1.5)).join("")],
  guardrail: ["出力の安全策", "オフ", "オン", inverted(box(2, 6, 20, 7, 1.5), "M6 11l3-3M11 11l3-3M16 11l3-3", "12 9") + line("M6 13v8M18 13v8")],
  "tool-use": ["ツールを呼び出す", "使わない", "使う",
    turn(45, "13 14", filled("M11 7v3h4V7a4 4 0 0 1 0 7v7a2 2 0 0 1-4 0v-7a4 4 0 0 1 0-7Z", "13 15")) + spark(6, 6, 4)],
  "multi-agent": ["複数エージェント", "1体", "3体で協力",
    line("M12 9V6.5") + dot(12, 5, 1.6) + fill(`${head(9.5, 9)}${disc(10.3, 12.5, 1)}${disc(13.7, 12.5, 1)}`, "12 13") + area(head(9.5, 9)) + hide(dot(10.3, 12.5, 1), dot(13.7, 12.5, 1)) +
    show(line("M4 13a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h4M20 13a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4"), dot(5, 16.5, 1), dot(19, 16.5, 1), dot(4, 9.5, 1.2), dot(20, 9.5, 1.2))],
  "human-review": ["人が確認する", "自動のみ", "人も確認",
    CYCLE + core("", `${disc(12, 9.6, 1.9)}M8.4 15.6a3.6 3.2 0 0 1 7.2 0Z`)],

  // 文章・画像・音をまたぐ
  multimodal: ["複数の形式を扱う", "文章だけ", "画像と音も",
    line("M3.5 5h6M6.5 5v5.5") + filledRect(14, 3.5, 7, 7, 1.5) + line("M3 17h.01M6.5 15v4M10 16.5v1") + filled("M14.5 13.8v6.8l6-3.4Z", "16.5 17.2")],
  "text-to-speech": ["文章を音声にする", "文章", "音声", line("M3 6h8M3 12h5M3 18h8") + hide(line("M15 12h.01M18 12h.01M21 12h.01")) + draw("M15 9.5v5") + draw("M18 6v12") + draw("M21 9.5v5")],
  "voice-clone": ["声を複製", "元の声", "複製済み",
    rect(4, 3, 6, 10, 3) + filledRect(14, 3, 6, 10, 3) + line("M7 16.5V21M17 16.5V21M4 21h6M14 21h6")],
  "lip-sync": ["口の動きを合わせる", "閉じている", "同期中",
    area("M2 12c3-4 5-5 7-5 1 0 2 0 3 1 1-1 2-1 3-1 2 0 4 1 7 5-3 4-6 6-10 6s-7-2-10-6Z") + hide(line("M2 12h20")) + show(solid("M6 12c4-2 8-2 12 0-4 4-8 4-12 0Z"))],
  "text-to-music": ["文章から音楽を作る", "未生成", "生成済み", line("M11 18V8l9-2v9") + filledCircle(8.5, 18, 2.5) + filledCircle(17.5, 15, 2.5) + spark(5.5, 6, 4)],
  "text-to-video": ["文章から動画を作る", "文章", "動画",
    line("M13 5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6M7 5v15M3 10h4M3 15h4") + erase("M10.5 11H15") + erase("M10.5 15.5H17") + show(solid("M11.5 9.5v7l6-3.5Z")) + spark(18.5, 5.5, 4)],
  "image-to-3d": ["画像から立体を作る", "画像", "立体",
    line("M13 5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6") + hide(line("M4 17l4-4 4 4 2-2 5 4")) + show(line("M12 9l4 2v4l-4 2-4-2v-4ZM8 11l4 2 4-2M12 13v4")) + spark(18.5, 5.5, 4)],
};
