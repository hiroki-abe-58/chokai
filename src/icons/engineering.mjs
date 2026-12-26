// 開発の実務(設計・テスト・配信・監視)とデータ処理。書式は controls.mjs と同じ
import { dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring } from "../parts.mjs";
import { PAGE_SHAPE } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
// 円筒のデータベース。右下を空けた形
const DRUM = line("M3 5c0-4 14-4 14 0s-14 4-14 0v13c0 2 3 3 7 3M17 5v5M3 11c0 2 3 3 7 3");
// 上に帯のある窓
const WINDOW = line("M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 8h20");

export const dataFlow = {
  "sql-query": item("SQL を実行", "未実行", "実行済み", DRUM + filled("M13 13l8 4.5-8 4.5Z", "16 17.5")),
  "join-tables": item("表の結合", "別々", "結合済み",
    rect(2, 3, 9, 9, 1) + rect(13, 12, 9, 9, 1) + draw("M11 7h7v5") + draw("M13 17H6v-5") + line("M2 7h9M13 16h9")),
  "foreign-key": item("外部キー", "なし", "あり",
    filledCircle(6, 8, 4) + line("M10 8h12M18 8v4M22 8v3") + draw("M6 12v7h6") + draw("M10 16l3 3-3 3")),
  "null-value": item("空の値", "許可", "禁止", line("M8 3H5v18h3M16 3h3v18h-3") + ring(12, 12, 2.5) + draw("M9 17l6-10")),
  "time-series": item("時系列データ", "停止", "記録中",
    line("M3 3v18h18") + draw("M7 14l3-5 3 4 3-7") + filledCircle(19, 5, 2)),
  "streaming-data": item("流れてくるデータ", "停止", "受信中",
    line("M2 6h6M2 12h3M2 18h6") + filledCircle(17, 12, 4.5) + draw("M12 6h4") + draw("M9 12h1") + draw("M12 18h4")),
  "batch-job": item("一括処理", "待機中", "実行中",
    filledRect(2, 4, 8, 4, 1) + filledRect(2, 10, 8, 4, 1) + filledRect(2, 16, 8, 4, 1) + line("M13 12h8") + line("M18 8l4 4-4 4")),
  "data-lineage": item("データの来歴", "不明", "追跡できる",
    filledRect(2, 3, 6, 6, 1) + filledRect(2, 15, 6, 6, 1) + filledRect(16, 9, 6, 6, 1) + draw("M8 6h4v6h4") + draw("M8 18h4v-6")),
  "data-quality": item("データの品質", "未確認", "合格", DRUM + ring(17, 17, 4.5) + draw("M15 17l1.5 1.5L19 16")),
  "schema-design": item("スキーマ設計", "下書き", "確定",
    inverted("M2 3h9v11H2Z", "M5 7h3M5 10h3", "6 8") + rect(15, 12, 7, 9, 1) + draw("M11 8h7v4")),
  "data-partition": item("分割して保存", "ひとまとめ", "分割済み",
    filled("M12 12V3a9 9 0 0 1 9 9Z", "16 8") + line("M8 4a9 9 0 1 0 12 12M8 4l3 9 9 3")),
  "read-replica": item("読み取り用の複製", "なし", "あり",
    line("M2 5c0-3 9-3 9 0s-9 3-9 0v11c0 3 9 3 9 0V5") + filled("M14 9c0-2 8-2 8 0v10c0 2-8 2-8 0Z", "18 14")),
  "data-import": item("データを取り込む", "未実行", "取り込み済み", DRUM + draw("M21 17h-9") + draw("M16 13l-4 4 4 4")),
};

export const engineering = {
  // テストと品質
  "e2e-test": item("通しテスト", "未実施", "合格", WINDOW + draw("M7 14l3 3 7-6") + line("M5 5.5h.01")),
  "lint-check": item("書き方の検査", "指摘あり", "問題なし",
    line("M3 5h12M3 10h8M3 15h6") + filledCircle(17, 16, 4.5) + draw("M19 5h2")),
  "stack-trace": item("呼び出し履歴", "閉じる", "表示中",
    filledRect(3, 3, 18, 4, 1) + draw("M6 11h13") + draw("M9 15h10") + draw("M12 19h7") + line("M3 11h.01M6 15h.01M9 19h.01")),
  "memory-leak": item("メモリ漏れ", "正常", "漏れている",
    inverted("M6 3h12v11H6Z", "M10 7h4v3h-4Z", "12 8") + line("M3 6h3M3 11h3M18 6h3M18 11h3") + draw("M9 17v1") + draw("M12 17v4") + draw("M15 17v1")),
  profiler: item("性能の計測", "停止", "計測中",
    line("M3 17a9.5 9.5 0 1 1 18 0") + move({ r: 80, o: "12 14" }, line("M12 14 7 10")) + dot(12, 14, 2) + line("M8 21h8")),
  "type-check": item("型の検査", "未実施", "問題なし", line("M3 6V4h11v2M8.5 4v13M6 17h5") + draw("M13 17l3 3 6-7")),
  refactor: item("整理し直す", "整理前", "整理後",
    line("M8 5 2 12l6 7M16 5l6 7-6 7") + filled("M12 8l3 4-3 4-3-4Z", "12 12")),

  // 配信と運用
  "feature-toggle": item("機能の切り替え", "無効", "有効",
    rect(2, 3, 20, 8, 4) + move({ x: 12 }, filledCircle(6, 7, 1.5)) + line("M4 16h16M4 20h10")),
  rollout: item("段階的な公開", "一部", "全員",
    dot(5, 12, 2.5) + filledCircle(12, 6, 2.5) + filledCircle(12, 18, 2.5) + filledCircle(19, 12, 2.5) + draw("M7 10l3-2") + draw("M7 14l3 2") + draw("M14 8l3 2") + draw("M14 16l3-2")),
  "request-timeout": item("時間切れ", "応答待ち", "時間切れ",
    line("M7 2h10M7 22h10M8 2v4l4 5 4-5V2M8 22v-4l4-5 4 5v4") + draw("M19 9l4 4") + draw("M23 9l-4 4")),
  "pub-sub": item("発行と購読", "未購読", "購読中",
    filledCircle(5, 12, 3) + line("M10 7l4-3M10 12h4M10 17l4 3") + filledRect(17, 2, 5, 4, 1) + filledRect(17, 10, 5, 4, 1) + filledRect(17, 18, 5, 4, 1)),
  "reverse-proxy": item("リバースプロキシ", "直接", "経由",
    filledRect(9, 3, 6, 18, 1) + line("M2 8h4M2 16h4M18 8h4M18 16h4")),
  "container-image": item("コンテナの元", "未作成", "作成済み",
    inverted("M2 6h20v12H2Z", "M7 9v6M12 9v6M17 9v6", "12 12")),
  "pod-cluster": item("ポッドの集まり", "停止", "稼働中",
    filled("M12 2l4 2.5v5L12 12 8 9.5v-5Z", "12 7") + filled("M7 12l4 2.5v5L7 22l-4-2.5v-5Z", "7 17") + filled("M17 12l4 2.5v5L17 22l-4-2.5v-5Z", "17 17")),
  "sandbox-env": item("試す環境", "閉じる", "使用中",
    filled("M2 13h20v8H2Z", "12 17") + line("M5 13c2-5 5-5 7 0M17 13V4h4v3h-4")),
  "incident-report": item("障害の報告", "未作成", "作成済み",
    inverted(PAGE_SHAPE, "M12 9v5M12 18h.01", "12 13")),
  "on-call": item("当番", "非番", "当番中",
    line("M4 14v-2a8 8 0 0 1 16 0v2") + filledRect(2, 13, 5, 7, 1.5) + filledRect(17, 13, 5, 7, 1.5) + line("M12 8v4l2 1")),
  "status-page": item("稼働状況", "障害あり", "正常",
    WINDOW + filledRect(5, 12, 3, 5, 0.5) + filledRect(10.5, 12, 3, 5, 0.5) + filledRect(16, 12, 3, 5, 0.5)),
  // 書く道具
  "env-file": item("環境変数", "未設定", "設定済み",
    line("M8 3H6a2 2 0 0 0-2 2v5l-2 2 2 2v5a2 2 0 0 0 2 2h2M16 3h2a2 2 0 0 1 2 2v5l2 2-2 2v5a2 2 0 0 1-2 2h-2") + filledCircle(12, 12, 3.5)),
  "terminal-split": item("ターミナルを分割", "1画面", "2画面",
    rect(2, 3, 20, 18, 2) + line("M5 8l3 3-3 3") + draw("M12 3v18") + draw("M15 8l3 3-3 3")),
  "diff-view": item("差分の表示", "隠す", "表示中",
    rect(2, 3, 20, 18, 2) + line("M12 3v18M5 9h4") + draw("M15 9h4M17 7v4") + draw("M5 14h4") + draw("M15 16h4")),
  "code-snippet": item("コードの断片", "未保存", "保存済み",
    line("M4 8V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3") + line("M9 9l-3 3 3 3M15 9l3 3-3 3") + draw("M13 8l-2 8")),
  "package-registry": item("パッケージ置き場", "未公開", "公開済み",
    filled("M12 2l5 3v5l-5 3-5-3V5Z", "12 7") + line("M7 5l5 3 5-3M12 8v5") + line("M3 15v6h18v-6")),
  "ide-window": item("開発環境", "閉じる", "起動中",
    rect(2, 3, 20, 18, 2) + line("M8 3v18M5 7h.01M5 11h.01") + draw("M12 8h6") + draw("M14 12h5") + draw("M12 16h4")),
  "port-number": item("ポート", "閉じる", "開放中",
    inverted("M3 5h18v14H3Z", "M8 5v5h8V5", "12 13") + line("M8 19v3M12 19v3M16 19v3")),
  "firewall-rule": item("通信のルール", "許可", "遮断",
    line("M2 3h13v18H2ZM2 9h13M2 15h13M8 3v6M6 9v6M11 9v6M8 15v6") + draw("M18 9l5 5") + draw("M23 9l-5 5")),
};
