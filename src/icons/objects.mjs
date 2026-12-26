// 暮らしの中の具体的な物。書式は controls.mjs と同じ
import {
  circle, disc, dot, draw, fill, filled, filledCircle, filledRect, heart, inverted, knockout, line, move, rect, ring, turn,
} from "../parts.mjs";

const thing = (label, body, off = "使用前", on = "使用中") => [label, off, on, body];

export const roomObjects = {
  "bar-stool": thing("カウンター椅子", filledRect(5, 3, 14, 4, 2) + line("M8 7 5 22M16 7l3 15M7 15h10"), "空席", "着席"),
  "book-end": thing("ブックエンド", line("M3 4v17h18") + filledRect(6, 6, 4, 15, 0.5) + filledRect(10, 9, 4, 12, 0.5) + line("M15 10l4 11")),
  "dog-bone": thing("犬の骨", turn(-30, "12 12", filled("M7 10a3 3 0 1 0-4 2 3 3 0 1 0 4 2h10a3 3 0 1 0 4-2 3 3 0 1 0-4-2Z", "12 12"))),
  "ice-bucket": thing("アイスペール", filled("M4 9h16l-2 12H6Z", "12 15") + line("M4 11C4 1 20 1 20 11") + line("M9 9V7h4v2"), "空", "氷入り"),
  "ice-cube": thing("角氷", inverted("M12 2l9 5v10l-9 5-9-5V7Z", "M7 9l5 3 5-3M12 12v6", "12 12"), "溶けた", "冷えている"),
  "jewelry-box": thing("宝石箱", line("M3 11h18v10H3ZM3 11l3-4h12l3 4") + filled("M12 13l3 3-3 3-3-3Z", "12 16") + draw("M8 4 7 2") + draw("M12 4V2") + draw("M16 4l1-2"), "閉じる", "開く"),
  keychain: thing("キーホルダー", circle(12, 6, 4) + line("M12 10v3") + filled("M12 22l-5-5a3 3 0 0 1 5-4 3 3 0 0 1 5 4Z", "12 17")),
  "kitchen-sink": thing("流し台", line("M2 12h20M8 12V6a3 3 0 0 1 6 0v1") + filled("M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z", "12 16") + draw("M14 9.5v.01"), "止水", "出水中"),
  mannequin: thing("マネキン", circle(12, 4, 2) + filled("M7 8h10l-1 5 1 4H7l1-4Z", "12 12") + line("M12 17v5M8 22h8"), "片付ける", "展示中"),
  "music-box": thing("オルゴール", line("M3 11h18v10H3ZM21 15h2v-3") + filledCircle(9, 16, 2) + line("M11 16v-4") + draw("M7 7V5") + draw("M12 7V3") + draw("M17 7V5"), "停止", "再生中"),
  nightstand: thing("ナイトテーブル", line("M4 11h16v10H4ZM4 16h16M11 13.5h2M11 18.5h2M12 11V8") + filled("M9 3h6l2 5H7Z", "12 5.5"), "消灯", "点灯"),
  "paper-bag": thing("紙袋", inverted("M5 7h14v15H5Z", "M9 12h6M9 16h6", "12 14") + line("M9 7V5a3 3 0 0 1 6 0v2"), "空", "入っている"),
  "paper-cup": thing("紙コップ", inverted("M5 5h14l-2 17H7Z", "M8 11h8M9 16h6", "12 13") + line("M4 5h16")),
  "soap-dish": thing("石けん置き", filled("M6 12a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4Z", "12 10") + line("M2 13h20l-3 6H5Z") + draw("M7 4v.01") + draw("M12 3v.01") + draw("M16 5v.01")),
  "towel-rack": thing("タオル掛け", line("M2 4v4M22 4v4M2 6h20") + inverted("M7 6h10v15H7Z", "M7 16h10", "12 12"), "空", "掛けてある"),
  whiteboard: thing("ホワイトボード", line("M3 3h18v13H3ZM8 16l-3 6M16 16l3 6") + draw("M7 8h6") + draw("M7 12h9"), "消した", "書いてある"),
  "zipper-bag": thing("ジッパー袋", line("M4 3h16v4H4Z") + filled("M4 7h16v14H4Z", "12 14") + line("M15 3v4"), "空", "入っている"),
};

export const kitchenObjects = {
  "grill-table": thing("バーベキュー台", filled("M3 8h18a9 7 0 0 1-18 0Z", "12 11") + line("M8 14 5 22M16 14l3 8") + draw("M9 5c-1-1 1-2 0-3") + draw("M15 5c-1-1 1-2 0-3"), "消火", "焼いている"),
  "cocktail-shaker": thing("シェイカー", move({ y: -1 }, line("M10 4V2h4v2M8 9l1-5h6l1 5Z")) + filled("M6 11h12l-2 11H8Z", "12 16"), "準備中", "シェイク中"),
  "cookie-jar": thing("クッキーの瓶", line("M7 3h10v4H7Z") + inverted("M5 9h14v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z", "M9 13h.01M14 14h.01M10 18h.01M15 18h.01", "12 15"), "空", "いっぱい"),
  corkscrew: thing("コルク抜き", filledRect(4, 2, 16, 4, 2) + line("M12 6v4M9 10h6l-6 3h6l-6 3h6l-6 3h4")),
  cupboard: thing("食器棚", line("M3 2h18v20H3ZM3 12h18M12 12v10") + filled("M7 5h4v4H7Z", "9 7") + filled("M14 5h4a2 2 0 0 1-4 3Z", "16 7") + dot(9.5, 17, 1) + dot(14.5, 17, 1), "空", "収納済み"),
  "dish-rack": thing("水切りかご", line("M2 13h20l-2 8H4Z") + filled("M5 13a4 5 0 0 1 8 0Z", "9 11") + line("M16 13V5M19 13V5") + draw("M8 17v.01") + draw("M12 17v.01") + draw("M16 17v.01")),
  "egg-cup": thing("エッグスタンド", filled("M7 11c0-5 2-9 5-9s5 4 5 9Z", "12 7") + line("M5 11h14a7 6 0 0 1-14 0ZM12 17v4M8 22h8")),
  "french-press": thing("フレンチプレス", line("M6 6h11v16H6ZM17 10h4v7h-4M4 6h15") + move({ y: 6 }, line("M11.5 2v7M8 9h7")) + filled("M6 17h11v5H6Z", "11 19"), "抽出中", "押し切った"),
  juicer: thing("ジューサー", line("M4 13h16v3H4ZM6 16v5h12v-5") + filled("M7 13c0-5 3-9 5-9s5 4 5 9Z", "12 9") + line("M12 7v3")),
  "knife-block": thing("包丁立て", filled("M4 11h13l3 11H7Z", "12 17") + line("M7 11V4M11 11V2M15 11V5")),
  "lunch-box": thing("弁当箱", inverted("M2 9h20v11H2Z", "M2 14h7M15 14h7M10 12h4v4h-4Z", "12 14") + line("M8 9V5h8v4")),
  "milk-bottle": thing("牛乳びん", line("M9 2h6v4H9ZM9 6c0 4-3 4-3 8v8h12v-8c0-4-3-4-3-8") + filled("M6 13h12v9H6Z", "12 18"), "空", "入っている"),
  spatula: thing("フライ返し", turn(45, "12 12", inverted("M8 1h8v10H8Z", "M12 4v4", "12 6"), line("M12 11v12"))),
  "tea-bag": thing("ティーバッグ", filled("M4 12l4-3h4l4 3v9H4Z", "10 16") + line("M10 9V6c0-4 9-4 9 0M17 6h4v4h-4Z")),
  "wooden-spoon": thing("木べら", turn(45, "12 12", filled("M12 1c3 0 4 3 4 5s-2 5-4 5-4-3-4-5 1-5 4-5Z", "12 6"), line("M12 11v12"))),
};

export const gearObjects = {
  headlamp: thing("ヘッドランプ", line("M2 10h6M16 10h6M2 14h6M16 14h6") + filledRect(8, 7, 8, 10, 2) + draw("M12 4V2") + draw("M6 4 5 3") + draw("M18 4l1-1"), "消灯", "点灯"),
  hinge: thing("蝶番", line("M12 2v20") + inverted("M2 4h8v16H2Z", "M6 8h.01M6 16h.01", "6 12") + inverted("M14 4h8v16h-8Z", "M18 8h.01M18 16h.01", "18 12"), "開く", "閉じる"),
  "metal-detector": thing("金属探知機", line("M3 2h4l8 15") + filled("M11 19a5 2 0 0 1 10 0 5 2 0 0 1-10 0Z", "16 19") + draw("M18 14v-2") + draw("M21 15l1-2"), "反応なし", "反応あり"),
  "nut-bolt": thing("ボルト", filled("M7 2h10v6H7Z", "12 5") + line("M9 8h6v14H9ZM9 12h6M9 16h6M9 20h6")),
  "oil-lamp": thing("石油ランプ", line("M9 5a3 3 0 0 1 6 0M6 21h12M8 8h8M8 17h8") + line("M8 8c-3 3-3 6 0 9M16 8c3 3 3 6 0 9") + filled("M12 9c3 3 3 7 0 7s-3-4 0-7Z", "12 13"), "消灯", "点灯"),
  periscope: thing("潜望鏡", line("M9 22V8a5 5 0 0 1 5-5h1M15 22V11") + filled("M15 2h5v9h-5Z", "17 6") + line("M6 22h12"), "下ろす", "見ている"),
  pushpin: thing("画びょう", filled("M7 2h10l-2 6 3 4H6l3-4Z", "12 7") + line("M12 12v10"), "外す", "留める"),
  radar: thing("レーダー", ring(12, 12, 9.5) + ring(12, 12, 4.5) + move({ r: 90, o: "12 12" }, line("M12 12V2.5")) + draw("M16 16v.01"), "停止", "探索中"),
  "rocking-horse": thing("木馬", line("M2 18c5 4 15 4 20 0M7 19l1-5M17 19l-1-5") + filled("M4 7l4-4 3 4v3h7l2-2v6H7V9L5 10Z", "12 11")),
  shipwreck: thing("沈没船", line("M2 18c2-2 4-2 6 0s4 2 6 0 4-2 8 0M2 22h20") + turn(-25, "12 12", filled("M4 11h16l-3 5H7Z", "12 13"), line("M12 11V4M12 5h4")), "航行中", "沈没"),
  slingshot: thing("ぱちんこ", line("M12 13v9M5 3v4c0 4 3 6 7 6s7-2 7-6V3") + move({ y: 4 }, filledCircle(12, 6, 2)) + draw("M5 4l5 5") + draw("M19 4l-5 5"), "構える前", "引いた"),
  "swiss-knife": thing("十徳ナイフ", inverted("M3 13h18v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z", "M12 15.5v4M10 17.5h4", "12 17") + line("M5 13V4l4 9M12 13V6h3v7M19 13V8"), "閉じる", "開く"),
  "water-tank": thing("貯水槽", inverted("M4 6h16v10H4Z", "M9 9v4M12 9v4M15 9v4", "12 11") + line("M9 6a3 3 0 0 1 6 0M6 16v6M18 16v6M6 20h12"), "空", "満水"),
  workbench: thing("作業台", filledRect(2, 11, 20, 4, 0.5) + line("M5 15v7M19 15v7M5 19h14M7 11V6h5v5M12 8h4"), "空き", "作業中"),};

export const cityObjects = {
  "clock-tower": thing("時計台", line("M7 22V8h10v14M5 8l7-6 7 6ZM4 22h16") + knockout(disc(12, 13, 3.5), "M11.5 11h1v2h1.5v1h-2.5Z", "12 13"), "静か", "時を告げる"),
  "castle-gate": thing("城門", line("M2 22V4h4v3h3V4h6v3h3V4h4v18") + filled("M7 22v-7a5 5 0 0 1 10 0v7Z", "12 17") + line("M2 22h20"), "開門", "閉門"),
  "suspension-bridge": thing("つり橋", line("M2 18h20M6 3v18M18 3v18M2 10c2-1 3-3 4-6 2 11 10 11 12 0 1 3 2 5 4 6") + draw("M10 12v6") + draw("M14 12v6"), "通行止め", "通行できる"),
  "picnic-table": thing("ピクニックテーブル", filledRect(5, 6, 14, 4, 0.5) + line("M8 10 4 21M16 10l4 11M2 15h20"), "空き", "使用中"),
  dumpster: thing("大型のごみ容器", inverted("M3 9h18l-1 10H4Z", "M9 12v4M15 12v4", "12 14") + move({ r: -20, o: "21 8" }, line("M2 6h19")) + dot(6, 21.5, 1.5) + dot(18, 21.5, 1.5), "閉じる", "開く"),
  dynamite: thing("ダイナマイト", inverted("M4 10h14v12H4Z", "M9 10v12M13 10v12", "11 16") + line("M11 10c0-6 7-1 7-6") + draw("M21 2v.01") + draw("M22 5v.01") + draw("M18 1v.01"), "未点火", "点火"),
};

export const wearObjects = {
  "baby-carrier": thing("抱っこひも", circle(12, 5, 3) + line("M5 22v-6a7 6 0 0 1 14 0v6M8 11l1 4M16 11l-1 4") + filled("M8 15h8v3a4 4 0 0 1-8 0Z", "12 18"), "しまう", "抱っこ中"),
  "cowboy-hat": thing("カウボーイハット", filled("M6 14c0-6 1-9 3-9l3 1 3-1c2 0 3 3 3 9Z", "12 10") + line("M1 13c3 7 19 7 22 0"), "脱ぐ", "かぶる"),
  "hair-clipper": thing("バリカン", line("M7 6h10M7 6V2M10 6V2M14 6V2M17 6V2") + inverted("M7 8h10l-1 14H8Z", "M12 12v4", "12 15") + draw("M3 9v3") + draw("M21 9v3")),
  "flip-flops": thing("ビーチサンダル", filled("M4 6c0-5 6-5 6 0 0 4-1 8-1 11s-4 4-4 0S4 10 4 6Z", "7 11") + filled("M14 6c0-5 6-5 6 0 0 4-1 7-1 11s-4 4-4 0-1-7-1-11Z", "17 11"), "脱ぐ", "履く"),
  "diving-mask": thing("水中めがね", inverted("M2 6h15v7a3 3 0 0 1-3 3h-2l-1-2H8l-1 2H5a3 3 0 0 1-3-3Z", "M6 9.5h2M11 9.5h2", "9 11") + line("M20 3v13a4 4 0 0 1-8 4"), "外す", "着ける"),
  "sewing-kit": thing("裁縫箱", line("M2 9h20v12H2ZM8 9V5h8v4") + filled(heart(12, 15, 3.5), "12 15"), "閉じる", "開く"),
};

export const toyObjects = {
  banjo: thing("バンジョー", filledCircle(8, 16, 6) + line("M12 12l8-8M18 2l4 4"), "しまう", "演奏中"),
  clarinet: thing("クラリネット", turn(45, "12 12", line("M12 0v4"), inverted("M10 4h4v14l3 5H7l3-5Z", "M12 8v.01M12 12v.01M12 16v.01", "12 13")), "しまう", "演奏中"),
  "crossed-swords": thing("交わる剣", line("M4 3l13 13M20 3 7 16M13 20l6-6M5 14l6 6") + filledCircle(20, 20, 2) + filledCircle(4, 20, 2) + draw("M12 2v3") + draw("M2 11h3") + draw("M22 11h-3"), "平和", "戦闘中"),
  crossbow: thing("クロスボウ", line("M12 5v17M9 18h6") + line("M2 11c2-8 18-8 20 0") + move({ y: 4 }, line("M2 11l10 1 10-1")) + filled("M12 1l2 4h-4Z", "12 3"), "構える前", "引いた"),
  checkers: thing("チェッカー", rect(3, 3, 18, 18, 1) + line("M12 3v18M3 12h18") + circle(7.5, 7.5, 2) + circle(16.5, 16.5, 2) + fill("M12 3h9v9h-9ZM3 12h9v9H3Z", "12 12"), "開始前", "対局中"),
  "flying-disc": thing("フリスビー", filled("M2 14a10 5 0 0 1 20 0 10 5 0 0 1-20 0Z", "12 14") + draw("M5 5h6") + draw("M8 2h7"), "手元", "飛んでいる"),
  "toy-car": thing("ミニカー", filled("M2 16v-4l4-1 2-5h8l3 5 3 1v4Z", "12 12") + circle(7, 17, 2.5) + circle(17, 17, 2.5) + line("M12 6V3h2"), "停止", "走行中"),
  dollhouse: thing("ドールハウス", line("M2 10 12 2l10 8M4 9v13h16V9M4 15h16M12 9v13") + rect(6, 17, 4, 5, 0.5) + dot(16, 12, 1.5) + fill("M2 10 12 2l10 8Z", "12 8"), "片付ける", "遊び中"),};
