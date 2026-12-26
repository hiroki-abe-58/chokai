// 画像生成・文章生成・AI 開発の追加分。spark は AI が作ったものにだけ付ける。書式は controls.mjs と同じ
import {
  dot, draw, erase, filled, filledCircle, filledRect, fiveStar, inverted, line, move, rect, ring, show, solid, star,
} from "../parts.mjs";
import { CORNER_LENS, PAGE_SHAPE } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const made = (label, body) => [label, "生成前", "生成済み", body];

// 右下を空けた画像の枠と紙。空いた所に印を置く
const PICTURE = line("M10 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 15l5-5 4 4") + dot(15.5, 7.5, 1.4);
const SPARK = filled(star(17, 17, 5), "17 17");

export const imageStudio = {
  "photo-restore": made("古い写真の修復", rect(3, 3, 18, 18, 2) + erase("M3 9l4 1 1 4 4-1 1 5 3 3") + draw("M3 16l5-5 5 5 3-3 5 5") + line("M16 8h.01")),
  "style-mix": item("画風の混合", "片方", "混合",
    ring(8, 9, 6) + ring(16, 9, 6) + filled("M12 4.6a6 6 0 0 1 0 8.8 6 6 0 0 1 0-8.8Z", "12 9") + draw("M12 17v4") + draw("M10 19l2 2 2-2")),
  "emoji-maker": made("絵文字を作る", line("M20.5 10A9 9 0 1 0 10 20.5M8.5 9.5h.01M14 9.5h.01M8 14a4 4 0 0 0 4 2") + SPARK),
  "icon-maker": made("アイコンを作る", line("M10 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5") + ring(8, 8, 2) + line("M13 6h4v4h-4ZM6 13h4v4") + SPARK),
  "image-restyle": made("写真を絵にする", PICTURE + SPARK),
  "mesh-wireframe": item("網目の立体", "面", "網目",
    line("M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10") + draw("M3 17l9-5 9 5") + draw("M12 2v10") + draw("M7.5 4.5v15") + draw("M16.5 4.5v15")),
  "turntable-3d": item("立体を回す", "正面", "回転中",
    line("M12 3l5 3v6l-5 3-5-3V6ZM7 6l5 3 5-3M12 9v6") + draw("M5 14c-6 4 4 7 9 6.5") + draw("M12 18l3 2.5-3 2") + draw("M19 14c3 2 2 4-1 5.5")),
  rigging: item("骨組みを入れる", "なし", "設定済み",
    filledCircle(12, 4, 2.5) + filledCircle(4.5, 11, 2) + filledCircle(19.5, 11, 2) + filledCircle(8, 21, 2) + filledCircle(16, 21, 2) + line("M12 7v7M12 9l-5 1.5M12 9l5 1.5M12 14l-3.5 5.5M12 14l3.5 5.5")),
  moodboard: item("ムードボード", "作成前", "作成済み",
    filledRect(3, 3, 10, 7, 1) + rect(3, 13, 7, 8, 1) + line("M16 3h5v5h-5Z") + filledCircle(16.5, 16, 4)),};

export const textStudio = {
  "chat-branch": item("会話の分岐", "一本道", "分岐",
    filled("M2 3h12v8H8l-3 3v-3H2Z", "8 7") + line("M8 17v4") + draw("M8 17h8a3 3 0 0 0 3-3v-3") + draw("M16.5 13l2.5-2.5 2.5 2.5")),
  "meeting-summary": made("会議の要約", filledCircle(7, 4, 2.5) + filledCircle(17, 4, 2.5) + line("M3 12a4 3.5 0 0 1 8 0M13 12a4 3.5 0 0 1 8 0") + draw("M3 17h18") + draw("M3 21h11")),
  "poem-writer": made("詩を書く", line("M20 3C10 3 6 9 5 21M20 3c0 8-4 12-13 12M9 12h6") + draw("M13 20h8")),
  "quiz-maker": made("問題を作る", inverted(PAGE_SHAPE, "M9 11A3 3 0 1 1 12 14v1M12 18h.01", "12 14")),
  "product-copy": made("商品の説明文", line("M3 3h8v8H3ZM15 4h6M15 9h4") + draw("M3 15h18") + draw("M3 20h12")),
  "text-to-diagram": made("文章を図にする", line("M2 4h9M2 9h6") + filledRect(14, 3, 8, 5, 1) + draw("M18 8v4") + draw("M10 15v-3h11v3") + filledRect(6, 16, 7, 5, 1) + filledRect(16, 16, 7, 5, 1)),
  "text-to-slides": made("文章をスライドにする", line("M2 3h20M4 3v12h16V3M12 15v3M8 22l4-4 4 4M8 7h5") + draw("M8 11h8")),
  "document-chat": item("資料に質問", "質問前", "回答済み",
    line("M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5M8 9h4M8 13h1") + inverted("M12 12h10v8h-5l-3 3v-3h-2Z", "M15 16h4", "17 16")),
  "voice-note": item("音声メモ", "録音前", "録音済み",
    line("M4 3h16v18H4Z") + line("M8 10v4M12 7v10M16 10v4") + draw("M8 18.5h8")),
  dictation: item("話して入力", "停止中", "入力中",
    filled("M4 5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0Z", "7 7") + line("M1.5 10a5.5 5.5 0 0 0 11 0M7 16v4") + draw("M15 6h7") + draw("M16 11h6") + draw("M12 20h10")),
  "word-choice": item("言い換えの候補", "元の語", "候補あり",
    filledRect(2, 9, 8, 6, 1.5) + draw("M10 12h3M13 5v14") + draw("M13 5h8") + draw("M13 12h8") + draw("M13 19h8")),
  "language-detect": item("言語の判定", "不明", "判定済み",
    line("M3 5h9M7.5 3v2M10 5c0 4-3 7-7 8M5 8c1 3 4 5 6 5") + CORNER_LENS),
};

export const modelWork = {
  "data-split": item("学習用と検証用に分割", "分割前", "分割済み",
    move({ x: -1 }, filledRect(3, 5, 12, 14, 1)) + move({ x: 1 }, line("M15 5h6v14h-6")) + line("M6 9h5M6 13h5")),
  hyperparameter: item("設定値の探索", "探索前", "最適",
    line("M3 3v18h18") + line("M7 6h.01M13 4h.01M20 6h.01M7 17h.01M20 17h.01") + filledCircle(13.5, 11.5, 4)),
  "early-stopping": item("早期終了", "学習中", "終了",
    line("M3 3v18h18M6 6c1 7 3 10 7 10") + draw("M14 4v14") + erase("M13 16c3 0 5-2 8-6") + filledRect(17, 4, 4, 4, 0.5)),
  "encoder-decoder": item("圧縮と復元", "停止中", "処理中",
    filled("M2 3l7 5v8l-7 5Z", "5 12") + filled("M22 3l-7 5v8l7 5Z", "19 12") + line("M12 9v6")),
  "activation-function": item("活性化関数", "直線", "折れ線",
    line("M12 3v18M2 17h20") + erase("M4 21 20 5") + draw("M3 17h9l8-11")),
  convolution: item("畳み込み", "左上", "走査中",
    line("M2 3h13v13H2Z") + move({ x: 5, y: 5 }, filledRect(2, 3, 8, 8, 0.5)) + filledRect(18, 17, 4, 4, 0.5)),
  "gradient-descent": item("勾配降下", "頂上", "谷底",
    line("M2 4c4 0 5 15 10 15S18 4 22 4") + move({ x: 7, y: 9.5 }, filledCircle(5, 5, 2.5))),
  "neuron-dropout": item("一部の無効化", "全結合", "一部無効",
    line("M7 6h10M7 18h10") + erase("M7 7l10 4") + erase("M7 17l10-4") + ring(5, 6, 2) + ring(5, 18, 2) + filledCircle(19, 6, 2) + ring(19, 12, 2) + filledCircle(19, 18, 2)),
  "reward-loop": item("強化学習", "学習前", "学習中",
    line("M20 9A9 9 0 0 0 4 8M20 4v5h-5") + draw("M20 16a9 9 0 0 1-16-1") + draw("M4 20v-5h5") + filled(fiveStar(12, 12.3, 4), "12 12")),
  "retrieval-generation": item("検索してから回答", "検索前", "回答済み",
    line("M9 20H4V3h11v5M8 7h3M8 11h1") + ring(14, 13, 3.5) + line("M16.5 15.5 20 19") + draw("M20 3v4") + draw("M18 5h4")),
  chunking: item("文書の細切れ", "一枚", "分割済み",
    move({ y: -1 }, filledRect(4, 3, 16, 5, 1)) + rect(4, 9.5, 16, 5, 1) + move({ y: 1 }, filledRect(4, 16, 16, 5, 1))),
  "result-rerank": item("結果の並べ替え", "元の順", "並べ替え済み",
    move({ y: 14 }, filledRect(3, 3, 11, 4, 1)) + rect(3, 10, 11, 4, 1) + move({ y: -14 }, rect(3, 17, 11, 4, 1)) + line("M19 4v16M17 6l2-2 2 2M17 18l2 2 2-2")),
  "knowledge-graph": item("知識のつながり", "ばらばら", "つながった",
    filledCircle(12, 12, 3) + ring(4, 5, 2) + ring(20, 6, 2) + ring(5, 20, 2) + ring(19, 19, 2) + draw("M10 10 5.5 6.5") + draw("M14.5 10.5l4-3") + draw("M10 14.5 6.5 18.5") + draw("M14 14l3.5 3.5")),
  "expert-routing": item("専門モデルの振り分け", "待機中", "振り分け中",
    filledCircle(4, 12, 2.5) + rect(16, 2, 6, 5, 1) + filledRect(16, 9.5, 6, 5, 1) + rect(16, 17, 6, 5, 1) + line("M7 12h2") + draw("M9 12h6") + line("M9 12l5-7M9 12l5 7")),
  "edge-ai": item("端末で動く AI", "クラウド", "端末内",
    rect(6, 2, 12, 20, 2.5) + filled(star(12, 10.5, 4), "12 10.5") + line("M11 19h2") + draw("M2 8v8") + draw("M22 8v8")),
  "streaming-output": item("少しずつ出力", "待機中", "出力中",
    line("M3 5h18") + draw("M3 10h14") + draw("M3 15h9") + filledRect(3, 18, 3, 4, 0.5)),
  "structured-output": item("決まった形で出力", "自由文", "整形済み",
    line("M8 3H7a2 2 0 0 0-2 2v5l-2 2 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5l2 2-2 2v5a2 2 0 0 1-2 2h-1") + draw("M9 8h6") + draw("M9 12h6") + draw("M9 16h6")),
  "agent-loop": item("考えて動く繰り返し", "停止中", "繰り返し中",
    line("M20 7a9.5 9.5 0 1 0 1.5 5") + filled(star(12, 12, 5), "12 12") + draw("M21 2v5h-5")),
  "human-handoff": item("人へ引き継ぐ", "AI が対応", "人が対応",
    line("M2 8h7v7H2ZM5.5 8V5M4.5 11.5h.01M6.5 11.5h.01") + draw("M11 11h3") + filledCircle(18, 8, 3) + line("M13 20v-1a5 5 0 0 1 10 0v1")),
  "model-registry": item("モデルの保管庫", "未登録", "登録済み",
    line("M3 12v9h18v-9M10 16.5h4") + inverted("M3 3h18v9H3Z", "M10 7.5h4", "12 7.5")),
  "model-drift": item("精度の劣化", "安定", "劣化",
    line("M3 3v18h18") + line("M6 8h6") + draw("M12 8c4 0 5 3 8 9") + erase("M12 8h8")),
  "privacy-mask": item("個人情報を伏せる", "表示", "伏せる",
    filledCircle(6, 7, 3) + line("M2 18v-1a4 4 0 0 1 8 0v1") + erase("M14 7h7") + erase("M14 12h7") + erase("M14 17h5") + show(solid("M13 5h9v4h-9ZM13 10h9v4h-9ZM13 15h6v4h-6Z"))),
};
