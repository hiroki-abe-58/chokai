// 記号と図(楽譜、図形、部品、統計の図、紙面、身ぶり)のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { block, dot, draw, fill, filled, filledRect, hide, line, rect, show } from "../parts.mjs";
import { about, pictured, SWAP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);
const NOTE = dot(10, 12, 3) + line("M13 12V2");

export const noteMarks = {
  staccato: matter("短く切る音符", "ふつうの長さ", "短く切る", NOTE + show(dot(10, 19, 2))),
  "accent-note": matter("強く鳴らす音符", "ふつうの強さ", "強く鳴らす", NOTE + draw("M5 17l11 2-11 3")),
  "final-barline": matter("曲の終わりの線", "途中", "終わり", line("M2 6h13M2 12h13M2 18h13M15 6v12") + show(block(18, 4, 4, 16, 1))),
  "key-transpose": matter("移調", "元の調", "移した調", pictured("music", SWAP)),
};

export const figureMarks = {
  hyperbola: matter("双曲線", "曲線だけ", "漸近線つき", line("M4 3c5 6 5 12 0 18M20 3c-5 6-5 12 0 18") + draw("M7 3l10 18") + draw("M17 3 7 21")),
  "crystal-oscillator": matter("水晶の発振器", "停止", "発振中", line("M2 12h4M6 6v12M18 6v12M18 12h4") + filledRect(9, 4, 6, 16, 1)),
  "pareto-chart": matter("パレート図", "棒だけ", "累計つき", line("M2 21h20") + block(4, 11, 4, 8, 1) + block(10, 14, 4, 5, 1) + block(16, 16, 4, 3, 1) + draw("M4 8l7-4 10-2")),
  "tree-diagram": matter("樹形図", "一段目まで", "二段目まで", line("M2 12h4l5-6h3M6 12l5 6h3") + draw("M14 6l3-3h5") + draw("M14 6l3 3h5") + draw("M14 18l3-3h5") + draw("M14 18l3 3h5")),
  "fishbone-diagram": matter("特性要因図", "結果だけ", "原因を書き出した", line("M2 12h15") + filled("M17 8l5 4-5 4Z", "19 12") + draw("M4 4l4 8") + draw("M4 20l4-8") + draw("M10 4l4 8") + draw("M10 20l4-8")),
  "region-chart": matter("地域ごとのグラフ", "地図だけ", "数値つき", pair("map", "chart")),
};

export const sheetMarks = {
  "page-orientation": matter("用紙の向き", "縦", "横", hide(rect(5, 2, 14, 20, 2)) + show(rect(2, 5, 20, 14, 2))),
  "page-gutter": matter("本のノド", "余白なし", "余白あり", rect(2, 4, 20, 16, 2) + line("M12 4v16") + fill("M8 4h8v16H8Z", "12 12")),
  shrug: matter("肩をすくめる人", "立っている", "お手上げ", dot(12, 4, 2) + line("M12 10v6M8 22l4-6 4 6") + hide(line("M12 10l-5 5M12 10l5 5")) + show(line("M12 10l-6 3-3-5M12 10l6 3 3-5"))),
};
