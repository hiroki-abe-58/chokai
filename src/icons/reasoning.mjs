// AI の学習と評価、応答の扱い、原稿の仕上げで抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { block, circle, dot, draw, filledCircle, filledRect, hide, line, move, rect, show } from "../parts.mjs";
import { seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const dots = (r, ...points) => points.map(([x, y]) => dot(x, y, r)).join("");
const AXES = line("M2 2v20h20");

export const learningTerms = {
  "transfer-learning": matter("転移学習", "元の知識", "別の課題へ", placedGlyph("brain", 6.5, 7, 1.2) + placedGlyph("brain", 17.5, 17, 1.2) + line("M14 5h5v4") + draw("M17 7.5 19 9.5l2-2")),
  "dimension-reduction": matter("次元削減", "立体", "平面へ", placedGlyph("cube", 7, 8, 1.4) + draw("M15 6h4v4") + show(block(13, 14, 9, 8, 1)) + hide(rect(13, 14, 9, 8, 1))),
  "anomaly-detection": matter("異常検知", "正常", "異常を発見", AXES + dots(1.3, [6, 17], [9, 15], [12, 17], [15, 15], [18, 17]) + dot(13, 7, 1.5) + show(circle(13, 7, 4))),
  "regression-line": matter("回帰分析", "点だけ", "直線を当てる", AXES + dots(1.3, [6, 14], [9, 16], [11, 9], [15, 11], [18, 4]) + draw("M5 18 21 5")),
  "cross-validation": matter("交差検証", "分割前", "順番に検証", [3, 9, 15].map((y, i) => [2, 9, 16].map((x, j) => (i === j ? filledRect(x, y, 6, 4, 0) : line(`M${x + 1} ${y + 2}h4`))).join("")).join("")),
  "dataset-split": matter("データの分割", "ひとまとまり", "学習用と評価用", placedGlyph("database", 12, 6, 1.1) + block(2, 16, 11, 6, 1) + move({ x: 1 }, filledRect(15, 17, 5, 4, 0)) + draw("M12 12v2")),
  "missing-values": matter("欠損値の補完", "欠けている", "補完済み", rect(2, 2, 20, 20, 1) + line("M2 9h20M2 15.5h20M9 2v20M15.5 2v20") + show(block(10, 10, 4.5, 4.5, 0))),
  "distributed-training": matter("分散学習", "1台で学習", "複数台で学習", placedGlyph("brain", 12, 6, 1.1) + placedGlyph("chip", 4.5, 18.5, 0.8) + show(placedGlyph("chip", 12, 18.5, 0.8), placedGlyph("chip", 19.5, 18.5, 0.8))),
  "inference-latency": matter("推論の速さ", "遅い", "速い", placedGlyph("robot", 7.5, 8, 1.4) + seal("bolt", 0.85)),
  "reward-signal": matter("報酬を与える", "試行中", "ほめる", placedGlyph("robot", 7.5, 8, 1.4) + seal("cookie", 0.85)),
  "model-release": matter("モデルの公開", "非公開", "公開", placedGlyph("cube", 7.5, 8, 1.5) + seal("rocket", 0.8)),
};

export const answerTerms = {
  "tool-calling": matter("道具の呼び出し", "会話だけ", "道具を使う", placedGlyph("robot", 7.5, 8, 1.4) + seal("wrench", 0.8)),
  "thinking-steps": matter("考えの手順", "即答", "順に考える", filledCircle(4.5, 4.5, 2) + filledCircle(4.5, 12, 2) + filledCircle(4.5, 19.5, 2) + line("M11 4.5h10") + draw("M11 12h10") + draw("M11 19.5h7")),
  "answer-rating": matter("応答の評価", "未評価", "役に立った", line("M21 9V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v15l4-4h4M7 7.5h9M7 11.5h4") + seal("thumbsup", 0.8)),
  "output-format": matter("出力の形式", "文章", "表", hide(line("M3 4h18M3 9.5h18M3 15h18M3 20.5h10")) + show(rect(2, 3, 20, 18, 1), line("M2 9h20M2 15h20M12 3v18"))),
  "attach-to-prompt": matter("指示文に添付", "文章だけ", "資料を添付", rect(2, 13, 20, 9, 2) + line("M6 17.5h5") + move({ y: 2 }, placedGlyph("page", 7, 5.5, 0.9)) + placedGlyph("paperclip", 17.5, 6, 0.95)),
  "plain-wording": matter("やさしい言葉に直す", "難しい文", "やさしい文", hide(line("M3 14h18M3 18h18M3 22h10")) + show(line("M3 15.5h18M3 21h8")) + placedGlyph("smile", 12, 6, 1)),
  "similarity-check": matter("文章の類似度", "確認前", "似た箇所あり", rect(2, 2, 12, 15, 1) + line("M18 7h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2") + line("M5.5 6h5") + show(block(5, 9, 6, 4, 0))),
};

export const manuscriptTerms = {
  "paragraph-split": matter("段落を分ける", "ひと続き", "分けた", move({ y: -1.5 }, line("M3 4.5h18M3 9h18")) + move({ y: 1.5 }, line("M3 15h18M3 19.5h10")) + show(line("M3 12h.01M8 12h.01M13 12h.01M18 12h.01"))),
  "character-limit": matter("文字数の上限", "余裕あり", "上限に達した", line("M3 4h18M3 9h18") + rect(2, 14, 20, 7, 2) + line("M5.5 17.5h3") + draw("M5.5 17.5h13")),
  "cast-of-characters": matter("登場人物の一覧", "設定前", "設定済み", filledRect(2, 4, 9, 16, 1) + rect(13, 4, 9, 16, 1) + placedGlyph("user", 17.5, 12, 0.7)),
  "world-building": matter("世界観の設定", "構想中", "設定済み", line("M12 20C9 18 6 18 2 19v-5M12 20c3-2 6-2 10-1v-5M12 20v-3") + placedGlyph("globe", 12, 8, 1.4) + draw("M3 9V4") + draw("M21 9V4")),
  "final-proof": matter("校了", "校正中", "校了", line("M20 9V2H4v20h6M8 6.5h8M8 10.5h4") + seal("stamp", 0.8)),
  "print-submission": matter("入稿", "作業中", "印刷所へ", placedGlyph("page", 6, 6.5, 1.2) + placedGlyph("printer", 17, 17, 1.2) + line("M13 6h5") + draw("M18 6v5M15.5 8.5 18 11l2.5-2.5")),
};
