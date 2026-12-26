// 音づくりの機材と調整、サーバーの運用と守り。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const item = (label, off, on, body) => [label, off, on, body];
/** つまみ。オンで目盛りを回す */
const knob = (cx, cy, r = 5) => ring(cx, cy, r) + move({ r: 90, o: `${cx} ${cy}` }, line(`M${cx - 1} ${cy - 1}l-1.5-1.5`));
const rack = (y) => rect(3, y, 18, 6, 1.5) + line(`M7 ${y + 3}h.01M11 ${y + 3}h6`);

export const soundCraft = {
  reverb: item("残響", "響きなし", "響かせる", filledCircle(5, 12, 3) + draw("M10.5 7.5a7 7 0 0 1 0 9") + draw("M14.5 5a11 11 0 0 1 0 14") + draw("M18.5 2.5a15.5 15.5 0 0 1 0 19") + hide(line("M11 12h.01M15 12h.01M19 12h.01"))),
  "stereo-pan": item("音の左右の位置", "左", "右", line("M2 17a10 10 0 0 1 20 0M2 21h4M18 21h4") + move({ r: 90, o: "12 17" }, line("M12 17 7.5 12.5")) + dot(12, 17, 1.8)),
  "dynamics-compressor": item("音の大きさをそろえる", "そのまま", "そろえる", line("M2 5h20M2 19h20") + hide(line("M5 11v2M9 8v8M13 10v4M17 8v8M20 11v2")) + show(line("M5 9v6M9 9v6M13 9v6M17 9v6M20 9v6"))),
  "audio-clipping": item("音割れの警告", "正常", "音割れ", line("M2 12h3l2-6 3 12 3-12 2 6h1") + inverted(disc(18.5, 17.5, 4.5), "M18.5 15v2.5M18.5 19.5h.01", "18.5 17.5")),
  "mic-gain": item("マイクの感度", "低い", "高い", rect(3, 2, 6, 11, 3) + line("M1 11a5 5 0 0 0 10 0M6 16v5M3 21h6") + knob(17, 9) + line("M14 19h6")),
  "pop-filter": item("ポップガード", "なし", "取り付け", rect(14, 3, 7, 11, 3.5) + line("M17.5 14v7M14 21h7") + filledCircle(6, 9, 4) + line("M6 13v4a2 2 0 0 0 2 2h9.5")),
  "clip-on-mic": item("襟元のマイク", "外す", "付ける", line("M3 22V10l5-7 4 6 4-6 5 7v12") + filledRect(10, 11, 4, 6, 2) + draw("M12 17v5")),
  "audio-interface": item("録音用の接続機器", "未接続", "接続中", rect(1, 6, 22, 12, 2) + ring(6, 12, 2) + filledCircle(17, 12, 3) + line("M11 10v4M4 18v2M20 18v2")),
  "studio-speaker": item("制作用スピーカー", "停止", "再生中", rect(2, 2, 13, 20, 2) + ring(8.5, 7, 1.5) + filledCircle(8.5, 15, 3.5) + draw("M18 9a5 5 0 0 1 0 6") + draw("M21 6a10 10 0 0 1 0 12")),
  "sample-pad": item("音を鳴らすパッド", "待機中", "演奏中", rect(2, 2, 20, 20, 2) + filledRect(5.5, 5.5, 5, 5, 1) + rect(13.5, 5.5, 5, 5, 1) + rect(5.5, 13.5, 5, 5, 1) + filledRect(13.5, 13.5, 5, 5, 1)),
  "midi-keyboard": item("入力用の鍵盤", "未接続", "接続中", rect(2, 9, 20, 12, 1.5) + line("M7 9v7M12 9v7M17 9v7") + filledCircle(5, 4, 2) + line("M10 4h4") + draw("M17 4h4")),
  "low-pass-filter": item("高い音を削る", "全部通す", "高音を削る", line("M3 2v19h19") + hide(line("M3 9h18")) + show(line("M3 9h8c4 0 5 3 7 9"))),
  "high-pass-filter": item("低い音を削る", "全部通す", "低音を削る", line("M3 2v19h19") + hide(line("M7 9h14")) + show(line("M7 18c2-6 3-9 7-9h7"))),
  "bass-boost": item("低音を強める", "標準", "強める", ring(9, 13, 8) + filledCircle(9, 13, 3) + draw("M20 12V3M17 6l3-3 3 3")),
};

export const serverCare = {
  "blue-green-deploy": item("新旧を切り替えて公開", "旧版", "新版", filledRect(2, 3, 8, 8, 1) + rect(14, 3, 8, 8, 1) + line("M12 22v-3") + hide(line("M12 19 6 14")) + show(line("M12 19l6-5"))),
  "failover-switch": item("予備機へ切り替え", "本番機", "予備機", rack(2) + rack(16) + hide(line("M12 11v2")) + draw("M8 12h8M14 10l2 2-2 2")),
  "database-replica": item("データの複製", "一台", "複製あり", line("M2 6a5 2.5 0 0 1 10 0v9a5 2.5 0 0 1-10 0ZM2 6a5 2.5 0 0 0 10 0") + draw("M15 9a4.5 2.2 0 0 1 7 1.5v8a4 2 0 0 1-8 0v-1")),
  "incident-siren": item("障害の発生", "平常", "障害中", filled("M6 17v-5a6 6 0 0 1 12 0v5Z", "12 13") + line("M4 21h16") + draw("M12 1v2") + draw("M3 5l2 2") + draw("M21 5l-2 2")),
  "log-stream": item("記録の流れ", "停止", "流れる", rect(2, 3, 20, 18, 2) + line("M6 8h.01M6 12h.01M6 16h.01") + line("M10 8h4") + draw("M10 12h8") + draw("M10 16h6")),
  "trace-span": item("処理の追跡", "全体だけ", "内訳あり", line("M2 4h20") + draw("M5 9h9") + draw("M9 14h7") + draw("M14 19h7") + hide(line("M5 9h.01M9 14h.01M14 19h.01"))),
  "secret-vault": item("秘密情報の保管庫", "開いている", "施錠中", rect(2, 3, 20, 17, 2) + line("M5 20v2M19 20v2M6 8v7") + filledCircle(14, 11.5, 4) + draw("M14 5.5v1.5M14 16v1.5M8 11.5h1.5M18.5 11.5H20")),
  "key-rotation": item("鍵の定期交換", "古い鍵", "新しい鍵", filledCircle(7.5, 12, 3) + line("M10.5 12H17v2.5M14 12v2") + draw("M2.5 8a10 10 0 0 1 18-1M21 3v4h-4") + draw("M21.5 16a10 10 0 0 1-18 1M3 21v-4h4")),
  "vpn-tunnel": item("暗号化した通り道", "素通し", "保護中", line("M2 20v-6a10 10 0 0 1 20 0v6") + line("M7 20v-5a5 5 0 0 1 10 0v5") + draw("M12 22v-6M10 18l2-2 2 2")),
  "data-leak": item("情報の流出", "安全", "流出中", line("M4 6a8 3 0 0 1 16 0v9a8 3 0 0 1-16 0ZM4 6a8 3 0 0 0 16 0") + show(dot(8, 20.5, 1.3), dot(12, 22, 1.3), dot(16, 20.5, 1.3)) + draw("M12 10l-1.5 2 3 1-1.5 2")),
  "login-timeout": item("自動でログアウト", "接続中", "時間切れ", line("M10 21H3V3h7M7 12h.01") + draw("M21 5h-7M18 2l3 3-3 3") + inverted(disc(16.5, 16, 5.5), "M16.5 13v3h2.5", "16.5 16")),
  "attack-shield": item("大量アクセスを防ぐ", "無防備", "防御中", filled("M12 4l6 2v5c0 4-3 6-6 8-3-2-6-4-6-8V6Z", "12 11") + line("M1 5l2 1M1 12h2M1 19l2-1M23 5l-2 1M23 12h-2M23 19l-2-1")),
};
