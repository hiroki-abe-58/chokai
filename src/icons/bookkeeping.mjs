// 会計と投資、本づくり、地図と理科の補完。書式は controls.mjs と同じ
import { SMALL_YEN } from "../shapes.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const entry = (label, off, on, body) => [label, off, on, body];
const CORNER = disc(17, 17, 5.5);
const cornerYen = inverted(CORNER, `M17 17${SMALL_YEN}`, "17 17");

export const bookkeeping = {
  "journal-entry": entry("仕訳", "片方だけ", "左右そろった", line("M3 4h18M12 4v17M5 9h3M5 13h3") + draw("M16 9h3") + draw("M16 13h3")),
  "closing-accounts": entry("決算", "集計中", "締めた", rect(4, 2, 16, 20, 2) + line("M8 7h8M8 11h8") + draw("M8 15h8") + draw("M8 18h8")),
  "consumption-tax": entry("消費税", "税抜き", "税込み", engraved("M4 2h16v19l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L4 21Z", "percent", 12, 10, 1.1)),
  depreciation: entry("減価償却", "取得時", "年々減る", line("M2 3v18h20") + draw("M2 4h6v5h6v5h7")),
  "profit-and-loss": entry("損益", "内訳なし", "内訳あり", line("M2 12h20") + filledRect(4, 3, 6, 9, 1) + filledRect(14, 12, 6, 8, 1)),
  "yield-rate": entry("利回り", "横ばい", "上昇", engraved(disc(8.5, 15, 6.5), "percent", 8.5, 15, 1) + draw("M19 13V3M15.5 6.5 19 3l3.5 3.5")),
  "asset-allocation": entry("資産配分", "未設定", "設定済み", line("M8 7V4h8v3") + engraved(box(2, 7, 20, 14, 2), "piechart", 12, 14, 1)),
  "regular-savings": entry("毎月の積み立て", "停止中", "積み立て中", line("M21 9V5H3v16h6M3 10h9M8 2v5M16 2v5") + cornerYen),
  "tax-return": entry("確定申告", "作成中", "提出済み", line("M20 9V7l-5-5H4v20h7M8 8h4M8 12h2") + inverted(CORNER, "M17 20v-6M14.5 16L17 13.5L19.5 16", "17 17")),
  "stock-trade": entry("株の売買", "注文前", "約定", line("M2 14 8 7l4 4 8-8M15 3h5v5") + cornerYen),
  "compound-interest": entry("複利", "元本", "増えた", line("M3 21h18M5 17v.01M10 17v.01") + draw("M4 13c8 0 13-3 16-10") + draw("M15 17v-3M20 17V9")),
};

export const pressroom = {
  "book-band": entry("本の帯", "帯なし", "帯つき", rect(5, 2, 14, 20, 1.5) + line("M9 7h6") + filled(box(5, 12, 14, 6, 0), "12 15")),
  bookbinding: entry("製本", "ばらばら", "とじた", line("M8 3h13v18H8M12 8h5M12 12h5") + filledRect(3, 3, 5, 18, 1)),
  "author-royalty": entry("印税", "未払い", "支払い済み", line("M20 9V3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M9 8h6") + cornerYen),
  "book-release": entry("本の出版", "準備中", "発売", line("M12 21c-2-2-5-2-9-2V9c4 0 7 0 9 2 2-2 5-2 9-2v10c-4 0-7 0-9 2ZM12 12v8") + draw("M12 7V2M9 4.5 12 1.5l3 3")),};

export const chartroom = {
  altitude: entry("海抜", "非表示", "高さを表示", line("M2 21l8-14 8 14Z") + draw("M21 21V4M18.5 6.5 21 4l2.5 2.5")),
  "contour-lines": entry("等高線", "ふもと", "頂上", line("M12 3c6 0 10 3 9 9s-5 9-10 9-9-4-9-9 3-9 10-9Z") + filled("M12 7c3 0 6 1.5 5.5 5s-3 5-6 5-5-2-5-5 2-5 5.5-5Z", "12 12")),
  latitude: entry("緯度", "地球", "緯線を表示", ring(12, 12, 9.5) + draw("M4.5 7h15") + line("M2.5 12h19") + draw("M4.5 17h15")),
  longitude: entry("経度", "地球のみ", "経線を表示", ring(12, 12, 9.5) + line("M12 2.5v19") + draw("M12 2.5c-7 5-7 14 0 19") + draw("M12 2.5c7 5 7 14 0 19")),
  "map-scale": entry("地図の縮尺", "広い範囲", "細かい範囲", rect(2, 9, 20, 6, 1) + line("M2 5v.01M12 5v.01M22 5v.01M7 9v6M17 9v6") + filled(box(7, 9, 5, 6, 0), "7 12") + filled(box(17, 9, 5, 6, 0), "17 12")),
};

export const physics = {
  gravity: entry("重力", "浮いている", "落ちる", line("M2 21h20") + line("M6 5v3M18 5v3") + move({ y: 9 }, filledCircle(12, 6, 3.5))),
  friction: entry("摩擦", "静止", "引きずる", line("M2 18h20M4 22h.01M9 22h.01M14 22h.01M19 22h.01") + filledRect(3, 6, 10, 9, 1) + draw("M16 10.5h6M19.5 8l2.5 2.5-2.5 2.5")),
  "magnetic-field": entry("磁場", "弱い", "強い", rect(3, 9, 18, 6, 1) + filled(box(12, 9, 9, 6, 1), "16 12") + draw("M5 6c2-5 12-5 14 0") + draw("M5 18c2 5 12 5 14 0")),
  photosynthesis: entry("光合成", "夜", "日中", placedGlyph("sun", 6, 6, 1.1) + filled("M21 9c0 8-4 12-13 12 0-8 4-12 13-12Z", "14 15") + hide(line("M12 17l4-4")) + show(line("M3 15v3M3 21h.01"))),
  "median-value": entry("中央値", "探す", "見つけた", line("M12 3v7M9 7.5l3 3 3-3") + dot(3, 17, 1.5) + dot(7, 17, 1.5) + dot(17, 17, 1.5) + dot(21, 17, 1.5) + dot(12, 17, 1.5) + show(dot(12, 17, 4))),
};
