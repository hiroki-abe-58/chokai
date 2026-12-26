// 身近な道具と仕掛けのうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { block, disc, dot, draw, fill, filled, knockout, line, move, ring, show } from "../parts.mjs";
import { about } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const homeGadgets = {
  "pin-cushion": matter("針山", "針なし", "針を刺した", filled("M3 21a9 9 0 0 1 18 0Z", "12 21") + draw("M8 12 6 4") + draw("M12 11V3") + draw("M16 12l2-8")),
};

export const oldMachines = {
  "film-reel": matter("映写用のリール", "空", "巻いてある", knockout(disc(11, 11, 9), disc(11, 6, 2) + disc(6, 11, 2) + disc(16, 11, 2) + disc(11, 16, 2)) + line("M11 20h11")),
  "rotary-phone": matter("ダイヤル式の電話機", "置いてある", "受話器を上げた", line("M7 11h10l4 10H3Z") + ring(12, 16, 2) + move({ y: -2 }, line("M3 8V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1"))),
  "punch-card": matter("穴をあけて記録するカード", "穴なし", "穴あり", line("M7 3h15v18H2V8Z") + draw("M9 8v2") + draw("M14 8v2") + draw("M18 13v3") + draw("M7 14v2") + draw("M12 14v2")),
  "vacuum-tube": matter("真空管", "消灯", "加熱中", line("M6 17V8a6 6 0 0 1 12 0v9ZM8 17v4M12 17v4M16 17v4") + fill("M10 8h4v6h-4Z", "12 11")),};

export const carryingGear = {
  "street-bollard": matter("車止めの柱", "通れる", "鎖を掛けた", line("M4 7v14M20 7v14M2 21h4M18 21h4") + dot(4, 4, 2) + dot(20, 4, 2) + draw("M4 10c3 6 13 6 16 0")),
  "platform-cart": matter("平台車", "空", "荷物あり", line("M2 4h3v13h17") + dot(8, 21, 1) + dot(18, 21, 1) + show(block(9, 8, 5, 6, 1) + block(15, 10, 6, 4, 1))),
  "moving-walkway": matter("動く歩道", "停止", "運転中", line("M2 18h20") + dot(5, 21, 1) + dot(12, 21, 1) + dot(19, 21, 1) + move({ x: 10 }, dot(7, 4, 2) + line("M7 9v5M4 10h6"))),
  "stair-lift": matter("階段の昇降いす", "下の階", "上の階", pair("stairs", "chair")),
  "roof-rack": matter("車の屋根の荷台", "荷物なし", "荷物あり", pair("car", "suitcase")),
  "bike-lock": matter("自転車の鍵", "開いている", "施錠", pair("bicycle", "lock")),
  "bike-helmet": matter("自転車のヘルメット", "かぶっていない", "かぶった", pair("bicycle", "helmet")),};
