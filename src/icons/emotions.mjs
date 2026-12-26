// 細かい気持ちと身ぶり。書式は controls.mjs と同じ
import { area, carved, circle, disc, draw, enclosed, filled, fiveStar, heart, inverted, line, move } from "../parts.mjs";
import { EYES, face } from "../shapes.mjs";

const feeling = (label, body) => [label, "未選択", "選択中", body];
const SMILE = "M8 14a4.6 4.6 0 0 0 8 0";
// 下向きの弧で閉じた目と、上向きの弧で笑った目
const CLOSED = "M7.3 9.8a1.8 1.8 0 0 0 3.2 0M13.5 9.8a1.8 1.8 0 0 0 3.2 0";
const LAUGHING = "M7.5 10a1.6 1.6 0 0 1 3 0M13.5 10a1.6 1.6 0 0 1 3 0";
const SQUEEZED = "M7.5 8.5 10 10l-2.5 1.5M16.5 8.5 14 10l2.5 1.5";
const tear = (x) => `M${x} 12.2c.9 1.1 1.3 1.8 1.3 2.4a1.3 1.3 0 0 1-2.6 0c0-.6.4-1.3 1.3-2.4Z`;
const OPEN_FACE = "M12.5 3A9 9 0 1 0 21 11.5";

export const emotions = {
  // よい気分
  relieved: feeling("ほっとした", face(`${CLOSED}M9 14.5a3.6 3.6 0 0 0 6 0`)),
  shy: feeling("照れている", face(`${LAUGHING}M10.2 15a2.2 2.2 0 0 0 3.6 0`, disc(6.8, 13.8, 1.2) + disc(17.2, 13.8, 1.2))),
  "star-struck": feeling("感動した", face("M8.5 15a4.2 4.2 0 0 0 7 0", fiveStar(8.3, 9.7, 2.7) + fiveStar(15.7, 9.7, 2.7))),
  "laugh-hard": feeling("大笑い", face(SQUEEZED, "M7.6 13.5h8.8a4.4 4.4 0 0 1-8.8 0Z")),
  "tears-of-joy": feeling("うれし泣き", face(LAUGHING, `${tear(5.8)}${tear(18.2)}M8.7 13.5h6.6a3.3 3.3 0 0 1-6.6 0Z`)),
  "cool-face": feeling("余裕", face("M9 14.7a3.6 3.6 0 0 0 6 0", "M5 7.8h14v1.5a2.9 2.9 0 0 1-5.8 0h-2.4a2.9 2.9 0 0 1-5.8 0Z")),
  "tongue-out": feeling("ふざけている", face(`${EYES}M8 13.5h8`, "M11 14.5h4v1.8a2 2 0 0 1-4 0Z")),
  "kiss-face": feeling("投げキス", face("M7.5 9.8h3M15 9.3v.9", disc(10, 15.3, 1.5) + heart(16, 15.3, 2.2))),
  smirk: feeling("にやり", face("M7.5 9.8h2.5M14 9.8h2.5M10.3 15.8a4.7 4.7 0 0 0 5.7-2.3")),
  nerd: feeling("物知り顔", face("M9 16a4 4 0 0 0 6 0", disc(8.6, 10, 3) + disc(8.6, 10, 1.3) + disc(15.4, 10, 3) + disc(15.4, 10, 1.3))),
  angel: feeling("天使の気持ち",
    area("M7 4.1c0-1 2.2-1.6 5-1.6s5 .6 5 1.6-2.2 1.6-5 1.6-5-.6-5-1.6Z") + inverted(disc(12, 14.8, 6.7), "M9.6 13v.6M14.4 13v.6M9.3 16.4a3.4 3.4 0 0 0 5.4 0", "12 15")),
  devil: feeling("いたずら心",
    enclosed("M6.4 8.4C4.5 7 4 5 4.3 2.7 5.5 4.4 7 5.3 9 5.9", "6 5") + enclosed("M17.6 8.4c1.9-1.4 2.4-3.4 2.1-5.7-1.2 1.7-2.7 2.6-4.7 3.2", "18 5") +
    inverted(disc(12, 13.3, 7.5), "M8 11l2 1M16 11l-2 1M8.7 15.5a4.2 4.2 0 0 0 6.6 0", "12 13")),

  // つらい気分
  confused: feeling("困惑", face(`${EYES}M8.5 16.2l7-2.2`)),
  worried: feeling("不安", face(`${EYES}M7.7 15.8l2.1-1.5 2.2 1.5 2.2-1.5 2.1 1.5`)),
  sob: feeling("号泣", face("M7 9.5h3.5M13.5 9.5H17M8.7 12.8V18M15.3 12.8V18", disc(12, 15, 1.4))),
  dizzy: feeling("目が回る", face("M7.4 8.5 10 11.1M10 8.5l-2.6 2.6M14 8.5l2.6 2.6M16.6 8.5 14 11.1", disc(12, 15.8, 1.8))),
  "eye-roll": feeling("あきれた", face("M9.5 16.2h5", disc(8.6, 9.8, 2.7) + disc(8.6, 8.8, 1.1) + disc(15.4, 9.8, 2.7) + disc(15.4, 8.8, 1.1))),
  silent: feeling("内緒", face(`${EYES}M7.7 15h8.6M10.5 13.8v2.4M13.5 13.8v2.4`)),
  yawn: feeling("あくび", face("M7.3 9.8h3.2M13.5 9.8h3.2", disc(12, 15.5, 2.6))),
  drowsy: feeling("眠い", face(`${CLOSED}M10.5 15.8h3`)),
  sweat: feeling("冷や汗", line(`${OPEN_FACE}${EYES}M8.3 15.5h7.4`) + filled("M19 2c1.6 2 2.4 3.3 2.4 4.4a2.4 2.4 0 0 1-4.8 0C16.6 5.3 17.4 4 19 2Z", "19 6")),
  skull: ["危険な状態", "安全", "危険",
    carved("M12 2.5a8.3 8.3 0 0 0-8.3 8.3c0 2.6 1.1 4.5 3.3 5.7V20A1.5 1.5 0 0 0 8.5 21.5h7A1.5 1.5 0 0 0 17 20v-3.5c2.2-1.2 3.3-3.1 3.3-5.7A8.3 8.3 0 0 0 12 2.5Z",
      "M10.4 19v1.5M13.6 19v1.5", disc(8.8, 11, 1.9) + disc(15.2, 11, 1.9) + "M12 13.3l1.2 2.2h-2.4Z", "12 12")],

  // 身ぶり
  muscle: ["力こぶ", "休息中", "全力",
    filled("M6.5 3.5h4l1.2 3.3L9 8c.1 2 .7 3.6 1.8 5 2.2-2.3 6-2.5 8.2-.2 2.3 2.5 1.4 6.4-2 7.8-3.9 1.6-9.2 1.2-12.7-1.3C1.9 14.7 3 8.1 6.5 3.5Z", "12 16")],
  bowing: ["おじぎ", "立っている", "おじぎ中",
    move({ r: -65, o: "15 13" }, circle(15, 4.7, 2.2), line("M15 9.5V14M15 10l-3 4.5")) + line("M15 14v7.5") + draw("M3 21.5h5")],
};
