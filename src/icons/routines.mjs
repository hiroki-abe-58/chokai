// 暮らしの段取り、通販、体調、配信、集客、通信まわりで抜けていた用語。書式は controls.mjs と同じ
import { about, ALERT, BROWSER, CHECK, CLOCK, LOWER, PERSON, pictured, PLUS, REDO, seal, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);
const page = (name) => BROWSER + seal(name, 0.95);

export const dayParts = {
  "face-washing": matter("洗顔", "洗う前", "洗った", pair("faucet", "smile")),
  "getting-dressed": matter("着替え", "着替える前", "着替えた", pair("hanger", "shirt")),
  dinnertime: matter("夕食", "食べる前", "食べた", pair("fork", "moon")),
  "breakfast-time": matter("朝の食事", "食べる前", "食べた", pair("fork", "sunrise")),
  "family-time": matter("団らん", "ばらばら", "そろった", pair("sofa", "family")),
  "child-minding": matter("子守", "交代前", "見守り中", pair("baby", "eye")),
  "nursing-the-sick": matter("看病", "回復した", "看病中", pair("bed", "thermometer")),
  "pet-care": matter("ペットの世話", "世話の前", "済んだ", pair("paw", "bowl")),
  "home-nursing": matter("訪問看護", "予約前", "訪問中", pair("house", "stethoscope")),
  nausea: matter("吐き気", "平気", "気持ち悪い", pictured("stomach", UP)),
  "stomach-trouble": matter("胃の不調", "調子がよい", "調子が悪い", pictured("stomach", ALERT)),
  sprain: matter("捻挫", "治った", "手当て中", pair("foot", "bandage")),
  "cut-finger": matter("切り傷", "治った", "手当て中", pair("hand", "bandage")),
  "good-appetite": matter("食欲", "食欲なし", "食欲あり", pair("bowl", "smile")),
  "grade-promotion": matter("進級", "今の学年", "次の学年", pictured("school", UP)),
  "repeat-a-year": matter("留年", "進級", "もう一年", pictured("school", REDO)),
  "home-tutor": matter("家庭教師", "募集中", "指導中", pair("house", "school")),
};

export const shopTerms = {
  "pre-order-sale": matter("予約販売", "受付前", "受付中", pair("cart", "calendar")),
  "assortment-pack": matter("詰め合わせ", "ばら売り", "詰め合わせ", pair("basket", "gift")),
  "delivery-slot": matter("配達の日時指定", "指定なし", "指定あり", pair("truck", "calendar")),
  "retail-sale": matter("小売", "開店前", "販売中", pair("shop", "bag")),
  "slow-seller": matter("売れない商品", "売れ筋", "売れない", pictured("pricetag", LOWER)),
  "purchase-history": matter("購入の履歴", "閉じた", "表示中", pictured("bag", CLOCK)),
  "color-variation": matter("色違い", "一色", "色を選べる", pair("shirt", "palette")),
  "pattern-variation": matter("柄違い", "無地", "柄を選べる", pair("shirt", "grid")),
  "customer-acquisition": matter("新しい客を集める", "集客前", "集まった", pair("magnet", "user")),
  "existing-customer": matter("なじみの客", "初めて", "常連", PERSON + seal("heart", 0.95)),
  "brand-awareness": matter("知名度", "知られていない", "知られている", pair("megaphone", "eye")),
  "competitor-analysis": matter("競合の分析", "調査前", "分析中", pair("podium", "search")),
  "customer-voice": matter("お客様の声", "聞く前", "届いた", PERSON + seal("chat", 0.95)),
  "mail-open-rate": matter("メールの開封率", "未開封", "開封された", pair("mail", "percent")),
  "traffic-source": matter("サイトの流入元", "不明", "判明", page("network")),
  "page-speed": matter("ページの表示速度", "遅い", "速い", page("stopwatch")),
  "internal-link": matter("内部リンク", "孤立したページ", "つながった", pair("page", "link")),
  "video-ad": matter("動画広告", "配信前", "配信中", pair("megaphone", "film")),
  "flyer-insert": matter("折込チラシ", "印刷中", "配布中", pair("newspaper", "megaphone")),
  "novelty-gift": matter("販促の記念品", "配布前", "配布中", pair("gift", "megaphone")),
};

export const streamTerms = {
  "location-scouting": matter("撮影場所の下見", "候補", "決定", pair("videocam", "mappin")),
  "scheduled-stream": matter("配信の予約", "予約なし", "予約済み", pair("videocam", "calendar")),
  simulcast: matter("同時配信", "一か所", "同時に配信", pair("videocam", "network")),
  "viewer-count": matter("視聴者の数", "隠す", "表示", pair("film", "eye")),
  "subscriber-count": matter("登録者の数", "隠す", "表示", pair("film", "user")),
  "comment-section": matter("動画のコメント欄", "閉じた", "開いた", pair("film", "chat")),
  "ad-insertion": matter("動画への広告挿入", "広告なし", "広告あり", pair("film", "megaphone")),
  "rights-claim": matter("動画の権利の申し立て", "問題なし", "申し立て中", pair("film", "gavel")),
  "runtime-adjust": matter("動画の長さの調整", "元の長さ", "調整した", pair("film", "hourglass")),
  "short-form-video": matter("短い縦動画", "停止中", "再生中", pair("smartphone", "film")),
  "video-likes": matter("動画の高評価", "未評価", "高評価", pair("film", "thumbsup")),
  "acrylic-paint": matter("アクリル絵の具", "乾く前", "乾いた", pair("palette", "drop")),
  "line-color": matter("線の色", "黒", "色付き", pair("pen", "palette")),
  "shape-drawing": matter("図形を描く", "自由な線", "図形", pair("pen", "cube")),
  "drawing-workbook": matter("書き込み式の練習帳", "未記入", "記入済み", pair("notebook", "pen")),
  "ink-level": matter("ペンのインク残量", "空", "満タン", pair("pen", "drop")),
  "pen-refill": matter("ペンの替え芯", "交換前", "交換済み", pictured("pen", REDO)),
  "master-copy": matter("名画の模写", "描き始め", "完成", pair("painting", "pen")),
};

export const networkTerms = {
  "request-retry": matter("通信の再試行", "一度だけ", "やり直し中", pictured("network", REDO)),
  "connection-count": matter("接続の数", "少ない", "多い", pair("network", "hash")),
  "network-bandwidth": matter("通信の帯域", "狭い", "広い", pair("network", "trend")),
  "network-delay": matter("通信の遅れ", "速い", "遅い", pictured("network", CLOCK)),
  "network-ok": matter("通信の正常確認", "確認中", "正常", pictured("network", CHECK)),
  "node-add": matter("つながりを追加する", "そのまま", "追加した", pictured("network", PLUS)),
  "message-broker": matter("メッセージの中継", "直接送る", "中継する", pair("mail", "network")),
  "event-stream": matter("出来事の流れ", "停止", "受信中", pair("bolt", "network")),
  "graph-query": matter("グラフ型の問い合わせ", "実行前", "実行済み", pair("network", "code")),
  "cli-tool": matter("端末で使う道具", "未導入", "導入済み", pair("terminal", "wrench")),
  "version-number": matter("版番号", "旧版", "新版", pair("branch", "hash")),
  "secret-scan": matter("漏れた鍵の検査", "検査前", "検査済み", pair("key", "search")),
  "code-formatter": matter("コードの整形", "乱れている", "整った", pair("code", "broom")),
  "migration-steps": matter("移行の手順", "準備中", "移行済み", pair("database", "checklist")),
  "server-restart": matter("サーバーの再起動", "稼働中", "再起動中", pictured("server", REDO)),
  "tropical-night": matter("熱帯夜", "涼しい夜", "暑い夜", pair("moon", "thermometer")),
  "global-warming": matter("温暖化", "平年並み", "上昇中", pair("globe", "thermometer")),
  "melting-glacier": matter("氷河の後退", "凍っている", "解けている", pair("iceberg", "drop")),
  "acid-rain": matter("酸性雨", "ふつうの雨", "酸性", pair("rain", "flask")),
  "extra-time": matter("延長戦", "規定の時間", "延長中", pictured("stopwatch", PLUS)),
  "bench-player": matter("控えの選手", "出場中", "控え", pair("bench", "shirt")),
};
