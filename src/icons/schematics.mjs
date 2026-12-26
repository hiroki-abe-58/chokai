// 回路図の記号、差し込み口、工場の部品。書式は controls.mjs と同じ
import { box, disc, dot, draw, erase, filled, filledRect, inverted, knockout, line, move, rect, solid } from "../parts.mjs";

const LEADS = line("M2 12h3M19 12h3");
// 丸の中に線で印を書いた、計器や部品の記号
export const meter =(letter) => LEADS + inverted(disc(12, 12, 7), letter, "12 12");

export const circuitSymbols = {
  "ac-source": ["交流電源", "停止", "供給中", meter("M8.5 12a1.75 1.75 0 0 1 3.5 0a1.75 1.75 0 0 0 3.5 0")],
  "voltmeter-symbol": ["電圧計の記号", "未接続", "測定中", meter("M9.2 9L12 15L14.8 9")],
  "ammeter-symbol": ["電流計の記号", "未接続", "測定中", LEADS + knockout(disc(12, 12, 7), "M11 8h2l3 8h-2l-.7-2h-2.6L10 16H8ZM11.2 12.5h1.6L12 10Z", "12 12")],
  "lamp-symbol": ["電球の記号", "消灯", "点灯", meter("M9.2 9.2L14.8 14.8M14.8 9.2L9.2 14.8")],
  "switch-symbol": ["スイッチの記号", "開いた回路", "閉じた回路", line("M2 14h4M18 14h4") + dot(6.5, 14, 1.8) + dot(17.5, 14, 1.8) + move({ r: 35, o: "6.5 14" }, line("M6.5 14l9-6.3"))],
  "battery-symbol": ["電池の記号", "1個", "直列", line("M2 12h4M6 5v14M10 9v6M10 12h4M18 12h4") + erase("M14 12h4") + draw("M14 5v14") + draw("M18 9v6")],
  "op-amp": ["オペアンプ", "停止", "増幅中", line("M2 8.5h4M2 15.5h4M20 12h2") + inverted("M6 3 20 12 6 21Z", "M9 9.5H11.5M9 14.5H12M10.5 13V16", "10 12")],
  "quartz-crystal": ["水晶振動子", "停止", "発振中", line("M2 12h3M5 7v10M19 7v10M19 12h3") + filledRect(9, 5, 6, 14, 1)],
  "zener-diode": ["ツェナーダイオード", "遮断", "導通", line("M2 12h5M16 12h6M13 4l3 2v12l3 2") + filled("M7 6 16 12 7 18Z", "10 12")],
  "antenna-symbol": ["アンテナの記号", "未接続", "受信中", line("M12 11v11") + filled("M5 3h14l-7 8Z", "12 6")],
};

export const connectors = {
  "header-pins": ["ピンヘッダー", "未接続", "接続中", knockout(box(2, 6, 20, 12, 1), [6, 10, 14, 18].flatMap((x) => [10, 14].map((y) => disc(x, y, 1.1))).join(""), "12 12")],
  "usb-port": ["USB の差し込み口", "空き", "接続中", rect(2, 6, 20, 12, 1.5) + filled("M6 10h12v4H6Z", "12 12")],
  "ethernet-port": ["LAN の差し込み口", "空き", "接続中", rect(2, 2, 20, 20, 2) + filled("M6 18V10h3V6h6v4h3v8Z", "12 12")],
  "hdmi-port": ["HDMI の差し込み口", "空き", "接続中", inverted("M2 7h20v6l-3 4H5l-3-4Z", "M7 11.5H17", "12 12")],
  "dip-switch": ["DIP スイッチ", "すべてオフ", "すべてオン", rect(2, 5, 20, 14, 1.5) + move({ y: -4 }, solid([6, 10, 14, 18].map((x) => `M${x - 1.3} 12h2.6v4h-2.6Z`).join("")))],
  "heat-sink": ["放熱板", "冷えている", "熱い", line("M4 15V4M8 15V4M12 15V4M16 15V4M20 15V4") + filledRect(2, 15, 20, 6, 1)],
};

export const factoryParts = {
  "pipe-elbow": ["曲がった配管", "閉栓", "通水", line("M4 3v10M11 20h10") + filled("M4 5h7a8 8 0 0 1 8 8v7h-6v-7a2 2 0 0 0-2-2H4Z", "13 11")],
  "hopper": ["原料の投入口", "空", "投入中", filled("M3 4h18l-6 9v5H9v-5Z", "12 9") + line("M12 21.5h.01")],
};
