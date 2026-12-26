// 技術支援とコンサルティングの成果物、進め方、AI 開発と動画編集で抜けていた用語。書式は controls.mjs と同じ
import { block, dot, draw, filledCircle, hide, line, move, rect, ring, show, solid } from "../parts.mjs";
import { about, CHECK, CLOCK, pictured, seal, SHEET, UP, YEN_SEAL as YEN } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
// 右下を欠いた書類に、本文の印と、右下の印
const paper = (label, off, on, lines, badge) => matter(label, off, on, SHEET + line(lines) + badge);
const TEXT = "M8 8h4M8 12h3";
const LIST = "M8 8h.01M11.5 8h2M8 12h.01M8 16h.01";

export const deliverables = {
  "requirements-doc": paper("要件定義書", "作成中", "合意済み", LIST, CHECK),
  "specification-doc": paper("仕様書", "作成中", "確定", TEXT, seal("gear", 0.85)),
  "design-doc": paper("設計書", "作成中", "確定", TEXT, seal("ruler", 0.85)),
  "delivery-note": paper("納品書", "未納品", "納品済み", TEXT, seal("box", 0.85)),
  "progress-report": paper("進捗報告", "作成中", "報告済み", TEXT, seal("trend", 0.85)),
  "market-report": paper("市場調査の報告書", "調査中", "まとめ済み", TEXT, seal("piechart", 0.85)),
  "competitor-report": paper("競合調査の報告書", "調査中", "まとめ済み", TEXT, seal("flag", 0.85)),
  "training-doc": paper("研修の資料", "作成中", "配布済み", TEXT, seal("school", 0.8)),
  "handover-doc": paper("引き継ぎ書", "作成中", "引き継ぎ済み", TEXT, seal("hand", 0.8)),
  "security-doc": paper("安全対策の確認書", "確認中", "確認済み", TEXT, seal("shield", 0.85)),
  "architecture-doc": paper("システム構成書", "作成中", "確定", TEXT, seal("server", 0.85)),
  "test-report": paper("試験の結果報告", "試験中", "合格", TEXT, seal("flask", 0.85)),
  "poc-report": paper("実証実験の報告書", "実験中", "まとめ済み", TEXT, seal("rocket", 0.85)),
  "cost-estimate-doc": paper("概算の見積もり", "算出中", "提出済み", TEXT, seal("calculator", 0.8)),
};

export const engagementTerms = {
  "issue-log": matter("課題の管理表", "未対応あり", "すべて完了", rect(2, 2, 20, 20, 2) + line("M11 7h7M11 12h7M11 17h7") + hide(line("M6.5 7h.01M6.5 12h.01M6.5 17h.01")) + draw("M5 7l1 1 2-2M5 12l1 1 2-2M5 17l1 1 2-2")),
  hypothesis: matter("仮説", "未検証", "検証済み", about("bulb", "question", 1.45, 0.85)),
  "impact-measure": matter("効果測定", "計測前", "計測済み", about("target", "ruler", 1.45, 0.85)),
  "cost-benefit": matter("費用対効果", "見合わない", "見合う", line("M12 3v18M6 21h12") + move({ r: -24, o: "12 6" }, line("M3 6h18") + solid("M1 10h6l-1.5 4h-3ZM17 10h6l-1.5 4h-3Z"))),
  "payback-period": matter("投資の回収", "回収前", "回収済み", pictured("hourglass", YEN)),
  "current-state": matter("現状分析", "調査中", "把握済み", about("factory", "search", 1.4, 0.85)),
  "process-improvement": matter("業務改善", "改善前", "改善後", pictured("gear", UP, 1.45)),
  "in-house-dev": matter("内製化", "外注", "内製", about("office", "code", 1.4, 0.85)),
  "outsourced-dev": matter("開発の外注", "検討中", "委託中", about("globe", "code", 1.4, 0.85)),
  "adoption-support": matter("導入支援", "相談中", "支援中", about("laptop", "lifebuoy", 1.4, 0.85)),
  "regular-meeting": matter("定例会", "次回待ち", "開催中", about("calendar", "chat", 1.4, 0.85)),
  "consensus-building": matter("合意形成", "意見が割れている", "まとまった", move({ x: 2.5 }, ring(7, 12, 5)) + move({ x: -2.5 }, ring(17, 12, 5)) + show(dot(12, 12, 2))),
  "project-structure": matter("プロジェクトの体制図", "検討中", "確定", filledCircle(12, 4.5, 2.5) + filledCircle(4.5, 19, 2.5) + filledCircle(12, 19, 2.5) + filledCircle(19.5, 19, 2.5) + line("M12 8v7M4.5 15v-3h15v3")),
  "quick-win": matter("すぐ出る成果", "着手前", "達成", about("trophy", "bolt", 1.4, 0.85)),
  "tech-advisor": matter("技術顧問", "相談前", "契約中", filledCircle(8, 6.5, 4) + line("M1.5 21v-1.5a6.5 6.5 0 0 1 7-6.5") + seal("chip", 0.85)),
  "ai-adoption": matter("AI の社内導入", "検討中", "導入済み", about("office", "robot", 1.4, 0.85)),
  "ai-guideline": matter("AI 利用の社内規定", "未整備", "整備済み", about("robot", "scales", 1.4, 0.8)),
  "knowledge-transfer": matter("技術の移転", "移転前", "移転済み", about("brain", "paperplane", 1.45, 0.85)),
  "time-and-material": matter("準委任の稼働", "稼働前", "稼働中", pictured("laptop", CLOCK)),
};

export const modelingTerms = {
  "vector-database": matter("ベクトル検索の置き場", "空", "索引済み", about("database", "compass", 1.4, 0.85)),
  "optical-flow": matter("動きの流れの推定", "静止", "推定済み", line("M4 4h.01M12 4h.01M20 4h.01M4 12h.01M12 12h.01M20 12h.01M4 20h.01M12 20h.01M20 20h.01") + draw("M4 4l3 2M12 4l4 1M4 12l3 1M12 12l4-1M4 20l3-2M12 20l4-2")),
  "beam-search": matter("候補を絞る探索", "全候補", "上位だけ", line("M2 12h4") + hide(line("M11 7h.01M11 17h.01M18 4h.01M18 10h.01M18 17h.01")) + draw("M6 12 11 7h4M6 12l5 5h4M15 7l3-3h4M15 7l3 3h4")),
  "model-ensemble": matter("モデルの多数決", "個別", "統合", line("M3 4h4M3 12h4M3 20h4") + draw("M7 4l7 8M7 12h7M7 20l7-8") + filledCircle(17.5, 12, 3.5)),
  "task-planner": matter("作業の段取りを組む AI", "計画前", "計画済み", about("robot", "map", 1.4, 0.8)),
  "multi-camera": matter("複数カメラの切り替え", "カメラ1", "カメラ2", rect(2, 2, 20, 20, 2) + line("M2 12h20M12 2v20") + move({ x: 10 }, block(3, 3, 8, 8, 1))),};
