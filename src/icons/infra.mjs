// 開発の基盤と運用。書式は controls.mjs と同じ
import { area, block, box, check, dot, draw, dotted, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, show } from "../parts.mjs";
import { badge, BOLT, CLOUD, core, CORNER_LOCK, CYCLE } from "../shapes.mjs";

const hexagon = (x, y) => filled(`M${x} ${y - 4}l3.5 2v4l-3.5 2-3.5-2v-4Z`, `${x} ${y}`);
const drum = (x) => `M${x} 7c0-1 2-2 4-2s4 1 4 2v10c0 1-2 2-4 2s-4-1-4-2Z`;
// 右下に印を重ねるために角を欠いた雲
const CUT_CLOUD = line("M10 18H7a4 4 0 0 1-1-8 6 6 0 0 1 11-1 4 4 0 0 1 4 2");

export const infra = {
  // 公開と試験
  deploy: ["本番に反映", "反映前", "反映済み", filledRect(3, 14, 18, 7, 2) + move({ y: -1 }, line("M12 11V4M8 7l4-4 4 4"))],
  version: ["版の番号", "旧版", "最新版", inverted(box(2, 5, 20, 14, 3), "M6 10l2 5 2-5M14 9h4v3h-4v3h4")],
  changelog: ["変更の記録", "未読", "既読", line("M5 2v20M11 5h10") + dot(5, 5, 2.5) + show(dot(5, 12, 2.5), dot(5, 19, 2.5)) + draw("M11 12h7") + draw("M11 19h10")],
  "unit-test": ["単体テスト", "未実行", "合格", line("M7 5l-5 7 5 7M17 5l5 7-5 7") + check(12, 12)],
  "step-over": ["次の行まで実行", "停止中", "1行進んだ", move({ x: 8 }, dot(8, 18, 2.5)) + line("M3 13a9 9 0 0 1 17-4M21 3v6h-6")],
  "step-into": ["関数の中へ進む", "停止中", "中に入った", line("M12 2v10M8 8l4 4 4-4M5 17v5h14v-5") + move({ y: 2 }, dot(12, 16.5, 2))],
  "step-out": ["関数の外へ出る", "関数の中", "外に出た", line("M12 12V2M8 6l4-4 4 4M5 17v5h14v-5") + move({ y: -2 }, dot(12, 18.5, 2))],

  // クラウド
  serverless: ["サーバーレス", "待機中", "実行中", knockout(CLOUD, `M12 14${BOLT}`, "12 14")],
  "cloud-lock": ["保護された保存先", "開いている", "保護中", CUT_CLOUD + CORNER_LOCK],
  "cloud-alert": ["同期の失敗", "正常", "失敗", CUT_CLOUD + badge("M16.8 14.3v2M16.8 19h.01")],
  "cloud-check": ["クラウドに保存済み", "未保存", "保存済み", CUT_CLOUD + badge("M14.8 16.8l1.5 1.5 2.7-3")],
  "server-alert": ["サーバーの異常", "正常", "異常", rect(3, 3, 18, 7, 2) + line("M9 21H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h4M7 6.5h.01") + badge("M16.8 14.3v2M16.8 19h.01")],
  autoscale: ["自動で増減", "最小", "拡張中", dotted("M3 3H21V21H3Z", 16) + move({ s: 1.7, o: "12 12" }, block(9, 9, 6, 6, 1))],
  uptime: ["稼働率", "障害あり", "正常", [3, 8, 18].map((x) => block(x, 5, 3, 14, 1)).join("") + move({ sy: 2.8, o: "14.5 19" }, block(13, 14, 3, 5, 1))],

  // つなぐ・運ぶ
  microservices: ["マイクロサービス", "停止中", "稼働中", hexagon(12, 6) + hexagon(7, 16) + hexagon(17, 16)],
  "event-bus": ["イベントの配信", "待機中", "配信中", line("M2 12h20M6 12V8M12 12v4M18 12V8") + filledCircle(6, 5, 3) + filledCircle(12, 19, 3) + filledCircle(18, 5, 3)],
  "message-queue": ["メッセージの待ち行列", "たまっている", "処理中", rect(9, 7, 4, 10, 1) + rect(16, 7, 4, 10, 1) + move({ x: -1 }, filledRect(3, 7, 3, 10, 1)) + line("M3 21h18M3 3h18")],
  "data-migration": ["データの移行", "移行前", "移行済み", area(drum(1)) + filled(drum(15), "19 12") + line("M10 12h4")],
  realtime: ["リアルタイム更新", "手動", "自動", CYCLE + core("", `M12 12${BOLT}`)],
  sql: ["SQL", "未実行", "実行済み", line("M7 7H4a2 2 0 0 0 0 4h1a2 2 0 0 1 0 4H2M12 7a3 4 0 0 1 0 8 3 4 0 0 1 0-8ZM13 13l2 3M18 7v8h4") + draw("M2 21h20")],
};
