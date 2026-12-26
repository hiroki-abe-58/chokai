// 業種ごとのアプリの画面(車の計器、家の制御、診療、学習、取引、表計算、ゲーム、会議)のうち、漏れていた題材。書式は controls.mjs と同じ
import { disc, draw, filled, filledCircle, hide, inverted, line, rect, show } from "../parts.mjs";
import { spell } from "../lettering.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, MINUS, pictured, REDO, SWAP, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const dashSigns = {
  "brake-warning": matter("ブレーキの警告", "正常", "異常", line("M4 5a10 10 0 0 0 0 14M20 5a10 10 0 0 1 0 14") + inverted(disc(12, 12, 6), "M12 9v3M12 15v.01")),
  "coolant-temperature": matter("冷却水の温度", "適温", "高温", line("M12 2v9M13 3h4M13 7h4M2 15c2-1 3-1 4 0M18 15c1-1 2-1 4 0M2 21c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0") + filledCircle(12, 14, 3)),
  "door-ajar": matter("半ドア", "閉まっている", "開いている", rect(8, 2, 8, 20, 3) + line("M8 8h8M8 17h8") + show(line("M8 10l-5 4M16 10l5 4"))),
  "low-beam": matter("下向きの前照灯", "消灯", "点灯", filled("M13 5h1a7 7 0 0 1 0 14h-1Z", "13 12") + draw("M9 6 3 8") + draw("M9 11l-6 2") + draw("M9 16l-6 2")),
  odometer: matter("走行距離", "出発前", "走行後", rect(2, 5, 20, 14, 2) + hide(line(spell("000", 12, 12, 1))) + show(line(spell("128", 12, 12, 1)))),
  "blind-spot": matter("死角の検知", "車なし", "車あり", rect(8, 2, 8, 20, 3) + line("M5 7h14M8 17h8") + draw("M4 11c-2 3-2 6 0 9") + draw("M20 11c2 3 2 6 0 9")),
  "stability-control": matter("横滑りの防止", "解除", "作動中", line("M4 13V8l3-5h10l3 5v5ZM4 8h16") + draw("M8 16c-3 2 3 3 0 6") + draw("M16 16c-3 2 3 3 0 6")),
  "snow-driving": matter("雪道の走行設定", "通常", "雪道", pair("car", "snow")),
  "eco-driving": matter("省エネの走行設定", "通常", "省エネ", pair("car", "feather")),
  "sport-driving": matter("力強い走行設定", "通常", "力強い", pair("car", "racingflag")),
  "driving-range": matter("電気で走れる距離", "残りわずか", "十分", pair("car", "battery")),
};

export const homeControl = {
  "away-mode": matter("外出中の家の設定", "在宅", "外出中", pair("house", "suitcase")),
  "arrival-mode": matter("帰宅したときの家の設定", "外出中", "帰宅", pair("house", "bulb")),
  "light-color": matter("照明の色", "白", "色を選択", pair("bulb", "palette")),
  "window-sensor": matter("窓の開閉の見張り", "閉まっている", "開いた", pair("window", "bell")),
  "room-scene": matter("部屋の場面の設定", "手動", "設定済み", pair("sofa", "sliders")),
};

export const clinicDesk = {
  "oxygen-saturation": matter("血液中の酸素の割合", "未計測", "計測済み", pair("lungs", "percent")),
  "hospital-transfer": matter("転院", "今の病院", "別の病院", pictured("hospital", SWAP)),
  "hospital-ward": matter("病棟", "外来", "入院中", pair("hospital", "bed")),
  "people-waiting": matter("待っている人数", "待ちなし", "待ちあり", pair("family", "hourglass")),
  "surgery-consent": matter("手術の同意書", "未署名", "署名済み", pair("agreement", "heartbeat")),
};

export const studentDesk = {
  "homework-submit": matter("課題の提出", "未提出", "提出済み", pictured("notebook", UP)),
  "homework-returned": matter("課題の返却", "採点中", "返却済み", pictured("notebook", REDO)),  "class-materials": matter("教材の配布", "配布前", "配布済み", pair("bookstack", "paperplane")),
  "question-board": matter("質問の掲示板", "質問なし", "質問あり", pair("whiteboard", "question")),
};

export const tradingDesk = {
  "limit-order": matter("値段を決める注文", "未発注", "発注済み", pair("trend", "crosshair")),
  "market-order": matter("値段を決めない注文", "未発注", "発注済み", pair("trend", "bolt")),
  "order-filled": matter("注文の成立", "未成立", "成立", pictured("trend", CHECK)),
  "card-freeze": matter("カードの一時停止", "利用できる", "停止中", pair("card", "snow")),
  "withdrawal-limit": matter("引き出しの上限", "上限なし", "上限あり", pair("banknote", "barrier")),
  "saving-goal": matter("貯金の目標", "未達", "達成", pair("piggy", "flag")),
  "tax-free-account": matter("非課税の投資枠", "未利用", "利用中", pair("piggy", "shield")),
  "loan-screening": matter("借り入れの審査", "申込前", "審査中", pair("moneybag", "search")),
  "credit-report": matter("信用情報", "未照会", "照会済み", pair("user", "gauge")),
};

export const gridTools = {
  "conditional-format": matter("条件で色を変える表", "一色", "色分け", pair("grid", "palette")),
  "currency-format": matter("金額の表示形式", "数値", "金額", pair("grid", "yen")),
  "percent-format": matter("割合の表示形式", "数値", "割合", pair("grid", "percent")),
  "print-range": matter("表の印刷範囲", "全体", "範囲を指定", pair("grid", "printer")),
  "grid-to-chart": matter("表からグラフを作る", "表だけ", "グラフあり", pair("grid", "chart")),
  "formula-error": matter("計算式の誤り", "正常", "誤りあり", pictured("grid", ALERT)),};

export const questTerms = {
  hitbox: matter("当たり判定", "はずれ", "当たり", pair("game", "crosshair")),
  "gear-up": matter("装備を整える", "素手", "装備中", pair("sword", "shield")),
  "map-fog": matter("地図の霧", "晴れた", "霧の中", pair("map", "cloud")),
  "how-to-play": matter("操作の説明", "未読", "読んだ", pair("game", "book")),
  "season-reward": matter("季節の報酬", "受け取り前", "受け取った", pair("trophy", "gift")),
  "rewarded-ad": matter("広告を見て報酬", "見る前", "見た", pair("film", "gift")),
  "resume-game": matter("続きから遊ぶ", "最初から", "続きから", pair("game", "floppy")),
  "auto-battle": matter("自動の戦闘", "手動", "自動", pair("sword", "robot")),
  "skill-cooldown": matter("技の再使用までの時間", "使える", "待ち時間", pictured("sword", CLOCK)),
  "status-ailment": matter("状態の異常", "正常", "異常", pair("heart", "skull")),
};

export const callRoom = {
  "participant-list": matter("会議の参加者の一覧", "隠す", "表示中", pair("videocam", "family")),
  "co-host": matter("会議の共同の主催者", "参加者", "共同の主催者", pair("videocam", "crown")),
  "mute-everyone": matter("全員の音を消す", "話せる", "全員消音", pictured("mic", MINUS)),
  "active-speaker": matter("話している人の表示", "一覧", "話し手を表示", pair("videocam", "speaker")),
  "remote-control-screen": matter("相手の画面の操作", "見るだけ", "操作中", pair("laptop", "cursor")),
  "unstable-connection": matter("会議の接続の不良", "安定", "不安定", pair("videocam", "wifi")),
  "leave-meeting": matter("会議からの退出", "参加中", "退出", pictured("videocam", CROSS)),
  "meeting-invite": matter("会議への招待", "未送信", "招待済み", pair("videocam", "mail")),
};
