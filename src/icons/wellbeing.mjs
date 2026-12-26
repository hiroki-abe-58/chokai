// 通院、体の記録、気持ちの手入れ。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show, slashed } from "../parts.mjs";
import { EYES } from "../shapes.mjs";

const care = (label, off, on, body) => [label, off, on, body];
const CORNER = disc(17.5, 17.5, 5);

export const clinicVisit = {
  "blood-sugar": care("血糖値", "測る前", "測定済み", rect(3, 2, 12, 20, 3) + line("M6 6h6v5H6ZM8 18h2") + filled("M19 9c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z", "19 14")),
  "visiting-hours": care("面会時間", "時間外", "面会できる", line("M2 21V6h10V2M2 21h8M5 13h3M6.5 11.5v3") + inverted(disc(16.5, 15.5, 6.5), "M16.5 12v3.5h3", "16.5 15.5")),
  "compression-sock": care("着圧くつ下", "脱ぐ", "はく", filled("M8 2h7v11l5 4a3 3 0 0 1-2 5h-3l-7-6Z", "12 13") + draw("M2 6h4M4 4l2 2-2 2") + draw("M21 6h-3M20 4l-2 2 2 2")),
  "antigen-test": care("抗原検査の結果", "陰性", "陽性", rect(7, 2, 10, 20, 4) + line("M10.5 7h3") + draw("M10.5 11h3") + hide(line("M12 17h.01")) + show(dot(12, 17, 2.2))),
  "prescription-refill": care("薬の再処方", "残りあり", "依頼済み", filledRect(3, 9, 10, 13, 2) + line("M4 4h8v5H4Z") + draw("M21 14a4 4 0 1 0-1 3M21.5 10v4h-4")),
  "dose-schedule": care("服薬の時間", "飲む前", "飲んだ", filled("M4.5 4.5a4 4 0 0 1 6 0l5 5-6 6-5-5a4 4 0 0 1 0-6Z", "9 9") + line("M7.5 12.5l5.5-5.5") + inverted(CORNER, "M17.5 15v2.5h2", "17.5 17.5")),
  "informed-consent": care("説明を受けて同意", "説明中", "同意済み", line("M20 9V7l-5-5H4v20h7M8 8h4M8 12h3") + inverted(CORNER, "M15.5 17.5l1.5 1.5 2.5-3", "17.5 17.5")),
  "second-opinion": care("別の医師の意見", "一人", "二人", line("M2 4h11v9H7l-3 3v-3H2Z") + draw("M16 9h6v9h-2v3l-3-3h-6v-2") + line("M5.5 8.5h4M7.5 6.5v4")),
  "contact-tracing": care("接触の追跡", "未確認", "追跡中", filledCircle(12, 12, 3) + ring(4, 5, 2) + ring(20, 5, 2) + ring(4, 19, 2) + ring(20, 19, 2) + draw("M9.5 10 5.5 6.5") + draw("M14.5 10l4-3.5") + draw("M9.5 14l-4 3.5") + draw("M14.5 14l4 3.5")),
  "dental-x-ray": care("歯のレントゲン", "撮る前", "撮影済み", inverted(box(2, 4, 20, 16, 2), "M8 8v5l1 3M12 8v8M16 8v5l-1 3M5 12h14", "12 12")),
};

export const bodyLog = {
  "calorie-meter": care("摂取カロリー", "未記録", "記録済み", line("M3 18a10 10 0 1 1 18 0") + move({ r: 90, o: "12 14" }, line("M12 14 7.5 9.5")) + dot(12, 14, 1.5) + line("M8 21h8")),
  "hydration-reminder": care("水分補給の合図", "まだ", "飲んだ", filled("M5 9h10l-1 13H6Z", "10 15") + line("M5 9 4.5 5h11L15 9") + draw("M18 12a3 3 0 0 1 0 4") + draw("M20.5 9.5a7 7 0 0 1 0 9")),
  "posture-check": care("姿勢の確認", "猫背", "まっすぐ", move({ x: -4 }, filledCircle(14, 4, 2.5)) + hide(line("M12 9c-4 2-3 6-2 12")) + show(line("M10 9v12")) + line("M10 15h7v6M5 21h16")),
  "screen-break": care("画面を見ない休憩","作業中", "休憩中", rect(2, 3, 20, 13, 2) + line("M8 21h8M12 16v5") + hide(line("M7 8h10M7 11.5h6")) + show(line("M10 7v5M14 7v5"))),
  "smoking-cessation": care("禁煙に挑戦", "喫煙中", "禁煙中", slashed(rect(2, 13, 14, 5, 1) + line("M12 13v5M19 13v5M19 9c0-2-3-2-3-4M22 13v5M22 9c0-3-2-3-2-5"))),
  "mood-log": care("気分の記録", "沈んだ日", "晴れた日", ring(12, 12, 10) + line(EYES) + hide(line("M8 16.5a5 5 0 0 1 8 0")) + show(line("M8 14.5a5 5 0 0 0 8 0"))),
  "temperature-log": care("体温の記録", "未記録", "記録済み", line("M7 13V5a2 2 0 0 1 4 0v8a4.5 4.5 0 1 1-4 0Z") + filledCircle(9, 17, 1.5) + draw("M15 6h7") + draw("M15 11h5") + draw("M17 16h5")),
};
