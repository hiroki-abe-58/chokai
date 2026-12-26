// 件数を数字で出す印、六角形の英字、動きの緩急、式、表と分岐の操作、通貨の上げ下げ。書式は controls.mjs と同じ
import { dot, inverted, line, move } from "../parts.mjs";
import { spell } from "../lettering.mjs";
import { about, ALERT, LOWER, marked, pictured, PLUS, REDO, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);
const HEXAGON = "M12 2l9 5v10l-9 5-9-5V7Z";

// 数えるもの: 絵、名前、日本語、オフ、オン。9件を超えたら over(点3つ)を使う
const COUNTED = [
  ["bell", "bell", "通知", "未確認", "確認済み"],
  ["mail", "mail", "メール", "未読", "既読"],
  ["chat", "chat", "会話", "未読", "既読"],
  ["cart", "cart", "カートの品", "確認前", "確認済み"],
  ["handset", "missed-call", "不在着信", "折り返し前", "折り返し済み"],
];
const AMOUNTS = [...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [`${n}`, `${n}件`, marked(spell(`${n}`, 17, 17, 1.2))]), ["over", "10件以上", marked("M14 17H14.01M17 17H17.01M20 17H20.01")]];
export const unreadCounts = Object.fromEntries(
  COUNTED.flatMap(([glyph, name, ja, off, on]) => AMOUNTS.map(([key, amount, badge]) => [`${name}-count-${key}`, matter(`${ja}${amount}`, off, on, pictured(glyph, badge))])),
);

export const hexagonLetters = Object.fromEntries(
  [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((letter) => [`hexagon-letter-${letter.toLowerCase()}`, matter(`六角形に英字の${letter}`, "未選択", "選択中", inverted(HEXAGON, spell(letter, 12, 12, 1.8), "12 12"))]),
);

// 左下から右上へ進む点が、曲線の形で緩急を表す
const eased = (label, curve) => matter(label, "動く前", "動いた後", line(curve) + move({ x: 17, y: -17 }, dot(3.5, 20.5, 2.5)));
export const easings = {
  "ease-linear": eased("一定の速さで動く", "M4 20L20 4"),
  "ease-in": eased("ゆっくり動き出す", "M4 20c10 0 16-6 16-16"),
  "ease-out": eased("ゆっくり止まる", "M4 20c0-10 6-16 16-16"),
  "ease-in-out": eased("ゆっくり動き出して止まる", "M4 20c12 0 4-16 16-16"),
  "ease-steps": eased("段階で切り替わる", "M4 20h5v-5h5v-5h6V4"),
};

export const gridChores = {
  "table-export": matter("表の書き出し", "未出力", "出力済み", pictured("grid", UP)),
  "table-import": matter("表の取り込み", "取り込み前", "取り込み済み", pictured("grid", LOWER)),
  "table-link": matter("表の関連づけ", "別々", "関連づけ済み", pair("grid", "link")),
  "table-refresh": matter("表の再読み込み", "古い", "最新", pictured("grid", REDO)),
  "table-schedule": matter("表の定期更新", "手動", "定期", pair("grid", "calendar")),
  "table-share": matter("表の共有", "自分だけ", "共有中", pair("grid", "network")),
  "branch-deleted": matter("分岐の削除", "残っている", "削除済み", pair("branch", "trash")),
  "branch-conflict": matter("分岐の衝突", "衝突なし", "衝突あり", pictured("branch", ALERT)),
  "branch-create": matter("分岐を作る", "作成前", "作成済み", pictured("branch", PLUS)),
  "cherry-pick": matter("変更を選んで取り込む", "選ぶ前", "取り込み済み", pair("branch", "cherry")),
  "merge-queue": matter("取り込みの順番待ち", "待機中", "取り込み済み", pair("branch", "hourglass")),
};

const RATES = [["yen", "円"], ["dollar", "ドル"], ["euro", "ユーロ"], ["pound", "ポンド"]];
export const currencyMoves = Object.fromEntries(
  RATES.flatMap(([name, ja]) => [
    [`${name}-up`, matter(`${ja}の値上がり`, "横ばい", "上昇中", pictured(name, UP))],
    [`${name}-down`, matter(`${ja}の値下がり`, "横ばい", "下落中", pictured(name, LOWER))],
  ]),
);
