// 不動産の用語で抜けていたもの(取引、土地、金利)。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, disc, dotted, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";
import { CLOCK, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const dealings = {
  "home-swap": matter("住まいの買い替え", "今の家", "新しい家", placedGlyph("house", 6, 17, 1.15) + placedGlyph("house", 18, 7, 1.15) + line("M6 9V5h5M9 2.5 11.5 5 9 7.5") + draw("M18 15v4h-5M15 16.5 12.5 19l2.5 2.5")),
  "fully-occupied": matter("満室", "空室あり", "満室", rect(4, 2, 16, 20, 1) + block(7.5, 5.5, 3, 3, 0) + block(13.5, 10.5, 3, 3, 0) + block(7.5, 15.5, 3, 3, 0) + show(block(13.5, 5.5, 3, 3, 0), block(7.5, 10.5, 3, 3, 0), block(13.5, 15.5, 3, 3, 0))),
  landlord: matter("家主", "連絡前", "連絡済み", filledCircle(8, 6.5, 4) + line("M1.5 21v-1.5a6.5 6.5 0 0 1 7-6.5") + seal("house", 0.75)),
  "property-broker": matter("不動産の仲立ち", "依頼前", "媒介中", placedGlyph("house", 12, 7, 1.3) + placedGlyph("user", 4.5, 17.5, 0.9) + placedGlyph("user", 19.5, 17.5, 0.9) + draw("M10 18h4")),
  "property-auction": matter("不動産の競売", "開札前", "落札", placedGlyph("house", 7, 7, 1.35) + move({ r: 30, o: "13 21" }, placedGlyph("gavel", 17, 15.5, 1.2)) + line("M11 22h11")),
  "market-price": matter("不動産の相場", "横ばい", "上昇", placedGlyph("house", 7.5, 7, 1.35) + line("M2 20l6-2") + draw("M8 18l5 2 8-8") + show(line("M16.5 12H21v4.5"))),
  "short-term-lease": matter("短期の賃貸", "長期", "短期", placedGlyph("key", 7, 7, 1.4) + CLOCK),
  "guarantor-company": matter("家賃の保証会社", "審査中", "承認", placedGlyph("office", 7.5, 8, 1.45) + inverted(disc(17, 17, 5.5), "M14.5 17L16.5 19L20 15", "17 17")),
  "earthquake-insurance": matter("地震保険", "未加入", "加入", filled("M2 10a10 8 0 0 1 20 0Z", "12 7") + placedGlyph("house", 12, 15, 0.9) + line("M2 22l3-2 3 2 4-2 4 2 3-2 3 2")),
};

export const plotMatters = {
  "zoning-map": matter("用途地域", "地図", "色分け", rect(2, 2, 20, 20, 2) + line("M12 2v20M2 12h20") + placedGlyph("house", 7, 7, 0.6) + show(placedGlyph("shop", 17, 7, 0.6), placedGlyph("tree", 7, 17, 0.6), placedGlyph("factory", 17, 17, 0.6))),
  "road-access": matter("接道", "敷地", "道路に接する", filledRect(5, 2, 14, 10, 1) + line("M2 15h20M2 22h20M6 18.5h2M16 18.5h2") + draw("M11 18.5h2")),
  "price-per-area": matter("坪単価", "面積", "単価", rect(2, 2, 13, 13, 1) + line("M8.5 2v13M2 8.5h13") + inverted(disc(17, 17, 5.5), "M15 14.5L17 17L19 14.5M17 17V20.5M15 18H19", "17 17")),
  "near-station": matter("駅から徒歩圏", "遠い", "近い", placedGlyph("train", 18, 7, 1.25) + move({ x: 3, y: -3 }, placedGlyph("house", 5.5, 18, 1.1)) + dotted("M12 19H18V15", 4)),
  "garden-house": matter("庭付きの家", "更地の庭", "緑の庭", placedGlyph("house", 7.5, 12.5, 1.5) + hide(line("M17 19h.01M20 19h.01")) + show(placedGlyph("tree", 19, 14, 1)) + line("M2 21.5h20")),
  "vacant-lot": matter("更地", "建築前", "建築後", line("M2 21h20M4 21v-7M20 21v-7") + hide(line("M4 16c5 2 11 2 16 0")) + show(placedGlyph("house", 12, 13, 1.6))),
  "rebuild-house": matter("建て替え", "古い家", "新しい家", placedGlyph("crane", 16.5, 7.5, 1.3) + hide(dotted("M3 21V14L7.5 10L12 14V21Z", 12)) + show(placedGlyph("house", 7.5, 16.5, 1.3)) + line("M15 21h7")),
  "fixed-rate": matter("固定金利", "検討中", "選択", engraved(disc(12, 9, 8), "percent", 12, 9, 1.05) + line("M2 21.5h20")),
  "variable-rate": matter("変動金利", "検討中", "選択", engraved(disc(12, 9, 8), "percent", 12, 9, 1.05) + line("M2 21.5c3-3 5-3 7-1s4 2 6 0 4-2 7 0")),
};
