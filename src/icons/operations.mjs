// 開発の運用、データ基盤、アカウントの保護。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring, solid } from "../parts.mjs";
import { PAGE_SHAPE, SHIELD_SHAPE } from "../shapes.mjs";

const run = (label, body, off = "停止中", on = "実行中") => [label, off, on, body];

export const deployment = {
  // 変更の流れ
  "git-stash": run("変更を退避", rect(3, 14, 18, 7, 1.5) + line("M9 17h6") + move({ y: 6 }, filledRect(6, 3, 12, 5, 1)), "作業中", "退避済み"),
  "git-conflict": run("変更の衝突", filledCircle(5, 19, 2.5) + filledCircle(19, 19, 2.5) + line("M5 16v-3l4-4M19 16v-3l-4-4") + draw("M9 3l6 6") + draw("M15 3l-6 6"), "解消済み", "衝突中"),
  "blue-green": run("ブルーグリーン配置", rect(2, 3, 8, 18, 1.5) + rect(14, 3, 8, 18, 1.5) + move({ x: 12 }, solid(box(4.5, 6, 3, 12, 1))), "旧環境", "新環境"),
  "canary-release": run("カナリア配信", filled("M4 15c0-6 3-10 8-10l3-2 1 4 4 2-4 2c0 6-3 9-8 9H2Z", "10 13") + dot(13, 8, 1) + line("M9 20v2M12 19v3")),
  "feature-flag": run("機能フラグ", line("M4 22V3") + filled("M4 4h14l-3 4 3 4H4Z", "10 8") + rect(11, 16, 11, 6, 3) + move({ x: 5 }, dot(14, 19, 1.3)), "無効", "有効"),
  hotfix: run("緊急修正", filled("M12 2c1 4 7 6 7 12a7 7 0 0 1-14 0c0-3 2-4 2-7l3 2c-1-3 0-5 2-7Z", "12 15") + line("M12 13v4M12 20h.01"), "予定", "適用済み"),
  "load-test": run("負荷試験", line("M3 19a10 10 0 1 1 18 0") + move({ r: 110, o: "12 16" }, line("M12 16 6 11")) + dot(12, 16, 2)),

  // 監視と信頼性
  "circuit-breaker": run("サーキットブレーカー", dot(4, 14, 2) + dot(20, 14, 2) + move({ r: 28, o: "4 14" }, line("M4 14 17 7")) + line("M4 18v3M20 18v3"), "遮断", "通電"),
  "api-gateway": run("API の入口", line("M2 22V9a10 8 0 0 1 20 0v13M7 22V11h10v11") + draw("M12 22v-6") + draw("M9.5 17.5 12 15l2.5 2.5"), "閉鎖", "開放"),
  "rate-limit": run("回数制限", line("M4 4h16M4 20h16") + filled("M6 4h12l-4 7v9h-4v-9Z", "12 8"), "余裕あり", "制限中"),
  "dead-letter": run("配達不能", inverted(box(2, 5, 20, 14, 2), "M9 9l6 6M15 9l-6 6", "12 12"), "なし", "あり"),

  // データの置き場
  "data-lake": run("データレイク", filled("M2 13c4-3 6 3 10 0s6-3 10 0v7H2Z", "12 17") + move({ y: 3 }, dot(7, 5, 1.5), dot(12, 3, 1.5), dot(17, 5, 1.5)), "空", "蓄積中"),
  "data-warehouse": run("データウェアハウス", inverted("M2 9l10-6 10 6v12H2Z", "M7 13h10M7 17h10", "12 14"), "空", "蓄積済み"),
  etl: run("データの変換", filledRect(2, 3, 6, 6, 1) + filledCircle(19, 18, 3) + line("M5 13v2a3 3 0 0 0 3 3h4M10 15l3 3-3 3"), "変換前", "変換済み"),
  "primary-key": run("主キー", line("M2 8h20") + inverted(box(2, 3, 20, 18, 2), "M7 13A2 2 0 1 1 7 17A2 2 0 1 1 7 13ZM10 15h7M16 15v2", "12 14"), "未設定", "設定済み"),
  replica: run("複製", rect(2, 2, 12, 12, 2) + move({ x: -3, y: -3 }, filledRect(13, 13, 9, 9, 1.5)), "未同期", "同期済み"),
  shard: run("分割データベース", move({ x: -1 }, filled("M10 3C6 3 3 4 3 6v12c0 2 3 3 7 3Z", "7 12")) + move({ x: 1 }, filled("M14 3c4 0 7 1 7 3v12c0 2-3 3-7 3Z", "17 12")), "一体", "分割"),
  deadlock: run("デッドロック", line("M6 8V6a3 3 0 0 1 6 0M18 16v2a3 3 0 0 1-6 0") + filledRect(3, 8, 8, 7, 1) + filledRect(13, 9, 8, 7, 1), "正常", "発生中"),
  "cache-clear": run("キャッシュを消す", filled("M15 2 5 14h5l-2 8 10-12h-5Z", "12 12") + draw("M17 17l4 4") + draw("M21 17l-4 4"), "保持", "消去済み"),
  "dns-record": run("DNS の設定", ring(9, 9, 6.5) + line("M2.5 9h13M9 2.5c-4 4-4 9 0 13 4-4 4-9 0-13") + filledRect(13, 16, 9, 5, 1), "未登録", "登録済み"),
};

const guard = (label, body, off = "無効", on = "有効") => [label, off, on, body];

export const accounts = {
  "ssl-certificate": guard("SSL 証明書", rect(2, 4, 20, 13, 2) + line("M6 8h7M6 12h4") + filledCircle(16, 14, 3) + line("M14 17v5l2-1 2 1v-5")),
  "session-expired": guard("セッション切れ", ring(12, 12, 9.5) + move({ r: 150, o: "12 12" }, line("M12 12V6")) + line("M12 12h4") + draw("M4 4l16 16"), "有効", "期限切れ"),
  "cookie-consent": guard("Cookie の同意", knockout("M12 2a4 4 0 0 0 5 5 4 4 0 0 0 5 5A10 10 0 1 1 12 2Z", disc(8, 10, 1.3) + disc(12, 15, 1.3) + disc(8, 16, 1) + disc(16, 14, 1)), "未同意", "同意済み"),
  honeypot: guard("おとりの罠", filled("M6 7h12c4 4 4 14-1 14H7C2 21 2 11 6 7Z", "12 14") + line("M5 3h14v4H5Z") + draw("M9 7v4") + draw("M14 7v6")),
  ransomware: guard("身代金ウイルス", inverted(PAGE_SHAPE, "M9 14V11.5A3 3 0 0 1 15 11.5V14M8 14h8v5H8Z", "12 14"), "安全", "感染"),
  "one-time-code": guard("使い捨てコード", inverted(box(2, 6, 20, 12, 2), "M7 12h.01M12 12h.01M17 12h.01", "12 12"), "未入力", "入力済み"),
  "device-trust": guard("信頼した端末", inverted(box(5, 2, 14, 20, 2.5), "M9 12l2 2 4-5", "12 12"), "未確認", "信頼済み"),
  "data-export": guard("データの持ち出し", filled("M3 5c0-3 12-3 12 0v13c0 3-12 3-12 0Z", "9 12") + draw("M18 12h4") + draw("M20 9l3 3-3 3"), "未実施", "書き出し済み"),
  "account-delete": guard("アカウント削除", filledCircle(9, 7, 4) + line("M2 21v-1a7 7 0 0 1 11-5") + draw("M16 16l6 6") + draw("M22 16l-6 6"), "残す", "削除"),
  "breach-alert": guard("情報漏えい", inverted(SHIELD_SHAPE, "M13 6l-3 5 4 2-2 5"), "安全", "発生"),
};
