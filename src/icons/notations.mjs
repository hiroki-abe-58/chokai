// 数式の記号、約物、日本語の文字まわり。書式は controls.mjs と同じ
import { circle, dot, draw, filledRect, hide, line, move, rect, show, solid } from "../parts.mjs";

export const formulaMarks = {
  "set-union": ["和集合と共通部分", "和集合", "共通部分", move({ sy: -1, o: "12 12" }, line("M5 4v8.5a7 7 0 0 0 14 0V4"))],
  subset: ["部分集合", "含まれる", "含む", move({ sx: -1, o: "12 12" }, line("M19 4h-7.5a6.5 6.5 0 0 0 0 13H19")) + line("M5 21h14")],
  "element-of": ["集合の要素", "含まれる", "含まれない", line("M19 4h-6a8 8 0 0 0 0 16h6M5 12h13") + draw("M17 2 7 22")],
  therefore: ["ゆえに", "ゆえに", "なぜならば", move({ r: 180, o: "12 12" }, dot(12, 6, 2.2), dot(5.5, 17, 2.2), dot(18.5, 17, 2.2))],
  "square-root": ["平方根", "式のまま", "計算済み", line("M2 13h3l4 8L13 4h9") + draw("M14.5 10l5 8M19.5 10l-5 8")],
  "empty-set": ["空集合", "要素あり", "空", circle(12, 12, 7.5) + draw("M20 3 4 21")],
  "for-all": ["すべてについて", "すべて", "ひとつでも", hide(line("M4 4l8 16 8-16M7 10.5h10")) + show(line("M6 4h12v16H6M8 12h10"))],
  nabla: ["勾配と差分", "勾配", "差分", move({ sy: -1, o: "12 12" }, line("M3 4h18l-9 16Z"))],
  "product-symbol": ["総乗", "式のまま", "計算済み", line("M3 4h18M7 4v16M17 4v16") + draw("M10.5 12h3M12 10.5v3")],
  "temperature-unit": ["温度の単位", "摂氏", "華氏", circle(6, 6, 2.5) + hide(line("M20 8a5.5 5.5 0 1 0 0 8")) + show(line("M20 6h-8v13M12 12h6"))],
  "arc-angle": ["中心角", "未計測", "計測済み", line("M20 4 4 20h17") + draw("M13 20a9 9 0 0 0-2.6-6.4")],
  parallel: ["平行と垂直", "平行", "垂直", hide(line("M8 4v16M16 4v16")) + show(line("M12 4v16M4 20h16"))],
  "matrix-brackets": ["行列", "空", "値あり", line("M7 3H3v18h4M17 3h4v18h-4") + dot(9, 8, 1.7) + dot(15, 16, 1.7) + show(dot(15, 8, 1.7) + dot(9, 16, 1.7))],
};

const quoted = (label, off, on, body) => [label, off, on, body];
export const punctuationMarks = {
  "dagger-mark": quoted("短剣符", "短剣符", "二重短剣符", line("M12 2v20M6 8h12") + draw("M6 15h12")),
  "kagi-bracket": quoted("かぎかっこ", "一重", "二重", line("M11 3H5v10M13 21h6V11") + draw("M11 7H9v6M13 17h2v-6")),
  colon: quoted("区切りの点", "コロン", "セミコロン", dot(12, 7, 2.2) + hide(dot(12, 17, 2.2)) + show(solid("M12 14.8a2.2 2.2 0 0 1 2.2 2.2c0 2.6-1.4 4.6-3.6 5.4l-.6-1.4c1-.6 1.6-1.2 1.8-2a2.2 2.2 0 0 1 .2-4.2Z"))),
  "kuten-mark": quoted("句点と読点", "句点", "読点", hide(circle(9, 15, 4)) + show(line("M6 11l6 8"))),
  "caret-mark": quoted("山形の記号", "累乗", "挿入", move({ y: 7 }, line("M6 9l6-6 6 6")) + line("M4 21h16")),
  "kome-mark": quoted("米印の注記", "本文", "注記あり", line("M5 5l14 14M19 5 5 19") + [[12, 4], [12, 20], [4, 12], [20, 12]].map(([x, y]) => move({ s: 1.8, o: `${x} ${y}` }, dot(x, y, 1.2))).join("")),
  "postal-mark": quoted("郵便番号の記号", "未入力", "入力済み", line("M5 3h14M5 8h14M12 8v6") + [2, 9.5, 17].map((x) => filledRect(x, 17, 5, 5, 0.5)).join("")),
  "ditto-mark": quoted("同じくの印", "個別に書く", "上と同じ", line("M9 6 6 17M18 6l-3 11") + draw("M3 21h18")),
  "slash-mark": quoted("斜めの区切り", "スラッシュ", "バックスラッシュ", move({ sx: -1, o: "12 12" }, line("M18 3 6 21"))),
};

const KANJI = "M12 3v3M4 7h16M16.5 7c-1.5 6-5 10.5-11.5 13M7.5 7c1.5 6 5 10.5 11.5 13";
const SMALL_KANJI = "M12 9v2M6 12h12M15.5 12c-1 4-3.5 7-8 9M8.5 12c1 4 3.5 7 8 9";
export const japaneseTyping = {
  "kana-switch": ["英字とかなの切り替え", "英字", "かな", rect(2, 2, 20, 20, 4) + hide(line("M7 17l5-11 5 11M9 13.5h6")) + show(line("M7 8h10M11.5 5.5c-.5 5 0 9 1.5 12M15 10.5c-1.5 5-4 7-6 7-3 0-2-5.5 3-6s6 4 3 6"))],
  "kanji-sample": ["漢字の表示", "通常", "下線", line(KANJI) + draw("M2 22h20")],
  "ruby-text": ["漢字の上のふりがな", "なし", "あり", line(SMALL_KANJI) + filledRect(6, 2, 12, 4, 1)],
  "emphasis-dots": ["傍点", "なし", "あり", line("M5 10h14v11H5ZM5 15h14") + dot(5, 5, 1.7) + show(dot(12, 5, 1.7) + dot(19, 5, 1.7))],
  "character-width": ["全角と半角", "全角", "半角", move({ sx: 0.6, o: "12 12" }, rect(2, 4, 20, 16, 2)) + line("M10 16l2-8 2 8")],
  "ime-candidates": ["変換の候補", "一番目", "二番目", line("M3 5h9") + rect(6, 9, 16, 13, 2) + line("M14 13h4M14 18h4") + move({ y: 5 }, dot(10, 13, 1.6))],
};
