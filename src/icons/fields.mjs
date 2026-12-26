// フォームを組み立てる入力欄の部品と、道路の警戒標識。書式は controls.mjs と同じ
import { circle, dot, draw, inverted, line, rect } from "../parts.mjs";

// 左に種類の印、右に入力した線が伸びる
const BOX = rect(2, 5, 20, 14, 2);
const field = (label, mark, value = "M14 12h5") => [label, "未入力", "入力済み", BOX + mark + draw(value)];
export const inputFields = {
  "field-text": field("一行の文字の欄", line("M6 9h5M8.5 9v6")),
  "field-number": field("数の欄", line("M7 9v6M10 9v6M5 11h7M5 13h7")),
  "field-password": field("暗証の欄", dot(6, 12, 1) + dot(9, 12, 1) + dot(12, 12, 1), "M16 9v6"),
  "field-date": field("日付の欄", rect(5, 9, 6, 6, 1) + line("M5 11h6")),
  "field-time": field("時刻の欄", circle(8, 12, 3) + line("M8 11v1h1")),
  "field-search": field("検索の欄", circle(8, 11, 2) + line("M9.5 12.5 11 15")),
  "field-file": field("ファイルの欄", line("M8 15V9M6 11l2-2 2 2")),
  "field-multiline": ["複数行の文字の欄", "未入力", "入力済み", rect(2, 3, 20, 18, 2) + line("M6 8h3") + draw("M6 12h12M6 16h8")],
  "field-select": ["選択肢の欄", "未選択", "選択中", BOX + line("M14 11l2 2 2-2") + draw("M6 12h4")],
  "field-stepper": ["増減ボタン付きの欄", "未入力", "入力済み", BOX + line("M14 10l2-2 2 2M14 14l2 2 2-2") + draw("M6 12h4")],
};

const DIAMOND = "M12 1.5 22.5 12 12 22.5 1.5 12Z";
const road = (label, lines) => [`${label}の標識`, "なし", "この先あり", inverted(DIAMOND, lines, "12 12")];
export const roadWarnings = {
  "road-t-junction": road("丁字路", "M8 9h8M12 9v8"),
  "road-side-right": road("右から合わさる道", "M10 7v10M10 12h6"),
  "road-side-left": road("左から合わさる道", "M14 7v10M14 12H8"),
  "road-y-junction": road("Y 形の道", "M12 17v-4M12 13 9 8M12 13l3-5"),
  "road-bend-right": road("右カーブ", "M10 17v-5l5-4M12 8h3v3"),
  "road-bend-left": road("左カーブ", "M14 17v-5L9 8M12 8H9v3"),
  "road-winding": road("つづら折り", "M12 17v-2l-3-2 6-3-3-2V7"),
  "road-narrows": road("幅が狭くなる道", "M8 7v3l2 3v4M16 7v3l-2 3v4"),
  "road-two-way": road("対面通行", "M9 16V8M7.5 10 9 8l1.5 2M15 8v8M13.5 14l1.5 2 1.5-2"),
};
