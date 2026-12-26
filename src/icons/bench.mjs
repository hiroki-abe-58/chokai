// 回路図の記号と電子工作の部品、机まわりの道具。書式は controls.mjs と同じ
import { box, disc, dot, draw, filled, filledCircle, filledRect, inverted, line, move, rect, ring } from "../parts.mjs";
import { meter } from "./schematics.mjs";

const symbol = (label, body, off = "停止", on = "動作中") => [label, off, on, body];
const scope = (label, wave) => [label, "停止", "出力中", inverted(box(2, 4, 20, 16, 2), wave, "12 12")];

export const circuitMarks = {
  "motor-symbol": symbol("モーターの記号", meter("M9 15V9l3 4 3-4v6")),
  "generator-symbol": symbol("発電機の記号", meter("M14.8 10A3.2 3.2 0 1 0 15 13H12.5")),
  "current-source": symbol("定電流源", meter("M8.5 12h7M13 9.5l2.5 2.5-2.5 2.5"), "停止", "供給中"),
  "dc-source": symbol("直流電源", meter("M8 12h2.5M13 12h3M14.5 10.5v3"), "停止", "供給中"),
  "fuse-symbol": symbol("ヒューズの記号", line("M1 12h4M19 12h4") + inverted(box(5, 8, 14, 8, 1), "M5 12h14", "12 12"), "未接続", "通電中"),
  thermistor: symbol("サーミスター", line("M1 12h4M19 12h4M5 21h3L18 3") + filledRect(5, 8, 14, 8, 1), "待機", "測定中"),
  photoresistor: symbol("光センサーの抵抗", line("M1 16h4M19 16h4") + filledRect(5, 12, 14, 8, 1) + draw("M5 2l4 6M9 5v3H6") + draw("M12 2l4 6M16 5v3h-3"), "暗い", "明るい"),
  photodiode: symbol("フォトダイオード", line("M1 15h6M17 15h6M17 9v12") + filled("M7 9v12l10-6Z", "10 15") + draw("M6 2l3 4M9 3v3H6") + draw("M12 2l3 4M15 3v3h-3"), "暗い", "受光中"),
  "speaker-symbol": symbol("スピーカーの記号", line("M1 9h5M1 15h5") + filled("M6 7h5v10H6ZM11 7l8-5v20l-8-5Z", "11 12"), "無音", "鳴動中"),
  "microphone-symbol": symbol("マイクの記号", line("M4 3v18M12 19v3M16 17v5") + filledCircle(12, 11, 8), "停止", "集音中"),
  "bell-symbol": symbol("ベルの記号", filled("M4 13a8 8 0 0 1 16 0Z", "12 10") + line("M8 13v8M16 13v8"), "停止", "鳴動中"),
  "spdt-switch": symbol("切り替えスイッチの記号", line("M1 12h4M18 5h5M18 19h5") + dot(5, 12, 2) + dot(17, 5, 2) + dot(17, 19, 2) + move({ r: 60, o: "5 12" }, line("M5 12l11-6.4")), "上側", "下側"),
  "wire-junction": symbol("配線の接続", line("M2 12h20M12 2v20") + filledCircle(12, 12, 4), "交差のみ", "接続済み"),
  "logic-buffer": symbol("バッファー回路", line("M1 12h4M19 12h4") + filled("M5 3v18l14-9Z", "10 12"), "偽", "真"),
  "logic-xnor": symbol("XNOR 回路", line("M1 4c3 5 3 11 0 16") + filled("M5 4c7 0 10 3 12 8-2 5-5 8-12 8 3-5 3-11 0-16Z", "10 12") + ring(20, 12, 2), "偽", "真"),
  "flip-flop": symbol("フリップフロップ", line("M1 7h4M1 16h4M19 7h4M19 16h4") + inverted(box(5, 2, 14, 20, 1), "M5 13l5 3-5 3M10 6h4", "12 12"), "保持 0", "保持 1"),
  multiplexer: symbol("信号の選択回路", line("M1 7h5M1 12h5M1 17h5M18 12h5") + filled("M6 2l12 5v10L6 22Z", "11 12"), "入力 0", "入力 1"),
  "triangle-wave": scope("三角波", "M5 12L8.5 8L15.5 16L19 12"),
  "pulse-wave": scope("パルス波", "M5 15h2V8h2v7h5V8h2v7h3"),
  "noise-wave": scope("雑音の波形", "M5 12L7 9L8.5 15L10.5 7L12.5 16L14.5 9L16.5 14L19 11"),
};

export const breadboardParts = {
  "servo-motor": symbol("サーボモーター", filledRect(4, 11, 16, 10, 1) + line("M1 15h3M20 15h3") + move({ r: 90, o: "9 8" }, line("M9 8V2") + ring(9, 8, 2))),
  "ultrasonic-sensor": symbol("超音波センサー", rect(1, 5, 22, 11, 1.5) + filled(disc(7, 10.5, 2.5) + disc(17, 10.5, 2.5), "12 10") + line("M9 16v4M12 16v4M15 16v4"), "停止", "測定中"),
  "dev-board": symbol("開発用の基板", rect(4, 4, 16, 18, 2) + line("M9 4V2h6v2M7.5 9v.01M7.5 13v.01M7.5 17v.01M16.5 9v.01M16.5 13v.01M16.5 17v.01") + filledRect(10, 10, 4, 6, 0.5), "停止", "実行中"),
  "oled-module": symbol("小型の表示器", rect(2, 6, 20, 15, 1.5) + line("M8 6V2M11 6V2M14 6V2M17 6V2") + inverted("M5 10h14v7H5Z", "M8 13.5h5", "12 13"), "消灯", "表示中"),
};

const desk = (label, body, off = "片づけた", on = "使用中") => [label, off, on, body];

export const deskGear = {
  "office-chair": desk("事務椅子", filledRect(7, 2, 10, 8, 2) + filledRect(5, 12, 14, 4, 2) + line("M12 16v3M12 19l-6 2M12 19l6 2M12 19v3"), "空席", "着席中"),
  "colored-pencils": desk("色鉛筆", filled("M3 22V8l2-5 2 5v14ZM10 22V8l2-5 2 5v14ZM17 22V8l2-5 2 5v14Z", "12 14") + line("M3 9h4M10 9h4M17 9h4")),
  "document-camera": desk("書画カメラ", line("M3 21h18M6 21V5h7") + filledRect(13, 2, 7, 6, 1) + draw("M14 12l-2 5") + draw("M19 12l2 5"), "停止", "投影中"),
  "usb-hub": desk("USB ハブ", inverted(box(2, 9, 20, 10, 2), "M6 14h2M11 14h2M16 14h2", "12 14") + line("M12 9V5a3 3 0 0 1 3-3h4"), "未接続", "接続中"),
  "ring-tag": desk("荷札", line("M12 6c0-5 6-5 6-1") + inverted("M7 9l5-5 5 5v13H7Z", "M12 9h.01M10 14h4M10 18h4", "12 15"), "未記入", "記入済み"),
};
