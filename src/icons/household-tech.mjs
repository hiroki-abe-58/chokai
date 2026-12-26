// 住宅設備・スマートホーム・車まわり・自然物の追加分。書式は controls.mjs と同じ
import { circle, disc, dot, draw, filled, filledRect, inverted, knockout, line, move, ring } from "../parts.mjs";
import { BOLT, HOUSE_SHAPE } from "../shapes.mjs";

const machine = (label, body, off = "停止", on = "運転中") => [label, off, on, body];

export const homeTech = {
  dehumidifier: machine("除湿機", line("M5 2h14v20H5ZM8 6h8M5 18h14") + filled("M12 9c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5Z", "12 13")),
  "clothes-dryer": machine("衣類乾燥機", line("M3 2h18v20H3ZM3 7h18M7 4.5h.01") + ring(12, 14.5, 5) + draw("M10 17c-1-2 1-3 0-5") + draw("M14 17c-1-2 1-3 0-5")),
  "electric-kettle": machine("電気ケトル", filled("M7 6h9l2 13H5Z", "11 13") + line("M9 6V4h4v2M17 9c5 0 5 7 1 7M3 22h16M7 8 3 7"), "保温", "沸騰中"),
  "tube-light": machine("蛍光灯", filledRect(2, 8, 20, 5, 2) + line("M7 8V4M17 8V4") + draw("M6 17l-1 3") + draw("M12 17v4") + draw("M18 17l1 3"), "消灯", "点灯"),
  "smoke-alarm": machine("火災警報器", filled("M3 4h18l-2 6H5Z", "12 7") + line("M10 10v2h4v-2") + draw("M7 21c-2-2 1-3 0-5") + draw("M12 21c-2-2 1-3 0-5") + draw("M17 21c-2-2 1-3 0-5"), "正常", "作動中"),
  "water-server": machine("ウォーターサーバー", filled("M8 2h8v6H8Z", "12 5") + line("M6 8h12v14H6ZM9 12h6M12 12v3M9 18h6")),
  "bidet-seat": machine("温水洗浄便座", line("M5 2h9v7H5ZM3 9h17c0 5-3 7-6 7v5H7v-5c-2-1-4-3-4-7") + draw("M20 14v3") + draw("M17 17v4") + draw("M22 19v2")),
  "smart-bulb": machine("スマート電球", line("M10 18h4M10 21h4") + filled("M12 6a5 5 0 0 1 3 9H9a5 5 0 0 1 3-9Z", "12 11") + draw("M7 4a8 8 0 0 1 10 0"), "消灯", "点灯"),
  "smart-plug": machine("スマートプラグ", inverted("M5 9h14v13H5Z", "M10 14v3M14 14v3", "12 15") + draw("M9 6a5 5 0 0 1 6 0") + draw("M6 3a10 10 0 0 1 12 0"), "切", "入"),
  "smart-curtain": machine("自動カーテン", line("M2 3h20M3 3v18M21 3v18") + move({ x: -4 }, line("M10.5 3v18")) + move({ x: 4 }, line("M13.5 3v18")), "閉まっている", "開いている"),
  "door-sensor": machine("開閉センサー", line("M4 22V2h11v20M2 22h20M11 12h.01") + filledRect(17, 8, 5, 8, 1) + draw("M18 4a4 4 0 0 1 3 0"), "閉じている", "開いた"),
  "pet-feeder": machine("自動給餌器", line("M6 2h10v11H6ZM6 6h10M9 13v3h4v-3") + filled("M2 18h20l-2 4H4Z", "12 20") + draw("M11 9v.01"), "待機中", "給餌済み"),
  "night-light": machine("常夜灯", filled("M6 12a6 7 0 0 1 12 0v3H6Z", "12 11") + line("M8 15v5h8v-5M10 20v2M14 20v2") + draw("M3 6 2 5") + draw("M21 6l1-1"), "消灯", "点灯"),
  "house-energy": machine("家の電力", knockout(HOUSE_SHAPE, `M12 13${BOLT}`, "12 13"), "買電", "自家発電"),
};

export const carParts = {
  "dash-cam": machine("ドライブレコーダー", line("M12 7V3M8 3h8") + knockout("M3 7h18v12H3Z", disc(12, 13, 3), "12 13") + draw("M18 10v.01"), "停止", "録画中"),
  "side-mirror": machine("サイドミラー", filled("M4 7c5-3 11-3 15-1v9c-5 2-11 2-15 0Z", "12 11") + line("M12 17l-2 4H5"), "たたむ", "開く"),
  wiper: machine("ワイパー", line("M2 18a14 14 0 0 1 20 0") + move({ r: 60, o: "12 20" }, line("M12 20 6 7M4 10l5-5")) + dot(12, 20, 1.5)),
  "gas-pedal": machine("アクセルペダル", line("M3 21h18") + move({ r: 15, o: "7 21" }, inverted("M9 3h8v15H9Z", "M12 7h2M12 11h2M12 15h2", "13 11")), "離す", "踏む"),
  "turn-signal": machine("ウインカー", filled("M2 12l7-6v4h3v4H9v4Z", "7 12") + line("M22 12l-6-5v10Z"), "消灯", "左折"),
  "hazard-light": machine("ハザードランプ", line("M12 2 2 20h20Z") + filled("M12 9l4 7H8Z", "12 14"), "消灯", "点滅中"),
  "fuel-gauge": machine("燃料計", line("M3 18a9.5 9.5 0 0 1 18 0ZM6 14h.01M12 9h.01M18 14h.01") + move({ r: 90, o: "12 18" }, line("M12 18 7.5 13.5")), "空", "満タン"),
  "license-plate": machine("ナンバープレート", inverted("M2 6h20v12H2Z", "M8 9h8M6 14h4M13 14h5", "12 12"), "未登録", "登録済み"),
  "tow-truck": machine("レッカー車", line("M13 17V9h5l4 4v4h-2M16 17h-8M2 17h2M13 12 4 4M4 4v5") + filled("M2 13h11v4H2Z", "7 15") + circle(6, 19, 2) + circle(18, 19, 2), "待機中", "けん引中"),
  "bicycle-lane": machine("自転車レーン", circle(6, 15, 3.5) + circle(18, 15, 3.5) + line("M6 15l3-6h6l3 6M9 9l4 6") + draw("M2 21h20") + draw("M2 4h20"), "なし", "あり"),
};

export const naturalThings = {
  fossil: ["化石", "発掘前", "発見", inverted(disc(12, 12, 9.5), "M12 12A1.5 1.5 0 0 1 12 9A3.5 3.5 0 0 1 12 16A5.5 5.5 0 0 1 7 10", "12 12")],
  strata: ["地層", "地表", "断面", line("M2 5h20v16H2ZM2 10c5-2 7 2 10 0s6-1 10 0") + filled("M2 15c5-2 7 2 10 0s6-1 10 0v6H2Z", "12 18")],
  "sail-boat": ["帆船", "停泊中", "航海中", line("M12 2v14M3 16h18l-3 5H6Z") + filled("M12 3l8 11h-8Z", "15 10") + line("M9 6l-5 8h5Z")],
  throne: ["玉座", "空位", "即位", line("M6 21V5l3 2 3-4 3 4 3-2v16M4 14v7h16v-7") + filled("M6 13h12v4H6Z", "12 15")],
  monument: ["記念碑", "準備中", "公開中", filled("M10 6l2-4 2 4 1 12H9Z", "12 11") + line("M5 18h14v4H5Z")],
};
