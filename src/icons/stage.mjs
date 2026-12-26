// 演奏と舞台。楽器の追加分を含む。書式は controls.mjs と同じ
import {
  box, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring, show, solid, star, turn,
} from "../parts.mjs";

const play = (label, body, off = "演奏前", on = "演奏中") => [label, off, on, body];

export const stage = {
  // 楽器
  "electric-guitar": play("エレキギター", turn(45, "12 12", filled("M9 11c-4 0-4 3-3 5s-1 3 0 6c2 2 10 2 12 0 1-3-1-4 0-6s1-5-2-7l-2 3h-5Z", "12 17") + line("M12 14V0M10 1h4"))),
  synthesizer: play("シンセサイザー", inverted(box(1, 6, 22, 13, 1.5), "M5 9h4M13 9h.01M16 9h.01M19 9h.01M5 12v7M9 12v7M13 12v7M17 12v7M1 12h22", "12 12")),
  "dj-mixer": play("DJ", rect(1, 5, 22, 14, 1.5) + filledCircle(7, 12, 3.5) + filledCircle(17, 12, 3.5) + line("M12 8v8")),
  ukulele: play("ウクレレ", turn(45, "12 12", knockout("M12 8c3 0 4 2 4 4s2 3 2 6-3 5-6 5-6-2-6-5 2-4 2-6 1-4 4-4Z", disc(12, 16, 1.8), "12 16") + line("M12 8V0M10 1h4"))),
  tambourine: play("タンバリン", move({ r: 24, o: "12 12" }, ring(12, 12, 8.5), [[12, 3.5], [20.5, 12], [12, 20.5], [3.5, 12]].map(([x, y]) => filledCircle(x, y, 2)).join(""))),
  "piano-accordion": play("アコーディオン", filledRect(1, 4, 6, 16, 1) + rect(17, 4, 6, 16, 1) + line("M7 6l2 1 2-1 2 1 2-1 2 1M7 18l2-1 2 1 2-1 2 1 2-1M11 6v12M15 6v12")),
  cello: play("チェロ", filled("M12 7c3 0 4 2 4 4 0 1-1 2 0 3 2 1 2 6-4 6s-6-5-4-6c1-1 0-2 0-3 0-2 1-4 4-4Z", "12 14") + line("M12 7V1M10 2h4M12 20v3") + move({ x: 3 }, line("M4 18 20 9"))),
  handbell: play("ハンドベル", move({ r: 24, o: "12 3" }, line("M12 2v5"), filled("M12 7c4 0 4 5 6 9H6c2-4 2-9 6-9Z", "12 12"), dot(12, 19, 1.8))),
  "triangle-chime": play("トライアングル", line("M14 19H3L12 4l9 15h-2") + move({ x: -2, y: -1 }, line("M20 6l-6 5")) + draw("M8 14v.01") + draw("M12 15v.01")),

  // 舞台と演者
  "music-stand": play("譜面台", filled("M3 3h18v9H3Z", "12 7") + line("M12 12v9M7 22h10M12 16h.01")),
  "microphone-stand": play("マイクスタンド", turn(35, "15 6", filledRect(12, 1, 5, 9, 2.5)) + line("M12 9 8 13v9M4 22h8"), "オフ", "オン"),
  choir: play("合唱", [5, 12, 19].map((x) => filledCircle(x, 8, 2.5)).join("") + line("M2 20v-3a3 3 0 0 1 6 0v3M9 20v-3a3 3 0 0 1 6 0v3M16 20v-3a3 3 0 0 1 6 0v3") + draw("M8 2v2") + draw("M12 1v2") + draw("M16 2v2"), "開演前", "歌唱中"),
  spotlight: play("スポットライト", line("M3 2h18M12 2v3") + turn(35, "12 9", filled("M9 5h6v4l3 5H6l3-5Z", "12 10")) + draw("M6 17l-2 5") + draw("M11 19v3"), "消灯", "点灯"),
  "stage-curtain": play("幕", line("M2 3h20") + move({ sx: 0.45, o: "2 12" }, filled("M2 3h10v17H2Z", "7 12")) + move({ sx: 0.45, o: "22 12" }, filled("M12 3h10v17H12Z", "17 12")) + line("M2 21h20"), "閉幕", "開幕"),
  "magic-hat": play("手品", filled("M6 8h12l-1 11H7Z", "12 14") + line("M2 19h20M4 8h16") + show(solid(star(8, 3, 3)), solid(star(16, 4, 2.5))) + draw("M12 5V2"), "開始前", "成功"),
  penlight: play("ペンライト", move({ r: 30, o: "12 21" }, filledRect(9.5, 2, 5, 12, 2.5), line("M10 14h4v7h-4Z")) + draw("M4 6l2 1") + draw("M4 12h2"), "消灯", "点灯"),
  autograph: play("サイン色紙", rect(3, 3, 18, 18, 1) + line("M7 17h10") + draw("M7 13c2-8 4-8 4-3s2 3 3-1 2 0 1 3 1 1 2 0"), "未記入", "サイン入り"),
  "ticket-stub": play("半券", inverted("M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z", "M15 6v2M15 11v2M15 16v2M6 10h5M6 14h3", "12 12"), "入場前", "入場済み"),
};
