// 端末と通信まわりで、ほかの分類から漏れていた題材。書式は controls.mjs と同じ
import { box, disc, dot, dotted, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const setting = (label, body, off = "オフ", on = "オン") => [label, off, on, body];

export const oddments = {
  "foldable-phone": setting("二つ折りのスマホ", rect(2, 3, 10, 18, 1.5) + move({ sx: 0.4, o: "12 12" }, rect(12, 3, 10, 18, 1.5)) + line("M7 18h.01"), "開いている", "折りたたみ中"),
  "text-overline": setting("文字の上に線を引く", line("M6 21l6-14 6 14M8 16h8") + draw("M4 3h16")),
  "sphere-photo": setting("全方向の写真", ring(12, 12, 9.5) + line("M12 2.5v19M2.5 12a9.5 4 0 0 0 19 0") + draw("M2.5 12a9.5 4 0 0 1 19 0") + dot(12, 16, 1.4), "平面", "全方向"),
  "video-lesson": setting("動画で学ぶ", line("M12 21C9 19 6 19 2 19V4c4 0 7 0 10 2 3-2 6-2 10-2v15c-4 0-7 0-10 2Z") + filled("M8.5 8.5v8.5l8-4.3Z", "11 13"), "未受講", "受講中"),
  "shield-moon": setting("夜だけの保護", inverted("M12 2l8 3v6A11 11 0 0 1 12 22A11 11 0 0 1 4 11V5Z", "M12 8A4 4 0 1 0 16 13A5 5 0 0 1 12 8Z", "12 12")),
  "option-key": setting("オプションキー", inverted(box(2, 3, 20, 18, 3), "M6 8h3l5 8h4M14 8h4", "12 12"), "離す", "押す"),
  "control-key": setting("コントロールキー", inverted(box(2, 3, 20, 18, 3), "M8 13l4-4 4 4", "12 12"), "離す", "押す"),
  "text-call": setting("文字で通話", line("M4 2l3 5-2 2c1 3 3 5 6 6l2-2 5 3c0 4-3 6-6 5C6 20 1 13 2 6c0-2 1-4 2-4Z") + draw("M12 3h9") + draw("M12 7h9") + draw("M15 11h6"), "音声のみ", "文字あり"),
  "keep-screen-on": setting("画面をつけたままにする", rect(5, 1, 14, 22, 2.5) + filledCircle(12, 12, 2.5) + draw("M12 7V6") + draw("M12 18v-1") + draw("M8 12H7") + draw("M17 12h-1"), "自動で消灯", "つけたまま"),
  "landscape-lock": setting("横向きに固定", rect(1, 5, 22, 14, 2.5) + filledRect(9, 11, 6, 5, 0.5) + hide(line("M10 11V9a2 2 0 0 1 4-1")) + show(line("M10 11V9a2 2 0 0 1 4 0v2")), "回転する", "固定"),
  "data-threshold": setting("しきい値", line("M2 21h20") + filledRect(3, 13, 4, 8, 0.5) + filledRect(10, 5, 4, 16, 0.5) + filledRect(17, 9, 4, 12, 0.5) + hide(dotted("M2 3H22", 6)) + draw("M2 3h20"), "目安なし", "目安あり"),
  "network-ping": setting("通信の応答を測る", filledCircle(4, 12, 3) + filledCircle(20, 12, 3) + draw("M8 7h8M14 5l2 2-2 2") + draw("M16 17H8M10 15l-2 2 2 2"), "待機中", "応答あり"),
  "compass-calibration": setting("方位の調整", line("M12 12c-3-5-9-5-9 0s6 5 9 0 9-5 9 0-6 5-9 0Z") + move({ x: 18 }, dot(3, 12, 2)), "調整前", "調整中"),
  "sharpen-focus": setting("ぼけを直す", filledCircle(12, 12, 4) + hide(dotted(disc(12, 12, 9), 14)) + draw(disc(12, 12, 9)), "ぼけている", "くっきり"),
  "loud-sound-alert": setting("大きな音を検知", line("M2 12h2M6 8v8M10 5v14M14 2v20") + draw("M19 6v7") + draw("M19 18h.01"), "静か", "検知"),
};
