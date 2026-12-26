// 数学・組版の記号、星座、チェスの駒。書式は controls.mjs と同じ
import { box, carved, disc, dot, draw, filled, filledCircle, hide, inverted, knockout, line, move, rect, ring, show, star } from "../parts.mjs";

const CIRCLE = disc(12, 12, 9.5);
const sign = (label, lines, off = "未入力", on = "入力済み") => [label, off, on, inverted(CIRCLE, lines, "12 12")];

export const mathSigns = {
  lambda: sign("ラムダ", "M8 6h2l6 12M12 10l-4 8"),
  omega: sign("オメガ", "M7 17h3v-2A4.5 4.5 0 1 1 14 15v2h3"),
  phi: sign("空集合とファイ", "M12 8A4 4 0 1 1 12 16A4 4 0 1 1 12 8ZM12 4.8v1.1M12 10.1v3.8M12 18.1v1.1"),
  approximately: ["ほぼ等しい", "等しい", "ほぼ等しい", line("M4 16h16") + hide(line("M4 9h16")) + show(line("M4 10c2-4 5-4 8-1s6 3 8-1"))],
  parentheses: ["丸かっこ", "なし", "あり", line("M8 3c-5 5-5 13 0 18M16 3c5 5 5 13 0 18") + draw("M9 12h6")],
  brackets: ["角かっこ", "なし", "あり", line("M8 3H4v18h4M16 3h4v18h-4") + draw("M9 12h6")],
  diameter: ["直径", "半径", "直径", ring(12, 12, 9.5) + line("M12 12h9") + draw("M12 12H3") + dot(12, 12, 1.5)],
  tangent: ["接線", "離れている", "接する", ring(9, 14, 6.5) + move({ x: -4, y: 4 }, line("M10 2l12 12"))],
  torus: ["ドーナツ形", "線", "面", knockout("M12 5c6 0 10 3 10 7s-4 7-10 7S2 16 2 12s4-7 10-7Z", "M12 9c3 0 5 1 5 2s-2 2-5 2-5-1-5-2 2-2 5-2Z")],
};

export const typeSigns = {
  "drop-cap": ["ドロップキャップ", "通常", "大きな頭文字", line("M16 4h6M16 10h6M2 16h20M2 21h20") + inverted(box(2, 2, 10, 10, 1), "M5 10l2-5 2 5", "7 7")],
  "whole-word": ["単語単位で探す", "部分一致", "単語単位", rect(2, 6, 20, 9, 1.5) + line("M6 11h.01M12 11h.01M18 11h.01") + draw("M2 18v2h20v-2")],
  ligature: ["合字", "離す", "つなげる", line("M6 20V8a4 4 0 0 1 4-4M3 11h7M18 11v9M18 6h.01") + draw("M10 4c4 0 8 0 8 2") + draw("M10 11h8")],
  ampersand: ["アンド記号", "未入力", "入力済み", inverted(box(3, 3, 18, 18, 4), "M17 18 9 10A2 2 0 1 1 13 9L8 13A3 3 0 0 0 12 17L16 12")],
  "list-collapse": ["一覧を畳む", "展開中", "畳んだ", line("M11 5h10M11 12h10M11 19h10") + move({ r: -90, o: "5 12" }, line("M2 10l3 4 3-4"))],
};

const zodiacSign = (label, lines, mark = "") => [label, "ほかの星座", "自分の星座", carved(CIRCLE, lines, mark)];

export const zodiac = {
  aries: zodiacSign("おひつじ座", "M10.9 11A2.5 2.5 0 1 0 6.5 12M13.1 11A2.5 2.5 0 1 1 17.5 12M12 13v5"),
  taurus: zodiacSign("おうし座", "M7.5 5A4.5 4.5 0 0 0 16.5 5M12 11.5A2.5 2.5 0 1 1 12 16.5A2.5 2.5 0 1 1 12 11.5Z"),
  gemini: zodiacSign("ふたご座", "M7 6A10 10 0 0 0 17 6M7 18A10 10 0 0 1 17 18M10 9.2v5.6M14 9.2v5.6"),
  cancer: zodiacSign("かに座", "M6 10.5A7 7 0 0 1 17 7.5M18 13.5A7 7 0 0 1 7 16.5", disc(9, 12.5, 1.8) + disc(15, 11.5, 1.8)),
  leo: zodiacSign("しし座", "M10.2 13.2A4 4 0 1 1 16 12L14 16A1.5 1.5 0 0 0 17 17", disc(8, 15, 1.8)),
  virgo: zodiacSign("おとめ座", "M6 15V8l3 2v5M9 10l3-2v7l4 3M12 10l4-1v4l-6 5"),
  capricorn: zodiacSign("やぎ座", "M6 8l3 2v6M9 10l3-2v6l-2 4M16.6 11.2A2.3 2.3 0 1 1 16.6 15.8A2.3 2.3 0 1 1 16.6 11.2Z"),
  libra: zodiacSign("てんびん座", "M6 17h12M6 13h3.5v-1A4 4 0 1 1 14.5 12v1h3.5"),
  scorpio: zodiacSign("さそり座", "M6 16V8l4 3v5M10 11l4-3v7l4 2M18 14v3h-3"),
  sagittarius: zodiacSign("いて座", "M7 17 17 7M12 7h5v5M8 12l4 4"),
  aquarius: zodiacSign("みずがめ座", "M6 11l3-2 3 2 3-2 3 2M6 16l3-2 3 2 3-2 3 2"),
  pisces: zodiacSign("うお座", "M8 6A10 10 0 0 1 8 18M16 6A10 10 0 0 0 16 18M6.5 12h1.4M12 12h.01M16.1 12h1.4"),
  "tarot-card": ["タロット占い", "裏向き", "表向き", knockout(box(5, 2, 14, 20, 2), star(12, 10, 5) + box(8, 17, 8, 1.5, 0.5))],
};

// 駒の台座。上に駒の形を載せる
const piece = (label, top) => [label, "白", "黒", top + filled("M5 18h14v3H5Z", "12 20")];

export const chessPieces = {
  "chess-pawn": piece("ポーン", filledCircle(12, 6, 3.5) + filled("M10 10h4c0 3 1 6 3 8H7c2-2 3-5 3-8Z", "12 15")),
  "chess-rook": piece("ルーク", filled("M6 3h3v2h2V3h2v2h2V3h3v6l-2 2 1 7H7l1-7-2-2Z", "12 11")),
  "chess-queen": piece("クイーン", filled("M3 6l4 4 1-6 4 5 4-5 1 6 4-4-4 12H7Z", "12 13")),
  "chess-bishop": piece("ビショップ", filled("M12 3c4 3 5 6 5 8 0 3-1 4-2 7H9c-1-3-2-4-2-7 0-2 1-5 5-8Z", "12 12") + line("M12 7v4M10 9h4")),
  "chess-knight": piece("ナイト", filled("M8 18c0-4 4-5 4-8-2 1-3 2-5 2l-2-3 5-5V2l3 2c5 1 6 7 4 14Z", "13 11")),
};
