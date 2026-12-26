// 機器と周辺装置の追加分。書式は controls.mjs と同じ
import {
  area, box, circle, disc, dot, draw, filled, filledCircle, filledRect, inverted, knockout, line, move, rect, ring, slashed,
} from "../parts.mjs";

const unit = (label, body, off = "停止中", on = "動作中") => [label, off, on, body];

export const gadgets = {
  // 記録と再生
  "floppy-disk": unit("フロッピーディスク", area("M3 3h15l3 3v15H3Z") + filledRect(7, 13, 10, 8, 0.5) + line("M8 3v5h7V3M12 5v1"), "未挿入", "挿入済み"),
  "compact-disc": unit("CD", circle(12, 12, 9.5) + filledCircle(12, 12, 3) + draw("M12 5a7 7 0 0 0-7 7") + draw("M12 19a7 7 0 0 0 7-7")),
  "video-tape": unit("ビデオテープ", knockout(box(2, 5, 20, 14, 1.5), box(5, 8, 14, 1.5, 0.3) + disc(8, 14, 2) + disc(16, 14, 2), "12 12"), "停止中", "再生中"),
  boombox: unit("ラジカセ", line("M6 8V4h12v4") + knockout(box(2, 8, 20, 12, 1.5), disc(6.5, 14, 2) + disc(17.5, 14, 2) + box(10.5, 11.5, 3, 1.5, 0.3) + box(10.5, 15, 3, 1.5, 0.3), "12 14")),
  subwoofer: unit("低音スピーカー", rect(4, 2, 16, 20, 2) + knockout(disc(12, 14, 5), disc(12, 14, 1.5), "12 14") + line("M9 6h6")),
  amplifier: unit("アンプ", inverted(box(2, 7, 20, 11, 1.5), "M6 11h.01M6 14h.01M10 11h.01M10 14h.01M15 15l2-3", "12 12") + line("M5 18v2M19 18v2")),
  "tv-antenna": unit("テレビアンテナ", line("M12 8v14M4 8h16M6 5v6M10 5v6M14 5v6M18 5v6M8 22h8") + draw("M3 3a13 13 0 0 1 18 0"), "受信なし", "受信中"),

  // 仕事机のまわり
  "page-scanner": unit("スキャナー", filled("M3 13h18v7H3Z", "12 17") + line("M3 13 5 4h14l2 9") + draw("M7 10h10")),
  "server-rack": unit("サーバーラック", rect(4, 1, 16, 22, 1.5) + [4, 10, 16].map((y) => filledRect(7, y, 10, 4, 0.5)).join("")),
  "docking-station": unit("ドック", filledRect(2, 14, 20, 6, 1.5) + line("M6 14l2-9h8l2 9") + draw("M10 10h4"), "未接続", "接続済み"),
  "laptop-stand": unit("ノートパソコン台", filled("M5 3h14v9H5Z", "12 8") + line("M3 12h18l-6 9H7M9 16h9M4 21h14")),
  "monitor-arm": unit("モニターアーム", filledRect(8, 3, 14, 9, 1) + line("M8 8H4v13M2 21h7M4 14l6-2")),
  trackball: unit("トラックボール", area("M12 2a8 8 0 0 1 8 8v4a8 8 0 0 1-16 0v-4a8 8 0 0 1 8-8Z") + filledCircle(12, 13, 4) + line("M12 2v4")),
  "number-pad": unit("テンキー", inverted(box(4, 2, 16, 20, 2), "M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 14h.01M12 14h.01M16 14h.01M8 18h4M16 18h.01")),
  "phone-stand": unit("充電スタンド", filled("M8 2h9v13H8Z", "12 8") + line("M5 21h14M12 15l-3 6M12 15l3 6"), "未充電", "充電中"),

  // 通信と身に着ける機器
  "wifi-off": ["Wi-Fi 切断", "切断", "接続中", slashed(line("M2 9a15 15 0 0 1 20 0M6 13a9 9 0 0 1 12 0M9 17a4 4 0 0 1 6 0"))],
  hotspot: unit("テザリング", filledCircle(12, 12, 2.5) + line("M8 16a6 6 0 1 1 8 0") + draw("M5 19a10 10 0 1 1 14 0")),
  "smart-ring": unit("スマートリング", ring(12, 15, 6.5) + filledRect(9, 5, 6, 5, 1) + draw("M12 2V1") + draw("M6 5 5 4") + draw("M18 5l1-1"), "外す", "着ける"),
  "smart-glasses": unit("スマートグラス", filled("M2 9h8v4a4 4 0 0 1-8 0Z", "6 12") + filled("M14 9h8v4a4 4 0 0 1-8 0Z", "18 12") + line("M10 10h4") + draw("M17 5h4") + draw("M19 3v4")),
  payphone: unit("公衆電話", rect(3, 2, 18, 20, 2) + filledRect(6, 5, 4, 14, 2) + line("M14 6h4v3h-4ZM14 13h.01M18 13h.01M14 17h.01M18 17h.01"), "待機中", "通話中"),
  pager: unit("呼び出し機", inverted(box(2, 6, 20, 13, 2.5), "M6 10h9v4H6ZM18 11h.01M18 15h.01", "12 12") + draw("M8 3h8"), "待機中", "呼び出し中"),

  // 家の機器
  thermostat: unit("温度調節器", circle(12, 12, 9.5) + move({ r: 120, o: "12 12" }, line("M12 12 7 8")) + dot(12, 12, 2) + line("M12 5v.01M19 12h.01M5 12h.01")),
  "smart-lock": unit("スマートロック", inverted(box(6, 2, 12, 20, 3), "M10 7h.01M14 7h.01M10 11h.01M14 11h.01M12 16v2", "12 12"), "解錠", "施錠"),
  "motion-sensor": unit("人感センサー", filled("M7 3h10v4a5 5 0 0 1-10 0Z", "12 6") + draw("M9 16a5 5 0 0 0 6 0") + draw("M6 19a10 10 0 0 0 12 0"), "反応なし", "反応あり"),
  "water-heater": unit("給湯器", rect(5, 2, 14, 16, 1.5) + filled("M12 6c2 2 3 4 3 5a3 3 0 0 1-6 0c0-1 1-3 3-5Z", "12 10") + line("M9 18v4M15 18v4")),
  "hot-plate": unit("ホットプレート", filledRect(2, 11, 20, 5, 1.5) + line("M5 16v4M19 16v4") + draw("M8 7V4") + draw("M12 7V4") + draw("M16 7V4"), "冷えている", "加熱中"),};
