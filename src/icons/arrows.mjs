// 矢印と方向。書式は controls.mjs と同じ
import { area, box, circle, disc, dot, draw, fill, hide, inverted, line, move, show, turn } from "../parts.mjs";
import { REWIND } from "../shapes.mjs";

// 端まで来ると、矢印が少し戻って壁が出る
const untilWall = (back, arrow, wall) => move(back, line(arrow)) + draw(wall);
const CARET = '<path fill="currentColor" d="M6.5 9.5h11l-5.5 6Z"/>';
// ノブの付いた扉。オンで塗られる
const doorway = (x, knob) => {
  const shape = box(x, 3.5, 7.5, 17, 1.5);
  return fill(shape + disc(knob, 12, 1.2), `${x + 3.75} 12`) + area(shape) + hide(dot(knob, 12, 1.2));
};

export const arrows = {
  // 進む・戻る
  "arrow-right": ["次へ", "続きあり", "最後", untilWall({ x: -2 }, "M4.5 12h15M13.5 6l6 6-6 6", "M21 5v14")],
  "arrow-left": ["前へ", "前あり", "先頭", untilWall({ x: 2 }, "M19.5 12h-15M10.5 6l-6 6 6 6", "M3 5v14")],
  "arrow-up": ["上へ", "途中", "一番上", untilWall({ y: 2 }, "M12 19.5v-15M6 10.5l6-6 6 6", "M5 3h14")],
  "arrow-down": ["下へ", "途中", "一番下", untilWall({ y: -2 }, "M12 4.5v15M6 13.5l6 6 6-6", "M5 21h14")],
  "arrow-up-right": ["増減", "増加", "減少", move({ r: 90 }, line("M6.5 17.5l11-11M8.5 6.5h9v9"))],
  "arrow-circle-right": ["続ける", "待機中", "続行中", inverted(disc(12, 12, 9), "M7.5 12h9M12.5 8l4 4-4 4")],
  "arrow-circle-up": ["ページ内を移動", "先頭へ", "末尾へ", circle(12, 12, 9) + move({ r: 180 }, line("M12 16.5v-9M8 11.5l4-4 4 4"))],
  "turn-right": ["曲がる方向","右折", "左折", move({ sx: -1 }, line("M6 20v-7.5a4 4 0 0 1 4-4h9M14.5 4 19 8.5 14.5 13"))],
  login: ["ログイン", "ログイン前", "ログイン済み", line("M2 12h7.5M6 8.5 9.5 12 6 15.5") + doorway(13.5, 16.6)],
  logout: ["ログアウト", "ログイン中", "ログアウト済み", doorway(3, 7.4) + line("M14 12h7.5M18 8.5l3.5 3.5-3.5 3.5")],

  // 開く・閉じる
  "chevron-right": ["下の階層を開く", "閉じている", "開いている", move({ r: 90 }, line("M9.5 6l6 6-6 6")), true],
  "chevron-left": ["前のページ", "前のページあり", "先頭のページ", untilWall({ x: 2 }, "M14.5 6l-6 6 6 6", "M5 6v12")],
  "first-page": ["端のページへ", "最初へ", "最後へ", move({ r: 180 }, line("M4.5 6v12M13 6l-6 6 6 6M19.5 6l-6 6 6 6"))],
  "chevrons-right": ["パネルを広げる", "狭い", "広い", move({ r: 180 }, line("M6 6l6 6-6 6M12 6l6 6-6 6")), true],
  "caret-down": ["選択肢を開く", "閉じている", "開いている",
    move({ r: 180 }, CARET), true],
  "caret-right": ["内訳を開く", "閉じている", "開いている", move({ r: 90 }, turn(-90, "12 12", CARET)), true],
  unfold: ["上下に広げる", "たたんでいる", "広げている",
    move({ r: 180, o: "12 6.5" }, line("M7.5 9 12 4.5 16.5 9")) + move({ r: 180, o: "12 17.5" }, line("M7.5 15l4.5 4.5 4.5-4.5")), true],

  // 動かす・並べる
  swap: ["入れ替えの向き", "左右", "上下", move({ r: 90 }, line("M4 8.5h16M16 4.5l4 4-4 4M20 15.5H4M8 11.5l-4 4 4 4"))],
  pan: ["画面を動かす", "固定", "移動中",
    line("M12 3v18M3 12h18M9.5 5.5 12 3l2.5 2.5M9.5 18.5 12 21l2.5-2.5M5.5 9.5 3 12l2.5 2.5M18.5 9.5 21 12l-2.5 2.5") + show(dot(12, 12, 3.8))],
  grip: ["つかんで並べ替え", "固定", "ドラッグ中",
    [7, 12, 17].map((y) => dot(9, y, 1.6) + dot(15, y, 1.6)).join("") + draw("M5 2.5h14") + draw("M5 21.5h14")],
  "fit-width": ["表示を合わせる", "横幅", "高さ", move({ r: 90 }, line("M3 5v14M21 5v14M6.5 12h11M9.5 9l-3 3 3 3M14.5 9l3 3-3 3"))],
  "sort-name": ["名前順", "昇順", "降順",
    move({ r: 180, o: "7 12" }, line("M7 4.5v15M3.5 16 7 19.5l3.5-3.5")) + line("M14 10.5 17 4l3 6.5M15 8.5h4M14.5 14h5l-5 6h5")],
  "enter-key": ["Enterキーの動作", "改行", "送信", move({ r: 90 }, line("M19.5 6v4.5A3.5 3.5 0 0 1 16 14H5M9 10l-4 4 4 4"))],

  // くり返す
  sync: ["同期", "未同期", "同期済み", line("M12 5a7 7 0 0 1 5 11.9M15 2l-3 3 3 3M12 19A7 7 0 0 1 7 7.1M9 16l3 3-3 3") + draw("M9.7 12.1l1.6 1.6 3-3.3")],
  reset: ["初期値に戻す", "変更あり", "初期値",
    REWIND + dot(12, 12, 1.8) + fill(disc(12, 12, 4.6))],
};
