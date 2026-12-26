// 役所と制度、家の用事、農山村、理科、運動会で、まだ無かった用語。書式は controls.mjs と同じ
import { draw, filledCircle, filledRect, line, move, show } from "../parts.mjs";
import { about, ALERT, pictured, seal, SHEET } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const paper = (name, k = 0.95) => SHEET + line("M8 8h4M8 12h3") + seal(name, k);

export const publicSystems = {
  "national-pension": matter("国民年金", "未納", "納付中", about("bank", "piggy", 1.4, 0.95)),
  "national-health-insurance": matter("国民健康保険", "未加入", "加入中", about("bank", "medical", 1.4, 0.9)),
  "livelihood-support": matter("生活保護", "申請前", "受給中", about("house", "hand", 1.4, 0.95)),
  "benefit-payment": matter("給付金", "申請前", "支給済み", about("bank", "banknote", 1.4, 0.9)),
  "public-comment": matter("意見公募", "募集前", "募集中", about("bank", "chat", 1.4, 0.95)),
  ordinance: matter("条例", "検討中", "施行", paper("bank", 0.9)),
  "local-referendum": matter("住民投票", "投票前", "投票済み", about("house", "ballot", 1.4, 0.9)),
  "trash-sorting": matter("ごみの分別", "混ざっている", "分けた", about("trash", "bottle", 1.4, 0.95)),
  "bulky-waste": matter("粗大ごみ", "申し込み前", "回収済み", about("sofa", "trash", 1.4, 0.95)),
  "community-center": matter("公民館", "空き", "利用中", about("house", "couple", 1.4, 0.9)),
  "tax-office": matter("税務署", "閉庁", "開庁", about("office", "percent", 1.4, 0.95)),
  "job-center": matter("職業安定所", "閉庁", "開庁", about("office", "search", 1.4, 0.95)),
  "health-center": matter("保健所", "閉庁", "開庁", about("office", "heartbeat", 1.4, 0.95)),
  "pension-office": matter("年金事務所", "閉庁", "開庁", about("office", "umbrella", 1.4, 0.95)),
  "childbirth-allowance": matter("出産の一時金", "申請前", "支給済み", about("baby", "yen", 1.4, 0.95)),
  "moving-notice": matter("転居届", "未提出", "提出済み", paper("truck", 0.9)),
};

export const homeErrands = {
  "deep-cleaning": matter("大掃除", "これから", "片づいた", about("house", "broom", 1.4, 0.95)),
  "moth-repellent": matter("防虫剤", "未設置", "設置済み", about("kimono", "shield", 1.4, 0.95)),
  "shopping-list": matter("買い物リスト", "買う前", "買った", paper("cart", 0.9)),
  "garbage-day": matter("ごみの日", "回収日ではない", "回収日", about("calendar", "trash", 1.4, 0.95)),
  "class-reunion": matter("同窓会", "予定", "開催中", about("school", "beer", 1.4, 0.95)),
  "end-of-life-care": matter("看取り", "普段の介護", "寄り添い中", about("bed", "heart", 1.4, 0.95)),
  "house-sitting": matter("留守番", "外出中", "在宅中", about("house", "user", 1.4, 0.95)),};

export const ruralWork = {
  milking: matter("搾乳", "しぼる前", "しぼった", about("cow", "milk", 1.4, 0.95)),
  "pig-farming": matter("養豚", "準備中", "飼育中", about("pig", "house", 1.4, 0.95)),
  sawmill: matter("製材", "丸太", "板", about("saw", "tree", 1.45, 0.95)),
  irrigation: matter("用水", "止水", "通水", about("sprout", "faucet", 1.45, 0.95)),
  "crop-planning": matter("作付けの計画", "未定", "決定", about("calendar", "sprout", 1.4, 0.95)),
  "wildlife-damage": matter("鳥獣の被害", "被害なし", "被害あり", about("corn", "deer", 1.45, 0.95)),
  "seed-saving": matter("種の保存", "採る前", "保存済み", about("jar", "sprout", 1.4, 0.95)),
  "harvest-alert": matter("収穫どき", "生育中", "食べごろ", pictured("tomato", ALERT)),
};

export const labConcepts = {
  catalyst: matter("触媒", "反応が遅い", "促進中", about("testtube", "bolt", 1.45, 0.95)),
  inertia: matter("慣性", "静止", "動き続ける", line("M1 21h22") + move({ x: 9 }, filledRect(3, 9, 9, 9, 1)) + show(line("M2 11h4M2 15h6"))),
  diffraction: matter("回折", "平面の波", "広がる波", line("M3 3v18M7 3v18M12 2v7M12 15v7") + draw("M15 9a4 4 0 0 1 0 6") + draw("M17.5 5.5a9 9 0 0 1 0 13")),
  resonance: matter("共鳴", "静か", "響き合う", line("M8 21v-6M16 21v-6M5 4v6a3 3 0 0 0 6 0V4M13 4v6a3 3 0 0 0 6 0V4") + draw("M2 5v4") + draw("M22 5v4")),
  "nuclear-fusion": matter("核融合", "離れている", "融合", move({ x: 4 }, filledCircle(6, 12, 4.5)) + move({ x: -4 }, filledCircle(18, 12, 4.5)) + show(line("M12 2v2M12 20v2M4 4l1 1M20 4l-1 1M4 20l1-1M20 20l-1-1"))),
  "heat-conduction": matter("熱伝導", "冷たい", "伝わった", about("spoon", "flame", 1.45, 0.95)),
  "static-electricity": matter("静電気", "帯電なし", "帯電", about("sweater", "bolt", 1.4, 0.95)),
};

export const fieldDay = {
  "relay-baton-pass": matter("リレーの受け渡し", "走る前", "渡した", about("runner", "runner", 1.45, 0.95)),
  "sports-cheer": matter("応援団", "待機", "応援中", about("drum", "flag", 1.45, 0.95)),
  "team-roster": matter("出場選手の一覧", "未提出", "提出済み", paper("shirt", 0.95)),
  "swim-meet": matter("水泳大会", "予定", "開催中", about("swimmer", "medal", 1.45, 0.95)),
};
