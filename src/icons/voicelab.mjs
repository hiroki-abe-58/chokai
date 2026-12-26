// モデルの学習と配信、音声合成と音声編集、開発の運用、画面づくりの用語。書式は controls.mjs と同じ
import { dot, draw, filled, filledRect, hide, line, move, rect, show } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, MINUS, pictured, PLUS, REDO, SWAP, YEN_SEAL } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const servingTerms = {
  "data-dedup": matter("重複データの除去", "重複あり", "除去済み", pair("database", "broom")),
  "synthetic-dataset": matter("モデルが作った学習データ", "実データのみ", "合成データ入り", pair("database", "robot")),
  "dataset-version": matter("データの版管理", "一つの版", "分けて管理", pair("database", "branch")),
  "inference-server": matter("推論用のサーバー", "停止中", "応答中", pair("server", "brain")),
  "kv-cache": matter("計算済みの文脈の再利用", "毎回計算", "再利用中", pair("brain", "bolt")),
  "mixed-precision": matter("混合精度での計算", "単一の精度", "混合", pair("chip", "contrast")),
  "model-adapter": matter("モデルの差し替え部品", "素のモデル", "取り付け済み", pair("brain", "puzzle")),
  "mixture-of-experts": matter("専門家を混ぜたモデル", "一つのモデル", "担当を選択", pair("brain", "branch")),
  "video-understanding": matter("動画の内容を読み取る", "未解析", "解析済み", pair("film", "brain")),
  "document-parsing": matter("書類を読み取って構造化", "原本", "構造化済み", pair("page", "brain")),
  "on-device-model": matter("端末の中で動くモデル", "クラウド", "端末内", pair("smartphone", "brain")),
  "experiment-log": matter("実験の記録", "未記録", "記録済み", pair("flask", "notebook")),
  "preference-data": matter("好みの比較データ", "評価前", "選ばれた", pair("scales", "thumbsup")),
  "model-memory": matter("会話をまたぐ記憶", "覚えない", "覚えている", pair("brain", "harddisk")),
  "stop-word": matter("生成を止める合図", "続ける", "ここで止める", pictured("quote", CROSS)),
  "model-swap": matter("使うモデルの交換", "今のモデル", "別のモデル", pictured("brain", SWAP)),
  "model-license-check": matter("モデルの利用条件の確認", "確認前", "確認済み", pair("brain", "agreement")),
  "gpu-heat": matter("計算機の発熱", "平温", "高温", pair("chip", "thermometer")),
};

export const speechTerms = {
  "furigana-ruby": matter("読み仮名", "漢字のみ", "読みあり", rect(5, 10, 14, 12, 2) + line("M9 16h6") + draw("M7 4h.01M12 4h.01M17 4h.01")),
  "pronunciation-dictionary": matter("発音の辞書", "標準の読み", "登録済み", pair("book", "speaker")),
  "singing-voice": matter("歌声の合成", "話し声", "歌声", pair("mic", "music")),
  "voice-enroll": matter("話者の声の登録", "未登録", "登録済み", pair("mic", "idcard")),
  "voice-consent": matter("声の利用の同意", "未同意", "同意済み", pair("mic", "agreement")),
  "voice-mood": matter("声の感情の指定", "普通", "感情あり", pair("mic", "smile")),
  "whispered-voice": matter("ささやき声", "普通の声", "ささやき", pair("lips", "moon")),
  "dialogue-audio": matter("会話の音声", "一人", "掛け合い", pair("chat", "waveform")),
  "sound-effect-ai": matter("効果音の生成", "生成前", "生成済み", pair("waveform", "wand")),
  "audio-repair": matter("傷んだ音声の修復", "傷あり", "修復済み", pair("waveform", "wrench")),
  "sample-rate": matter("一秒あたりの標本数", "粗い", "細かい", line("M2 12h20M5 12V6M19 12v6") + draw("M9 12V3") + draw("M15 12v9") + draw("M12 12v3")),
  "bit-depth": matter("音の細かさの段階", "少ない段", "多い段", line("M3 21v-6h6V9h6V3h6") + draw("M6 21v-2") + draw("M12 21v-8") + draw("M18 21V7")),
  "stereo-sound": matter("ステレオの音", "モノラル", "ステレオ", dot(8, 12, 3) + line("M8 5a7 7 0 0 0 0 14") + show(dot(16, 12, 3)) + draw("M16 5a7 7 0 0 1 0 14")),
  "voice-export": matter("音声の書き出し", "未出力", "出力済み", pair("waveform", "folder")),
};

export const deliveryTerms = {
  "async-job": matter("裏で進む処理", "待たせる", "裏で実行", pair("gear", "moon")),
  "slow-query": matter("遅い問い合わせ", "速い", "遅い", pictured("database", CLOCK)),
  "database-cost": matter("データベースの費用", "集計前", "集計済み", pictured("database", YEN_SEAL)),
  "deploy-schedule": matter("公開の予定", "未定", "決定", pictured("rocket", CLOCK)),
  "deploy-failed": matter("公開の失敗", "成功", "失敗", pictured("rocket", CROSS)),
  "deploy-approved": matter("公開の承認", "承認待ち", "承認済み", pictured("rocket", CHECK)),
  "redeploy": matter("公開のやり直し", "一度きり", "再実行", pictured("rocket", REDO)),
  "code-license": matter("コードの利用条件", "未記載", "記載済み", pair("code", "agreement")),
  "chip-shortage": matter("計算資源の不足", "十分", "不足", pictured("chip", ALERT)),
  "add-capacity": matter("サーバーの増設", "そのまま", "増設済み", pictured("server", PLUS)),
  "reduce-capacity": matter("サーバーの縮小", "そのまま", "縮小済み", pictured("server", MINUS)),
};

export const screenTerms = {
  "stack-order": matter("重なりの順番", "奥", "手前", rect(9, 9, 13, 13, 2) + move({ x: 2, y: 2 }, filled("M3 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z", "7 7"))),
  "reading-order": matter("読み上げの順番", "順番なし", "番号付き", rect(2, 3, 8, 7, 1) + rect(14, 3, 8, 7, 1) + rect(8, 15, 8, 7, 1) + draw("M10 7h4") + draw("M18 10v3l-4 2")),
  "placeholder-text": matter("入力欄の見本の文字", "見本を表示", "入力済み", rect(2, 6, 20, 12, 2) + move({ x: 12 }, line("M6 10v4")) + hide(dot(10, 12, 1) + dot(14, 12, 1) + dot(18, 12, 1)) + draw("M6 12h8")),
  "hover-state": matter("指し示したときの変化", "通常", "反応中", filledRect(3, 5, 14, 7, 2) + line("M15 15l7 3-3 1-1 3Z")),
};
