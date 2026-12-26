// 農業と漁業、工場、エネルギー、環境。書式は controls.mjs と同じ
import { circle, dot, draw, filled, filledCircle, filledRect, inverted, line, move, ring } from "../parts.mjs";

const work = (label, body, off = "停止中", on = "稼働中") => [label, off, on, body];

export const farming = {
  "combine-harvester": work("コンバイン", filled("M8 5h9v9H6Z", "12 10") + filledCircle(17, 17, 3) + filledCircle(9, 18, 2) + line("M6 14l-4 2v4M17 8h4v6")),
  "rice-paddy": work("田んぼ", line("M2 21h20M2 16h20M6 16v-4M12 16v-4M18 16v-4") + [6, 12, 18].map((x) => draw(`M${x} 12V5`) + draw(`M${x} 11l-3-3`) + draw(`M${x} 11l3-3`)).join(""), "田植え", "生育中"),
  "farm-tiller": work("耕運機", line("M4 4h5l4 9") + filled("M10 10h9v6h-9Z", "14 13") + filledCircle(13, 19, 2.5)),
  "hay-bale": work("牧草ロール", circle(12, 12, 9) + line("M12 12a2 2 0 0 1 2 2 4 4 0 0 1-6-2 6 6 0 0 1 9-3") + draw("M3 21h18"), "刈り取り前", "巻いた"),
  "fishing-net": work("たも網", line("M12 12 21 3") + filled("M3 12h11c0 5-2 9-5 9s-6-4-6-9Z", "8 16") + line("M2 12h13"), "投網前", "大漁"),
  "fishing-boat": work("漁船", filled("M2 15h20l-3 6H6Z", "12 18") + line("M7 15V9h5v6M16 15V3l-9 6"), "停泊中", "操業中"),
};

export const factory = {
  "quality-check": work("品質検査", filledRect(2, 10, 10, 11, 1) + ring(16, 8, 5.5) + line("M20 12l3 4") + draw("M13.5 8l2 2 3-4"), "検査前", "合格"),
  "press-machine": work("プレス機", line("M4 22V2h16v20M2 22h20") + move({ y: 5 }, filledRect(7, 5, 10, 5, 0.5)) + line("M8 19h8")),
  "injection-mold": work("金型", move({ x: 2 }, filled("M2 4h7v5l2 3-2 3v5H2Z", "6 12")) + move({ x: -2 }, filled("M22 4h-7v5l2 3-2 3v5h7Z", "18 12")), "開く", "閉じる"),
  "cnc-mill": work("切削加工", filledRect(8, 2, 8, 6, 1) + move({ y: 2 }, line("M12 8v5M10 11l4 1")) + line("M2 18h20v4H2Z") + draw("M6 14l-2-1") + draw("M18 14l2-1")),
  "chemical-tank": work("薬品タンク", inverted("M5 7a7 4 0 0 1 14 0v10a7 4 0 0 1-14 0Z", "M5 12h14", "12 12") + line("M7 20v2M17 20v2M12 3V1"), "空", "充填済み"),
  "pressure-gauge": work("圧力計", ring(12, 10, 8.5) + move({ r: 100, o: "12 11" }, line("M12 11 8 7")) + dot(12, 11, 1.5) + line("M10 18v4h4v-4"), "低圧", "高圧"),
  "factory-smoke": work("排煙", filled("M3 21V11h5l1 4h12v6Z", "12 18") + line("M4 11V7h3v4") + draw("M5 4c1-3 4 0 6-2s4 0 6 1")),
};

export const energy = {
  "geothermal-power": work("地熱発電", filled("M2 17h20v5H2Z", "12 19") + line("M12 17v-5M8 12h8") + draw("M8 8c-2-2 2-3 0-5") + draw("M12 8c-2-2 2-3 0-5") + draw("M16 8c-2-2 2-3 0-5"), "停止中", "発電中"),
  "fuel-can": work("携行缶", inverted("M4 8h16v14H4Z", "M8 12l8 6M16 12l-8 6", "12 15") + line("M8 8V4h7v4M18 8l3-5"), "空", "満タン"),
  "carbon-footprint": work("二酸化炭素の足跡", filled("M8 2c4 0 5 5 3 11H6C3 7 4 2 8 2Z", "8 8") + filled("M6 16h5c1 6-6 7-5 0Z", "8 19") + dot(16, 7, 1.5) + dot(20, 11, 1.5) + dot(17, 15, 1.5), "計測前", "計測済み"),
  "recycle-bin": work("資源ごみ", inverted("M4 7h16l-2 15H6Z", "M12 11l3 5H9ZM10 19h4", "12 15") + line("M2 4h20"), "空", "分別済み"),
  compost: work("堆肥", filled("M3 11h18l-2 10H5Z", "12 16") + line("M12 11V6") + draw("M12 7c-3 0-4-1-4-4 3 0 4 1 4 4") + draw("M12 6c0-3 2-4 5-4 0 3-2 4-5 4"), "仕込み前", "発酵中"),
};
