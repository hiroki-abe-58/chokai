// 地形、町のもの、田畑と海の仕事、水辺の道具、操作の補助。書式は controls.mjs と同じ
import { box, circle, disc, dot, draw, filled, filledCircle, filledRect, hide, inverted, knockout, line, move, rect, show, solid } from "../parts.mjs";

const WAVES = line("M2 21q2-2 4 0t4 0 4 0 4 0 4 0");

export const landscapes = {
  dune: ["砂丘", "昼", "夕暮れ", circle(6, 6, 2.5) + filled("M2 20c6 0 8-9 13-12 0 5 3 9 7 12Z", "13 16")],
  "volcanic-island": ["火山島", "休止中", "噴煙", filled("M5 16l5-8h4l5 8Z", "12 13") + draw("M12 5c0-2 2-1 2-3") + WAVES],
  "rock-arch": ["海のアーチ岩", "干潮", "満潮", filled("M3 17V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v9h-5v-4a4 4 0 0 0-8 0v4Z", "12 7") + WAVES],
  "arch-bridge": ["石のアーチ橋", "通行止め", "通行できる", filled("M2 6h20v13h-3a7 7 0 0 0-14 0H2Z", "12 9") + line("M8 22h8")],
};

export const townObjects = {
  "town-hall": ["役場", "閉庁", "開庁", line("M12 7V2h4v2h-4") + inverted("M2 21V11h6V7h8v4h6v10Z", "M12 21V16M6 15H6.01M18 15H18.01M12 11H12.01", "12 14")],
  "town-board": ["町内の掲示板", "掲示なし", "掲示あり", filled("M2 7l10-5 10 5Z", "12 5") + rect(4, 7, 16, 10, 1) + line("M6 17v5M18 17v5") + show(solid("M7 10h4v5H7ZM13 10h4v3h-4Z"))],
  "offertory-box": ["さい銭箱", "お参り前", "お参り後", move({ y: 3 }, dot(12, 4, 2.5)) + inverted(box(2, 10, 20, 11, 1), "M7 14V17M12 14V17M17 14V17", "12 15.5")],
};

export const harvestWork = {
  "egg-tray": ["卵のトレー", "空", "いっぱい", line("M2 14h20l-2 7H4Z") + [5.5, 12, 18.5].map((x) => filled(`M${x - 2} 14v-3a2 4 0 0 1 4 0v3Z`, `${x} 11`)).join("")],
  "fruit-basket": ["果物かご", "空", "収穫済み", line("M4 12a8 9 0 0 1 16 0") + inverted("M2 12h20l-2 9H4Z", "M8 15V18M12 15V18M16 15V18", "12 16") + show(solid(disc(9, 9, 2) + disc(15, 9, 2) + disc(12, 7.5, 1.5)))],
};

export const waterGear = {
  "paddle-board": ["パドルボード", "準備", "水上", filled("M8 2c4 3 5 6 5 10s-1 7-5 10c-4-3-5-6-5-10s1-7 5-10Z", "8 12") + line("M19 2v13") + filledRect(17, 15, 4, 7, 2)],
  "kayak-paddle": ["カヤックのパドル", "休む", "こぐ", move({ r: 90, o: "12 12" }, line("M8 16l8-8") + filled("M3 21c-1-3 0-5 3-7l4 4c-2 3-4 4-7 3Z", "5 19") + filled("M21 3c1 3 0 5-3 7l-4-4c2-3 4-4 7-3Z", "19 5"))],
  "fishing-lure": ["ルアー", "箱の中", "投げた", filled("M3 9c4-5 11-5 15 0-4 5-11 5-15 0Z", "10 9") + dot(7, 8.5, 1) + line("M18 9l4-3v6ZM8 13v4a2 2 0 0 1-4 0M14 13v4a2 2 0 0 1-4 0")],
};

export const accessModes = {
  "text-spacing": ["文字の間隔", "標準", "広い", line("M6 21h12") + move({ x: -2 }, line("M5 15l3-10 3 10M6 12h4")) + move({ x: 2 }, line("M14 5h3a2.5 2.5 0 0 1 0 5h-3M14 5v10h4a2.5 2.5 0 0 0 0-5"))],
  "underline-links": ["リンクに下線", "なし", "あり", line("M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 9a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1") + draw("M3 22h18")],
  "sticky-keys": ["キーの固定", "使わない", "使う", rect(2, 2, 20, 20, 3) + knockout(box(6, 6, 12, 12, 1), "M12 8l4 4h-3v4h-2v-4H8Z", "12 12")],
  "reading-guide": ["読む行を示す", "使わない", "使う", line("M4 4h16M4 20h16") + filledRect(2, 8, 20, 8, 1.5)],
  "magnifier-window": ["拡大鏡の窓", "使わない", "使う", line("M10 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3M2 8h20M18 18l4 4") + filledCircle(15, 15, 4)],
  "mono-audio": ["左右を同じ音に", "左右別", "同じ音", line("M4 14v-2a8 8 0 0 1 16 0v2") + filledRect(2, 14, 5, 7, 1.5) + filledRect(17, 14, 5, 7, 1.5) + draw("M10 17h4")],
  "pause-animations": ["動く絵を止める", "動く", "止める", line("M2 7h2M2 12h2M2 17h2") + rect(7, 4, 15, 16, 2) + hide(solid("M12 8l6 4-6 4Z")) + show(solid("M11 8h2.5v8H11ZM15.5 8H18v8h-2.5Z"))],
  "simple-layout": ["簡単な画面", "標準", "簡単", rect(2, 3, 20, 18, 2) + hide(line("M6 8h4M6 12h4M6 16h4M14 8h4M14 12h4M14 16h4")) + show(solid(box(6, 7, 12, 4, 1) + box(6, 13, 12, 4, 1)))],
};
