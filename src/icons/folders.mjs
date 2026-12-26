// ファイルとフォルダ。書式は controls.mjs と同じ
import {
  block, box, carved, disc, dotted, draw, drawArea, erase, fill, filled, fiveStar, heart, hide, inverted, knockout, line, move, outline, rect, solid,
} from "../parts.mjs";
import { CORNER_LENS, CORNER_LOCK, CORNER_PEN, lockMark, PAGE } from "../shapes.mjs";

const FOLDER = "M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z";
const PDF = "M3.4 14.5H6a2 2 0 0 1 0 4H5v2H3.4ZM5 16v1h.9a.5.5 0 0 0 0-1ZM9.4 14.5h2a3 3 0 0 1 0 6h-2ZM11 16.1v2.8h.4a1.4 1.4 0 0 0 0-2.8ZM16 14.5h4.4v1.6h-2.8v.8H20v1.6h-2.4v2H16Z";

// 角を折った紙。オンで塗られ、中の線 d や塗りの印 mark が白抜きになる
const SHEET = "M6.5 3h6v4.5a2 2 0 0 0 2 2H19V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z";
const FOLDED = PAGE + line("M14 3v5h5");
const sheet = (d) => fill(SHEET + outline(d)) + FOLDED + hide(line(d));
const marked = (mark) => fill(SHEET + mark) + FOLDED + hide(solid(mark));
const CELLS = [11.5, 15.3].flatMap((y) => [7.5, 12.3].map((x) => box(x, y, 3.7, 2.7, 0.5))).join("");
// 右下に別の印を置くために角を欠いた紙。下辺の終わりの x を続けて書く
const CUT_PAGE = "M19 9V8l-5-5H6.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2H";
const ZONE = box(3, 3, 18, 18, 2);
const smallFolder =(x, y) => filled(`M${x} ${y}h2.5l1 1.2H${x + 7.5}v4.8H${x}Z`, `${x + 4} ${y + 3}`);

export const folders = {
  // フォルダ
  folder: ["フォルダを開く", "閉じている", "開いている",
    line("M18 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2") + erase("M20 9.5V17a2 2 0 0 1-2 2") +
    drawArea("M4 18.6l2.8-6.3a1 1 0 0 1 .9-.6h13a.8.8 0 0 1 .7 1.1L19 18.4a1 1 0 0 1-.9.6"), true],
  "folder-plus": ["新しいフォルダ", "作成前", "作成済み", inverted(FOLDER, "M12 10.2v6M9 13.2h6")],
  "folder-minus": ["フォルダから外す", "追加済み", "解除済み", inverted(FOLDER, "M9 13.2h6")],
  "folder-check": ["フォルダを確認", "未確認", "確認済み", inverted(FOLDER, "M9 13.2l2.2 2.2 3.9-4.2")],
  "folder-x": ["フォルダを削除", "削除前", "削除済み", inverted(FOLDER, "M10 11.2l4 4M14 11.2l-4 4")],
  "folder-down": ["フォルダに移動", "移動前", "移動済み", inverted(FOLDER, "M12 10v6M9.5 13.5 12 16l2.5-2.5")],
  "folder-shared": ["共有フォルダ", "自分だけ", "共有中", knockout(FOLDER, `${disc(12, 11.3, 1.9)}M8.2 17a3.8 3.8 0 0 1 7.6 0Z`)],
  "folder-lock": ["フォルダの保護", "保護なし", "保護中", carved(FOLDER, ...lockMark(12.2), "12 13")],
  "folder-search": ["フォルダ内を検索", "検索前", "検索中", inverted(FOLDER, "M13.1 14.4a2.5 2.5 0 0 1-3.5-3.5 2.5 2.5 0 0 1 3.5 3.5l2 2", "12 13")],
  "folder-star": ["重要なフォルダ", "通常", "重要", knockout(FOLDER, fiveStar(12, 13.4, 3.9), "12 13")],
  "folder-heart": ["お気に入りのフォルダ", "未登録", "登録済み", knockout(FOLDER, heart(12, 13.3, 3.6), "12 13")],
  "folder-cloud": ["クラウドのフォルダ", "未同期", "同期済み",
    knockout(FOLDER, "M9.6 16.5a2.3 2.3 0 0 1-.3-4.6 3.1 3.1 0 0 1 5.9.7 2 2 0 0 1-.2 3.9Z", "12 14")],
  "folder-code": ["ソースコードのフォルダ", "閉じている", "表示中", inverted(FOLDER, "M9.7 10.8l-2.4 2.4 2.4 2.4M14.3 10.8l2.4 2.4-2.4 2.4", "12 13")],
  "folder-image": ["画像フォルダ", "閉じている", "表示中", inverted(FOLDER, "M6.5 16.2l3.7-4.4 2.8 3 1.6-1.6 2.9 3", "12 14")],
  "folder-video": ["動画フォルダ", "閉じている", "表示中", knockout(FOLDER, "M10.2 10.2v6.2l5.2-3.1Z", "12 13")],
  "folder-warning": ["問題のあるフォルダ", "正常", "要確認", inverted(FOLDER, "M12 10v3M12 16.2h.01", "12 13")],
  "folder-tree": ["フォルダの階層", "閉じている", "展開中", line("M6 9v9.3h7.5M6 11h7.5") + smallFolder(2.5, 2.7) + smallFolder(13.5, 7.5) + smallFolder(13.5, 15.2)],

  // ファイル
  file: ["ファイル", "未選択", "選択中", fill(SHEET) + FOLDED],
  files: ["複数のファイル", "未選択", "選択中",
    filled("M5 7.5h6.5l4 4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2Z", "9 15") + line("M8 3.5h7.5l5 5V15a2 2 0 0 1-1.5 1.9")],
  "file-text": ["文書", "閉じている", "表示中", sheet("M8.5 13H15M8.5 17h4.5")],
  "file-plus": ["新しいファイル", "作成前", "作成済み", sheet("M11.8 12v6M8.8 15h6")],
  "file-minus": ["ファイルを外す", "追加済み", "解除済み", sheet("M8.8 15h6")],
  "file-check": ["ファイルを確認", "未確認", "確認済み", sheet("M8.7 15.2l2.2 2.2 4-4.4")],
  "file-x": ["ファイルを却下", "未処理", "却下済み", sheet("M9.6 12.9l4.4 4.4M14 12.9l-4.4 4.4")],
  "file-question": ["不明なファイル", "形式不明", "確認中", sheet("M9.8 12.8a2 2 0 1 1 2.9 1.8A1.6 1.6 0 0 0 11.8 16M11.8 18.5h.01")],
  "file-star": ["重要なファイル", "通常", "重要", marked(fiveStar(11.8, 15, 3.9))],
  "file-transfer": ["ファイルの送受信", "送信", "受信", FOLDED + move({ r: 180, o: "11.8 14.7" }, line("M11.8 18v-6.5M9 14.2l2.8-2.8 2.8 2.8"))],
  "file-download": ["ファイルを保存", "未保存", "保存済み", sheet("M11.8 11.5v6M9.3 15l2.5 2.5 2.5-2.5")],
  "file-search": ["文書内を検索", "検索前", "検索中", line(`${CUT_PAGE}11`) + CORNER_LENS],
  "file-edit": ["文書を編集", "閲覧のみ", "編集中", line(`${CUT_PAGE}9.5`) + CORNER_PEN],
  "file-lock": ["文書の保護", "保護なし", "保護中", line(`${CUT_PAGE}9.5`) + CORNER_LOCK],
  "file-diff": ["差分ファイル", "閉じている", "表示中", sheet("M11.8 11v4.4M9.6 13.2H14M9.6 18H14")],

  // ファイルの種類
  "file-code": ["コードファイル", "閉じている", "表示中", sheet("M9.8 12.5 7.6 15l2.2 2.5M13.7 12.5l2.2 2.5-2.2 2.5")],
  "file-json": ["設定ファイル", "閉じている", "表示中",
    sheet("M10.3 12A1.3 1.3 0 0 0 9 13.3v.7l-1 1 1 1v.7a1.3 1.3 0 0 0 1.3 1.3M13.3 12a1.3 1.3 0 0 1 1.3 1.3v.7l1 1-1 1v.7a1.3 1.3 0 0 1-1.3 1.3")],
  "file-image": ["画像ファイル", "未選択", "選択中", sheet("M7.6 17.6l3-3.4 2.3 2.4 1.2-1.1 1.8 2")],
  "file-audio": ["音声ファイル", "未選択", "選択中", sheet("M8.3 14v2.6M11.8 12v6.6M15.3 14v2.6")],
  "file-video": ["動画ファイル", "未選択", "選択中", marked("M9.6 11.8v6.4l5.2-3.2Z")],
  "file-3d": ["3Dファイル", "未選択", "選択中", sheet("M11.8 11.5l3.5 2v3.6l-3.5 2-3.5-2v-3.6ZM8.3 13.5l3.5 2 3.5-2M11.8 15.5v3.6")],
  "file-table": ["表計算ファイル", "閉じている", "表示中", marked(CELLS)],
  "file-chart": ["報告書", "閉じている", "表示中", sheet("M8.3 17.8v-2.5M11.8 17.8v-5.5M15.3 17.8v-4")],
  "file-pdf": ["PDFに書き出す", "未出力", "出力済み",
    line("M5 11V5a2 2 0 0 1 2-2h7l5 5v3M14 3v5h5") + hide(solid(PDF)) + fill(box(1.5, 12.7, 21, 9.3, 1.5) + PDF, "12 17.4")],
  zip: ["圧縮ファイルを展開", "圧縮済み", "展開済み",
    rect(4.5, 2.5, 15, 19, 2) + move({ y: 11.6 }, block(9.8, 4.7, 4.4, 3.2, 1)) +
    move({ x: -1.8, y: -3.4 }, ...[8.4, 11.8, 15.2].map((y) => block(10.2, y, 2.4, 1.7, 0.4))) +
    move({ x: 1.8, y: -3.4 }, ...[10.1, 13.5, 16.9].map((y) => block(11.4, y, 2.4, 1.7, 0.4)))],

  // 受け渡し
  "drop-zone": ["ここにドロップ", "待機中", "受け付け中",
    dotted(ZONE, 20) + draw(ZONE) + move({ y: 1.5 }, line("M12 7v8.5M8.5 12l3.5 3.5 3.5-3.5"))],
  shredder: ["シュレッダー", "待機中", "裁断中",
    line("M7 9.5v-5A1.5 1.5 0 0 1 8.5 3h5L17 6.5v3") + rect(3, 9.5, 18, 4.5, 1.2) + draw("M7 14v6.5") + draw("M10.3 14v5") + draw("M13.7 14v6.5") + draw("M17 14v5")],
};
