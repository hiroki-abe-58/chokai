// 開発・運用と AI で、まだ無かった用語。書式は controls.mjs と同じ
import { draw, filled, filledCircle, filledRect, hide, line, move, rect, ring, show } from "../parts.mjs";
import { about, pictured, REDO, seal, SHEET } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const operationTerms = {
  "staging-environment": matter("検証環境", "未反映", "検証中", about("server", "flask", 1.4, 0.95)),
  redundancy: matter("冗長化", "1台", "2台以上", about("server", "server", 1.4, 0.9)),
  "liveness-check": matter("死活監視", "未監視", "監視中", about("server", "heartbeat", 1.4, 0.95)),
  "alert-rule": matter("通知の条件", "未設定", "設定済み", about("bell", "funnel", 1.4, 0.95)),
  "metrics-panel": matter("計測値の一覧", "停止", "収集中", rect(2, 3, 20, 18, 2) + filled("M5 18v-5h3v5Z", "6.5 18") + filled("M10.5 18V7h3v11Z", "12 18") + filled("M16 18v-8h3v8Z", "17.5 18")),
  "regression-test": matter("回帰テスト", "未実行", "合格", pictured("flask", REDO, 1.45)),
  "git-rebase": matter("枝の付け替え", "元の枝", "付け替え済み", ring(6, 5, 3) + ring(6, 19, 3) + line("M6 8v8") + move({ y: -7 }, filledCircle(18, 17, 3)) + draw("M9 5h5")),
  normalization: matter("表の正規化", "ひとつの表", "分割済み", rect(2, 2, 8, 20, 2) + line("M2 8h8") + filledRect(14, 2, 8, 8, 2) + filledRect(14, 14, 8, 8, 2)),
  "db-transaction": matter("まとめて確定する処理", "未確定", "確定", about("database", "lock", 1.4, 0.95)),
  "db-shard": matter("データベースの分割", "1つ", "分割済み", about("database", "scissors", 1.4, 0.95)),
  "access-grant": matter("操作の認可", "未許可", "許可", about("key", "user", 1.45, 0.95)),
  "api-spec": matter("接続仕様書", "作成中", "公開済み", SHEET + line("M8 8h4M8 12h3") + seal("plug", 0.95)),};

export const intelligenceTerms = {
  "language-model": matter("大規模言語モデル", "停止", "稼働中", about("brain", "chat", 1.45, 0.95)),
  "rerank-results": matter("検索結果の並べ替え", "元の順", "再順位付け済み", hide(line("M12 5h3M12 12h9M12 19h6")) + show(line("M12 5h9M12 12h6M12 19h3")) + filled("M5 2l4 5H1Z", "5 5") + line("M5 7v14")),
  "weight-decay": matter("正則化", "なし", "あり", about("dumbbell", "feather", 1.4, 0.95)),
  "data-augmentation": matter("データの水増し", "元のまま", "水増し済み", rect(2, 2, 13, 13, 2) + line("M19 7h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-1") + draw("M8.5 5.5v6M5.5 8.5h6")),
  "precision-metric": matter("適合率", "計測前", "計測済み", about("target", "percent", 1.45, 0.95)),
  "recall-metric": matter("再現率", "計測前", "計測済み", about("magnet", "percent", 1.45, 0.95)),
  hyperparameters: matter("学習の設定値", "初期値", "調整済み", about("brain", "wrench", 1.45, 0.95)),
  "self-correction": matter("自己修正", "そのまま", "直した", pictured("robot", REDO)),
  "human-approval": matter("人による確認", "自動", "確認を挟む", about("robot", "user", 1.4, 0.95)),
  "jailbreak-attempt": matter("制限の回避", "防いだ", "検知", about("robot", "key", 1.4, 0.95)),
  "fairness-check": matter("公平性の確認", "未確認", "確認済み", about("brain", "scales", 1.45, 0.85)),
  "ai-disclosure": matter("生成物であることの表示", "表示なし", "表示中", about("robot", "pricetag", 1.4, 0.9)),
  "compute-power-use": matter("計算の消費電力", "少ない", "多い", about("chip", "bolt", 1.4, 0.95)),
  "inference-cost": matter("推論の費用", "集計前", "集計済み", about("chip", "yen", 1.4, 0.95)),
  "model-warmup": matter("モデルの事前読み込み", "未読み込み", "準備完了", about("chip", "flame", 1.4, 0.95)),
  "agent-memory": matter("エージェントの記憶", "記憶なし", "記憶あり", about("robot", "book", 1.4, 0.95)),
  "agent-team": matter("複数エージェントの連携", "単独", "連携中", about("robot", "couple", 1.4, 0.9)),
  "vision-model": matter("画像を読むモデル", "停止", "稼働中", about("brain", "eye", 1.45, 0.95)),
  "speech-model": matter("音声を読むモデル", "停止", "稼働中", about("brain", "mic", 1.45, 0.95)),
  "model-router": matter("モデルの振り分け", "固定", "自動", about("brain", "signpost", 1.45, 0.9)),
  "answer-cache": matter("回答の使い回し", "毎回生成", "使い回し", pictured("chat", REDO)),
};
