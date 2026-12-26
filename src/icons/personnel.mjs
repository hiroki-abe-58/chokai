// 人事の用語で抜けていたもの(勤怠、採用、制度)。書式は controls.mjs と同じ
import { engraved, placedGlyph } from "../glyphs.mjs";
import { block, disc, dotted, draw, filled, filledCircle, filledRect, hide, inverted, line, move, rect, show } from "../parts.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
// 左に寄せた人。右下を空けてある
const WORKER = filledCircle(8, 6.5, 4) + line("M1.5 21v-1.5a6.5 6.5 0 0 1 7-6.5");
const seal = (name, k = 0.85) => engraved(disc(16.5, 16.5, 6), name, 16.5, 16.5, k);
const CLOCK = inverted(disc(16.5, 16.5, 6), "M16.5 13V17H19", "16.5 16.5");
const CROSS = inverted(disc(16.5, 16.5, 6), "M14.5 14.5L18.5 18.5M18.5 14.5L14.5 18.5", "16.5 16.5");
// 左下の人と、右上の吹き出し
const speaking = (mark) => filledCircle(6, 11, 3) + line("M1 22v-1a5 5 0 0 1 10 0v1") + engraved("M12 1h9a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-5l-4 3v-3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z", mark, 17, 6.5, 0.8);
const people = (y, k) => placedGlyph("user", 4.5, y, k) + placedGlyph("user", 12, y, k) + placedGlyph("user", 19.5, y, k);

export const attendance = {
  "late-arrival": matter("遅刻", "間に合った", "遅れた", placedGlyph("runner", 6.5, 7, 1.25) + CLOCK),
  "early-leave": matter("早退", "定時まで", "早めに帰る", placedGlyph("door", 6.5, 8, 1.4) + CLOCK),
  absence: matter("欠勤", "出勤", "休み", placedGlyph("chair", 7, 8, 1.4) + CROSS),
  "substitute-holiday": matter("振替休日", "申請前", "振り替えた", filledRect(2, 3, 8, 8, 1) + filledRect(14, 13, 8, 8, 1) + line("M14 5h4v4") + draw("M10 19H6v-4")),
  "direct-visit": matter("直行", "出社する", "直接向かう", placedGlyph("house", 5.5, 17.5, 1.05) + placedGlyph("office", 18.5, 6, 1.05) + hide(line("M5.5 10V5H11")) + show(line("M12 18h6.5v-5M16 15l2.5-2.5 2.5 2.5"))),
  "overtime-agreement": matter("時間外労働の協定", "未締結", "締結済み", line("M20 9V7l-5-5H4v20h7") + placedGlyph("moon", 9.5, 9, 0.9) + inverted(disc(17.5, 17.5, 5.5), "M15 17.5L17 19.5L20.5 15.5", "17.5 17.5")),
  "daily-report": matter("日報", "未提出", "提出済み", rect(4, 2, 16, 20, 2) + placedGlyph("sun", 12, 8, 0.9) + line("M8 14.5h8") + draw("M8 18h8")),
  "morning-assembly": matter("朝会", "集合前", "開催中", people(17, 0.85) + placedGlyph("sun", 12, 6, 1.15) + draw("M2 11h5") + draw("M22 11h-5")),
};

export const staffTerms = {
  "work-injury": matter("労災", "無事", "けがの届け出", placedGlyph("helmet", 8, 7, 1.5) + seal("medical", 0.75)),
  "employment-insurance": matter("雇用保険", "未加入", "加入", filled("M2 11a10 9 0 0 1 20 0Z", "12 7") + placedGlyph("user", 12, 17.5, 1.05)),
  secondment: matter("出向", "元の会社", "出向先", placedGlyph("office", 5.5, 7, 1.05) + placedGlyph("office", 18.5, 7, 1.05) + move({ x: 13 }, placedGlyph("user", 5.5, 18, 0.85)) + draw("M11 18h2")),
  "reference-check": matter("リファレンスチェック", "未確認", "確認済み", speaking("search")),
  "employee-referral": matter("社員からの推薦", "推薦前", "推薦済み", speaking("thumbsup")),
  "labor-union": matter("労働組合", "未加入", "加入", placedGlyph("flag", 12, 6, 1.2) + people(17.5, 0.85) + draw("M2 11.5h5") + draw("M22 11.5h-5")),
  "staff-retention": matter("人材の定着", "離れる", "とどまる", placedGlyph("magnet", 12, 7, 1.3) + move({ x: 2, y: -2 }, placedGlyph("user", 4.5, 18, 0.85)) + move({ x: -2, y: -2 }, placedGlyph("user", 19.5, 18, 0.85))),
  "headcount-plan": matter("要員計画", "欠員あり", "充足", placedGlyph("user", 5, 8, 1) + placedGlyph("user", 19, 8, 1) + hide(dotted("M8 13H16V22H8Z", 12)) + show(placedGlyph("user", 12, 17.5, 1))),
  "foreign-staff": matter("外国籍の人材", "候補", "在籍", WORKER + seal("globe", 0.95)),
  "staff-with-disability": matter("障害者雇用", "募集中", "在籍", WORKER + seal("wheelchair", 0.95)),
  "staff-assignment": matter("現場への配置", "配置前", "配置済み", WORKER + seal("factory", 0.85)),
  "staff-roster": matter("社員の名簿", "閉じる", "開く", rect(3, 2, 18, 20, 2) + placedGlyph("user", 8, 8, 0.65) + placedGlyph("user", 8, 16, 0.65) + draw("M13 8h4") + draw("M13 16h4") + show(block(1, 6, 3, 3, 0), block(1, 15, 3, 3, 0))),
};
