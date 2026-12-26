// aliases.mjs と規則の別名では引けなかった言い方の補い。日本語でふつうに使う呼び名を、すでにある絵へ結び付ける。
// 新しい絵の別名は aliases.mjs に書く。ここは「絵はあるのに、その言葉では見つからない」ものだけ
export const SYNONYMS = {
  // 撮影と動画
  "long-exposure": "スローシャッター", "iso-sensitivity": "ISO感度", macro: "マクロ撮影 接写", "film-grain": "粒子感", "color-cast": "色被り", "backlit-photo": "逆光補正", "contact-sheet": "コンタクトシート 一覧焼き", "model-release": "モデルリリース 肖像権", "night-sky-shot": "星景写真", "raw-image": "RAW現像", burst: "連写枚数",
  "easing-curve": "イーズ 加速 減速", "audio-description": "副音声 音声ガイド", "noise-reduction": "ノイズ低減", "audio-sync": "音声同期", chapter: "章立て", "loop-range": "ループ再生 区間リピート", "film-frame": "コマ送り", "motion-tracking": "自動追尾 モーショントラッキング 追跡", "image-blend": "合成モード", "animate-photo": "アニメ化", "clipping-mask": "レイヤーマスク 切り抜き",
  // 描画
  "pen-pressure": "筆圧感知", "tilt-device": "傾き検知", "clone-stamp": "スタンプツール", gradient: "グラデーション塗り", "color-wheel": "カラーホイール 色相環", swatches: "配色見本 color-swatch 色見本", "merge-layers": "レイヤー統合",
  "palm-rejection": "手のひら無効 誤操作防止", colorize: "線画の彩色", "marquee-select": "範囲指定", sort: "並び替え",
  // 契約と文章
  "contract-review": "契約書審査 リーガルチェック", "seal-request": "押印申請", "antisocial-check": "反社条項 反社チェック", "contract-nonconformity": "瑕疵担保 契約不適合", acceptance: "検収条件", "late-charge": "遅延損害金", "revenue-stamp": "印紙税", "original-copy": "原本保管", "contract-period": "有効期間 契約期間", signature: "署名欄",
  "writing-tone": "語調 敬体 常体", summarize: "要約文", "product-copy": "商品説明", "social-post": "SNS投稿", dictation: "口述筆記", "read-aloud": "音読 朗読", "newsletter-signup": "メールマガジン",
  // 生成
  "text-to-image": "テキストから画像", "expand-canvas": "アウトペイント 塗り足し", "style-transfer": "スタイル転写 画風変換", "composition-center": "構図指定", "face-restore": "顔復元", "seed-lock": "シード固定", "batch-generate": "バッチ生成 まとめて生成 連続生成", "prompt-history": "プロンプト履歴", "text-to-video": "動画生成", "voice-clone": "声の複製 音声変換", "lip-sync": "口の同期 口パク", "node-graph": "ワークフロー",
  // AI、音声、開発、画面
  "reward-signal": "報酬モデル", tokenizer: "トークナイザ", "rerank-results": "再ランク", chunking: "チャンク分割", "structured-output": "構造化出力", "tool-use": "ツール利用", evaluation: "評価セット", citation: "出典提示", "red-teaming": "赤チーム", "speculative-decoding": "投機的デコード", "distributed-training": "並列化 勾配累積", "world-building": "世界モデル", "robot-arm": "ロボット制御", "rate-limit": "レート制限", "fallback-model": "フォールバック", "model-router": "モデル切替", annotation: "アノテーション", "model-drift": "ドリフト監視",
  reverb: "残響", "silence-cut": "trim-silence 無音詰め", "mic-gain": "マイク音量 ゲイン", "mel-spectrogram": "スペクトログラム", "laugh": "笑い声",
  refactor: "リファクタリング", "type-check": "型チェック", rollback: "ロールバック", "incident-review": "postmortem 事後検証", webhook: "ウェブフック", "api-key": "API鍵", serverless: "関数実行", "code-user": "code-owner contributor 貢献者",
  "empty-state": "空の状態", "list-view": "一覧表示", "image-grid": "格子表示", autocomplete: "自動補完 検索候補", "date-picker": "日付選択", "field-error": "入力エラー",
  // Tabler での呼び名(建物は building-、機器は device-、表情は mood-、家は home-、画像は photo- で始まる)
  carousel: "building-carousel", community: "building-community", garage: "building-garage", lighthouse: "building-lighthouse", monument: "building-monument", mosque: "building-mosque", skyscraper: "building-skyscraper", stadium: "building-stadium arena", tunnel: "building-tunnel", warehouse: "building-warehouse", "wind-turbine": "building-wind-turbine",
  "calendar-chart": "calendar-stats", "calendar-clock": "calendar-time", "coin-yen": "cash-coin", "banknote-minus": "cash-minus", "banknote-plus": "cash-plus", analytics: "device-analytics", "monitor-heart": "device-heart-monitor", projector: "device-projector", remote: "device-remote", "tablet-x": "device-tablet-x", "tablet-plus": "device-tablet-plus", "tv-off": "device-tv-off", usb: "device-usb", "watch-x": "device-watch-x", "watch-plus": "device-watch-plus",
  "file-pen": "file-pencil", "file-cog": "file-settings", "file-clock": "file-time", "folder-chart": "folder-stats", "hand-house": "home-hand", "house-lock": "home-lock", "house-minus": "home-minus", "house-plus": "home-plus", "shield-house": "home-shield",
  angry: "mood-angry", confused: "mood-confused 混乱", cry: "mood-cry", "emoji-minus": "mood-minus", nerd: "mood-nerd", nervous: "mood-nervous", neutral: "mood-neutral", smile: "mood-smile", surprised: "mood-surprised",
  "pen-ai": "pencil-ai", "pen-plus": "pencil-plus", "image-ai": "photo-ai", "image-minus": "photo-minus", "image-plus": "photo-plus", "image-compare": "photo-compare", "globe-plus": "world-plus", "ai-globe": "world-ai",
  "thermometer-plus": "temperature-plus", "thermometer-snow": "temperature-snow", "thermometer-sun": "temperature-sun", eject: "player-eject", play: "player-play", volleyball: "play-volleyball", basketball: "play-basketball",
  // 統計
  "bell-curve": "gaussian standard-deviation 標準偏差 ばらつき",
  // 店とアプリの設定
  "back-in-stock": "再入荷通知", "account-switch": "アカウント切替", "battery-saver": "低電力 省電力", offline: "電波なし 圏外", "select-all": "一括選択", bug: "不具合報告", "data-migration": "機種変更 引っ越し", "privacy-policy": "追跡拒否 個人情報保護方針", "vibration": "触覚 ハプティクス", "password-reset": "初期化",
  // 物流とお金、ペット、防災
  "delivery-slot": "トラック手配 配車", "supply-chain": "共同配送", "in-the-black": "含み益", "water-shortage": "断水の知らせ", "parcel-locker": "宅配ロッカー", evacuation: "避難経路 避難勧告", "injection-mold": "射出成形", "conveyor-belt": "自動搬送", "network-delay": "遅れ",
  // 記号と図、表情の言い方
  crescendo: "クレッシェンド デクレッシェンド", "repeat-sign": "反復記号", sum: "総和", infinity: "無限大", octahedron: "正多面体", "battery-symbol": "電源記号", "switch-symbol": "スイッチ記号", "sankey-diagram": "サンキー図", "donut-chart": "ドーナツグラフ", candlestick: "ローソク足", "word-cloud": "言葉の雲", watermark: "透かし文字",
  "laugh-hard": "泣き笑い", thinking: "考え中", "tongue-out": "舌を出す", "pointing-person": "指さし", "party-popper": "紙吹雪", "hundred-points": "百点", "face-mask": "マスク顔",
  // 業種ごとのアプリの言い方
  "medical-record": "電子カルテ", "waiting-room": "会計待ち", "attendance-check": "出席確認", student: "受講者", brightness: "照明の明るさ", "door-lock": "玄関の鍵", "leak-sensor": "水漏れ検知", "smoke-detector": "煙検知", "smart-curtain": "カーテン開閉", "smart-meter": "電力使用量", "ev-charger": "電気自動車の充電", "robot-vacuum": "掃除ロボット", "tire-pressure": "タイヤ空気圧", engine: "エンジン警告 check-engine", "parking-assist": "駐車支援", "oil-can": "油圧警告 オイル交換", "cruise-control": "追従走行", "fuel-gauge": "燃費 給油口",
  "insert-row-above": "行の挿入", "insert-column-left": "列の挿入", "decimal-increase": "小数点を増やす", "decimal-decrease": "小数点を減らす", "freeze-row": "先頭行の固定", "duplicate-find": "重複の削除", "table-refresh": "circular-reference 循環参照", "table-plus": "シートの追加", "table-lock": "シートの保護",
  achievement: "実績解除", respawn: "復活地点 蘇生", "inventory-bag": "所持品", interpreter: "同時通訳", "library-card": "図書貸出", "report-card": "成績表",
  // ソフトウェアの画面で使う言葉
  rename: "rename-symbol", "reference-list": "find-references", "secret-vault": "secret-manager", "stack-trace": "call-stack", "log-stream": "log-level", "env-file": "environment-variable", "maintenance-page": "maintenance-mode", "invoice-clock": "invoice-history", "quota-usage": "usage-quota", "guided-tour": "product-tour", "confirm-dialog": "modal-dialog", "retention-deadline": "data-retention", "restore-original": "restore-item", "batch-edit": "bulk-edit 一括編集", "columns-cog": "column-settings 列の設定", "freeze-column": "pinned-column", "session-expired": "session-timeout", "audit-log": "audit-trail", toast: "toast-message 通知の帯",
  "cart-x": "abandoned-cart かご落ち", installment: "split-payment 分割払い", "compare-items": "compare-products", "pickup-point": "click-and-collect 店舗受け取り", "stock-shortage": "low-stock", "point-card": "loyalty-points",
  "satellite-image": "satellite-view 航空写真", "contour-lines": "terrain-layer 地形", "map-scale": "scale-bar", "offline-ready": "offline-mode", "traffic-congestion": "traffic-layer 渋滞",
  "axis-3d": "gizmo 座標軸", "snap-to-grid": "snap-grid 吸着", "turntable-3d": "orbit-camera 視点の回転", "corner-rounded": "fillet フィレット", "set-union": "boolean-union 和集合", "cube-net": "uv-unwrap 展開図", "track-mute": "mute-track",
  // 重点分野の言い方
  "ripple-delete": "リップル削除", transition: "トランジション", "audio-ducking": "ダッキング 音量自動調整", "freeze-frame": "フリーズフレーム 静止", "speed-ramp": "可変速 タイムリマップ", "folder-film": "素材管理 メディアビン", "mechanical-pencil": "シャープペンシル シャーペン", "correction-tape": "修正液", "smudge-tool": "ぼかし筆", "corner-radius": "角の丸め 角丸", headline: "見出し生成", "reply-draft": "メール返信", "system-prompt": "システムプロンプト", "thumb-down": "低評価", "tool-calling": "ツール呼び出し", "knowledge-base": "知識ベース ナレッジ", redact: "個人情報の伏せ字 墨消し", pose: "姿勢指定", seed: "種の値", "batch-size": "生成枚数", "remove-object": "物の削除 不要物", relight: "照明変更", "image-to-3d": "三次元生成", "texture-generator": "テクスチャ生成", "contract-check": "契約締結", "contract-terminated": "合意解約 解除条項", jurisdiction: "管轄裁判所", "signature-request": "署名依頼", "calendar-bell": "期限通知", "red-eye": "赤目補正", dehaze: "かすみ除去", straighten: "傾き補正", perspective: "遠近補正", mortgage: "頭金 繰上返済", delegate: "権限委譲", proposal: "起案",
  // 英語の別の言い方
  headphones: "headphone headset", typhoon: "hurricane cyclone", church: "chapel cathedral", temple: "sanctuary worship", lock: "padlock", sofa: "couch", stairs: "stair staircase", statue: "sculpture sculptor", "wedding-ring": "marriage husband wife", "pine-tree": "oak", "canoe": "rowboat oar", flour: "powder yeast", "chicken-leg": "turkey poultry", lemon: "lime", sled: "sleigh sledge", lungs: "lung", choir: "chorus symphony", vase: "urn porcelain", bat: "vampire", candle: "wax", wolf: "werewolf", sumo: "wrestler", sock: "tights", nose: "smell",
  chopsticks: "chopstick", basement: "cellar", "crescent-moon": "crescent", "falling-rocks": "cliff", hallway: "corridor", "hot-chocolate": "cocoa", "car-crash": "accident collision", archery: "archer",
  // 気持ち、道具
  disappointed: "悲しい 寂しい", confident: "誇らしい 自信", tired: "無気力", pliers: "ニッパー", brush: "刷毛", pruning: "剪定ばさみ", "covered-market": "産直市場 市場",
  // 仕事と暮らし
  "leave-balance": "有給残日数", "office-attendance": "出社率", "job-grade": "等級制度", "employee-referral": "社員紹介", "goal-sheet": "目標面談", "health-check": "健康経営", "joint-inspection": "退去立会い", viewing: "内見予約", "walk-minutes": "駅徒歩 徒歩分数",
  voicemail: "留守電 伝言", "background-blur": "背景ぼかし", "message-check": "既読", "business-trip": "出張申請", "monthly-closing": "月報 月次", "pickup-truck": "軽トラ", "fire-truck": "firetruck", "cable-car": "funicular ケーブルカー", "service-counter": "reception 受付", nursery: "kindergarten 幼稚園", graveyard: "cemetery 霊園",
  "negative-prompt": "否定指示", "prompt-weight": "重み付け", outpaint: "外側拡張", "background-remove": "背景除去", "face-consistency": "人物の一貫性", "face-fix": "顔修正", "sketch-to-image": "下絵から生成", "edge-detect": "輪郭抽出",
  "prompt-library": "保存した指示", "prompt-enhance": "指示文の強化", "image-to-video": "絵から動画", "plagiarism-check": "盗用確認", "thank-you": "お礼文", "smart-lock": "自動施錠", "income-property": "投資物件", "work-permit": "在留資格",
  "first-quarter-moon": "half-moon 半月",
  torch: "聖火", needle: "針と糸 縫い針", swap: "入れ替える", power: "点ける", contrast: "白黒反転", ferry: "渡し船", repost: "再投稿", "quote-linked": "引用投稿", "bell-cog": "通知設定", "mail-user": "差出人",
  captions: "字幕表示", plant: "植える", "closed-shop": "本日休業", yarn: "編む", "color-grade": "色調整",
  "ink-bottle": "inkwell インク壺", airship: "blimp 気球船", doghouse: "kennel", violin: "fiddle バイオリン", "see-saw": "seesaw",
};
