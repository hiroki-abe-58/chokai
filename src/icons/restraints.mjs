// 使わない・止める・受け付けないことを斜線で示すものの追加分。書式は switches.mjs と同じ
import { area, circle, line, rect } from "../parts.mjs";
import { off } from "./switches.mjs";

export const screenStops = {
  "tablet-off": off("タブレットを使わない", "使う", "使わない", rect(4, 2, 16, 20, 2), line("M11 18h2")),
  "laptop-off": off("ノートパソコンを閉じる", "使用中", "閉じている", rect(4, 4, 16, 12, 2), line("M2 20h20")),
  "watch-off": off("腕時計を外す", "着けている", "外している", circle(12, 12, 6), line("M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 9v3")),
  "gpu-off": off("演算を止める", "計算中", "停止", rect(6, 6, 12, 12, 2), line("M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4")),
  "cctv-off": off("監視しない", "監視中", "停止", area("M4 4l16 5-2 6L2 10Z"), line("M8 12v7H2M2 16v6")),
};
export const workStops = {
  "share-off": off("共有しない", "共有中", "非公開", circle(18, 5, 3), circle(6, 12, 3), circle(18, 19, 3), line("M9 10.5 15 6.5M9 13.5l6 4")),
  "screen-share-off": off("画面共有を終える", "共有中", "終了", rect(2, 3, 20, 14, 2), line("M12 14V7M9 10l3-3 3 3M8 21h8")),
  "attachment-off": off("添付できない", "添付できる", "添付不可", line("M20 11l-8 8a5 5 0 0 1-7-7l8-8a3 3 0 0 1 5 5l-8 8a1.5 1.5 0 0 1-2-2l7-7")),
  "save-off": off("保存しない", "保存する", "保存しない", area("M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"), line("M8 3v5h7M7 21v-7h10v7")),
  "table-off": off("表を隠す", "表示中", "非表示", rect(3, 3, 18, 18, 2), line("M3 9h18M9 9v12M3 15h18")),
  "list-off": off("一覧を隠す", "表示中", "非表示", line("M8 5h13M8 12h13M8 19h13M3.5 5v.01M3.5 12v.01M3.5 19v.01")),
  "history-off": off("履歴を残さない", "残す", "残さない", line("M3 3v5h5M3 8a10 9 0 1 1-1 5M12 7v5l3 2")),
  "translate-off": off("翻訳しない", "翻訳する", "原文のまま", line("M3 5h10M8 2v3M11 5c-1 4-4 7-8 8M6 9c1 2 3 3 5 4M13 21l4-10 4 10M14 18h6")),
  "campaign-off": off("宣伝を止める", "宣伝中", "停止", area("M4 9h4l10-5v16L8 15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"), line("M7 15v6h3M21 10v4")),
  "pen-off": off("書き込めない", "書き込める", "書き込み不可", area("M16 3l5 5L8 21l-6 1 1-6Z"), line("M13 6l5 5")),
  "palette-off": off("色を使わない", "カラー", "白黒", area("M12 2a10 10 0 1 0 0 20c2 0 2-2 1-3s0-3 2-3h3a4 4 0 0 0 4-4c0-6-5-10-10-10Z"), line("M7 11v.01M11 7v.01M16 8v.01")),
  "bug-off": off("不具合なし", "不具合あり", "解消", rect(7, 8, 10, 13, 5), line("M9 8V6a3 3 0 0 1 6 0v2M3 14h4M17 14h4M4 7l3 3M20 7l-3 3M4 21l3-3M20 21l-3-3")),
};
export const lifeStops = {
  "building-off": off("会社を休む", "営業中", "休業", rect(5, 2, 14, 20, 2), line("M9 7v.01M15 7v.01M9 12v.01M15 12v.01M10 22v-5h4v5")),
  "house-off": off("空き家", "入居中", "空き", area("M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"), line("M9 21v-7h6v7")),
  "droplet-off": off("水を使わない", "使う", "使わない", area("M12 2s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12Z")),
  "virus-off": off("除菌", "菌あり", "除菌済み", circle(12, 12, 6), line("M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3")),
  "flask-off": off("実験の中止", "実験中", "中止", area("M10 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V2"), line("M8 2h8M7 15h10")),
  "compass-off": off("方角を使わない", "使う", "使わない", circle(12, 12, 9.5), area("M16 8l-2 6-6 2 2-6Z")),
};
export const tradeStops = {
  "yen-off": off("料金がかからない", "有料", "無料", circle(12, 12, 9.5), line("M8 7l4 5 4-5M12 12v6M9 12h6M9 15h6")),
  "gift-off": off("贈り物を辞退", "受け取る", "辞退", rect(3, 8, 18, 13, 1), line("M12 8v13M3 13h18M12 8C7 8 7 3 9 3s3 5 3 5 1-5 3-5 2 5-3 5")),
  "receipt-off": off("領収書はいらない", "必要", "不要", area("M4 2l3 2 2-2 3 2 3-2 2 2 3-2v20l-3-2-2 2-3-2-3 2-2-2-3 2Z"), line("M8 9h8M8 14h5")),
  "card-off": off("カードが使えない", "使える", "使えない", rect(2, 5, 20, 14, 2), line("M2 10h20M6 15h4")),
};
export const rideStops = {
  "truck-off": off("配送を休む", "配送中", "休止", line("M14 17H9M4 17H2V5h12v12M14 9h4l4 4v4h-2"), circle(6.5, 17, 2.5), circle(17.5, 17, 2.5)),
  "flight-off": off("欠航", "運航", "欠航", area("M12 2a2 2 0 0 1 2 2v5l8 5v2l-8-2v5l2 2v1l-4-1-4 1v-1l2-2v-5l-8 2v-2l8-5V4a2 2 0 0 1 2-2Z")),
  "train-off": off("運休", "運行", "運休", rect(5, 2, 14, 16, 3), line("M5 11h14M8 18l-3 4M16 18l3 4M9 15v.01M15 15v.01")),
  "car-off": off("車を使わない", "使う", "使わない", area("M5 11l2-5h10l2 5 2 1v6H3v-6Z"), line("M6 18v2M18 18v2M7 15v.01M17 15v.01M5 11h14")),
};
