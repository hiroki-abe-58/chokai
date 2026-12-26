// 接続形態、立体図形、確率分布、関数の記号、月桂樹。書式は controls.mjs と同じ
import { spell, typeset } from "../lettering.mjs";
import { box, dot, dotted, draw, inverted, line, show, solid } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

// 節の並びと、節どうしを結ぶ線。オフは点線の下書き、オンで実線がつながる
const wired = (label, nodes, wires) => matter(`${label}の接続`, "設計中", "接続済み", nodes.map(([x, y]) => dot(x, y, 2.5)).join("") + dotted(wires, 14) + draw(wires));
const RING = [[12, 3], [20, 9], [17, 19], [7, 19], [4, 9]];
const loop = (points) => `M${points.map((p) => p.join(" ")).join("L")}Z`;
const spokesOf = ([x, y], points) => points.map((p) => `M${x} ${y}L${p.join(" ")}`).join("");
const pairs = RING.flatMap((a, i) => RING.slice(i + 1).map((b) => `M${a.join(" ")}L${b.join(" ")}`)).join("");
export const topologies = {
  "topology-bus": wired("一本の幹線", [[5, 5], [12, 19], [19, 5]], "M2 12H22M5 5V12M12 12V19M19 5V12"),
  "topology-ring": wired("輪", RING, loop(RING)),
  "topology-star": wired("中心から放射状", [[12, 12], [4, 4], [20, 4], [4, 20], [20, 20]], spokesOf([12, 12], [[4, 4], [20, 4], [4, 20], [20, 20]])),
  "topology-mesh": wired("網の目", RING, pairs),
  "topology-tree": wired("木の形", [[12, 4], [5, 12], [19, 12], [3, 20], [9, 20], [19, 20]], "M12 4L5 12L3 20M5 12L9 20M12 4L19 12V20"),
  "topology-line": wired("数珠つなぎ", [[3, 18], [9, 8], [15, 16], [21, 6]], "M3 18L9 8L15 16L21 6"),  "topology-hybrid": wired("輪と枝の混合", [[8, 4], [3, 13], [13, 13], [20, 8], [20, 19]], "M8 4L3 13H13ZM13 13L20 8M13 13L20 19"),
};

// 立体。見える稜線と、オンで塗る手前の面
const polyhedron = (label, edges, hidden, front) => matter(label, "線だけ", "面を塗る", line(edges) + (hidden ? dotted(hidden, 6) : "") + show(solid(front)));
export const polyhedra = {
  tetrahedron: polyhedron("正四面体", "M12 2L2 19L15 22L22 16ZM12 2L15 22", "M2 19L22 16", "M12 2L2 19L15 22Z"),
  octahedron: polyhedron("正八面体", "M12 1.5L2 12L12 22.5L22 12ZM12 1.5L9 14L12 22.5M2 12L9 14L22 12", "", "M12 1.5L2 12L9 14ZM9 14L22 12L12 22.5Z"),
  "hexagonal-prism": polyhedron("六角柱", "M7 2H17L22 6L17 10H7L2 6ZM2 6V18L7 22H17L22 18V6M7 10V22M17 10V22", "", "M7 10H17V22H7Z"),
  "hexagonal-pyramid": polyhedron("六角錐", "M12 2L2 17L7 22H17L22 17ZM12 2L7 22M12 2L17 22", "", "M12 2L7 22H17Z"),
  "triangular-prism": polyhedron("三角柱", "M8 3L2 18H14ZM8 3L16 6L22 21L14 18", "M2 18L10 21H22", "M8 3L2 18H14Z"),
  frustum: polyhedron("四角錐台", "M8 4H15L18 7H10ZM8 4L2 16L9 21H22L18 7M10 7L9 21", "", "M10 7H18L22 21H9Z"),
  hemisphere: matter("半球", "線だけ", "面を塗る", line("M2 9a10 3.5 0 0 1 20 0 10 3.5 0 0 1-20 0M2 9a10 11 0 0 0 20 0") + show(solid("M2 9a10 11 0 0 0 20 0c-1 5-19 5-20 0Z"))),
  "rectangular-block": polyhedron("直方体", "M2 9L8 4H22L16 9ZM2 9V20H16V9M16 20L22 15V4", "", "M2 9H16V20H2Z"),
};

const AXES = line("M2 2v20h20");
const curve = (label, path, area) => matter(label, "形だけ", "面積を示す", AXES + line(path) + show(solid(area)));
export const distributions = {
  "uniform-distribution": curve("一様分布", "M6 18V8h12v10", "M6 8H18V19H6Z"),
  "triangular-distribution": curve("三角分布", "M5 18l7-13 8 13", "M12 5L20 19H5Z"),
  "skewed-distribution": curve("偏った分布", "M5 18c1-15 5-15 7-7 1.5 5 4 7 9 7", "M5 19c1-16 5-16 7-8 1.5 5 4 7 9 8Z"),
  "bimodal-distribution": curve("二つ山の分布", "M4.5 18c1.5 0 2-10 4-10s2 7 4 7 2-11 4-11 2.5 14 4.5 14", "M4.5 19c1.5-1 2-11 4-11s2 7 4 7 2-11 4-11 2.5 14 4.5 15Z"),
  "exponential-distribution": curve("指数分布", "M5.5 4c0 9 4 14 15.5 14", "M5.5 4c0 9 4 14 15.5 15H5.5Z"),
};

// 枠に入れた関数の名前と、比べる記号
const named = (key, label, word, k = 1.3) => [`function-${key}`, matter(label, "未選択", "選択中", inverted(box(1.5, 4, 21, 16, 2), typeset(word, 12, 12, k, 15.5), "12 12"))];
const compared = (key, label, d) => [key, matter(label, "未選択", "選択中", inverted(box(2, 2, 20, 20, 2), d, "12 12"))];
export const functionSigns = Object.fromEntries([
  named("sin", "正弦の関数", "sin"),
  named("cos", "余弦の関数", "cos"),
  named("tan", "正接の関数", "tan"),
  named("log", "対数の関数", "log"),
  named("exp", "指数の関数", "exp"),
  named("max", "最大値を返す関数", "max"),
  named("min", "最小値を返す関数", "min"),
  named("sum", "合計を返す関数", "sum"),
  named("avg", "平均を返す関数", "avg"),
  named("abs", "絶対値を返す関数", "abs"),
  named("mod", "余りを返す関数", "mod"),
  named("lim", "極限の記号", "lim"),
  compared("greater-than", "より大きいの記号", "M8 7L16 12L8 17"),
  compared("less-than", "より小さいの記号", "M16 7L8 12L16 17"),
  compared("not-equal", "等しくないの記号", "M7 9.5H17M7 14.5H17M14.5 6L9.5 18"),
  compared("identical-to", "合同の記号", "M7 7.5H17M7 12H17M7 16.5H17"),
  compared("logical-not", "否定の記号", "M7 10H17V15"),]);

// 左右の月桂樹。葉は3枚ずつ
const LEAVES = [[4.5, 6], [2.8, 11.5], [5, 17]].map(([x, y]) => `M${x} ${y}c-2.5-.5-3-2.5-2.5-4 2 .3 3 2 2.5 4ZM${24 - x} ${y}c2.5-.5 3-2.5 2.5-4-2 .3-3 2-2.5 4Z`).join("");
const wreath = (label, word) => matter(label, "未獲得", "獲得", line("M9.5 21C5.5 19 4 15 4 11M14.5 21c4-2 5.5-6 5.5-10") + solid(LEAVES) + (word ? line(spell(word, 12, 10.5, 1.5)) : "") + show(line("M9.5 16.5h5")));
export const laurels = {
  "laurel-1": wreath("月桂樹の1位", "1"),
  "laurel-2": wreath("月桂樹の2位", "2"),
  "laurel-3": wreath("月桂樹の3位", "3"),
};
