// 会議と進行管理。書式は controls.mjs と同じ
import { block, box, circle, disc, dot, dotted, draw, fill, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const NOTE = box(4, 4, 16, 17, 2);
const seat = (x, y) => dot(x, y, 1.7);

export const project = {
  // 会議
  "meeting-room": ["会議室", "空室", "使用中",
    filledRect(7, 8, 10, 8, 2) + show(seat(8, 3.5), seat(16, 3.5), seat(8, 20.5), seat(16, 20.5)) + hide(line("M7 4h2M15 4h2M7 20h2M15 20h2")) + line("M3 11v2M21 11v2")],
  "video-conference": ["ビデオ会議", "開始前", "会議中",
    rect(2, 4, 20, 13, 2) + line("M12 4v13M2 10.5h20M8 21h8") + show(dot(7, 7.3, 1.5), dot(17, 7.3, 1.5), dot(7, 13.8, 1.5), dot(17, 13.8, 1.5))],
  "raise-hand": ["挙手", "聞いている", "発言したい", circle(10, 9, 3.5) + line("M3 21a7 7 0 0 1 14 0") + draw("M15 15c4-1 5-4 5-9") + show(dot(20, 4, 2))],
  agenda: ["議題", "準備中", "共有済み", inverted(box(4, 3, 16, 18, 2), "M8 8h.01M12 8h4M8 12h.01M12 12h4M8 16h.01M12 16h4")],
  "meeting-notes": ["議事録", "作成前", "作成済み", line("M8 2v3M12 2v3M16 2v3") + inverted(NOTE, "M8 11h8M8 15h5")],
  "seating-chart": ["席の配置", "未定", "決定", line("M8 3h8") + [5, 12, 19].map((x) => filledRect(x - 2, 8, 4, 4, 1) + rect(x - 2, 16, 4, 4, 1)).join("")],
  "name-tag": ["名札", "記入前", "記入済み", fill("M5 4h14a2 2 0 0 1 2 2v3H3V6a2 2 0 0 1 2-2Z", "12 6") + rect(3, 4, 18, 16, 2) + line("M3 9h18M9 4V2h6v2") + draw("M7 15c1-3 2-3 3 0s2 2 3 0 2-2 4 0")],
  "pros-cons": ["長所と短所", "長所", "短所", rect(3, 3, 18, 18, 2.5) + line("M12 3v18M15 12h3M6 12h3") + hide(line("M7.5 10.5v3")) + draw("M16.5 10.5v3")],

  // 計画
  milestone: ["節目", "未達", "達成", inverted("M12 2l10 10-10 10L2 12Z", "M8 12l3 3 5-5")],
  sprint: ["スプリント", "準備中", "進行中", line("M2 21h20M7 17a8 8 0 1 1 10 0M7 17v-4M7 17H3") + filledCircle(12, 11, 3.5)],
  backlog: ["やることの山", "未整理", "整理済み", move({ x: -2 }, rect(6, 3, 14, 5, 1)) + move({ x: 2 }, rect(2, 10, 14, 5, 1)) + line("M4 20h16")],
  task: ["タスク", "未着手", "完了", inverted(box(2, 5, 20, 14, 2.5), "M6 12l2 2 4-4M16 12h2")],
  subtask: ["子タスク", "閉じている", "開いている", filledRect(3, 2, 10, 5, 1) + line("M6 7v12h6M6 12h6") + rect(12, 10, 9, 4, 1) + rect(12, 17, 9, 4, 1), true],
  dependency: ["前後関係", "独立", "依存あり", filledRect(2, 3, 9, 7, 1.5) + rect(13, 14, 9, 7, 1.5) + draw("M6 10v8h4")],
  "story-points": ["見積もりポイント", "見積もり前", "見積もり済み", line("M4 7v12a2 2 0 0 0 2 2h9") + inverted(box(8, 3, 13, 14, 2), "M16 7h-3v3h1a2 2 0 0 1 0 4h-1", "14 10")],
  "risk-matrix": ["リスク表", "評価前", "評価済み", fill("M15 3h4a2 2 0 0 1 2 2v4h-6ZM9 9h6v6H9Z", "15 9") + rect(3, 3, 18, 18, 2) + line("M9 3v18M15 3v18M3 9h18M3 15h18") + dot(18, 6, 1.2) + dot(12, 12, 1.2)],
  kpi: ["重要指標", "目標未達", "目標達成", line("M3 21h18") + dotted("M3 6H21", 7) + [4, 10, 16].map((x, i) => move({ sy: 1.7 + i * 0.3, o: `${x} 18` }, block(x, 13, 4, 5, 1))).join("")],
  "sticky-board": ["付箋ボード", "空", "貼ってある", rect(2, 3, 20, 18, 2) + filledRect(6, 7, 4, 4, 0.5) + filledRect(14, 7, 4, 4, 0.5) + show(block(5, 14, 6, 4, 0.5)) + hide(line("M6 16h4")) + line("M15 16h2")],
  "progress-half": ["達成度", "半分", "すべて", ring(12, 12, 9.5) + fill(disc(12, 12, 6)) + `<path fill="currentColor" stroke="none" d="M12 6a6 6 0 0 1 0 12Z"/>`],};
