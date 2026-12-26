// 契約、撮影、AI、電話、請求で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { spell } from "../lettering.mjs";
import { block, box, circle, disc, dot, draw, hide, inverted, line, move, rect, show, solid } from "../parts.mjs";
import { seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const finePoints = {
  "fine-print": matter("約款の細かい文字", "読み飛ばす", "拡大して読む", line("M20 8V4a2 2 0 0 0-2-2H4v20h6M8 6.5h8M8 10h4M8 13.5h1") + circle(16, 16, 4.5) + line("M19.5 19.5 22 22") + show(dot(16, 16, 2))),
  "portrait-rights": matter("肖像権", "無断", "許諾済み", line("M19 9V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5") + placedGlyph("user", 9.5, 10, 1.05) + inverted("M17 11.5l5.5 2v3c0 3-2.5 5-5.5 6.5-3-1.5-5.5-3.5-5.5-6.5v-3Z", "M15 17L16.5 18.5L19.5 15.5", "17 17")),
  "invoice-reminder": matter("支払いの督促", "期日前", "催促する", line("M19 9V2H4v20h6") + placedGlyph("yen", 10, 9, 0.9) + seal("bell", 0.8)),};

export const lensWork = {
  vignetting: matter("周辺光量", "均一", "四隅が暗い", rect(2, 4, 20, 16, 2) + circle(12, 12, 4) + show(solid("M2 4h7l-7 6ZM22 4h-7l7 6ZM2 20h7l-7-6ZM22 20h-7l7-6Z"))),
  "depth-of-field": matter("被写界深度", "背景もくっきり", "背景をぼかす", placedGlyph("user", 7.5, 14, 1.6) + hide(placedGlyph("tree", 18.5, 8, 1.2)) + show(circle(19, 5, 2.5), circle(17, 12, 2), dot(21.5, 11, 1))),
  "prime-lens": matter("単焦点レンズ", "外す", "装着", line("M6 3h12M7 3v3M17 3v3") + inverted(box(4, 7, 16, 11, 1), spell("50", 12, 12.5, 1.1), "12 12.5") + line("M6 21.5h12")),
  "photo-preset": matter("現像の設定集", "手動", "適用", line("M7 2h13a2 2 0 0 1 2 2v13") + rect(2, 7, 15, 15, 2) + line("M6 12h7M6 17h7") + move({ x: 4 }, dot(7.5, 12, 2)) + move({ x: -4 }, dot(11.5, 17, 2))),
  "night-sky-shot": matter("星空の撮影", "準備中", "撮影中", placedGlyph("camera", 9, 11, 1.4) + line("M9 17l-4 5M9 17l4 5") + placedGlyph("moon", 19, 5, 0.85) + draw("M20 12h.01") + draw("M18 17h.01") + draw("M3 3h.01")),
  "aerial-shot": matter("空撮", "地上", "上空から撮る", placedGlyph("drone", 12, 5, 1.4) + draw("M10 10 4 18") + draw("M14 10l6 8") + placedGlyph("house", 12, 18.5, 0.9)),
  "transparent-background": matter("背景の透過", "背景あり", "透過", rect(2, 2, 20, 20, 2) + show(block(3, 3, 4, 4, 0), block(17, 3, 4, 4, 0), block(3, 11, 4, 4, 0), block(17, 11, 4, 4, 0), block(7, 17, 4, 4, 0), block(13, 17, 4, 4, 0)) + placedGlyph("user", 12, 10.5, 1.15)),
};

export const agentWork = {
  "text-to-3d": matter("文章から立体を作る", "文章", "立体", line("M2 6V3h9v3M6.5 3v8M5 11h3") + draw("M3 15v4h5") + placedGlyph("cube", 16.5, 15.5, 1.4)),
  "retrieval-augmented": matter("検索拡張生成", "資料なし", "資料を参照", placedGlyph("database", 6, 17, 1.1) + placedGlyph("chat", 17.5, 7, 1.2) + draw("M6 9V5h4M8 2.5 10.5 5 8 7.5") + placedGlyph("search", 17, 18, 0.95)),
  "agent-handoff": matter("別のエージェントへ引き継ぐ", "担当中", "引き継いだ", placedGlyph("robot", 5.5, 7, 1.05) + placedGlyph("robot", 18.5, 17, 1.05) + line("M13 7h5.5") + draw("M18.5 7v4M16 9l2.5 2.5L21 9")),
};

export const phoneMatters = {
  "hold-music": matter("保留音", "通話中", "保留中", placedGlyph("handset", 8, 15, 1.5) + show(placedGlyph("music", 17.5, 6.5, 1.1)) + hide(line("M14 7a4 4 0 0 1 3 3M14 2a9 9 0 0 1 8 8"))),
  "extension-call": matter("内線", "待機", "呼び出し中", placedGlyph("handset", 7, 16, 1.35) + engraved(box(12, 2, 10, 11, 1), "office", 17, 7.5, 0.8)),
  "call-reject": matter("着信拒否", "受ける", "拒否する", placedGlyph("handset", 8, 9, 1.5) + inverted(disc(17, 17, 5.5), "M14.5 17H19.5", "17 17")),
  "international-call": matter("国際電話", "待機", "通話中", placedGlyph("handset", 7, 16, 1.35) + engraved(disc(16.5, 7.5, 6), "globe", 16.5, 7.5, 0.95)),
};
