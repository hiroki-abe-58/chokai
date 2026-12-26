// 認証と安全の追加分。書式は controls.mjs と同じ
import { area, box, carved, disc, draw, filled, filledCircle, inverted, knockout, line, move, rect, ring, show, solid } from "../parts.mjs";
import { CORNER_LOCK, lockMark, SCAN_FRAME, SHIELD_SHAPE } from "../shapes.mjs";

export const safety = {
  // 情報の安全
  vulnerability: ["弱点", "安全", "弱点あり", inverted(SHIELD_SHAPE, "M13 4l-3 6 4 2-2 8", "12 12")],
  "security-update": ["安全のための更新", "更新前", "更新済み", inverted(SHIELD_SHAPE, "M12 16V9M9 12l3-3 3 3", "12 12")],
  "lock-screen": ["ロック画面", "解除中", "ロック中", carved(box(5, 2, 14, 20, 3), ...lockMark(11))],
  "secure-payment": ["安全な支払い", "未保護", "保護中", line("M9 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2M2 9h12") + CORNER_LOCK],
  "iris-scan": ["目で認証", "認証前", "認証済み", SCAN_FRAME + knockout("M6 12c3-5 9-5 12 0-3 5-9 5-12 0Z", disc(12, 12, 1.8))],
  "voice-id": ["声で認証", "認証前", "認証済み", SCAN_FRAME + line("M8 11v2M16 11v2") + move({ sy: 2, o: "12 12" }, line("M12 10v4"))],
  keyhole: ["鍵穴", "施錠中", "開いている", knockout(disc(12, 12, 9.5), "M12 6a3 3 0 0 1 2 5l1 6H9l1-6a3 3 0 0 1 2-5Z")],
  "combination-lock": ["番号錠", "施錠中", "解錠済み", move({ y: -2 }, line("M7 10V7a5 5 0 0 1 10 0v3")) + filled(disc(12, 15, 7), "12 15") + line("M12 15h.01")],
  "key-ring": ["鍵束", "空", "鍵あり", ring(12, 7, 5) + line("M8 11l-4 8M4 19l3 1M5 16l3 1") + draw("M12 12v9") + draw("M12 20h3") + line("M16 11l4 8M20 19l-3 1")],

  // 防火と避難
  "fire-alarm": ["非常ベル", "平常", "作動中", ring(12, 12, 5) + filledCircle(12, 12, 1.5) + draw("M5 5a10 10 0 0 0 0 14") + draw("M19 5a10 10 0 0 1 0 14")],
  "fire-hydrant": ["消火栓", "閉栓", "放水中", inverted("M8 21V8a4 4 0 0 1 8 0v13Z", "M9 9h6", "12 14") + filled(disc(12, 14, 2)) + line("M5 21h14M8 13H5v3h3M16 13h3v3h-3M12 4V2")],
  "life-jacket": ["救命胴衣", "未着用", "着用中", inverted("M8 3 4 6v14h16V6l-4-3-1 5H9Z", "M5 12h14M5 16h14", "12 14")],
  "water-supply": ["給水所", "閉鎖中", "給水中", filled("M4 8h11v13H4Z", "9 15") + line("M7 8V4h5v4M15 12h4v3") + show(solid("M19 17c1 2 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2 2-4Z"))],
  "emergency-call": ["緊急電話", "通報前", "通報中", rect(5, 2, 14, 20, 3) + line("M12 7v5M12 16h.01") + draw("M2 8v8") + draw("M22 8v8")],
  rope: ["ロープ", "しまってある", "使用中", ring(10, 10, 7) + ring(10, 10, 3) + draw("M17 10v11h4")],
  "no-fire": ["火気厳禁", "使用できる", "火気厳禁", ring(12, 12, 10) + area("M12 6c1 3 4 4 4 7a4 4 0 0 1-8 0c0-2 1-3 2-4 1 1 1 1 2 1-1-2-1-3 0-4Z") + draw("M5 5l14 14")],
};
