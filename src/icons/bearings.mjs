// 軸の形で意味が変わる矢印(4方向ずつ)、割合の円、表どうしの関係、図の部品。書式は controls.mjs と同じ
import { box, disc, draw, filled, filledCircle, filledRect, knockout, line, rect, ring, show, solid } from "../parts.mjs";
import { CROSS, PLUS } from "../seals.mjs";
import { SCAN_FRAME } from "../shapes.mjs";
import { around, TURNS } from "./directions.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const HEAD = filled("M12 2l6 8H6Z", "12 7");
const shaft = (prefix, ja, body, head = HEAD) => around(TURNS, prefix, (way) => `${way}向きの${ja}`, line(body) + head);

export const shaftArrows = {
  ...shaft("tailed-arrow", "矢羽根つき矢印", "M12 10V22M8 17l4-3 4 3M8 22l4-3 4 3"),
  ...shaft("dotted-arrow", "点線の矢印", "M12 13V14M12 17.5V18.5M12 22V22.01"),
  ...shaft("twin-arrow", "2本並んだ矢印", "M6.5 9V22M17.5 9V22", filled("M6.5 2l4.5 7H2Z", "6.5 6") + filled("M17.5 2 22 9H13Z", "17.5 6")),
  ...shaft("double-head-arrow", "二重の矢じり", "M12 18V22", filled("M12 2l6 7H6Z", "12 6") + filled("M12 11l6 7H6Z", "12 15")),
  ...shaft("crossed-arrow", "横線の入った矢印", "M12 10V22M6 16h12"),
  ...shaft("cupped-arrow", "くぼみから出る矢印", "M12 10V17M5 14v1a7 7 0 0 0 14 0v-1"),
  ...shaft("ball-arrow", "丸から出る矢印", "M12 10V15", HEAD + ring(12, 18.5, 3.5)),
  ...shaft("diamond-arrow", "ひし形から出る矢印", "M12 10V14", HEAD + solid("M12 14l4 4-4 4-4-4Z")),
  ...shaft("detour-arrow", "回り込む矢印", "M12 10V13L7 17 12 22", HEAD),
};

// 円の割合。25・50・75 は directions.mjs にある
const slice = (percent) => {
  const angle = (percent / 100) * 2 * Math.PI;
  const x = Number((12 + 9.5 * Math.sin(angle)).toFixed(1)), y = Number((12 - 9.5 * Math.cos(angle)).toFixed(1));
  return `M12 12V2.5A9.5 9.5 0 ${percent > 50 ? 1 : 0} 1 ${x} ${y}Z`;
};
export const shares = Object.fromEntries([10, 20, 30, 40, 60, 70, 80, 90].map((n) => [
  `progress-${n}`, matter(`進み具合${n}%`, "未着手", "進行中", ring(12, 12, 9.5) + filled(slice(n), "12 12")),
]));

const TABLES = filledRect(1, 3, 5, 18, 1.5) + filledRect(18, 3, 5, 18, 1.5);
const ROW = rect(2, 2, 20, 7, 2) + line("M9 2v7M15 2v7"), COLUMN = rect(2, 2, 7, 20, 2) + line("M2 9h7M2 15h7");
export const relations = {
  "relation-one-to-one": matter("1対1の関係", "未設定", "設定済み", TABLES + line("M6 12h12M12 8v8")),
  "relation-one-to-many": matter("1対多の関係", "未設定", "設定済み", TABLES + line("M6 12h12M11 12l7-6M11 12l7 6")),
  "relation-many-to-many": matter("多対多の関係", "未設定", "設定済み", TABLES + line("M6 6l12 12M6 18 18 6")),
  "axis-x": matter("横の軸", "表示しない", "表示中", line("M3 3V17") + line("M3 17H15") + filled("M14 12l8 5-8 5Z", "17 17")),
  "axis-y": matter("縦の軸", "表示しない", "表示中", line("M7 21H21") + line("M7 21V9") + filled("M7 2l5 8H2Z", "7 7")),
  "union-shapes": matter("図形の足し算", "重ねる前", "1つに結合", line("M3 3h11v7h7v11H10v-7H3Z") + filled("M3 3h11v7h7v11H10v-7H3Z", "12 12")),
  "subtract-shapes": matter("図形の引き算", "重ねる前", "切り抜き済み", filled("M3 3h11v7h-4v4H3Z", "7 7") + line("M14 10h7v11H10v-7")),
  "intersect-shapes": matter("図形の重なり", "重ねる前", "重なりだけ残す", line("M3 3h12v12H3ZM9 9h12v12H9Z") + show(solid("M9 9h6v6H9Z"))),
  "exclude-shapes": matter("図形の重なりを除く", "重ねる前", "重なりを抜く", filled("M3 3h11v7h-4v4H3Z", "7 7") + filled("M21 21H10v-7h4v-4h7Z", "17 17")),
  "blob-shape": matter("しずくのような自由な形", "未選択", "選択中", filled("M8 3c4-2 7 0 8.5 2.5S22 9 21.5 14 16 22 11.5 21 2 18.5 2.5 13 4 5 8 3Z", "12 12")),
  "row-add": matter("行を足す", "追加前", "追加済み", ROW + PLUS),
  "column-add": matter("列を足す", "追加前", "追加済み", COLUMN + PLUS),
  "row-delete": matter("行を消す", "残す", "削除", ROW + CROSS),
  "column-delete": matter("列を消す", "残す", "削除", COLUMN + CROSS),
};

export const keyLegends = {
  "text-direction-ltr": matter("左から右への文字送り", "標準", "左から右", line("M13 3v10M17 3v10M19 3h-8a3.5 3.5 0 0 0 0 7h2") + draw("M3 19h12") + filled("M14 15l7 4-7 4Z", "16 19")),
  "text-direction-rtl": matter("右から左への文字送り", "標準", "右から左", line("M13 3v10M17 3v10M19 3h-8a3.5 3.5 0 0 0 0 7h2") + draw("M21 19H9") + filled("M10 15l-7 4 7 4Z", "8 19")),
  "text-height": matter("文字の高さ", "自動", "指定", line("M2 6V4h11v2M7.5 4v16M5 20h5") + line("M19 8v8") + filled("M19 2l3.5 6h-7Z", "19 6") + filled("M19 22l3.5-6h-7Z", "19 18")),
  "focus-center": matter("中央に焦点", "固定なし", "中央", SCAN_FRAME + filledCircle(12, 12, 5)),
  "stack-push": matter("上に積む", "積む前", "積んだ", filledRect(3, 17, 18, 5, 1.5) + line("M12 2v6") + filled("M7 7h10l-5 7Z", "12 10")),
  "stack-pop": matter("上から取り出す", "取り出す前", "取り出した", filledRect(3, 17, 18, 5, 1.5) + line("M12 14V8") + filled("M7 9h10l-5-7Z", "12 7")),
  "bottom-bar": matter("下の操作バー", "隠す", "表示", rect(3, 3, 18, 18, 3) + knockout(box(3, 14, 18, 7, 3), disc(8, 17.5, 1.3) + disc(12, 17.5, 1.3) + disc(16, 17.5, 1.3), "12 18")),
};
