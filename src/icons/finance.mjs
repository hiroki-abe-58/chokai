// 会計と資産。書式は controls.mjs と同じ
import { box, circle, disc, dot, draw, fill, filled, filledCircle, filledRect, inverted, line, move, rect, solid } from "../parts.mjs";
import { percent, SMALL_YEN } from "../shapes.mjs";

const coinLine = `M12 14${SMALL_YEN}`;

export const finance = {
  // 帳簿
  ledger: ["帳簿", "未記帳", "記帳済み", inverted("M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Z", "M12 6v14M5 9h4M5 13h4M15 9h4M15 13h4", "12 12")],
  passbook: ["通帳", "未記帳", "記帳済み", rect(4, 2, 16, 20, 2) + line("M4 12h16M8 16h8") + inverted(box(4, 2, 16, 10, 2), "M9 7h6", "12 7")],
  "balance-sheet": ["貸借対照表", "未確定", "確定", line("M3 6h18M12 6v15M9 2h6") + line("M4 11h5M4 15h5M15 11h5") + draw("M15 15h5") + draw("M4 19h5") + draw("M15 19h5")],
  audit: ["監査", "監査前", "監査済み", line("M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3M7 7h7M7 11h3") + circle(15, 15, 4.5) + line("M18.5 18.5 22 22") + draw("M13 15l1.5 1.5 3-3")],
  budget: ["予算", "超過", "予算内", circle(12, 12, 9.5) + line("M12 12V2.5M12 12l8 5") + fill("M12 12V2.5a9.5 9.5 0 0 1 8 14.5Z", "14 10")],
  cheque: ["小切手", "未署名", "署名済み", rect(2, 5, 20, 14, 2) + line("M6 10h7M6 15h3M17 9h1") + draw("M12 15c1-2 2-2 3 0s2 1 3-1")],

  // 増減と利率
  "interest-rate": ["金利", "下がった", "上がった", solid(percent(8, 14)) + circle(8, 14, 6.5) + move({ r: 180, o: "19 8" }, line("M19 3v10M16 10l3 3 3-3"))],
  "cash-flow": ["お金の流れ", "出ていく", "入ってくる", move({ sx: -1, o: "12 5" }, line("M3 5h18M17 2l4 3-4 3")) + inverted(disc(12, 16, 6), `M12 15${SMALL_YEN}`, "12 16")],
  "price-up": ["値上げ", "据え置き", "値上げ", filled("M3 3h8l8 8-8 8-8-8Z", "9 9") + dot(7, 7, 1.2) + draw("M20 21v-6") + draw("M17 17l3-3 3 3")],

  // 持つ・借りる
  "money-bag": ["資金", "未調達", "調達済み", line("M8 7 6 2h12l-2 5") + inverted("M8 7h8c3 3 5 6 5 9 0 4-2 5-5 5H8c-3 0-5-1-5-5 0-3 2-6 5-9Z", coinLine, "12 14")],
  investment: ["投資", "投資前", "運用中", line("M12 14V7") + filled("M12 9c0-4-3-6-7-6 0 4 3 6 7 6Z", "9 6") + draw("M12 7c0-3 3-4 6-4 0 3-3 5-6 5") + inverted("M5 14h14l-2 7H7Z", "M10 17h4")],
  blockchain: ["ブロックチェーン", "未記録", "記録済み", filledRect(2, 2, 7, 7, 1) + filledRect(15, 15, 7, 7, 1) + rect(8.5, 8.5, 7, 7, 1)],
  dividend: ["配当", "受取前", "受取済み", circle(12, 7, 5) + line("M12 5v4M5 15v6M12 15v6M19 15v6") + draw("M2 18l3 3 3-3") + draw("M9 18l3 3 3-3") + draw("M16 18l3 3 3-3")],
  deposit: ["入金", "入金前", "入金済み", line("M3 13v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6M8 13h8") + move({ y: 5 }, filledCircle(12, 5, 3.5))],
  "coin-stack": ["貯金の伸び", "少ない", "増えた", line("M2 21h20") + rect(3, 17, 5, 4, 1) + move({ sy: 1.4, o: "12 21" }, rect(9.5, 13, 5, 8, 1)) + move({ sy: 1.4, o: "18 21" }, rect(16, 9, 5, 12, 1)) + draw("M3 9l5-5M4 4h4v4")],
};
