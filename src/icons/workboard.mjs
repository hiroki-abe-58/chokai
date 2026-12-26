// 進行管理と画面操作の抜けを埋めるもの。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const task = (label, body, off = "未設定", on = "設定済み") => [label, off, on, body];
const CARD = box(3, 3, 18, 18, 2);

export const workboard = {
  "on-hold": task("作業の保留",inverted(CARD, "M10 8v8M14 8v8", "12 12"), "進行中", "保留中"),
  "reject-request": task("申請の却下", inverted("M5 2h9l5 5v15H5Z", "M9.5 11.5l5 5M14.5 11.5l-5 5", "12 14"), "審査中", "却下"),
  "task-dependency": task("作業の依存関係", filledRect(2, 3, 8, 6, 1.5) + filledRect(14, 15, 8, 6, 1.5) + draw("M6 9v9h8M11 15l3 3-3 3"), "独立", "依存あり"),
  "man-hours": task("工数", filledCircle(7, 6, 3) + line("M2 20v-2a5 5 0 0 1 7-4.6") + ring(17, 16, 5) + line("M17 13.5V16") + draw("M17 16h2"), "見積もり前", "見積もり済み"),
  "progress-rate": task("進捗率", ring(12, 12, 9) + draw("M12 7a5 5 0 1 1-5 5") + dot(12, 12, 1.4), "着手前", "進行中"),
  burndown: task("残作業の推移", line("M3 3v18h18") + hide(line("M7 6l12 11")) + draw("M7 6h3v4h4v3h3v4h3"), "予定", "実績"),
  "blocker-task": task("作業の妨げ", rect(2, 8, 20, 7, 1) + line("M6 15v6M18 15v6") + draw("M7 15l5-7") + draw("M14 15l5-7") + show(line("M6 4h.01M18 4h.01")), "なし", "あり"),
  "recurring-task": task("くり返しの作業", line("M4 11V9a4 4 0 0 1 4-4h12M17 2l3 3-3 3M20 13v2a4 4 0 0 1-4 4H4M7 22l-3-3 3-3") + draw("M9 12l2 2 4-4"), "一回だけ", "くり返す"),
  unassigned: task("担当者なし", filledCircle(12, 7, 4) + line("M4 21v-1a8 8 0 0 1 3-6M20 21v-1a8 8 0 0 0-3-6") + hide(line("M12 15v.01M12 19v.01")) + draw("M9 18l2 2 4-4"), "未割り当て", "割り当て済み"),
  "bug-report": task("不具合の報告", rect(4, 3, 16, 19, 2) + line("M9 3h6") + filled("M12 9a3 3 0 0 1 3 3v3a3 3 0 0 1-6 0v-3a3 3 0 0 1 3-3Z", "12 13") + line("M8 11 6.8 10M16 11l1.2-1M8 16l-1.2 1M16 16l1.2 1"), "下書き", "報告済み"),
  "test-pass": task("テスト合格", line("M9 2h6M10 2v6L4.5 19a2 2 0 0 0 2 3H11M14 2v6l1 2") + ring(17.5, 17, 4.5) + draw("M15.5 17l1.5 1.5 2.5-3"), "未実行", "合格"),
  "test-fail": task("テスト不合格", line("M9 2h6M10 2v6L4.5 19a2 2 0 0 0 2 3H11M14 2v6l1 2") + ring(17.5, 17, 4.5) + hide(line("M16 17h3")) + draw("M16 15.5l3 3") + draw("M19 15.5l-3 3"), "未実行", "不合格"),
  "code-freeze": task("変更の凍結", line("M7 5 1 12l6 7M17 5l6 7-6 7") + draw("M12 7v10") + draw("M8 9.5l8 5") + draw("M16 9.5l-8 5"), "変更できる", "凍結中"),
  "deadline-extend": task("期限の延長", line("M4 5h16v6M4 5v16h7M8 2v5M16 2v5") + draw("M13 17h9M19 14l3 3-3 3"), "当初の期限", "延長済み"),
  pomodoro: task("短時間集中", filled("M12 7c6-1 9 2 9 7s-4 8-9 8-9-3-9-8 3-8 9-7Z", "12 15") + line("M12 7V2M7 4l5 3 5-3"), "休憩中", "集中中"),
  swimlane: task("担当別の流れ", rect(2, 3, 20, 18, 2) + line("M2 12h20M7 3v18") + filledRect(10, 6, 4, 3, .5) + filledRect(15, 15, 4, 3, .5) + draw("M14 7.5h3V15"), "分けない", "分ける"),
  "critical-path": task("最重要経路", filledCircle(4, 12, 3) + filledCircle(12, 4, 3) + filledCircle(20, 12, 3) + ring(12, 20, 2) + line("M6 14.5l4 4M14 18.5l4-4") + draw("M6 10l4-4M14 6l4 4"), "通常", "強調"),
  "scope-creep": task("範囲の広がり", rect(8, 8, 8, 8, 1) + draw("M6 6 2 2M2 5V2h3") + draw("M18 6l4-4M19 2h3v3") + draw("M6 18l-4 4M2 19v3h3") + draw("M18 18l4 4M22 19v3h-3"), "範囲内", "拡大中"),
};

export const screenMoves = {
  "scheduled-post": task("予約投稿", line("M21 3 2 10l7 3 3 7 2-5M21 3 9 13") + inverted(disc(17.5, 17, 5.5), "M17.5 14.5V17h2", "17.5 17"), "未予約", "予約済み"),
  "unsaved-changes": task("未保存の変更", line("M20 11V8l-5-5H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7M7 3v5h7") + filledCircle(18, 18, 3.5), "保存済み", "未保存"),
  "undo-history": task("操作の履歴", line("M3 3v6h6M3.5 9A9 9 0 1 1 3 14") + dot(9, 11, 1) + dot(9, 15, 1) + draw("M12.5 11h4") + draw("M12.5 15h2"), "閉じている", "表示中"),
  "skeleton-loading": task("読み込み中の仮表示", rect(2, 4, 20, 16, 2) + filledCircle(7, 10, 2) + hide(line("M12 9h.01M16 9h.01M12 12h.01M6 16h.01M10 16h.01M14 16h.01")) + show(line("M12 9h6M12 12h3M6 16h12")), "仮表示", "表示済み"),
  "infinite-scroll": task("続きの自動読み込み", line("M4 2v9h16V2M8 6h8") + draw("M4 15h16") + draw("M12 18v4M9.5 20l2.5 2 2.5-2"), "止める", "続ける"),
  "chip-input": task("札で入力する欄", rect(1, 6, 22, 12, 2) + filledRect(4, 9, 7, 6, 3) + hide(line("M15 9.5v5")) + show(rect(13.5, 9, 7, 6, 3)), "一つ", "複数"),
  "date-range": task("期間の指定", line("M3 5h18v16H3ZM3 10h18M8 2v5M16 2v5") + dot(7, 15.5, 1.6) + dot(17, 15.5, 1.6) + draw("M7 15.5h10"), "指定なし", "指定あり"),
  "magic-link": task("届いた鍵でログイン", line("M2 5h20v7M2 5v14h9M2 6l10 7 10-7") + filledCircle(15, 18, 2.5) + draw("M17.5 18H23v2.5"), "未送信", "送信済み"),
  "bulk-delete": task("まとめて削除", line("M7 7h14M11 7V4h6v3M9 7l1 14h8l1-14") + draw("M2 11h3") + draw("M2 15h4") + draw("M2 19h4"), "一件だけ", "まとめて"),
  "collapse-section": task("区切りを折りたたむ", line("M3 4h18") + hide(line("M3 12h18M3 16h12")) + draw("M8 14l4-4 4 4") + move({ y: -1 }, line("M3 21h18")), "開いている", "折りたたみ"),};
