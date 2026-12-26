// 画面のタブ、窓、部品の並び。書式は controls.mjs と同じ
import { box, circle, draw, erase, filled, filledCircle, filledRect, fiveStar, hide, inverted, knockout, line, move, rect } from "../parts.mjs";

const TAB_SHAPE = "M4 20V8A3 3 0 0 1 7 5H17A3 3 0 0 1 20 8V20Z";
const TAB = line("M2 20h20M4 20V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v12");
const tab = (label, off, on, body) => [label, off, on, TAB + body];
export const tabKinds = {
  "tab-new": ["タブを開く", "開く前", "開いた", line("M2 20h20") + inverted(TAB_SHAPE, "M12 9v7M8.5 12.5h7", "12 13")],
  "tab-close": ["タブを閉じる", "開いている", "閉じた", line("M2 20h20") + inverted(TAB_SHAPE, "M9.5 10l5 5M14.5 10l-5 5", "12 13")],
  "tab-pin": tab("タブを固定", "固定なし", "固定中", line("M12 15v2") + filled("M9 9h6v3l1 3H8l1-3Z", "12 12")),
  "tab-mute": tab("タブの音を消す", "音あり", "消音", filled("M7 11h2l3-3v8l-3-3H7Z", "10 12") + hide(line("M15 10c1 1 1 3 0 4")) + draw("M15 10l3 3M18 10l-3 3")),
  "tab-star": ["お気に入りのタブ", "未登録", "登録済み", line("M2 20h20") + knockout(TAB_SHAPE, fiveStar(12, 12.8, 4.5), "12 13")],
  "tab-duplicate": ["タブを複製", "ひとつ", "ふたつ", line("M2 21h20M8 21v-9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9") + move({ x: -1, y: -1 }, line("M4 17V7a3 3 0 0 1 3-3h7"))],
  "tab-group": ["タブをまとめる", "ばらばら", "まとめた", line("M2 14h20") + filledRect(3, 7, 4, 7, 1) + filledRect(11, 7, 4, 7, 1) + line("M19 14V8a1 1 0 0 1 1-1h2") + draw("M3 19h12")],
};

const SCREEN = rect(2, 3, 20, 18, 2);
export const windowKinds = {
  "window-resize": ["窓の大きさ変更", "小さい", "大きい", move({ s: 1.4, o: "3 3" }, rect(3, 3, 11, 9, 1.5)) + line("M21 15v6h-6M21 21l-3-3")],
  "window-snap": ["窓を端に寄せる", "中央", "端に固定", SCREEN + move({ x: -4 }, filledRect(9, 7, 6, 10, 1))],
  "theater-mode": ["映画館表示", "通常", "横いっぱい", line("M6 3h12M6 21h12") + knockout(box(2, 7, 20, 10, 1.5), "M10 9l5 3-5 3Z", "12 12")],
  "mini-player": ["小さく再生", "通常", "小窓", line("M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4") + filledRect(13, 13, 9, 7, 1.5) + line("M6 8h4")],
  "master-detail": ["一覧と詳細", "一覧だけ", "詳細も表示", SCREEN + line("M9 3v18M5 7h1M5 11h1M5 15h1") + filledRect(12, 7, 7, 5, 0.5) + draw("M12 16h7")],
  "bento-grid": ["大小の枠の並び", "均等", "強調あり", filledRect(2, 3, 11, 10, 1.5) + rect(16, 3, 6, 5, 1) + rect(16, 11, 6, 10, 1) + rect(2, 16, 11, 5, 1)],
  "masonry-grid": ["高さ違いの並び", "読み込み前", "表示済み", filledRect(2, 2, 8, 12, 1) + filledRect(14, 2, 8, 6, 1) + line("M2 22v-5h8v5M14 22V11h8v11")],
  "sticky-footer": ["下に固定する欄", "流れる", "固定中", SCREEN + line("M6 7h12M6 11h8") + filled("M2 15h20v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z", "12 18")],
  "split-pane": ["境目を動かす", "半分", "広げた", SCREEN + move({ x: -4 }, line("M14 3v18")) + line("M18 10l2 2-2 2")],
};

export const surfaceParts = {
  "empty-state": ["何もない画面", "空", "追加済み", rect(4, 9, 16, 12, 2) + line("M4 14h5l1 2h4l1-2h5") + erase("M12 2v3M6 3l1 2M18 3l-1 2") + draw("M12 2v4")],
  "hover-card": ["重ねて出る説明", "隠れている", "表示中", line("M3 20h8") + filled("M8 3h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-8l-3 3v-3H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "14 8")],
  "wizard-steps": ["順に進む画面", "最初", "完了", line("M6 6h4M14 6h4") + filledCircle(4, 6, 2) + circle(12, 6, 2) + filledCircle(20, 6, 2) + rect(3, 12, 18, 9, 1.5) + draw("M9 16l2 2 4-4")],
  "toast-stack": ["知らせの重なり", "1件", "複数", filledRect(3, 13, 18, 7, 2) + line("M5 9h14") + draw("M7 5h10")],
  "badge-count": ["件数の印", "なし", "未読あり", line("M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8") + filledCircle(18, 6, 3.5)],
  "signature-pad": ["手書き署名の欄", "未署名", "署名済み", rect(2, 4, 20, 16, 2) + line("M5 16h2M10 16h9") + draw("M6 12c2-6 4-5 3-1s2 2 3 0 2 1 5-1")],
  "color-input": ["色の入力欄", "未選択", "選択済み", rect(2, 6, 20, 12, 2) + filledRect(5, 9, 6, 6, 1) + line("M15 12h3")],
  "file-dropzone": ["ファイルを落とす枠", "待機中", "受け取り中", line("M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M12 3h.01M12 21h.01M3 12h.01M21 12h.01") + filled("M8 7h5l3 3v7H8Z", "12 12")],
  "scroll-hint": ["下に続きがある合図", "続きあり", "読み終えた", rect(4, 2, 16, 13, 2) + line("M8 6h8M8 10h5") + move({ y: 2 }, line("M8 18l4 3 4-3"))],
  "keyboard-hint": ["キー操作の案内", "非表示", "表示", filledRect(2, 7, 9, 10, 2) + line("M14 12h2M15 11v2") + rect(18, 7, 4, 10, 1.5)],
  "press-and-hold": ["押し続ける操作", "押す前", "押している", filledCircle(12, 12, 3) + line("M12 3a9 9 0 0 1 9 9") + draw("M21 12a9 9 0 1 1-9-9")],
};
