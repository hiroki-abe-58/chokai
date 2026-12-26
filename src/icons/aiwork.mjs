// AI の実務。学習・評価・運用と、生成まわりの追加分。書式は controls.mjs と同じ
import {
  box, circle, disc, dot, draw, fill, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, show, solid, spark, star,
} from "../parts.mjs";
import { PAGE_SHAPE } from "../shapes.mjs";

const work = (label, body, off = "実行前", on = "実行済み") => [label, off, on, body];
const PINS = line("M9 5V2M15 5V2M9 22v-3M15 22v-3M5 9H2M5 15H2M22 9h-3M22 15h-3");

export const aiwork = {
  // 学習
  "ai-chip": work("AI チップ", PINS + knockout(box(5, 5, 14, 14, 2), star(12, 12, 4.5)), "待機中", "計算中"),
  "learning-rate": work("学習率", line("M3 3v18h18") + draw("M7 7h4v5h4v5h4") + hide(line("M7 12h12")), "一定", "減衰"),
  overfitting: work("過学習", line("M3 3v18h18") + dot(8, 14, 1) + dot(12, 8, 1) + dot(16, 14, 1) + hide(line("M7 17l12-9")) + draw("M6 17c2 0 1-4 2-4s2-6 4-6 2 8 4 8 2-7 4-8"), "適切", "過学習"),
  "batch-size": work("バッチサイズ", [2, 9, 16].flatMap((x) => [2, 9, 16].map((y) => (x === 2 && y === 2 ? filledRect(x, y, 6, 6, 1) : rect(x, y, 6, 6, 1)))).join("") + show(solid(box(10, 3, 4, 4, 0.5)), solid(box(3, 10, 4, 4, 0.5)), solid(box(10, 10, 4, 4, 0.5))), "小さい", "大きい"),
  "synthetic-data": work("合成データ", line("M4 6v12c0 4 11 4 14 1M20 6v4M4 12c0 2 5 3 8 3") + filled("M4 6c0 4 16 4 16 0s-16-4-16 0Z", "12 6") + spark(18, 15, 4), "実データ", "合成"),
  "feature-map": work("特徴量", line("M8 3h13v13") + line("M5 6h13v13") + filledRect(2, 9, 13, 13, 1)),
  "model-merge": work("モデルの統合", circle(5, 5, 3) + circle(19, 5, 3) + line("M5 8c0 5 7 3 7 8M19 8c0 5-7 3-7 8") + filledCircle(12, 19, 3), "統合前", "統合済み"),
  "model-card": work("モデルカード", inverted(box(3, 2, 18, 20, 2), "M7 6h10v5H7ZM7 15h10M7 18h6"), "未記入", "公開"),

  // 使う・つなぐ
  "prompt-chain": work("プロンプトの連結", filledRect(2, 3, 9, 6, 1.5) + filledRect(13, 15, 9, 6, 1.5) + line("M11 6h6v5M7 9v9h2") + line("M14 9l3 3 3-3")),
  "ai-search": work("AI 検索", knockout(disc(10, 10, 7.5), star(10, 10, 5), "10 10") + line("M16 16l5 5"), "検索前", "検索中"),
  "ai-write": work("AI で書く", line("M4 21h16M4 6h7M4 11h5M4 16h3") + filled("M10 17l1-4 8-8 3 3-8 8Z", "16 11") + spark(18, 19, 2.5)),
  "ai-schedule": work("AI の予定調整", knockout(box(3, 4, 18, 17, 2), star(12, 13, 5)) + line("M8 2v3M16 2v3"), "調整前", "調整済み"),
  "ai-mail": work("AI の返信案", line("M12 19H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5") + filled("M2 7l10 6 10-6-2-3H4Z", "12 8") + spark(18, 18, 4), "未作成", "作成済み"),
  "ai-folder": work("AI で整理", line("M12 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v3") + fill("M2 7h20v4c-6 0-9 4-9 9H4a2 2 0 0 1-2-2Z", "10 14") + spark(18, 18, 4), "整理前", "整理済み"),
  "ai-call": work("AI の電話応対", filledCircle(12, 9, 3) + line("M4 12V9a8 8 0 0 1 16 0v3M2 12h4v5H2ZM18 12h4v5h-4ZM20 17c0 3-3 4-6 4"), "待機中", "応対中"),
  "ai-memory": work("記憶", knockout("M4 4h16v16H4Z", star(12, 10, 4.5) + box(8, 16, 8, 1.5, 0.5)), "記憶なし", "記憶あり"),
  "answer-sources": work("回答の出典", line("M4 4h16M4 9h10M4 14h7") + filledCircle(18, 11, 2) + filledCircle(15, 18, 3) + line("M4 19h5"), "出典なし", "出典あり"),
  "stop-generating": work("生成を止める", circle(12, 12, 9.5) + show(solid(box(8, 8, 8, 8, 1.5))) + hide(line("M9 12h.01M12 12h.01M15 12h.01")), "生成中", "停止"),

  // 評価と安全
  "red-teaming": work("攻撃の模擬試験", line("M12 21c-5-2-8-5-8-10V5l8-3 8 3v5") + filled("M14 12h8l-4 9Z", "18 15"), "未実施", "実施済み"),
  "prompt-injection": work("プロンプト注入", rect(2, 4, 20, 16, 2) + line("M6 9l3 3-3 3") + draw("M12 15h6") + draw("M16 9l3 3") + draw("M19 9l-3 3"), "正常", "検知"),
  "bias-check": work("偏りの確認", line("M12 4v17M7 21h10") + move({ r: -14, o: "12 6" }, line("M4 6h16"), filled("M1 13l3-7 3 7a3 3 0 0 1-6 0Z", "4 12"), filled("M17 13l3-7 3 7a3 3 0 0 1-6 0Z", "20 12")), "偏りなし", "偏りあり"),
  "explainable-ai": work("判断の根拠", rect(4, 4, 16, 16, 2) + hide(solid(box(8, 8, 8, 8, 1))) + show(line("M8 15v-3M12 15V8M16 15v-5")), "不明", "説明あり"),
  "ai-policy": work("AI 利用規程", knockout(PAGE_SHAPE, star(12, 13, 5), "12 13"), "未制定", "制定済み"),
  "model-compare": work("モデルの比較", filledRect(2, 5, 8, 14, 1.5) + rect(14, 5, 8, 14, 1.5) + line("M12 2v20"), "左を選択", "右を選択"),
  "usage-meter": work("利用量", line("M3 17a9 9 0 1 1 18 0") + move({ r: 100, o: "12 17" }, line("M12 17 6 12")) + dot(12, 17, 2) + line("M8 21h8"), "少ない", "多い"),
  "fallback-model": work("予備モデルへ切り替え", filledRect(2, 3, 8, 7, 1.5) + rect(14, 14, 8, 7, 1.5) + draw("M10 6h8v5") + draw("M15 8l3 3 3-3"), "通常", "切り替え"),
};
