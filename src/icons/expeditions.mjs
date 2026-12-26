// 冒険の町と戦い、立体の編集、道の形、衣類で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { circle, disc, dot, dotted, draw, filled, filledRect, hide, line, move, rect, show, solid } from "../parts.mjs";
import { named } from "./chambers.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

// 町の店。柱から下がる盾形の看板
const POLE = line("M2 1v22M2 3.5h19M8 4v3M18 4v3");
export const guildSigns = named("guild", [
  "sword 武器屋", "shield 防具屋", "bed 宿屋", "flask 薬屋", "gem 宝石商", "book 魔法書店", "hammer 鍛冶屋", "beer 酒場", "scales 両替商", "horse 馬屋", "bread パン屋", "bag 道具屋", "map 地図屋", "crystalball 占い師の館", "paw 魔物使いの店", "anchor 港の詰所",
], (name, label) => [`${label}の看板`, "閉店", "開店", POLE + engraved("M5 7h16v9l-8 6.5-8-6.5Z", name, 13, 13, 0.95)]);

// 左の絵と、右へ伸びる残量の棒
const gauge = (label, name, on) => matter(label, "残りわずか", on, placedGlyph(name, 12, 7, 1.35) + rect(1.5, 15, 21, 7, 2) + line("M5 18.5h1") + draw("M5 18.5h14"));
export const battleTerms = {
  "health-gauge": gauge("体力の残り", "heart", "満タン"),
  "stamina-gauge": gauge("気力の残り", "bolt", "満タン"),
  "experience-gauge": gauge("経験値の量", "trend", "次の段階へ"),
  "special-move": matter("必殺技", "準備中", "発動", placedGlyph("sword", 12, 12, 1.7) + draw("M2 6l4 3") + draw("M2 14h3") + draw("M22 18l-4-3") + draw("M22 10h-3")),
  "run-away": matter("逃げる", "立ち向かう", "逃走", move({ x: 3 }, placedGlyph("runner", 13, 11, 1.7)) + draw("M2 7h5") + draw("M1 12h4") + draw("M2 17h4") + line("M2 21.5h20")),
  "ammo-count": matter("弾の残り", "空", "装填済み", ["3", "10", "17"].map((x) => filled(`M${x} 21v-11c0-4 2-7 2-7s2 3 2 7v11Z`, `${Number(x) + 2} 14`)).join("")),
  "magic-circle": matter("魔法陣", "消えている", "光る", circle(12, 12, 10) + line("M12 3.5 19.5 16.5H4.5Z") + draw("M12 20.5 4.5 7.5H19.5Z") + show(dot(12, 12, 1.5))),
  pitfall: matter("落とし穴", "ふさがる", "落ちる", line("M1 13h6v9h10v-9h6") + hide(line("M10 13h4")) + move({ y: 9 }, placedGlyph("user", 12, 6, 1))),
};

export const solidTerms = {
  "cube-vertices": matter("頂点の編集", "形のまま", "頂点を選択", line("M12 2.5 20 7v10l-8 4.5L4 17V7ZM4 7l8 4.5L20 7M12 11.5v10") + show(dot(12, 2.5, 2), dot(20, 7, 2), dot(20, 17, 2), dot(12, 21.5, 2), dot(4, 17, 2), dot(4, 7, 2))),
  "cube-net": matter("展開図", "組み立てた形", "開いた形", hide(placedGlyph("cube", 12, 12, 1.9)) + show(rect(9, 1.5, 6, 6, 0), rect(3, 7.5, 6, 6, 0), rect(9, 7.5, 6, 6, 0), rect(15, 7.5, 6, 6, 0), rect(9, 13.5, 6, 6, 0))),
  "revolve-solid": matter("回転体", "断面", "回した立体", line("M12 1v22") + filled("M12 5h5l3 7-3 7h-5Z", "15 12") + hide(line("M8 9h.01M8 15h.01")) + show(line("M12 5H7l-3 7 3 7h5"))),
  "section-plane": matter("断面の表示", "全体", "切り口", line("M12 2.5 20 7v10l-8 4.5L4 17V7Z") + show(solid("M4 13l8 4.5 8-4.5v4l-8 4.5-8-4.5Z")) + dotted("M1 12H23", 7)),
  "fluid-simulation": matter("流体の計算", "静かな面", "波立つ面", rect(2, 2, 20, 20, 2) + hide(solid("M3 13h18v8H3Z")) + show(solid("M3 15c3-7 6-7 9-2s6 3 9-2v10H3Z"))),
};

export const roadShapes = {
  "detour-route": matter("回り道", "直進", "迂回", line("M8 22v-3M8 5V2") + solid("M3 9h10v6H3Z") + draw("M8 19h12V5H8")),
  "road-fork": matter("道の分かれ目", "左へ", "右へ", line("M12 22v-8") + line("M12 14 4 5M12 14l8-9") + hide(line("M4 10V5h5")) + show(line("M15 5h5v5"))),
  "steep-slope": matter("坂道", "緩やか", "急", line("M2 21h20") + hide(line("M2 21l20-6")) + show(solid("M2 21 22 7v14Z")) + move({ y: -5 }, placedGlyph("bicycle", 9, 10.5, 0.95))),
  "step-gap": matter("段差あり", "平ら", "段差に注意", line("M1 21h10v-7h12") + move({ y: -5 }, placedGlyph("shoe", 6, 15, 1.1)) + draw("M17 3v5") + show(dot(17, 10.5, 1.1))),
  "road-crossing": matter("交差点の優先", "一時停止", "優先", line("M8 1v7H1M16 1v7h7M8 23v-7H1M16 23v-7h7") + draw("M12 22V3M9.5 5.5 12 3l2.5 2.5")),
};

export const garments = {
  "boxer-shorts": matter("下着", "未着用", "着用", filled("M3 5h18l1 14h-8l-2-7-2 7H2Z", "12 9") + line("M3 9h18")),
  "sailor-uniform": matter("学校の制服", "私服", "制服", line("M8 2 3 6l2 5 2-1v12h10V10l2 1 2-5-5-4") + filled("M8 2l4 7 4-7", "12 5") + show(solid("M12 9l3.5 5L12 13l-3.5 1Z"))),
  "winter-gear": matter("防寒の用意", "軽装", "防寒", placedGlyph("jacket", 7.5, 8, 1.5) + engraved(disc(17, 17, 5.5), "snow", 17, 17, 0.85)),
  "fabric-softener": matter("柔軟剤", "入れない", "香り付き", filledRect(3, 9, 12, 13, 2) + line("M7 9V4h4v5") + show(placedGlyph("flower", 19, 5, 0.85)) + line("M6 17h6")),
};
