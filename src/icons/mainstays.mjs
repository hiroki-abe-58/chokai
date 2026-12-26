// 重点分野(人事、不動産、契約、撮影と動画、ペン、保存)のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { about, ALERT, CHECK, CLOCK, CROSS, LOWER, MINUS, pictured, PLUS, REDO, seal, SHEET, SWAP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const hiringPapers = {
  "resume-screening": matter("履歴書の選考", "未読", "選考中", pair("resume", "search")),
  "resume-passed": matter("書類選考の通過", "選考中", "通過", pictured("resume", CHECK)),
  "resume-declined": matter("書類選考の見送り", "選考中", "見送り", pictured("resume", CROSS)),
  "resume-update": matter("履歴書の更新", "古いまま", "更新済み", pictured("resume", REDO)),
  reorganization: matter("組織の再編", "現在の体制", "再編後", pictured("orgchart", SWAP)),
  "new-department": matter("部署の新設", "検討中", "新設", pictured("orgchart", PLUS)),
  "department-merger": matter("部署の統廃合", "存続", "廃止", pictured("orgchart", MINUS)),
  "timecard-missing": matter("打刻もれ", "打刻済み", "もれあり", pictured("timecard", ALERT)),
  "timecard-fix": matter("打刻の修正", "申請前", "修正済み", pair("timecard", "pen")),
  "timecard-approved": matter("勤怠の承認", "承認待ち", "承認済み", pictured("timecard", CHECK)),
  "payslip-delivery": matter("給与明細の配信", "配信前", "配信済み", pair("payslip", "mail")),
  "payroll-calculation": matter("給与計算", "締める前", "計算済み", pair("payslip", "calculator")),
};

export const listingWork = {
  "floorplan-change": matter("間取りの変更", "元の間取り", "変更後", pictured("floorplan", SWAP)),
  "floorplan-measure": matter("間取り図の採寸", "寸法なし", "採寸済み", pair("floorplan", "ruler")),
  "floorplan-solid": matter("間取り図の立体化", "平面", "立体", pair("floorplan", "cube")),
  "floorplan-furnish": matter("家具の配置の検討", "空室", "配置済み", pair("floorplan", "sofa")),
  "listing-new": matter("新着の物件", "掲載前", "掲載中", pictured("salesign", PLUS)),
  "listing-sold": matter("成約した物件", "募集中", "成約", pictured("salesign", CHECK)),
  "listing-price-cut": matter("物件の値下げ", "元の価格", "値下げ後", pictured("salesign", LOWER)),
  "listing-closed": matter("募集の終了", "募集中", "募集終了", pictured("salesign", CROSS)),
  redevelopment: matter("再開発", "計画中", "工事中", pair("office", "crane")),
};

export const dealTerms = {
  counterparty: matter("契約の相手方", "未登録", "登録済み", pair("user", "agreement")),
  "private-settlement": matter("示談", "協議中", "成立", pair("agreement", "yen")),
  "proxy-approval": matter("代理の承認", "本人が承認", "代理が承認", pair("stamp", "family")),
};

export const cameraKit = {
  "lens-change": matter("レンズの交換", "付けたまま", "交換後", pictured("lens", SWAP)),
  "lens-dust": matter("レンズのほこり取り", "汚れあり", "掃除済み", pair("lens", "brush")),
  "lens-fogging": matter("レンズの結露", "くもりなし", "くもった", pair("lens", "drop")),
  "flash-charging": matter("ストロボの充電待ち", "発光できない", "充電完了", pair("flashunit", "bolt")),
  "flash-wireless": matter("ストロボの無線発光", "有線", "無線", pair("flashunit", "wifi")),
  "content-provenance": matter("画像の来歴の情報", "記録なし", "記録あり", pair("picture", "key")),
  "loop-clip": matter("くり返す短い動画", "一度だけ", "くり返す", pictured("filmstrip", REDO)),
  "rough-cut": matter("仮の編集", "素材のまま", "仮につないだ", pair("filmstrip", "scissors")),
  "film-archive": matter("フィルムの保管", "棚の外", "保管中", pair("filmstrip", "box")),
};

export const inkWork = {
  "nib-width": matter("ペン先の太さ", "未設定", "設定済み", pair("nib", "ruler")),
  inking: matter("ペン入れ", "下描きのまま", "ペン入れ済み", SHEET + seal("nib", 0.95)),
  "rough-sketch": matter("下描き", "白紙", "下描き済み", SHEET + seal("crayon", 0.95)),
  "paint-color-match": matter("塗料の色合わせ", "未調整", "調整済み", pair("paintcan", "dropper")),
  "paint-drying": matter("塗装の乾燥待ち", "塗りたて", "乾いた", pictured("paintcan", CLOCK)),
  "sheet-to-table": matter("文章を表に変換", "文章のまま", "表にした", SHEET + seal("grid", 0.95)),
};

export const patrolWords = {
  "night-patrol": matter("夜間の巡回", "待機中", "巡回中", pair("policecar", "moon")),
  "medkit-expired": matter("救急箱の期限切れ", "期限内", "期限切れ", pictured("medkit", CLOCK)),
  "cup-refill": matter("飲み物のおかわり", "一杯目", "おかわり", pictured("papercup", REDO)),
  "hot-drink-caution": matter("熱い飲み物に注意", "冷めている", "熱い", pictured("papercup", ALERT)),};
