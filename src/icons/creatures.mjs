// 動物とペット用品の追加分。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line } from "../parts.mjs";
const animal = (label, body, off = "おやすみ中", on = "活動中") => [label, off, on, body];
const supply = (label, body, off = "未使用", on = "使用中") => [label, off, on, body];

export const creatures = {
  llama: animal("リャマ",
    filled("M7 2l2 2h2l1 8h6l3 3v7h-3v-5h-6v5H9v-7L7 9H3V6l4-1Z", "13 14")),
  crow: animal("からす",
    filled("M2 9l5-1c1-3 7-4 8 1l7 10-7-2c-6 3-10-1-9-6Z", "11 13") + line("M10 18v3M13 18v3"), "とまっている", "鳴いている"),
  seagull: animal("かもめ",
    draw("M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0") + filled("M1 6c5-1 8 1 11 5 3-4 6-6 11-5-4 1-6 4-8 9h-6C7 10 5 7 1 6Z", "12 11"), "陸の上", "海の上"),
  toucan: animal("おおはし",
    filled("M2 8c1-4 6-5 9-3v5H8c-3 0-5 1-6 3Z", "6 8") + line("M11 5c5-1 8 3 8 8l2 8-6-4c-4 0-5-3-4-7M2 21h20") + dot(14, 9, 1), "とまっている", "鳴いている"),
  ostrich: animal("だちょう",
    line("M5 4h4v8M9 4a2 2 0 0 0-3-1M12 19v3M16 19v3") + filled("M9 12c4-3 13-3 13 2 0 4-4 6-8 6s-6-4-5-8Z", "15 15"), "休んでいる", "走っている"),
  salmon: animal("さけ",
    knockout("M2 12c3-5 10-6 15-2l5-4v12l-5-4c-5 4-12 3-15-2Z", disc(6.5, 11, 1.2), "10 12") + draw("M8 3h6") + draw("M8 21h6"), "川下", "さかのぼっている"),
  clownfish: animal("くまのみ",
    inverted("M2 12 7 6h8l3 4 4-3v10l-4-3-3 4H7Z", "M9 6v12M14 6v12", "12 12"), "隠れている", "泳いでいる"),
  clam: animal("あさり",
    inverted("M2 11A10 9 0 0 1 22 11L15 20H9Z", "M12 7v10M7 8l3 9M17 8l-3 9", "12 12"), "閉じている", "開いている"),
  tadpole: animal("おたまじゃくし",
    knockout(disc(8, 9, 6.5), disc(6, 8, 1.2) + disc(10, 8, 1.2), "8 9") + line("M12 14c4 0 2 5 5 5s2-4 5-4"), "たまご", "泳いでいる"),
  "stag-beetle": animal("くわがた",
    line("M9 8C4 7 5 2 8 2M15 8c5-1 4-6 1-6M6 12H2M18 12h4M7 17l-4 3M17 17l4 3") + filled("M8 8h8c3 6 1 14-4 14S5 14 8 8Z", "12 15"), "木のかげ", "力くらべ"),

  "pet-ball": supply("ペットのおもちゃ", filledCircle(9, 15, 6) + line("M4 12c4 0 6 3 6 8") + draw("M16 5c3 0 5 2 5 5") + draw("M16 9c1 0 2 1 2 2"), "片付ける", "遊び中"),
  "cat-tower": supply("キャットタワー",
    line("M4 21h16M12 21V8M12 15h7") + filledRect(4, 4, 16, 4, 1) + filledRect(15, 11, 7, 4, 1), "空", "登っている"),
  "bird-feeder": supply("鳥のえさ台",
    line("M12 1v3M3 9l9-5 9 5ZM6 9v8M18 9v8") + filled("M3 17h18v4H3Z", "12 19") + draw("M10 14v.01") + draw("M14 14v.01") + draw("M12 13v.01"), "空", "補充済み"),};
