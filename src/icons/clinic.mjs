// 診療科、検査、症状、手当て。書式は controls.mjs と同じ
import { draw, filled, filledCircle, filledRect, heart, hide, inverted, line, rect, ring, turn } from "../parts.mjs";
import { DROP, face } from "../shapes.mjs";

const care = (label, body, off = "未実施", on = "実施済み") => [label, off, on, body];

export const clinic = {
  // 診療科
  cardiology: care("循環器科", inverted(heart(12, 12, 10), "M5 12h4l2-3 2 6 2-3h4", "12 12"), "未受診", "受診中"),
  dermatology: care("皮膚科", line("M2 8h20") + filled("M2 12c3-2 5 2 10 0s7 2 10 0v8H2Z", "12 16") + line("M7 8V4M12 8V5M17 8V4"), "未受診", "受診中"),
  orthopedics: care("整形外科", turn(45, "12 12", filled("M9 6a2.5 2.5 0 1 1 3-2 2.5 2.5 0 1 1 3 2v12a2.5 2.5 0 1 1-3 2 2.5 2.5 0 1 1-3-2Z", "12 12")), "未受診", "受診中"),
  obstetrics: care("産科", filledCircle(10, 4, 2.5) + line("M8 22v-6l-1-6c0-2 5-2 6 0M12 22v-5") + filled("M12 9c5 1 5 8 0 8Z", "13 13"), "未受診", "受診中"),
  psychiatry: care("心療内科", line("M9 22v-4H6v-4l-2-1 2-4a7 7 0 1 1 11 6v7") + filled(heart(12.5, 9.5, 4), "12.5 9.5"), "未受診", "受診中"),
  "dentist-chair": care("診察台", filled("M3 6l3-1 4 8h9v4H8Z", "10 14") + line("M13 17v4M8 21h10M18 3v4h-4"), "空き", "診察中"),

  // 検査
  "blood-type": care("血液型", inverted(DROP, "M9 17l3-6 3 6M10 15h4", "12 14"), "不明", "判明"),
  "swab-test": care("ぬぐい検査", turn(45, "12 12", filledRect(10, 1, 4, 7, 2) + line("M12 8v14")) + draw("M4 5h5") + draw("M4 9h2")),
  "urine-test": care("尿検査", rect(5, 2, 14, 4, 1) + line("M7 6v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6") + filled("M7 13h10v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z", "12 18")),
  endoscope: care("内視鏡", filledRect(3, 2, 6, 8, 2) + line("M6 10v6a5 5 0 0 0 10 0V9a2.5 2.5 0 0 1 5 0v3") + draw("M21 16v.01") + draw("M18 16v.01")),
  "eeg-monitor": care("脳波", rect(2, 3, 20, 14, 2) + line("M8 21h8M12 17v4") + hide(line("M6 10h12")) + draw("M5 10h2l1-3 2 6 2-6 2 6 2-6 1 3h2"), "停止中", "計測中"),
  // 症状
  fever: care("発熱", face("M8 10h2M14 10h2M12 16l9-5"), "平熱", "発熱中"),
  "motion-sickness": care("乗り物酔い", ring(12, 12, 9.5) + line("M7 9l2 1-2 1M17 9l-2 1 2 1") + draw("M8 16l2-1 2 1 2-1 2 1"), "なし", "あり"),
  // 手当てと器具
  "eye-patch": care("眼帯", ring(12, 12, 9.5) + filled("M12 7h7c1 4-1 6-3 6s-4-2-4-6Z", "15 10") + line("M3 9l9-2M8 11h.01M9 17h6"), "外す", "着ける"),
  "hearing-aid": care("補聴器", filled("M9 3c5-2 9 2 8 7-1 4-4 4-4 7 0 4-6 4-6 0 0-2 2-2 2-4V9Z", "12 9") + draw("M20 6l2-1") + draw("M21 11h2"), "オフ", "オン"),
  "surgical-mask": care("不織布マスク", inverted("M5 7c4 0 5-2 7-2s3 2 7 2v7c0 3-4 5-7 5s-7-2-7-5Z", "M8 11h8M8 14h8", "12 12") + line("M5 8H2v4l3 2M19 8h3v4l-3 2"), "外す", "着ける"),
  "plaster-cast": care("ギプス", inverted("M7 2h8v11l6 3v5H7Z", "M7 7h8M7 12h8", "12 14") + line("M3 21h18"), "外した", "固定中"),
  "insulin-pen": care("自己注射", turn(45, "12 12", filledRect(9, 6, 6, 11, 1) + line("M12 17v5M10 6V3h4v3")) + draw("M4 15v3") + draw("M4 21v.01")),
  "pill-organizer": care("お薬カレンダー", [3, 9.5, 16].flatMap((x) => [4, 13].map((y) => [x, y])).map(([x, y], i) => (i % 2 ? rect : filledRect)(x, y, 5, 7, 1)).join(""), "飲み忘れ", "服用済み"),
  "pharmacy-bag": care("処方薬", inverted("M5 3h14v18H5Z", "M12 10v6M9 13h6", "12 13") + line("M5 7h14"), "受け取り前", "受け取り済み"),
  "medical-bill": care("医療費", rect(4, 2, 16, 20, 2) + line("M12 5v4M10 7h4") + filledRect(7, 13, 10, 5, 0.5), "未払い", "支払い済み"),
  "walking-rehab": care("歩行リハビリ", filledCircle(12, 4, 2.5) + line("M12 8v6l-3 7M12 14l3 7M2 13h20M12 9l5 4M12 9l-5 4M2 13v8M22 13v8") + draw("M17 5h4") + draw("M19 3l2 2-2 2"), "開始前", "訓練中"),
};
