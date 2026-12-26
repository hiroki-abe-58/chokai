// 一歩進んだグラフ、数と式の用語、印刷と組版、競技。書式は controls.mjs と同じ
import { block, dot, draw, fill, filled, filledCircle, filledRect, hide, line, move, rect, ring, show } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, pictured } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);
const AXES = line("M3 3v18h18");

export const finePlots = {
  sparkline: matter("小さな折れ線", "推移のみ", "最新値を強調", line("M2 15l4-5 4 4 4-8 4 5") + show(dot(19, 12, 3))),
  "dumbbell-chart": matter("二時点の差のグラフ", "差のみ", "後の値を強調", [[5, 4, 14], [12, 8, 19], [19, 4, 11]].map(([y, from, to]) => dot(from, y, 2) + line(`M${from + 2} ${y}H${to - 2}`) + filledCircle(to, y, 2)).join("")),
  "sunburst-chart": matter("階層のある円グラフ", "全体", "一つの枝を強調", ring(12, 12, 10) + ring(12, 12, 4) + line("M12 2v6M12 16v6M2 12h6M16 12h6M19 5l-4 4") + fill("M12 2a10 10 0 0 1 10 10h-6a4 4 0 0 0-4-4Z", "15 9")),
  "parallel-coordinates": matter("平行座標のグラフ", "軸のみ", "値の線あり", line("M4 3v18M12 3v18M20 3v18") + draw("M4 7l8 9 8-8") + draw("M4 17l8-9 8 9")),
  "population-pyramid": matter("人口ピラミッド", "片側のみ", "両側を比較", block(6, 2, 5, 6, 0.5) + block(4, 9, 7, 6, 0.5) + block(2, 16, 9, 6, 0.5) + filledRect(14, 3, 3, 4, 0.5) + filledRect(14, 10, 5, 4, 0.5) + filledRect(14, 17, 7, 4, 0.5)),
  "marimekko-chart": matter("幅も変わる積み上げ図", "区切りのみ", "一部を強調", rect(3, 3, 18, 18, 1) + line("M10 3v18M3 14h7M10 9h11") + fill("M10 9h11v12H10Z", "10 21")),
  "stream-graph": matter("流れる面グラフ", "輪郭", "塗りつぶし", filled("M2 9c5 0 5-5 10-5s5 4 10 4v4c-5 0-5-3-10-3s-5 4-10 4Z", "12 8") + line("M2 17c5 0 5-3 10-3s5 4 10 4")),
  "region-map": matter("地域別の塗り分け地図", "境界のみ", "一部を強調", line("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15") + fill("M9 3l6 3v15l-6-3Z", "12 12")),
  "summary-table": matter("集計の表", "明細のみ", "合計行を強調", rect(3, 3, 18, 18, 2) + line("M3 9h18M10 3v12") + fill("M3 15h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", "12 21") + line("M3 15h18")),
  "forecast-band": matter("予測の幅", "予測線のみ", "幅も表示", AXES + line("M6 16l5-4") + line("M11 12l9-4") + draw("M11 12l9-8") + draw("M11 12l9 1")),
  "threshold-line": matter("基準の線", "基準なし", "基準あり", AXES + block(6, 13, 3, 5, 0.5) + block(11, 6, 3, 12, 0.5) + block(16, 10, 3, 8, 0.5) + draw("M5 3h16")),
};

export const mathTerms = {
  "mean-line": matter("平均値", "ばらつき", "平均の線あり", dot(5, 18, 2) + dot(9, 6, 2) + dot(15, 17, 2) + dot(19, 5, 2) + draw("M2 12h20")),
  "mode-value": matter("最頻値", "分布", "最も多い値", block(3, 15, 4, 6, 0.5) + filledRect(10, 5, 4, 15, 0.5) + block(17, 12, 4, 9, 0.5)),
  "cube-volume": matter("体積", "外形", "中身あり", line("M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10") + fill("M3 7l9 5v10l-9-5Z", "12 17")),
  "permutation-order": matter("並べ方の数", "並べる前", "入れ替えた", move({ x: 12 }, dot(6, 16, 3)) + move({ x: -12 }, block(15, 13, 6, 6, 1)) + line("M6 8c3-5 9-5 12 0M18 3v5h-5")),
  "combination-pick": matter("選び方の数", "選ぶ前", "二つ選んだ", filledCircle(6, 6, 3) + ring(18, 6, 3) + ring(6, 18, 3) + filledCircle(18, 18, 3)),
};

export const printWork = {
  "crop-marks": matter("裁ち落としの印", "紙面のみ", "切る位置あり", rect(7, 7, 10, 10, 1) + draw("M7 2v2M2 7h2") + draw("M17 2v2M22 7h-2") + draw("M7 22v-2M2 17h2") + draw("M17 22v-2M22 17h-2")),
  "registration-mark": matter("色合わせの印", "ずれている", "重なった", line("M12 2v20M2 12h20") + filledCircle(12, 12, 5)),
  "color-bar": matter("印刷の色見本の帯", "刷る前", "刷った後", rect(2, 8, 20, 8, 1) + line("M7 8v8M12 8v8M17 8v8") + fill("M2 8h5v8H2Z", "4 16") + fill("M12 8h5v8h-5Z", "14 16")),
  "page-imposition": matter("面付け", "一ページ", "四ページ", rect(3, 2, 18, 20, 1) + filledRect(6, 5, 5, 6, 0.5) + show(block(13, 4, 6, 7, 0.5), block(5, 13, 6, 7, 0.5), block(13, 13, 6, 7, 0.5))),
  "perforation-line": matter("ミシン目", "つながっている", "切り離した", line("M3 4h18v7H3Z") + hide(line("M3 14h.01M7.5 14h.01M12 14h.01M16.5 14h.01M21 14h.01")) + move({ y: 2 }, line("M3 17h18v3H3Z"))),
  "ink-supply": matter("インクの補充", "残りわずか", "満タン", pair("printer", "drop")),
  "proof-print": matter("試し刷り", "確認前", "校了", pictured("printer", CHECK)),
  "print-deadline": matter("入稿の期限", "余裕あり", "期限間近", pictured("printer", CLOCK)),
  "print-error": matter("印刷の不具合", "正常", "不具合あり", pictured("printer", ALERT)),
};

export const raceTerms = {
  "ice-climbing": matter("氷壁登り", "登る前", "登っている", pair("mountain", "snow")),
  "frisbee-disc": matter("投げる円盤", "手元", "飛行中", move({ x: 5, y: -5 }, line("M2 15c0-3 12-3 12 0s-12 3-12 0Z") + line("M6 15h4")) + draw("M3 21l3-3") + draw("M9 21l3-3")),
  "starting-line": matter("出走の合図", "用意", "出発", pair("runner", "flag")),
  "race-time": matter("走った時間", "計測前", "記録あり", pair("runner", "stopwatch")),
  "race-result": matter("競走の順位", "未確定", "入賞", pair("runner", "medal")),
  "running-route": matter("走る道順", "未定", "決定", pair("runner", "mappin")),
};
