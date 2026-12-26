// 倉庫と配送、工場の作業、畑と海の仕事、家の設備。書式は controls.mjs と同じ
import { disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, ring, show } from "../parts.mjs";

const job = (label, off, on, body) => [label, off, on, body];

export const warehouseWork = {
  "stock-in": job("入庫", "到着前", "入庫済み", line("M2 21V9l10-6 10 6v12") + filledRect(8, 15, 8, 6, .5) + move({ y: 1.5 }, line("M12 6v5M9.5 9 12 11.5 14.5 9"))),
  "stock-out": job("出庫", "保管中", "出庫済み", line("M13 21H2V9l8-5 8 5v2") + filledRect(6, 13, 7, 8, .5) + draw("M16 17h7M20 14l3 3-3 3")),
  "bin-location": job("棚の位置", "未登録", "登録済み", line("M2 2v20M22 2v20M2 8h20M2 14h20M2 20h20") + inverted("M12 3a4 4 0 0 1 4 4c0 3-4 6-4 6s-4-3-4-6a4 4 0 0 1 4-4Z", "M12 7h.01", "12 8")),
  "loading-dock": job("荷さばき場", "閉鎖", "搬入中", line("M2 21V3h20v18M1 21h22M6 21V8h12v13") + move({ y: -4 }, line("M6 14h12M6 17.5h12")) + show(dot(12, 18.5, 1.5))),
  "route-optimize": job("配送経路の最適化", "遠回り", "最短", filledCircle(4, 19, 2.5) + filledCircle(20, 5, 2.5) + hide(line("M4 16V5h7v14h9V8")) + draw("M6 17 18 7")),
  "missed-delivery": job("不在の連絡", "届ける前", "不在", line("M4 22V3h11v7M4 22h7M11 13h.01") + inverted(disc(17, 17, 5.5), "M15 15l4 4M19 15l-4 4", "17 17")),
  "proof-of-delivery": job("受け取りの署名", "署名前", "署名済み", line("M3 8l3-5h12l3 5v5M3 8v13h7M3 8h18M12 3v5") + draw("M12 19c2-5 3 2 5-1s2-1 5-1M12 22h10")),
  "reusable-crate": job("通い箱", "空", "荷物入り", line("M3 8h18l-2 13H5ZM7 12l.5 5M12 12v5M17 12l-.5 5") + draw("M5 5h14") + draw("M8 2h8")),
  "cargo-scale": job("荷物の計量", "計量前", "計量済み", line("M4 21l2-7h12l2 7ZM3 14h18") + ring(12, 17.5, 1) + filledRect(7, 3, 10, 8, .5) + draw("M12 3v4")),
  "delivery-split": job("分けて配送", "一度に", "二回に", filledRect(2, 8, 8, 8, .5) + draw("M10 12h3l3-5h2M13 12l3 5h2") + filledRect(18, 4, 5, 5, .5) + filledRect(18, 15, 5, 5, .5)),
};

export const shopWork = {
  "torque-wrench": job("トルクレンチ", "仮締め", "本締め", ring(6, 6, 3.5) + line("M8.5 8.5 20 20M17 21l4-4") + dot(6, 6, 1) + draw("M12 3a10 10 0 0 1 8 8M20 7v4h-4")),
  "welding-torch": job("溶接", "消火", "溶接中", line("M2 3h6l5 6-3 3-4-5H2M2 21h20") + draw("M13 14v-.5M16 16l3-1M9 16l-3-1M14.5 13.5l3-2.5") + filledCircle(12, 17, 1.5)),
  "tolerance-check": job("寸法の許容差", "未測定", "範囲内", line("M12 3v7M8.5 6.5h7M8.5 13h7") + line("M3 18v4M21 18v4") + draw("M3 20h18")),
  "safety-fence": job("安全柵", "開放", "閉鎖", line("M3 4v17M21 4v17M1 21h4M19 21h4M3 8h5M16 8h5M3 16h5M16 16h5") + draw("M8 8h8") + draw("M8 16h8") + draw("M12 8v8")),
  "takt-time": job("工程の標準時間", "計測前", "計測中", ring(8, 9, 6) + line("M8 6v3l2 1.5M6 1h4") + filledRect(2, 18, 5, 4, .5) + filledRect(9.5, 18, 5, 4, .5) + filledRect(17, 18, 5, 4, .5)),
  "defect-part": job("不良品", "良品", "不良", line("M12 2l8 5v8l-8 5-8-5V7Z") + hide(ring(12, 11, 3)) + draw("M9 8l6 6M15 8l-6 6")),
  "air-compressor": job("空気圧縮機", "停止", "稼働中", filledRect(2, 11, 16, 8, 4) + line("M6 11V7h7v4M5 19v2M15 19v2") + ring(9.5, 4, 1.5) + draw("M20 13c2-1 0-3 2-4M20 18c2-1 0-3 2-4")),
};

export const fieldWork = {
  "drip-irrigation": job("点滴かんがい", "止める", "流す", line("M1 6h22M6 6v3M12 6v3M18 6v3M1 21h22") + filled("M6 12c1.5 2 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5.5-2 2-4Z", "6 15") + filled("M12 12c1.5 2 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5.5-2 2-4Z", "12 15") + filled("M18 12c1.5 2 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5.5-2 2-4Z", "18 15")),
  "crop-spraying": job("農薬の散布", "散布前", "散布中", filledRect(2, 9, 8, 12, 2) + line("M4 9V6h4v3M10 13h4V8h3") + draw("M20 6h.01M20 10h.01M22 8h.01") + draw("M17 5l4-2M17 11l4 2")),};

export const homeFittings = {
  "bath-filling": job("お湯はり", "空", "お湯はり中", line("M2 12h20v3a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5ZM6 20v2M18 20v2M5 12V5a2 2 0 0 1 4 0") + draw("M9 8v1") + draw("M13 9c2-1.5 0-3 2-5M18 9c2-1.5 0-3 2-5")),
  "range-hood": job("台所の換気扇", "停止", "運転中", filled("M9 2h6v5l6 5H3l6-5Z", "12 8") + line("M3 15h18") + draw("M8 22v-4M6 20l2-2 2 2") + draw("M16 22v-4M14 20l2-2 2 2")),
  "video-doorbell": job("映像つきの呼び鈴", "待機中", "来客", rect(6, 2, 12, 20, 3) + ring(12, 7.5, 2) + filledCircle(12, 16, 2.5) + draw("M2 13a5 5 0 0 0 0 6") + draw("M22 13a5 5 0 0 1 0 6")),
  "leak-sensor": job("水漏れの検知", "異常なし", "水漏れ", rect(3, 3, 18, 7, 3.5) + line("M8 6.5h.01M12 6.5h4") + filled("M12 13c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z", "12 18") + draw("M4 21h1M19 21h1")),
  "air-fryer": job("ノンフライヤー", "停止", "調理中", line("M5 12V7a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v5") + move({ y: 1 }, rect(4, 12, 16, 9, 2) + line("M9 16h6")) + draw("M9 7a3 3 0 0 1 6 0")),
  "induction-cooktop": job("電磁調理器", "切る", "加熱中", rect(2, 4, 20, 14, 2) + ring(8.5, 11, 3.5) + filledCircle(17, 9, 1.5) + line("M16 14h2M6 21h12") + show(dot(8.5, 11, 1.8))),
  "ceiling-fan": job("天井の扇風機", "停止", "回転中", line("M12 2v7M8 2h8") + filledCircle(12, 12, 2.5) + line("M9 12H1.5v2.5L9 13M15 12h7.5v2.5L15 13") + draw("M4 19a14 5 0 0 0 16 0M17 17.5l3 1.5-1 3")),};
