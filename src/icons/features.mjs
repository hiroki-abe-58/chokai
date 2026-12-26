// アプリやサービスの機能。書式は controls.mjs と同じ
import {
  carved, circle, disc, dot, dotted, draw, filled, filledCircle, filledRect, fiveStar, heart, inverted, knockout, line, move, rect, ring,
} from "../parts.mjs";
import { BUBBLE, CORNER_BELL, CORNER_SYNC } from "../shapes.mjs";

const item = (label, off, on, body) => [label, off, on, body];
const setting = (label, body) => [label, "オフ", "オン", body];
// 右下に印を置くために欠いた保存の絵
const DISK = line("M9.5 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v2M7 3v5h8V3");
export const writingFeatures = {
  autosave: setting("自動保存", DISK + CORNER_SYNC),
  "spell-check": setting("つづりの確認", line("M2 14 6 4l4 10M3.5 11h5M13 4v10h3a2.5 2.5 0 0 0 0-5h-3 2a2.5 2.5 0 0 0 0-5Z") + draw("M10 19l3 3 8-8")),
  "word-goal": item("字数の目標", "途中", "達成", line("M3 5h10M3 10h8M3 15h5") + inverted(disc(17, 16, 5.5), "M17 16h.01", "17 16")),
  "draft-saved": item("下書き", "未保存", "保存済み", line("M10 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2M8 9h4") + dotted("M8 13h3M8 17h1", 2) + ring(17, 17, 4.5) + draw("M15 17l1.5 1.5 2.5-3")),
  "read-later": item("後で読む", "未登録", "登録済み", inverted("M5 2h14v20l-7-5-7 5Z", "M12 6v4l3 2", "12 10")),
  "offline-ready": item("オフラインで読める", "要接続", "保存済み", line("M2 9a15 15 0 0 1 20 0M6 13a9 9 0 0 1 8-2") + ring(17, 17, 4.5) + draw("M17 14.5v4.5M15 17l2 2 2-2")),
  "duplicate-find": item("重複を見つける", "未検出", "検出済み", rect(2, 5, 9, 14, 1) + filledRect(13, 5, 9, 14, 1) + draw("M5 10h3") + draw("M5 14h3")),
  "multi-select": item("複数選択", "1つ", "複数",
    line("M12 6h10M12 12h10M12 18h10") + filledRect(2, 4, 5, 4, 0.5) + filledRect(2, 10, 5, 4, 0.5) + filledRect(2, 16, 5, 4, 0.5)),
  "embed-code": item("埋め込み", "なし", "埋め込み済み", rect(2, 3, 20, 18, 2) + line("M8 9l-3 3 3 3M16 9l3 3-3 3") + filled("M10 9h4v6h-4Z", "12 12")),
  "short-link": item("短縮した URL", "長い", "短い",
    move({ x: 3 }, line("M8 7H6a5 5 0 0 0 0 10h2")) + move({ x: -3 }, line("M16 7h2a5 5 0 0 1 0 10h-2")) + line("M10 12h4")),
};

export const accountFeatures = {
  "backup-code": item("予備コード", "未発行", "発行済み",
    inverted("M3 4h18v16H3Z", "M7 9h3M14 9h3M7 15h3M14 15h3", "12 12")),
  "guest-mode": setting("ゲストで使う", dotted(disc(12, 6, 4), 8) + filled("M4 21a8 7 0 0 1 16 0Z", "12 18")),
  "parental-control": setting("保護者による制限",
    circle(8, 6, 3.5) + line("M2 20v-2a6 6 0 0 1 9-5") + filledCircle(17, 13, 2.5) + filled("M12 21a5 4 0 0 1 10 0Z", "17 20")),
  "screen-time": item("画面を見た時間", "目標内", "超過", line("M10 22H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v5") + inverted(disc(17, 17, 5), "M17 14.5V17l1.5 1", "17 17")),
  "focus-session": setting("集中モード", ring(12, 12, 9.5) + ring(12, 12, 5) + filledCircle(12, 12, 1.5) + draw("M12 2.5v4.5") + draw("M12 17v4.5") + draw("M2.5 12H7") + draw("M17 12h4.5")),
  "verified-badge": item("認証済みの印", "未認証", "認証済み",
    inverted("M12 2l3 2h4v4l2 3-2 3v4h-4l-3 2-3-2H5v-4l-2-3 2-3V4h4Z", "M8 11l3 3 5-6", "12 11")),
  "status-online": item("オンライン", "不在", "在席中", circle(10, 8, 4) + line("M3 21a7 7 0 0 1 9-7") + filledCircle(18, 18, 3.5)),
  "account-switch": item("アカウントの切り替え", "個人", "仕事",
    filledCircle(7, 7, 3) + line("M2 17a5 5 0 0 1 10 0") + circle(18, 11, 2.5) + line("M14 20a4 4 0 0 1 8 0") + draw("M14 3h5v3") + draw("M10 21H5v-2")),
  "leave-service": item("退会", "利用中", "退会済み",
    line("M13 21H3V3h10") + move({ x: 5 }, filledCircle(10, 8, 2.5), filled("M6 17a4 4 0 0 1 8 0Z", "10 15"))),
};

export const chatFeatures = {
  "mark-unread": item("未読に戻す", "既読", "未読", line("M20 11v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h10M2 7l9 7 5-4") + filledCircle(20, 5, 3)),
  "snooze-item": item("後でもう一度", "すぐ", "延期",
    line("M20 12a8 8 0 1 1-7-7") + line("M12 9v4l3 2") + draw("M16 2h5l-5 6h5")),
  "swipe-delete": item("払って削除", "表示中", "削除",
    filledRect(15, 6, 7, 12, 1) + move({ x: -3 }, rect(5, 6, 13, 12, 1), line("M12 10l-3 2 3 2"))),
  "endless-scroll": item("自動で続きを読み込む", "手動", "自動",
    line("M4 3h16v6H4Z") + rect(4, 12, 16, 5, 1) + draw("M8 21h.01") + draw("M12 21h.01") + draw("M16 21h.01")),
  "typing-status": item("相手が入力中", "待機中", "入力中",
    line(BUBBLE) + filledCircle(8, 11, 1.5) + move({ y: -2 }, filledCircle(12, 12, 1.5)) + filledCircle(16, 11, 1.5)),
  "message-forward": item("ほかの人へ送る", "未送信", "転送済み", knockout(BUBBLE, "M12 7l5 4-5 4v-2.5H7v-3h5Z", "12 11")),
  "message-pin": item("発言を固定", "通常", "固定中", knockout(BUBBLE, "M9 6h6l-1 4 2 2h-3.5v3h-1v-3H8l2-2Z", "12 11")),
  "poll-create": item("アンケートを作る", "作成前", "作成済み", line("M4 3v18") + filledRect(4, 4, 9, 4, 0.5) + filledRect(4, 10, 16, 4, 0.5) + filledRect(4, 16, 6, 4, 0.5)),
  "story-ring": item("ストーリー", "見た", "新着", filledCircle(12, 12, 5) + draw("M10 3a9 9 0 0 0-7 7") + draw("M14 3a9 9 0 0 1 7 7") + draw("M21 14a9 9 0 0 1-18 0")),
  "live-comment": item("配信へのコメント", "閉じる", "表示中",
    line("M12 18H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4") + line("M8 7v6l5-3Z") + filled("M14 13h8v6h-4l-3 3v-3h-1Z", "18 16")),
  "auto-play": setting("自動再生", ring(12, 12, 9.5) + filled("M10 8l6 4-6 4Z", "12 12") + draw("M3 3l2 2") + draw("M21 3l-2 2")),
};

export const shoppingFeatures = {
  "compare-items": item("商品を比べる", "選択前", "比較中", filledRect(3, 5, 7, 14, 1) + rect(14, 5, 7, 14, 1) + line("M12 2v20")),
  "size-guide": item("サイズ表", "閉じる", "表示中", line("M2 16h20v6H2ZM6 16v3M10 16v3M14 16v3M18 16v3") + filled("M8 2 4 4l1 4 2-1v6h10V7l2 1 1-4-4-2a4 3 0 0 1-8 0Z", "12 8")),
  "restock-alert": item("再入荷のお知らせ", "未設定", "設定済み",
    line("M10 21H4V8l3-5h11l3 5v2M4 8h17M12 3v5") + CORNER_BELL),
  "buy-again": item("再注文", "まだ", "注文済み", line("M6 9h12l1 12H5ZM9 9V6a3 3 0 0 1 6 0v3") + draw("M9 15a3 3 0 0 1 6-1") + draw("M15 11v3h-3") + draw("M15 17a3 3 0 0 1-5 1")),
  "store-pickup": item("店頭で受け取り", "配送", "店頭", line("M2 9l2-6h16l2 6ZM4 9v12h5M20 9v3") + filledRect(12, 14, 9, 8, 1) + line("M15 17h3")),
  "same-day-delivery": item("当日配達", "通常", "当日", line("M2 17V6h11v11M13 10h5l4 4v3h-2M9 17h5") + circle(6.5, 18, 2.5) + circle(17, 18, 2.5) + inverted(disc(17, 5, 3.5), "M17 3.5V5l1 .5", "17 5")),
  "doorstep-drop": item("置き配", "対面", "置き配", line("M4 22V2h12v20M2 22h20M13 12h.01") + filledRect(14, 15, 8, 7, 1)),
  "auto-pay": setting("自動支払い", line("M10 18H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v3M2 8h19M6 13h3") + CORNER_SYNC),
  "tax-included": item("税込表示", "税抜", "税込", line("M3 12V3h9l10 10-9 9Z") + dot(7.5, 7.5, 1.5) + draw("M10 13l2 2 4-4")),
  "bulk-buy": item("まとめ買い", "1点", "まとめて", filledRect(8, 2, 8, 8, 1) + rect(2, 13, 8, 8, 1) + rect(14, 13, 8, 8, 1) + draw("M12 13v8")),
  "pause-subscription": item("定期購入を休む", "継続中", "休止中", line("M20 9A9 9 0 1 0 21 14M20 3v6h-6") + draw("M10 9v6") + draw("M14 9v6")),
  "plan-upgrade": item("上のプランへ", "今のまま", "変更済み", line("M3 21h18M3 17h18") + filled("M12 2l6 7h-3v5H9V9H6Z", "12 8")),
  "plan-downgrade": item("下のプランへ", "今のまま", "変更済み", line("M3 21h18M3 17h18") + filled("M12 14l6-7h-3V2H9v5H6Z", "12 8")),
  "membership-card": item("会員証", "未入会", "会員", carved("M2 5h20v14H2Z", "M14 10h4M14 14h3", fiveStar(8, 12, 4), "12 12")),
  "support-creator": item("作り手を支援", "まだ", "支援中", circle(8, 7, 3.5) + line("M2 21v-2a6 6 0 0 1 9-5") + filled(heart(17, 17, 5), "17 17")),
};
