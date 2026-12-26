// 和柄と和の道具、昔ながらの遊びと遊園地。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, ring, show, solid, turn } from "../parts.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const pattern = (label, body) => [label, "無地", "柄あり", body];

export const patterns = {
  "checkered-pattern": pattern("市松模様",
    rect(3, 3, 18, 18, 1) + hide(solid("M3 3h6v6H3ZM15 3h6v6h-6ZM9 9h6v6H9ZM3 15h6v6H3ZM15 15h6v6h-6Z")) + show(solid("M9 3h6v6H9ZM3 9h6v6H3ZM15 9h6v6h-6ZM9 15h6v6H9Z"))),
  "linked-circles": pattern("七宝",
    ring(12, 12, 9.5) + line("M12 2.5A9.5 9.5 0 0 0 21.5 12A9.5 9.5 0 0 0 12 21.5A9.5 9.5 0 0 0 2.5 12A9.5 9.5 0 0 0 12 2.5") + filled("M12 7l5 5-5 5-5-5Z", "12 12")),
  "tortoise-shell": pattern("亀甲", line("M12 2l8.7 5v10L12 22l-8.7-5V7Z") + filled("M12 7l4.3 2.5v5L12 17l-4.3-2.5v-5Z", "12 12")),
  "arrow-feather": pattern("矢絣", line("M12 2v20") + filled("M4 3l8 5v8l-8-5Z", "8 9") + line("M20 3l-8 5M20 3v8l-8 5") + draw("M4 15l8 5 8-5")),
};

export const japanese = {
  "paper-crane": item("折り鶴", "折る前", "完成",
    filled("M12 14 4 4l9 3 3 7Z", "11 9") + line("M12 14 2 20M16 14l2-7 4 2-3 1-1 9-6-5Z")),
  "paper-boat": item("折り紙の舟", "折る前", "完成",
    filled("M2 13h20l-5 7H7Z", "12 16") + line("M6 13l6-9 6 9M12 4v9")),
  "family-crest": item("家紋", "なし", "あり",
    knockout(disc(12, 12, 9.5), disc(12, 7.6, 2.9) + disc(8.1, 14.2, 2.9) + disc(15.9, 14.2, 2.9), "12 12")),
  "japanese-castle": item("天守", "閉門", "開門",
    line("M1 21h22M5 21v-6M19 21v-6M8 11V8M16 11V8") + filled("M2 15l4-4h12l4 4Z", "12 13") + filled("M5 8l7-6 7 6Z", "12 6") + draw("M10 21v-3h4v3")),
  "kendo-mask": item("剣道の面", "外す", "着用中",
    inverted("M5 3h14v10a7 7 0 0 1-14 0Z", "M9 7h6M9 10.5h6M9 14h6", "12 11") + line("M5 9l-3 9M19 9l3 9")),
  "ramune-bottle": item("ラムネ", "未開封", "開けた",
    line("M10 2h4v4l2 3-1 3 2 2v8H7v-8l2-2-1-3 2-3Z") + move({ y: 5 }, dot(12, 9.5, 1.7)) + filled("M7 16h10v6H7Z", "12 19")),
  "rice-bale": item("俵", "空", "米入り",
    inverted("M4 6h16A8 8 0 0 1 20 18H4A8 8 0 0 1 4 6Z", "M8 6v12M16 6v12", "12 12")),
  "stone-lantern": item("石灯籠", "消灯", "点灯",
    line("M4 9l8-6 8 6ZM12 16v3M8 16h8M6 22h12M9 19h6") + filled("M8 9h8v7H8Z", "12 12")),
};

export const playground = {
  "paper-balloon": item("紙風船", "しぼんだ", "ふくらんだ",
    inverted(disc(12, 12, 9.5), "M12 6v12M8 7A12 12 0 0 0 8 17M16 7A12 12 0 0 1 16 17", "12 12")),
  "ring-toss": item("輪投げ", "外れ", "成功",
    line("M12 4v16M6 21h12") + move({ y: 9 }, line("M6 7a6 2.5 0 0 1 4-2.3M14 4.7A6 2.5 0 0 1 12 9.5 6 2.5 0 0 1 6 7"))),
  hopscotch: item("けんけんぱ", "開始前", "ゴール",
    line("M9 17h6v5H9ZM9 7h6v5H9ZM6 12h6v5H6ZM12 12h6v5h-6Z") + filled("M9 7V5a3 3 0 0 1 6 0v2Z", "12 5")),
  "see-saw": item("シーソー", "左が下", "右が下",
    filled("M12 14l4 7H8Z", "12 19") + move({ r: 30, o: "12 13" }, turn(-15, "12 13", line("M2 13h20M4 13v-4M20 13v-4")))),
  trampoline: item("トランポリン", "降りる", "跳ねる",
    line("M2 17h20M5 17v5M19 17v5") + move({ y: -4 }, filledCircle(12, 8, 2.5), line("M8 14l4-3 4 3"))),
  "circus-tent": item("サーカス", "準備中", "公演中",
    line("M12 5V1l4 1.5-4 1.5") + inverted("M12 5l10 6-2 11H4L2 11Z", "M12 22v-8M7 21l1-9M17 21l-1-9", "12 14")),
  dominoes: item("ドミノ倒し", "並べた", "倒れた",
    line("M2 21h20") + move({ r: 28, o: "8 21" }, filledRect(4, 8, 4, 13, 0.5)) + rect(11, 8, 4, 13, 0.5) + rect(17, 8, 4, 13, 0.5)),
  "jigsaw-piece": item("ジグソーパズル", "未完成", "完成",
    line("M3 3h18v18H3ZM12 3v3a2 2 0 1 0 0 4v2M3 12h3a2 2 0 1 1 4 0h2M12 21v-3a2 2 0 1 1 0-4v-2") + filled("M12 12h2a2 2 0 1 0 4 0h3v9h-9v-3a2 2 0 1 0 0-4Z", "17 17")),
  "slot-machine": item("スロット", "回転中", "当たり",
    rect(2, 5, 16, 15, 2) + line("M6 9v7M10 9v7M14 9v7") + move({ y: 6 }, line("M21 12V6"), dot(21, 5, 2)) + draw("M6 2h8")),
  roulette: item("ルーレット", "停止中", "回転中",
    ring(12, 12, 9.5) + move({ r: 60, o: "12 12" }, line("M12 2.5V8M3.5 7.5 8.5 10M3.5 16.5 8.5 14M12 21.5V16M20.5 16.5l-5-2.5M20.5 7.5l-5 2.5")) + filledCircle(12, 12, 4)),
  "toy-train": item("おもちゃの汽車", "停車中", "走行中",
    filled("M3 5h7v12H3Z", "6 11") + line("M10 10h10v7H10M16 10V5M14 5h4M2 5h9") + ring(6, 19, 2) + ring(16, 19, 2) + draw("M20 6v.01") + draw("M22 3v.01")),
  "toy-robot": item("おもちゃのロボット", "停止中", "動作中",
    rect(7, 2, 10, 7, 1) + line("M10 5.5h.01M14 5.5h.01M9 20v2M15 20v2") + filled("M6 11h12v9H6Z", "12 15") + move({ r: -30, o: "20 12" }, line("M21 12v6")) + move({ r: 30, o: "3 12" }, line("M3 12v6"))),
  "water-gun": item("水鉄砲", "空", "発射",
    filled("M2 8h13v5H9l-2 8H3l2-8H2Z", "8 11") + line("M8 8V4h5v4M15 10h3") + draw("M21 7l1-1") + draw("M21 10h1.5") + draw("M21 13l1 1")),
  "soap-bubbles": item("しゃぼん玉", "ふく前", "ふいた",
    ring(6, 17, 3) + line("M4 19.5 2 22") + filledCircle(15, 7, 5) + draw("M10 13v.01") + draw("M20 15a2 2 0 1 1-.1-.1") + line("M13 6a2 2 0 0 1 2-2")),
  "party-popper": item("クラッカー", "鳴らす前", "鳴らした",
    filled("M3 21l5-13 8 8Z", "8 16") + draw("M12 7c0-2 1-4 3-4") + draw("M17 12c2 0 4-1 4-3") + draw("M14 10l4-4") + draw("M20 3v.01") + draw("M21 15v.01")),
};
