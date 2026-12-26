// 育児、ペットの世話、供養、情報基盤の運用で抜けていた用語。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { disc, dot, draw, filled, filledCircle, filledRect, line, rect, show } from "../parts.mjs";
import { about, CHECK, CROSS, LOWER, pictured, seal } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
// 右下を空けた手帳
const NOTEBOOK = line("M20 9V4a2 2 0 0 0-2-2H4v20h7M8 2v20");

export const childcareTerms = {
  "baby-bedtime": matter("赤ちゃんの寝かしつけ", "起きている", "眠った", about("baby", "moon", 1.4, 0.85)),
  "diaper-change": matter("おむつ替え", "替える前", "替えた", filled("M2 5h20v4c-4 0-7 4-7 9H9c0-5-3-9-7-9Z", "12 9") + draw("M9 22h6")),
  "temperature-check": matter("検温", "測る前", "平熱", pictured("thermometer", CHECK)),
  "maternity-handbook": matter("母子手帳", "交付前", "交付済み", NOTEBOOK + seal("baby", 0.75)),
  "school-pickup": matter("子どもの送り迎え", "迎えに行く前", "合流", about("car", "baby", 1.4, 0.75)),
  "pocket-money": matter("お小遣い", "渡す前", "渡した", about("piggy", "yen", 1.4, 0.8)),
  "cram-school": matter("学習塾", "通う前", "通塾中", about("book", "pen", 1.4, 0.8)),
  "exam-prep": matter("受験勉強", "開始前", "追い込み", about("book", "flame", 1.4, 0.8)),
  "personal-alarm": matter("防犯ブザー", "待機", "鳴動", filledCircle(12, 15, 6) + line("M12 9V6M9 2h6v4H9Z") + draw("M3 11c-1.5 2.5-1.5 5.5 0 8") + draw("M21 11c1.5 2.5 1.5 5.5 0 8")),
  "school-route": matter("通学路", "未確認", "確認済み", placedGlyph("backpack", 6, 6.5, 1.2) + placedGlyph("school", 18, 17.5, 1.15) + line("M13 5h5v5") + draw("M11 19H6v-5")),
};

export const petCare = {
  "pet-feeding": matter("ペットの餌やり", "空の器", "ごはん", placedGlyph("paw", 12, 5, 1) + filled("M4 15h16l2 7H2Z", "12 19") + show(dot(8, 12.5, 1.5), dot(12, 12, 1.5), dot(16, 12.5, 1.5))),
  "water-change": matter("水槽の水替え", "汚れた水", "きれいな水", about("fish", "drop", 1.4, 0.85)),
  "cat-scratching": matter("猫の爪とぎ", "手つかず", "使用中", filledRect(15, 2, 6, 17, 1) + line("M12 22h11") + placedGlyph("cat", 6, 9, 1.15) + draw("M2 19h8")),
  "pet-tag": matter("ペットの迷子札", "未装着", "装着済み", line("M3 2c2 4 5 5.5 9 5.5s7-1.5 9-5.5") + engraved(disc(12, 15, 7.5), "paw", 12, 15, 1)),
  "pet-vaccine": matter("ペットのワクチン", "接種前", "接種済み", about("paw", "syringe", 1.5, 0.8)),
  "pet-training": matter("犬のしつけ", "練習中", "できた", about("dog", "bone", 1.45, 0.8)),
  "pet-adoption": matter("里親", "募集中", "家族に決定", about("dog", "house", 1.45, 0.8)),
  "pet-hotel": matter("ペットホテル", "空きあり", "宿泊中", about("bed", "paw", 1.4, 0.8)),
  "pet-dental": matter("ペットの歯みがき", "磨く前", "磨いた", about("dog", "toothbrush", 1.45, 0.8)),
  "flea-care": matter("ノミとダニの予防", "予防前", "予防済み", about("cat", "shield", 1.45, 0.8)),
  "pet-record": matter("ペットの健康手帳", "未記入", "記入済み", NOTEBOOK + seal("paw", 0.85)),
};

export const memorials = {
  "memorial-service": matter("供養", "祈る前", "供養した", about("candle", "flower", 1.45, 0.9)),
  "ward-off-evil": matter("厄除け", "受ける前", "祓った", about("shrine", "shield", 1.4, 0.8)),
};

export const platformTerms = {
  "system-recovery": matter("障害からの復旧", "停止中", "復旧", pictured("server", CHECK)),
  "system-outage": matter("サーバーの停止", "稼働中", "停止", pictured("server", CROSS)),
  "server-maintenance": matter("サーバーの保守", "通常", "保守中", about("server", "wrench", 1.4, 0.8)),
  "redundant-servers": matter("冗長構成", "1台", "2台", placedGlyph("server", 5.5, 8, 1.05) + show(placedGlyph("server", 18.5, 8, 1.05)) + line("M5.5 17v4h4") + draw("M9.5 21h9v-4")),
  "key-management": matter("鍵の管理", "未登録", "保管中", about("safe", "key", 1.4, 0.8)),
  "code-coverage": matter("テストの網羅率", "低い", "高い", placedGlyph("code", 12, 7, 1.2) + rect(1.5, 15, 21, 7, 2) + line("M5 18.5h2") + draw("M5 18.5h14")),
  "nightly-build": matter("夜間のビルド", "予定", "完了", about("hammer", "moon", 1.4, 0.85)),
  "backup-restore": matter("控えからの復元", "控えのみ", "復元済み", pictured("database", LOWER)),
};
