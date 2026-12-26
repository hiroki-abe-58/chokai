// 建築の現場、権限と公開範囲、宇宙と催しで抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { block, circle, dot, draw, hide, line, move, rect, show, solid } from "../parts.mjs";
import { about, CHECK, CLOCK, CROSS, pictured } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const buildWork = {
  "foundation-work": matter("基礎工事", "掘る前", "打設済み", placedGlyph("house", 12, 6, 1.1) + line("M1 13h22") + show(block(5, 15, 3, 7, 0), block(10.5, 15, 3, 7, 0), block(16, 15, 3, 7, 0))),
  "roof-raising": matter("上棟", "骨組みの前", "棟が上がった", line("M4 22V12M20 22V12M12 22V12M4 17h16") + move({ y: 4 }, line("M1 8l11-7 11 7"))),
  "electric-work": matter("電気工事", "作業前", "作業中", about("helmet", "bolt", 1.5, 0.8)),
  "plumbing-work": matter("水道工事", "作業前", "作業中", about("helmet", "faucet", 1.5, 0.8)),
  "garden-landscaping": matter("造園", "着手前", "手入れ中", about("tree", "shovel", 1.45, 0.8)),
  "house-demolition": matter("解体", "着工前", "解体中", about("house", "excavator", 1.4, 0.75)),
  "construction-waste": matter("廃材の回収", "積む前", "回収済み", about("truck", "brickwall", 1.4, 0.75)),
  "construction-period": matter("工期", "着工前", "工事中", pictured("crane", CLOCK, 1.45)),
  "site-manager": matter("現場監督", "不在", "巡回中", about("helmet", "megaphone", 1.5, 0.75)),
  "production-plan": matter("生産計画", "作成中", "確定", about("factory", "calendar", 1.4, 0.75)),
  "equipment-check": matter("設備の点検", "点検前", "異常なし", pictured("gear", CHECK, 1.45)),
};

export const accessTerms = {
  "read-only": matter("読み取り専用", "編集できる", "編集不可", about("pen", "lock", 1.4, 0.8)),
  "file-owner": matter("所有者", "ほかの人", "自分", about("page", "crown", 1.4, 0.8)),
  "editor-access": matter("編集者の権限", "閲覧だけ", "編集できる", about("user", "pen", 1.4, 0.8)),
  "viewer-access": matter("閲覧者の権限", "権限なし", "閲覧できる", about("user", "eye", 1.4, 0.8)),
  "admin-access": matter("管理者の権限", "一般", "管理者", about("user", "gear", 1.4, 0.8)),
  "shared-link": matter("共有リンク", "無効", "有効", about("link", "globe", 1.4, 0.8)),
  "private-link": matter("限定公開のリンク", "だれでも", "知っている人だけ", about("link", "lock", 1.4, 0.8)),
  "force-quit": matter("強制終了", "応答なし", "終了した", line("M22 9V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M2 8h20") + CROSS),
  "recent-files": matter("最近使ったファイル", "一覧なし", "表示中", pictured("folder", CLOCK)),
  "pinned-item": matter("固定した項目", "固定なし", "固定中", rect(2, 11, 20, 11, 2) + line("M6 16.5h12") + move({ y: 3 }, placedGlyph("pushpin", 12, 4, 0.95))),
};

export const skyTerms = {
  "meteor-shower": matter("流星群", "待つ", "流れた", placedGlyph("mountain", 12, 18, 1.2) + draw("M21 2l-6 6") + draw("M14 1 9 6") + draw("M7 2 2 7")),
  "space-probe": matter("探査機", "待機", "送信中", rect(9, 9, 6, 7, 1) + block(1, 10, 6, 5, 0) + block(17, 10, 6, 5, 0) + line("M12 9V6M8 6h8M7 12.5h2M15 12.5h2") + draw("M8 19c2.5 2 5.5 2 8 0") + draw("M6 21.5c3.5 2 8.5 2 12 0")),
  "zero-gravity": matter("無重力", "地上", "浮いている", move({ y: -5, r: 25, o: "12 14" }, placedGlyph("user", 12, 15, 1.4)) + hide(line("M3 22h18")) + show(dot(4, 6, 1.2), dot(20, 18, 1.2), dot(4, 19, 1))),
  "hydrogen-atom": matter("陽子と電子", "とまる", "まわる", circle(12, 12, 9) + solid("M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z") + move({ r: 180, o: "12 12" }, dot(12, 3, 2.5))),
  "concert-event": matter("演奏会", "開演前", "演奏中", about("coupon", "music", 1.4, 0.8)),
  "final-match": matter("決勝", "準決勝まで", "優勝決定", line("M3 21v-6h8V9M21 21v-6h-8M8 21v-6M16 21v-6") + placedGlyph("trophy", 12, 5, 0.9) + show(dot(3, 21, 1.5), dot(8, 21, 1.5), dot(16, 21, 1.5), dot(21, 21, 1.5))),
  "draw-game": matter("引き分け", "試合中", "同点", placedGlyph("user", 4.5, 10, 1) + placedGlyph("user", 19.5, 10, 1) + hide(line("M12 8v.01M12 14v.01")) + show(line("M10 9h4M10 13h4")) + line("M2 21h20")),
};
