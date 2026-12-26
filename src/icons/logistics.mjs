// 在庫と配送。書式は controls.mjs と同じ
import {
  block, box, disc, dot, draw, fill, filled, filledRect, inverted, line, move, rect, ring, show, turn,
} from "../parts.mjs";
import { badge, CORNER_LENS, HAND, PARCEL, PIN, truck } from "../shapes.mjs";

const parcel = (d) => inverted(PARCEL, d, "12 14") + line("M3.5 8h17");
// 右下に別の印を置くために角を欠いた荷物
export const CUT_PARCEL =line("M9.5 20.5h-4a2 2 0 0 1-2-2V8l3-4.5h11l3 4.5v1.5M3.5 8h17M12 3.5V8");

export const logistics = {
  // 荷物を追う
  package: ["荷物", "未発送", "発送済み", inverted("M12 2.5 20.5 7v10L12 21.5 3.5 17V7Z", "M4.5 7.5l7.5 4 7.5-4M12 11.5v9M8 4.7l8.3 4.4v3.4", "12 12")],
  "package-plus": ["入荷", "入荷待ち", "入荷済み", parcel("M12 11.5v5.6M9.2 14.3h5.6")],
  "package-minus": ["出荷", "出荷待ち", "出荷済み", parcel("M9.2 14.3h5.6")],
  "package-x": ["欠品", "在庫あり", "欠品中", parcel("M10 12.3l4 4M14 12.3l-4 4")],
  "package-search": ["荷物を追跡", "追跡前", "追跡中", CUT_PARCEL + CORNER_LENS],
  "stock-check": ["棚卸し", "未実施", "実施済み", CUT_PARCEL + badge("M14.7 16.7l1.5 1.5 2.7-2.9")],
  "delivery-time": ["配達日時の指定", "指定なし", "指定あり", CUT_PARCEL + badge("M16.8 14.1v2.6l1.6 1")],
  "hand-delivery": ["手渡し", "受け取り前", "受け取り済み", line(HAND) + filledRect(10, 3, 8, 8, 1) + line("M14 3v2.7")],
  "pickup-point": ["受け取り場所", "未選択", "選択済み", inverted(PIN, "M8.8 7h6.4v6H8.8ZM12 7v2", "12 10")],

  // 保管する
  "stock-shelf": ["在庫棚", "残りわずか", "補充済み",
    line("M4 2.5v19M20 2.5v19M4 10.5h16M4 19h16") + block(6.5, 5, 4.5, 4.5, 0.5) + show(block(12.5, 3.5, 5, 6, 0.5), block(6.5, 13, 5, 5, 0.5), block(13, 14, 4.5, 4, 0.5))],
  pallet: ["荷役パレット", "積む前", "積載済み",
    line("M2.5 17.5h19M2.5 21.5h19M4 17.5v4M12 17.5v4M20 17.5v4") + filledRect(4, 10, 7, 7.5, 0.8) + filledRect(13, 10, 7, 7.5, 0.8) + filledRect(8.5, 2.5, 7, 7.5, 0.8)],
  "conveyor-belt": ["ベルトコンベヤー", "停止中", "稼働中",
    rect(2.5, 14.5, 19, 6.5, 3.2) + dot(6.3, 17.7, 1.1) + dot(12, 17.7, 1.1) + dot(17.7, 17.7, 1.1) + move({ x: 9 }, filledRect(4, 5, 7.5, 7, 1))],
  "barcode-scanner": ["バーコードリーダー", "待機中", "読み取り中",
    filled("M3 4.5h9l3 3V11H9.5l-1.2 9.5H3.8L5.5 11H3Z", "7 9") + draw("M18 5.5l3.5-2") + draw("M18.5 9h3") + draw("M18 12.5l3.5 2")],
  "packing-tape": ["梱包テープ", "未使用", "使用中",
    fill(disc(10, 10, 7.5) + disc(10, 10, 3), "10 4") + ring(10, 10, 7.5) + ring(10, 10, 3) + line("M10 17.5h11.5l-1.3-1.7 1.3-1.7H17")],

  // 運ぶ
  "hand-truck": ["台車", "空", "積載中",
    line("M3 3.5h2.5l3.7 13M11.8 18.5l9-2.4") + ring(9.5, 19, 2.3) + turn(-15, "14 10", filledRect(9.5, 6.5, 8.5, 8.5, 1))],
  forklift: ["フォークリフト", "待機中", "荷役中",
    line("M4 15.5V11h4.5l3 4.5M5.5 11V4.5H10l2 11M15 3v16M7.3 18.5h1.9") + ring(5, 18.5, 2.3) + ring(11.5, 18.5, 2.3) + move({ y: -6 }, line("M15 19h6.5"), block(17, 13.5, 4.5, 4.5, 0.5))],
  "container-ship": ["海上輸送", "停泊中", "航行中",
    filled("M2.5 14.5h19l-2 5a1.5 1.5 0 0 1-1.4 1H6a1.5 1.5 0 0 1-1.4-1Z", "12 17") + rect(5, 9.5, 5, 5, 0.3) + rect(10, 9.5, 5, 5, 0.3) + rect(7.5, 4.5, 5, 5, 0.3) + line("M18 14.5v-7")],
  "cold-delivery": ["クール便", "常温", "冷蔵", truck("M8.3 6.5V13M5.5 8.1l5.6 3.3M11.1 8.1l-5.6 3.3")],

  // 札と注意書き
  "postal-code": ["郵便番号", "未入力", "入力済み", inverted(disc(12, 12, 9), "M8 8.5h8M7.5 12h9M12 12v5")],
  "shipping-label": ["送り状", "印刷前", "印刷済み", inverted(box(3, 3.5, 18, 17, 2), "M6.5 7.5h7M6.5 11h4M6.5 14.5V17M10 14.5V17M13.5 14.5V17M17 14.5V17", "12 12")],
  fragile: ["割れ物注意", "指定なし", "指定あり", inverted(box(3, 2.5, 18, 19, 2.5), "M8.3 6h7.4v2.5a3.7 3.7 0 0 1-7.4 0ZM12 12.2v5.3M9.2 17.5h5.6", "12 12")],
  "this-way-up": ["天地無用", "指定なし", "指定あり",
    inverted(box(3, 2.5, 18, 19, 2.5), "M8.3 14.5v-8M6 8.8l2.3-2.3 2.3 2.3M15.7 14.5v-8M13.4 8.8l2.3-2.3L18 8.8M6.5 18h11", "12 12")],
  "keep-dry": ["水濡れ注意", "指定なし", "指定あり",
    line("M5.5 2.5v2M12 2.5v2M18.5 2.5v2") + filled("M3.5 14.5a8.5 7.5 0 0 1 17 0Z", "12 11") + line("M12 14.5v5a2 2 0 0 0 4 0")],
};
