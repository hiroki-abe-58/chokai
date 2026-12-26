// グラフと分析。書式は controls.mjs と同じ
import {
  area, block, box, dot, dotted, draw, erase, fill, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, spark,
} from "../parts.mjs";

const AXES = line("M3.5 3.5v17h17");
const PYRAMID = "M12 3l9.5 17.5h-19Z";
// ヒートマップの4×4の升目。数字が大きいほど濃い
const HEAT = ["1123", "1232", "2321", "3211"].flatMap((row, y) => [...row].map((level, x) => [3 + x * 4.8, 3 + y * 4.8, level / 3]));

export const charts = {
  // 形
  "bar-chart": ["棒グラフの向き", "縦棒", "横棒",
    move({ r: 90 }, block(3.5, 12.5, 4.4, 8, 1), block(9.8, 3.5, 4.4, 17, 1), block(16.1, 8.5, 4.4, 12, 1))],
  "pie-chart": ["円グラフ", "全体", "内訳を選択中",
    area("M11 4.5a8.5 8.5 0 1 0 8.5 8.5H11Z") + move({ x: 0.6, y: -0.6 }, filled("M14 3a7 7 0 0 1 7 7h-7Z", "16.2 7.8"))],
  "donut-chart": ["構成比", "全体", "最大の項目を強調中",
    fill("M12 3A9 9 0 1 0 20.5 15l-4.7-1.7A4 4 0 1 1 12 8Z") + ring(12, 12, 9) + ring(12, 12, 4) + line("M12 3v5M20.5 15l-4.7-1.7")],
  "area-chart": ["面グラフ", "線のみ", "塗りつぶし", AXES + fill("M7 14.5l4-5.5 3.5 3L20 6v11.5H7Z", "13.5 17.5") + line("M7 14.5l4-5.5 3.5 3L20 6")],
  "scatter-plot": ["散布図", "点のみ", "傾向線あり",
    AXES + [[7.8, 15.5], [9.5, 10], [13.5, 13.8], [14.5, 6.5], [18.8, 9.8]].map((p) => dot(...p, 1.5)).join("") + draw("M7 18 20.5 4.5")],
  candlestick: ["株価チャート", "下落", "上昇",
    line("M6 3v4M6 15v4M12 8v3M12 17v4M18 3v2M18 13v4") + filledRect(4, 7, 4, 8, 0.8) + filledRect(10, 11, 4, 6, 0.8) + filledRect(16, 5, 4, 8, 0.8)],
  "funnel-chart": ["段階ごとの人数", "集計前", "集計済み",
    filled("M3 4h18l-2.4 4.5H5.4Z", "12 6") + filled("M7 11.3h10l-1.9 3.6H8.9Z", "12 13") + filledRect(10.3, 17.6, 3.4, 3.2, 0.5)],
  "stacked-bar": ["積み上げ棒グラフ", "合計", "内訳",
    block(2, 16, 6, 5, 0.8) + block(9, 14, 6, 7, 0.8) + block(16, 15, 6, 6, 0.8) + filledRect(3, 10, 4, 4, 0.5) + filledRect(10, 5, 4, 7, 0.5) + filledRect(17, 8, 4, 5, 0.5)],
  "combo-chart": ["複合グラフ", "棒のみ", "折れ線も表示",
    block(3, 15, 4.5, 6, 0.8) + block(9.8, 12, 4.5, 9, 0.8) + block(16.6, 14, 4.5, 7, 0.8) + line("M4 10h.01M10 5.5h.01M15 8h.01M20.5 3.5h.01") + draw("M4 10l6-4.5L15 8l5.5-4.5")],
  "bubble-chart": ["バブルチャート", "枠のみ", "塗りつぶし", AXES + filledCircle(8.8, 14.5, 2) + filledCircle(15.8, 9, 4) + filledCircle(8.5, 7, 1.5)],
  "waterfall-chart": ["増減グラフ", "途中まで", "合計も表示",
    block(2.5, 14, 4, 6.5, 0.6) + block(7.7, 9, 4, 5.5, 0.6) + block(12.9, 4, 4, 5.5, 0.6) + line("M18.5 20.5h2") + show(block(18.1, 4, 4, 16.5, 0.6))],
  heatmap: ["ヒートマップ", "集計前", "集計済み",
    hide(line(HEAT.map(([x, y]) => `M${x + 1.8} ${y + 1.8}h.01`).join(""))) + show(...HEAT.map(([x, y, level]) => `<g opacity="${+level.toFixed(2)}">${block(x, y, 3.8, 3.8, 0.6)}</g>`))],
  treemap: ["ツリーマップ", "全体", "最大の項目を選択中", fill("M5 4h7v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "7 12") + rect(3, 4, 18, 16, 2) + line("M12 4v16M12 11h9M16.5 11v9")],
  "box-plot": ["箱ひげ図", "範囲", "中央値", inverted(box(7, 7, 10, 10, 1), "M11 7v10", "12 12") + line("M2.5 12H7M17 12h4.5M2.5 9v6M21.5 9v6")],
  "bell-curve": ["正規分布", "全体", "平均の近く",
    fill("M8.5 20.5V11c1-3.8 2-6.5 3.5-6.5s2.5 2.7 3.5 6.5v9.5Z", "12 20") + line("M2.5 20.5h19M3 17.5c5.5 0 5-13 9-13s3.5 13 9 13")],

  // 図にする
  flowchart: ["フローチャート", "実行前", "分岐まで実行",
    filledRect(7.5, 2.5, 9, 4, 1) + line("M12 6.5V9M7.5 13h-3v4M16.5 13h3v4") + filled("M12 9l4.5 4-4.5 4-4.5-4Z", "12 13") + block(2, 17.5, 5, 4, 0.8) + block(17, 17.5, 5, 4, 0.8)],
  "mind-map": ["マインドマップ", "中心のみ", "枝あり",
    filledRect(7.5, 9.5, 9, 5, 2.5) + [[3.3, 5], [3.3, 19], [20.7, 5], [20.7, 19]].map(([x, y]) => dot(x, y, 1.6)).join("") +
    draw("M9 9.5C8.5 6 7 5 3.5 5") + draw("M9 14.5C8.5 18 7 19 3.5 19") + draw("M15 9.5c.5-3.5 2-4.5 5.5-4.5") + draw("M15 14.5c.5 3.5 2 4.5 5.5 4.5")],
  "pyramid-chart": ["階層図", "全体", "最上位", fill("M12 3l4.6 8.5H7.4Z", "12 8.5") + area(PYRAMID) + line("M7.4 11.5h9.2M5 16h14")],
  quadrant: ["4象限", "未分類", "分類済み", line("M12 3v18M3 12h18") + fill(box(14.5, 3, 6.5, 6.5, 1), "17 7") + dot(7, 7.5, 1.5) + dot(6, 17, 1.5) + dot(17.5, 16.5, 1.5)],

  // 読み取る
  "forecast-chart": ["予測", "実績のみ", "予測も表示", AXES + line("M7 16.5l3.5-5 3 2.5") + show(dotted("M15.5 11.5 20.5 5", 4))],
  trending: ["推移", "上昇傾向", "下降傾向",
    erase("M3 17l6-6 4 4 8-8") + draw("M3 7l6 6 4-4 8 8") + move({ y: 10, r: 90, o: "21 7" }, line("M15 7h6v6"))],
  analytics: ["分析", "閉じている", "表示中", inverted(box(3.5, 3.5, 17, 17, 2.5), "M8 16.5v-4M12 16.5v-9M16 16.5V14")],
  insights: ["AIの気づき", "なし", "あり",
    line("M3.5 18.5l5-5.5 4.5 3.5 7-8.5") + [[3.8, 18.3], [8.5, 13], [13, 16.5], [20, 8]].map((p) => dot(...p, 1.9)).join("") + show(spark(8.5, 5.5, 3.8))],
  percent: ["割合で表示", "数値", "割合", line("M18.5 5.5l-13 13") + filledCircle(7.2, 7.2, 2.7) + filledCircle(16.8, 16.8, 2.7)],
  ranking: ["順位", "暫定", "確定",
    line("M9 12.5H4.5A1.5 1.5 0 0 0 3 14v6.5h18V17a1.5 1.5 0 0 0-1.5-1.5H15") + filledRect(9, 8.5, 6, 12, 1) + show(dot(12, 4.2, 2))],

  // 進み具合
  kanban: ["カンバン", "未着手", "進行中",
    rect(2.5, 4, 19, 16, 2.5) + line("M8.8 4v16M15.2 4v16") + move({ x: 6.3 }, block(4.6, 7, 2.3, 5, 0.6))],
  gantt: ["工程表", "計画", "実績", filledRect(3, 3.7, 9, 4.2, 1.2) + filledRect(7.5, 9.9, 9, 4.2, 1.2) + filledRect(13, 16.1, 8, 4.2, 1.2)],
};
