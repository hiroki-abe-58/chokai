// 新着を知らせる丸い印つきの物。書式は controls.mjs と同じ
import { circle, dot, filledCircle, line } from "../parts.mjs";

// 印は右上に置く。下絵の線は右上を欠いて渡す(上端は x 13 まで、右端は y 11 から)
const unread = (label, base, off = "既読", on = "未読") => [label, off, on, base + filledCircle(18.5, 5.5, 3)];
export const unreadMarks = {
  "mail-dot": unread("メールの新着", line("M13 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7M2 8l10 6 5-3")),
  "chat-dot": unread("会話の新着", line("M13 4H5a2 2 0 0 0-2 2v15l4-4h12a2 2 0 0 0 2-2v-4")),
  "folder-dot": unread("フォルダの新着", line("M13 7h-1l-2-3H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7")),
  "notebook-dot": unread("ノートの更新", line("M13 3H6v18h14V11M3 7h5M3 12h5M3 17h5"), "確認済み", "更新あり"),
  "file-dot": unread("ファイルの更新", line("M12 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V11M8 13h8M8 17h5"), "確認済み", "更新あり"),
  "inbox-dot": unread("受信箱の新着", line("M13 4H6l-4 9v6a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-6l-1-2M2 13h6l2 3h4l2-3h6")),
  "house-dot": unread("ホームの新着", line("M13 4l-1-1-9 8v10h18V11M9 21v-7h6v7")),
  "cart-dot": unread("カートの更新", line("M2 3h3l2 12h12l1.5-4M6 8h7") + dot(9, 20, 1.6) + dot(17, 20, 1.6), "確認済み", "変更あり"),
  "gift-dot": unread("贈り物の到着", line("M13 8H3v4h18v-1M5 12v9h14v-9M12 8v13M12 8c-5 0-6-5-3-5 2 0 3 3 3 5"), "受け取り済み", "届いた"),
  "user-dot": unread("人への知らせ", circle(9, 8, 4) + line("M2 21a7 7 0 0 1 14 0")),
  "app-dot": unread("アプリの知らせ", line("M13 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8"), "知らせなし", "知らせあり"),};
