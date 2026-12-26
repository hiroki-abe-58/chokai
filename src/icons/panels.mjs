// 画面の分割と余白、流れ図、つながりの図。書式は controls.mjs と同じ
import { area, block, box, circle, disc, dot, draw, erase, fill, filledCircle, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";

const choice = (label, ...parts) => [label, "未選択", "選択中", parts.join("")];
const setting = (label, ...parts) => [label, "オフ", "オン", parts.join("")];

const FRAME = rect(3, 3, 18, 18, 2);
// 画面の分け方。選ぶと一番広い区画が塗られる
const split = (label, lines, main) => choice(label, fill(box(...main, 0)), FRAME, line(lines));

export const screenSplits = {
  "split-left-wide": split("左が広い2列", "M15 3v18", [3, 3, 12, 18]),
  "split-right-wide": split("右が広い2列", "M9 3v18", [9, 3, 12, 18]),
  "split-top-tall": split("上が広い2段", "M3 15h18", [3, 3, 18, 12]),
  "split-bottom-tall": split("下が広い2段", "M3 9h18", [3, 9, 18, 12]),
  "split-left-stack": split("左に縦長、右に2段", "M12 3v18M12 12h9", [3, 3, 9, 18]),
  "split-right-stack": split("右に縦長、左に2段", "M12 3v18M3 12h9", [12, 3, 9, 18]),
  "split-top-pair": split("上に横長、下に2列", "M3 12h18M12 12v9", [3, 3, 18, 9]),
  "split-bottom-pair": split("下に横長、上に2列", "M3 12h18M12 3v9", [3, 12, 18, 9]),
  "split-quarters": split("4分割", "M12 3v18M3 12h18", [3, 3, 9, 9]),
  "split-header-sidebar": split("上部と左に枠", "M3 9h18M9 9v12", [9, 9, 12, 12]),
  "split-header-right": split("上部と右に枠", "M3 9h18M15 9v12", [3, 9, 12, 12]),
  "split-holy-grail": split("上下と左に枠", "M3 8h18M3 17h18M9 8v9", [9, 8, 12, 9]),
};

// 余白を付ける側。付けると、その側の帯が塗られて中身が寄る
const spacing = (label, band, edge) => setting(label, fill(box(...band, 0)), FRAME, line(edge));
export const sideSpacing = {
  "space-top": spacing("上の余白", [3, 3, 18, 5], "M3 8h18M9 14h6"),
  "space-bottom": spacing("下の余白", [3, 16, 18, 5], "M3 16h18M9 10h6"),
  "space-left": spacing("左の余白", [3, 3, 5, 18], "M8 3v18M14 9v6"),
  "space-right": spacing("右の余白", [16, 3, 5, 18], "M16 3v18M10 9v6"),
  "space-vertical": setting("上下の余白", fill(box(3, 3, 18, 4.5, 0) + box(3, 16.5, 18, 4.5, 0)), FRAME, line("M3 7.5h18M3 16.5h18M9 12h6")),
  "space-horizontal": setting("左右の余白", fill(box(3, 3, 4.5, 18, 0) + box(16.5, 3, 4.5, 18, 0)), FRAME, line("M7.5 3v18M16.5 3v18M12 9v6")),
};

// 中身を寄せる9つの位置
const COLUMNS = { left: ["左", 8], center: ["中央", 12], right: ["右", 16] };
const ROWS = { top: ["上", 8], middle: ["中段", 12], bottom: ["下", 16] };
export const contentPositions = Object.fromEntries(Object.entries(ROWS).flatMap(([row, [rowName, y]]) =>
  Object.entries(COLUMNS).map(([column, [columnName, x]]) => [
    `position-${row}-${column}`, choice(`${rowName}の${columnName}に置く`, FRAME, move({ s: 2, o: `${x} ${y}` }, block(x - 1.5, y - 1.5, 3, 3, 0.5))),
  ])));

const step = (label, ...parts) => [label, "未着手", "完了", parts.join("")];
export const flowCharts = {
  "flow-down": step("上から下への流れ", rect(7, 2, 10, 6, 1), line("M12 8v7M9 12l3 3 3-3"), filledRect(7, 16, 10, 6, 1)),
  "flow-right": step("左から右への流れ", rect(2, 7, 6, 10, 1), line("M8 12h6M11 9l3 3-3 3"), filledRect(16, 7, 6, 10, 1)),
  "flow-branch": step("条件で分かれる流れ", area("M12 2l5 5-5 5-5-5Z"), line("M7 7H4v8M17 7h3v8"), filledRect(2, 16, 6, 6, 1), rect(16, 16, 6, 6, 1)),
  "flow-join": step("1つに集まる流れ", rect(2, 2, 6, 6, 1), rect(16, 2, 6, 6, 1), line("M5 8v4h14V8M12 12v4"), filledRect(8, 16, 8, 6, 1)),
  "flow-return": step("やり直しの流れ", rect(2, 3, 8, 7, 1), filledRect(14, 3, 8, 7, 1), line("M10 6.5h4M18 10v8H6v-7M3 14l3-3 3 3")),
  "flow-start-end": step("始まりと終わり", rect(3, 2, 18, 6, 3), line("M12 8v8"), filledRect(3, 16, 18, 6, 3)),
};

const linked = (label, ...parts) => [label, "未接続", "接続済み", parts.join("")];
const nodes = (...points) => points.map(([x, y]) => circle(x, y, 2.5)).join("");
export const graphShapes = {
  "graph-ring": linked("輪になったつながり", nodes([12, 4.5], [19.5, 12], [12, 19.5], [4.5, 12]), line("M6.3 10.2l3.9-3.9M13.8 6.3l3.9 3.9M17.7 13.8l-3.9 3.9"), draw("M10.2 17.7l-3.9-3.9")),
  "graph-hub": linked("中心から広がるつながり", filledCircle(12, 12, 3), nodes([4.5, 4.5], [19.5, 4.5], [4.5, 19.5], [19.5, 19.5]), line("M6.3 6.3l3.5 3.5M17.7 6.3l-3.5 3.5M6.3 17.7l3.5-3.5M17.7 17.7l-3.5-3.5")),
  "graph-path": linked("一筆のつながり", nodes([4.5, 19], [9, 7], [15, 17]), line("M5.4 16.7l2.7-7.4M10.2 9.2l3.6 5.6M15.9 14.7l1.9-5.8"), filledCircle(19, 5.5, 3.5)),
  "graph-mesh": linked("すべてつながる", nodes([4.5, 4.5], [19.5, 4.5], [4.5, 19.5], [19.5, 19.5]), line("M7 4.5h10M7 19.5h10M4.5 7v10M19.5 7v10"), draw("M6.3 6.3l11.4 11.4"), draw("M17.7 6.3 6.3 17.7")),};

const change = (label, before, after, ...parts) => [label, before, after, parts.join("")];
export const gitStates = {
  "pull-request-draft": change("下書きの変更提案", "下書き", "提出済み", circle(6, 6, 3), circle(6, 18, 3), circle(18, 18, 3), line("M6 9v6M18 4h.01M18 8h.01M18 12h.01"), draw("M18 15V4")),
  "pull-request-closed": change("取り下げた変更提案", "提案中", "取り下げ", circle(6, 6, 3), circle(6, 18, 3), circle(18, 18, 3), line("M6 9v6M18 12v3"), hide(line("M18 6v6")), draw("M15 3l6 6"), draw("M21 3l-6 6")),
  "pull-request-create": change("変更提案を作る", "作成前", "作成済み", circle(6, 6, 3), circle(6, 18, 3), line("M6 9v6M13 6h3a2 2 0 0 1 2 2v3"), hide(line("M18 15v6M15 18h6")), show(dot(18, 18, 4))),
  "commit-vertical": change("縦に並ぶ記録点", "未記録", "記録済み", line("M12 2v6M12 16v6"), filledCircle(12, 12, 4)),
  "branch-add": change("枝を増やす", "追加前", "追加済み", circle(6, 18, 3), circle(6, 6, 3), line("M6 9v6M9 18h2a7 7 0 0 0 7-7"), hide(line("M18 3v6M15 6h6")), show(dot(18, 6, 4))),
  "branch-remove": change("枝を減らす", "あり", "削除済み", circle(6, 18, 3), circle(6, 6, 3), line("M6 9v6M15 6h6"), erase("M9 18h2a7 7 0 0 0 7-7")),
  "commit-graph": change("記録の枝分かれ図", "未確認", "確認済み", line("M6 2v20M6 17c8 0 12-2 12-9"), dot(6, 5, 2.2), dot(6, 17, 2.2), filledCircle(18, 6, 3)),
};

// 破線の図形。選ぶと実線で描き直される
const SIDES = "M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M12 3h.01M12 21h.01M3 12h.01M21 12h.01";
const drafted = (label, dashes, whole, o = "12 12") => [label, "仮置き", "確定", line(dashes) + fill(whole, o)];
export const dashedShapes = {
  "square-dashed": drafted("破線の四角", SIDES, box(6.5, 6.5, 11, 11, 1)),
  "circle-dashed": drafted("破線の丸", "M9.5 3.4a9 9 0 0 1 5 0M18.4 5.7a9 9 0 0 1 2.4 4.3M20.8 14a9 9 0 0 1-2.4 4.3M14.5 20.6a9 9 0 0 1-5 0M5.6 18.3a9 9 0 0 1-2.4-4.3M3.2 10a9 9 0 0 1 2.4-4.3", disc(12, 12, 5.5)),
  "triangle-dashed": drafted("破線の三角", "M10 6l2-3 2 3M16.5 10.5l2 3.5M20 17l2 4h-4M14 21h-4M6 21H2l2-4M5.5 14l2-3.5", "M12 9.5l5 8H7Z", "12 15"),
  "diamond-dashed": drafted("破線のひし形", "M9 5l3-3 3 3M18 8l1 1M19 9l3 3-3 3M18 16l-1 1M15 19l-3 3-3-3M6 16l-1-1M5 15l-3-3 3-3M6 8l1-1", "M12 7.5l4.5 4.5-4.5 4.5L7.5 12Z"),
};

// 線の端と角の形
const stroke = (label, shape, center, o) => choice(label, inverted(shape, center, o));
export const strokeShapes = {
  "line-cap-round": stroke("丸い線の端", "M2 6h14a6 6 0 0 1 0 12H2Z", "M6 12H16", "2 12"),
  "line-cap-square": stroke("四角い線の端", "M2 6h20v12H2Z", "M6 12H16", "2 12"),
  "line-cap-butt": stroke("平らな線の端", "M2 6h14v12H2Z", "M6 12H16", "2 12"),
  "line-join-round": stroke("丸い線の角", "M3 21V12a9 9 0 0 1 9-9h9v8h-8a2 2 0 0 0-2 2v8Z", "M7 17V12A5 5 0 0 1 12 7H17", "3 21"),
  "line-join-miter": stroke("とがった線の角", "M3 21V3h18v8H11v10Z", "M7 17V7H17", "3 21"),
  "line-join-bevel": stroke("斜めに落とした線の角", "M3 21V11l8-8h10v8h-7l-3 3v7Z", "M7 17V12L12 7H17", "3 21"),
};

export const windowMoves = {  "snap-left": setting("窓を左半分に", rect(2, 4, 20, 16, 2), line("M12 4v16M19 12h-3M17 10l-2 2 2 2"), fill(box(2, 4, 10, 16, 0), "2 12")),
  "snap-right": setting("窓を右半分に", rect(2, 4, 20, 16, 2), line("M12 4v16M5 12h3M7 10l2 2-2 2"), fill(box(12, 4, 10, 16, 0), "22 12")),
  "window-tile": setting("窓を並べる", hide(line("M3 3h12v9H3ZM9 12v9h12V9h-6")), show(line("M3 3h8v8H3ZM13 3h8v8h-8ZM3 13h8v8H3ZM13 13h8v8h-8Z"))),};
