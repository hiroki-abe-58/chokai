// 段階や程度を選ぶ表示(箱の寄せ方、電池の残り、風の向き)と、機能ごとの「使わない」。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { area, block, box, circle, dot, filled, filledCircle, filledRect, inverted, knockout, line, move, rect } from "../parts.mjs";
import { off } from "./switches.mjs";

// 箱の寄せ方。両端の線が入れ物の縁
const spread = (label, ...parts) => [label, "未選択", "選択中", parts.join("")];
const upright = (x) => filledRect(x, 6, 5, 12, 1), WALLS = line("M2 3v18M22 3v18");
export const itemSpreads = {
  "justify-start": spread("箱を先頭に寄せる", line("M2 3v18"), upright(5), upright(13)),
  "justify-center": spread("箱を中央に寄せる", line("M12 2v20"), upright(4), upright(15)),
  "justify-end": spread("箱を末尾に寄せる", line("M22 3v18"), upright(6), upright(14)),
  "justify-between": spread("箱を両端に離す", WALLS, upright(5), upright(14)),
  "justify-around": spread("箱のまわりを均等に空ける", WALLS, filledRect(6, 7, 4, 10, 1), filledRect(14, 7, 4, 10, 1)),
  "items-stretch": spread("箱の高さを引き伸ばす", line("M3 2h18M3 22h18"), filledRect(5, 5, 5, 14, 1), filledRect(14, 5, 5, 14, 1)),
  "items-baseline": spread("箱を文字の下線でそろえる", line("M2 16h20"), filledRect(4, 5, 6, 8, 1), filledRect(14, 9, 6, 4, 1)),
};

// 横にした電池の中に残りの数字
const TERMINAL = line("M23 10v4");
export const batteryPercents = Object.fromEntries([10, 20, 30, 40, 50, 60, 70, 80, 90].map((n) =>
  [`battery-${n}`, [`電池の残り${n}%`, "使用中", "充電中", inverted(box(1, 5, 19, 14, 3), spell(String(n), 10.5, 12, 1.4), "10 12") + TERMINAL]]));

// 座った人に当たる風
const SEATED = filledCircle(5, 5, 2.5) + filled("M3 10h4l1 5h5v6h-3v-3H5Z", "7 15");
const gust = (y) => `M22 ${y}h-9M16 ${y - 3}l-3 3 3 3`;
const airflow = (label, winds) => [label, "オフ", "オン", SEATED + line(winds)];
export const airflows = {
  "airflow-face": airflow("顔に風を当てる", gust(5)),
  "airflow-feet": airflow("足元に風を当てる", "M22 18h-5M19.5 15.5 17 18l2.5 2.5"),
  "airflow-both": airflow("顔と足元に風を当てる", `${gust(5)}M22 18h-5M19.5 15.5 17 18l2.5 2.5`),
};

export const pointingGear = {
  touchpad: ["タッチパッド", "無効", "有効", inverted(box(2, 4, 20, 16, 3), "M2 14H22M12 14V20", "12 12")],
  "touchpad-off": off("タッチパッドを止める", "有効", "無効", rect(2, 4, 20, 16, 3), line("M2 14h20M12 14v6")),
  soundbar: ["サウンドバー", "オフ", "再生中", rect(4, 3, 16, 10, 1.5) + knockout(box(1, 16, 22, 6, 2), `${box(4, 18, 6, 2, 1)}${box(14, 18, 6, 2, 1)}`, "12 19")],
};
export const priceTags = {
  tags: ["複数の値札", "なし", "付けた", filled("M2 3h7l8 8-7 8-8-8Z", "9 11") + line("M13 3l8 8-6 7")],
};
export const iceGear = {
  "hockey-stick": ["アイスホッケーの棒", "観戦", "参加", line("M15 2 9.5 17a3 3 0 0 1-3 2H2v-4h5") + move({ x: 4 }, block(12.5, 17, 6, 4, 1))],
};

const word = (letters) => rect(1, 4, 22, 16, 3) + line(spell(letters, 12, 12));
const PANE = rect(2, 3, 20, 18, 2);
export const featureStops = {
  "ai-off": off("AI 機能を切る", "使う", "使わない", word("AI")),
  "ad-off": off("広告を表示しない", "表示する", "表示しない", word("AD")),
  "gif-off": off("GIF を動かさない", "動く", "止まる", word("GIF")),
  "hdr-off": off("HDR を切る", "オン", "オフ", word("HDR")),
  "nfc-off": off("NFC を切る", "オン", "オフ", word("NFC")),
  "sms-off": off("SMS を受け取らない", "受け取る", "受け取らない", word("SMS")),
  "vpn-off": off("VPN を切る", "接続中", "切断", word("VPN")),
  "link-off": off("リンクを切る", "つながる", "切れた", line("M9.5 14.5l5-5M11 6l2-2a5 5 0 0 1 7 7l-2 2M13 18l-2 2a5 5 0 0 1-7-7l2-2")),
  "video-off": off("動画を止める", "再生できる", "再生不可", rect(2, 5, 14, 14, 2), area("M16 10l6-4v12l-6-4Z")),
  "dna-off": off("遺伝子を扱わない", "対象", "対象外", line("M6 2c0 10 12 10 12 20M18 2c0 10-12 10-12 20M7 5h10M7 19h10")),
  "voice-chat-off": off("音声で話さない", "話せる", "話せない", circle(12, 12, 9.5), line("M8 10.5v3M12 8v8M16 10.5v3")),
  "code-off": off("コードを隠す", "表示中", "非表示", line("M8 6l-6 6 6 6M16 6l6 6-6 6")),
  "sort-off": off("並べ替えを解く", "並べ替え中", "元の順", line("M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4")),
  "ruler-off": off("定規を隠す", "表示中", "非表示", rect(2, 7, 20, 10, 1.5), line("M6 7v4M10 7v3M14 7v4M18 7v3")),
  "text-off": off("文字を入れない", "文字あり", "文字なし", line("M4 7V4h16v3M12 4v16M9 20h6")),
  "badge-off": off("数の印を消す", "表示する", "表示しない", rect(3, 6, 15, 15, 3), circle(18, 6, 4)),
  "wallet-off": off("財布を使わない", "使える", "使えない", rect(2, 6, 20, 14, 2), line("M18 6V3H5a3 3 0 0 0-3 3M22 11h-6v4h6")),
  "store-off": off("店を閉じる", "営業中", "休業", line("M4 11v10h16V11"), area("M4 3h16l2 7H2Z")),
  "emoji-off": off("絵文字を使わない", "使える", "使えない", circle(12, 12, 9.5), line("M8 14a5 5 0 0 0 8 0"), dot(9, 9, 1.4), dot(15, 9, 1.4)),
  "sticker-off": off("ステッカーを使わない", "使える", "使えない", area("M5 3h14a2 2 0 0 1 2 2v8l-8 8H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"), line("M13 21v-6a2 2 0 0 1 2-2h6")),
  "window-off": off("小窓を開かない", "開く", "開かない", PANE, line("M2 8h20M6 5.5h.01M9 5.5h.01")),
  "sidebar-off": off("横の欄を隠す", "表示中", "非表示", PANE, line("M9 3v18M5 7h1M5 11h1")),
  "popup-off": off("ポップアップを防ぐ", "許可", "拒否", line("M8 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"), rect(9, 10, 13, 11, 2)),
  "shadow-off": off("影を付けない", "影あり", "影なし", rect(3, 3, 13, 13, 2), line("M20 8v10a2 2 0 0 1-2 2H8")),
  "snap-off": off("吸着を切る", "吸着する", "吸着しない", area("M5 3h5v9a2 2 0 0 0 4 0V3h5v9a7 7 0 0 1-14 0Z"), line("M5 8h5M14 8h5")),
  "spellcheck-off": off("つづりを確認しない", "確認する", "確認しない", line("M3 15 7.5 4 12 15M5 11h5M12 18l3 3 7-7")),
  "outlet-off": off("コンセントを使わない", "通電中", "停止", rect(3, 3, 18, 18, 4), line("M9 9v4M15 9v4")),
  "heater-off": off("暖房を切る", "運転中", "停止", rect(2, 6, 20, 12, 2), line("M7 9v6M12 9v6M17 9v6M5 18v3M19 18v3")),
  "shower-off": off("シャワーを止める", "使用中", "停止", line("M4 21V6a4 4 0 0 1 8 0M10 15v2M14 15v3M18 15v2"), area("M7 11a5 5 0 0 1 10 0Z")),
  "parking-off": off("駐車できない", "空きあり", "満車", rect(3, 3, 18, 18, 3), line("M9 17V7h4a3 3 0 0 1 0 6H9")),
  "highlighter-off": off("蛍光ペンを消す", "色あり", "色なし", area("M9 13 17 3l4 4-9 9Z"), line("M9 13l-3 3 3 3 3-3M3 21h9")),
  "eraser-off": off("消しゴムを使わない", "使用中", "解除", area("M14 3l7 7-10 10H7l-4-4Z"), line("M8 9l7 7M11 20h10")),
  "mouth-off": off("口を閉じる", "話せる", "話せない", area("M2 12c3-4 6-6 8-6l2 1 2-1c2 0 5 2 8 6-3 4-6 6-10 6S5 16 2 12Z"), line("M6 12h12")),
  "comment-off": off("コメントを受け付けない", "受付中", "停止中", area("M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"), line("M7 8h10M7 12h6")),
  "autofill-off": off("自動入力を切る", "オン", "オフ", rect(2, 7, 20, 10, 2), line("M6 12h.01M10 12h.01M14 12h.01M18 10v4")),
  "water-drain-off": off("排水しない", "排水する", "排水しない", area("M3 4h18l-3 10H6Z"), line("M12 14v7M9 18l3 3 3-3")),
};
