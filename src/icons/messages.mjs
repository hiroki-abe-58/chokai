// 連絡と通話。書式は controls.mjs と同じ
import {
  area, box, carved, disc, dot, draw, fill, filled, fiveStar, heart, hide, inverted, knockout, line, move, rect, show, slashed, turn,
} from "../parts.mjs";
import { badge, BELL, BOLT, BUBBLE, CORNER_LENS, CORNER_LOCK, HANDSET, lockMark } from "../shapes.mjs";

// 右下に別の印を置くために角を欠いた封筒
export const CUT_MAIL =line("M9.5 18.5H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V9M3.4 6l8.6 6 8.6-6");
const CLAPPER = line("M9.8 20a2.4 2.4 0 0 0 4.4 0");
// 電話の数字ボタン10個の中心
const KEYS = [...[5, 9.7, 14.4].flatMap((y) => [6.8, 12, 17.2].map((x) => [x, y])), [12, 19.1]];
const bubble = (d) => inverted(BUBBLE, d, "12 11");
const bubbleStamp = (mark) => knockout(BUBBLE, mark, "12 11");

export const messages = {
  // メッセージ
  "message-check": ["既読にする", "未読", "既読", bubble("M8.6 11l2.4 2.4 4.4-4.8")],
  "message-plus": ["新しいメッセージ", "作成前", "作成中", bubble("M12 7.8v6M9 10.8h6")],
  "message-x": ["メッセージを削除", "削除前", "削除済み", bubble("M9.8 8.6l4.4 4.4M14.2 8.6 9.8 13")],
  "message-image": ["画像を送る", "未送信", "送信済み", bubble("M6.5 13.6l3.6-4.2 2.7 2.9 1.6-1.6 3.1 2.9")],
  "message-heart": ["感謝を伝える", "未送信", "送信済み", bubbleStamp(heart(12, 11, 3.8))],
  "message-star": ["メッセージを保存", "未保存", "保存済み", bubbleStamp(fiveStar(12, 11, 4.2))],
  "message-lock": ["会話の暗号化", "オフ", "オン", carved(BUBBLE, ...lockMark(9.8), "12 11")],
  "message-off": ["会話をミュート", "通知あり", "ミュート中", slashed(area(BUBBLE))],
  "auto-reply": ["自動返信", "オフ", "オン", bubbleStamp(`M12 10.7${BOLT}`)],
  thread: ["スレッド", "閉じている", "開いている",
    dot(5, 5.5, 2.4) + line("M10.5 4.5H21M10.5 8.5h6") + draw("M5 10.5V15a3 3 0 0 0 3 3h2.5") + show(dot(14, 18, 2.4)) + draw("M19 18h2.5"), true],

  // メール
  "mail-check": ["メールの送信状況", "送信中", "送信済み", CUT_MAIL + badge("M14.7 16.7l1.5 1.5 2.7-2.9")],
  "mail-plus": ["新規メール", "作成前", "作成中", CUT_MAIL + badge("M16.8 14.4v4.4M14.6 16.6H19")],
  "mail-x": ["受信を拒否", "許可", "拒否", CUT_MAIL + badge("M15.2 15l3.2 3.2M18.4 15l-3.2 3.2")],
  "mail-warning": ["迷惑メール", "安全", "疑いあり", CUT_MAIL + badge("M16.8 14.2v2.3M16.8 19h.01")],
  "mail-clock": ["予約送信", "すぐに送る", "予約済み", CUT_MAIL + badge("M16.8 14.1v2.6l1.6 1")],
  "mail-lock": ["暗号化メール", "暗号化なし", "暗号化済み", CUT_MAIL + CORNER_LOCK],
  "mail-search": ["メールを検索", "検索前", "検索中", CUT_MAIL + CORNER_LENS],
  mails: ["複数のメール", "未選択", "選択中", inverted(box(2.5, 8, 15.5, 12, 2), "M3.2 9.6l7.05 5 7.05-5", "10 14") + line("M7 4.5h12.5a2 2 0 0 1 2 2V16")],
  postcard: ["はがき", "未投函", "投函済み", carved(box(4.5, 2.5, 15, 19, 1.5), "M14 6.5h2M13.5 11.5v6.5M9.5 13.5V18", box(7.5, 5.5, 3.5, 4.5, 0.3), "12 12")],

  // 電話
  "phone-missed": ["不在着信", "折り返し前", "折り返し済み", filled(HANDSET, "10 14") + line("M15 3.5l5 5M20 3.5l-5 5")],
  "phone-forwarded": ["通話を転送", "転送前", "転送済み", filled(HANDSET, "10 14") + line("M14 6h7M18 3l3 3-3 3")],
  "phone-hold": ["保留", "通話中", "保留中", filled(HANDSET, "10 14") + line("M15.5 3.5v5M20 3.5v5")],
  "dial-pad": ["番号を入力", "閉じている", "開いている",
    hide(...KEYS.map(([x, y]) => dot(x, y, 1.5))) + fill(box(3, 1.5, 18, 21, 3.5) + KEYS.map(([x, y]) => disc(x, y, 1.5)).join(""), "12 12"), true],
  "video-call": ["ビデオ通話", "開始前", "通話中",
    knockout(box(2.5, 5.5, 13, 13, 2.5), `${disc(9, 10.3, 2)}M5.4 15.9a3.6 3.6 0 0 1 7.2 0Z`, "9 12") + area("M15.5 10.8l6-3.3v9l-6-3.3Z")],
  fax: ["FAX", "待機中", "受信中",
    line("M10 11V3.5h8V11") + carved(box(3, 11, 18, 9.5, 2), "M10 15.7h.01M14 15.7h.01M17.5 15.7h.01", box(5, 13.5, 2, 4.5, 1), "12 15.7") + draw("M13 7.3h2")],
  "walkie-talkie": ["トランシーバー", "待機中", "通話中",
    line("M7.5 8V2.5M13 8V6M8.5 12h5M8.5 15.5h5") + rect(5, 8, 12, 13.5, 2) + draw("M17 4a4 4 0 0 1 0 4") + draw("M20 2.5a8 8 0 0 1 0 7")],

  // 知らせる
  "bell-ring": ["着信音", "オフ", "鳴っている",
    move({ r: 20, o: "12 3.5" }, turn(-10, "12 3.5", filled(BELL, "12 12"), line("M12 4V3"), CLAPPER)) + draw("M2.5 9a10 10 0 0 1 2.3-5.5") + draw("M21.5 9a10 10 0 0 0-2.3-5.5")],
  "bell-plus": ["通知を追加", "未追加", "追加済み", inverted(BELL, "M12 7.5V13M9.3 10.2h5.4", "12 11") + CLAPPER],
  "bell-snooze": ["スヌーズ", "オフ", "5分後に再通知", inverted(BELL, "M10 8.2h4l-4 4.6h4", "12 11") + CLAPPER],
};
