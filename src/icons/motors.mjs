// 車の形いろいろと、車まわりの用語、宿と健康で抜けていたもの。書式は controls.mjs と同じ
import { draw, filledCircle, filledRect, line, move, rect } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, pictured, seal, SHEET, SWAP, YEN_SEAL } from "../seals.mjs";
import { ride, wheels } from "./traffic.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const paper = (name, k = 0.95) => SHEET + line("M8 8h4M8 12h3") + seal(name, k);

export const carBodies = {
  "sedan-car": ride("セダン", line("M4 18H1v-4l4-1.5 3-5h7l4 5 4 1.5v4h-3M10 18h4M5 12.5h14M11.5 7.5v5") + wheels(7, 17)),
  "hatchback-car": ride("ハッチバック", line("M4 18H2v-8l3-4h8l5 6 4 1.5V18h-2M10 18h4M3 12h15M10 6v6") + wheels(7, 17)),
  "suv-car": ride("背の高い四輪駆動車", line("M4 18H1V9l2-4h11l4 6 5 1v6h-3M10 18h4M1 11h17M9 5v6M4 2h9") + wheels(7, 17)),
  "station-wagon": ride("ステーションワゴン", line("M4 18H1v-7l3-4h12l4 5 3 1v5h-3M10 18h4M1 12h19M8 7v5M14 7v5") + wheels(7, 17)),
  minivan: ride("ミニバン", line("M4 18H1V6a2 2 0 0 1 2-2h11l6 7 3 1v6h-3M10 18h4M1 11h19M7 4v7M13 4v7") + wheels(7, 17)),
  "convertible-car": ride("オープンカー", line("M4 18H1v-5h12l10 1v4h-3M10 18h4M13 13l3-5") + wheels(7, 17) + draw("M3 13C3 8 8 7 16 8"), "屋根を開けた", "屋根を閉めた"),
  limousine: ride("リムジン", line("M2 18H1v-5l3-1 2-4h12l3 4 2 1v5h-1M8 18h8M4 12h17M9 8v4M13 8v4") + wheels(5, 19)),
  "kei-truck": ride("軽トラック", line("M4 18H2v-3h11M10 18h4M13 18V6h5l4 6v6h-2M13 12h9") + filledRect(1, 11, 9, 4, 0.5) + wheels(7, 17), "空荷", "荷物あり"),
  "wing-truck": ride("荷台の扉が開くトラック", rect(1, 4, 12, 11, 1) + line("M10 18h4M1 18h3M16 18V9h3l4 4v5h-3") + move({ r: -70, o: "13 4" }, line("M1 4h12")) + wheels(7, 17), "閉じた", "開いた"),
};

export const carServices = {
  "tire-check": matter("タイヤの点検", "点検前", "点検済み", pictured("tire", CHECK, 1.45)),
  "car-lease": matter("車のリース", "検討中", "契約中", about("car", "stamp", 1.45, 0.95)),
  "car-trade-in": matter("車の下取り", "査定前", "成立", pictured("car", SWAP, 1.45)),
  "car-tax": matter("自動車税", "未納", "納付済み", pictured("car", YEN_SEAL, 1.45)),
  "car-manual": matter("車の取扱説明書", "読む前", "確認済み", paper("car")),
  "tire-rotation": matter("タイヤの位置交換", "交換前", "交換済み", pictured("tire", SWAP, 1.45)),
  "winter-tire": matter("冬用タイヤ", "夏用", "冬用", about("tire", "snow", 1.45, 0.95)),
  "breakdown-call": matter("故障の連絡", "正常", "連絡中", about("car", "handset", 1.45, 0.95)),
  "ride-booking": matter("配車の予約", "予約前", "手配済み", about("smartphone", "taxi", 1.4, 0.9)),
  "personal-mobility": ride("立って乗る二輪", line("M12 15V3M8 3h8M5 18h2M17 18h2") + filledCircle(12, 18, 3.5)),
  "drive-recorder-event": matter("運転の映像記録", "待機", "記録", about("videocam", "car", 1.4, 0.9)),
  "rental-car-return": matter("レンタカーの返却", "利用中", "返却済み", about("car", "key", 1.45, 0.95)),
};

export const lodgings = {
  "hotel-lobby": matter("ロビー", "待ち合わせ前", "到着", about("office", "sofa", 1.4, 0.9)),
  motel: matter("車で泊まる宿", "空室", "宿泊中", about("bed", "car", 1.4, 0.9)),
  "resort-hotel": matter("リゾートホテル","予約前", "滞在中", about("palmtree", "bed", 1.45, 0.9)),
  mansion: matter("豪邸", "未訪問", "訪問中", about("house", "crown", 1.4, 0.95)),
  "university-campus": matter("大学の構内", "閉門", "開門", about("bank", "school", 1.4, 0.9)),
  "vip-room": matter("特別室", "空き", "利用中", about("door", "crown", 1.45, 0.95)),
  "guest-house": matter("一棟貸しの宿", "空き", "貸出中", about("house", "bed", 1.4, 0.9)),
};

export const healthHabits = {
  "vitamin-supplement": matter("ビタミン剤", "飲む前", "飲んだ", about("orange", "pill", 1.45, 0.95)),
  "infection-spread": matter("感染の広がり", "落ち着いている", "流行中", about("couple", "virus", 1.4, 0.95)),
  "therapy-session": matter("心の治療の面談", "予約前", "面談中", about("sofa", "chat", 1.4, 0.95)),
  "hay-fever": matter("花粉の飛散", "少ない", "多い", about("flower", "tissue", 1.45, 0.9)),
  "sleep-debt": matter("睡眠不足", "足りている", "不足", pictured("bed", ALERT)),
  "posture-reminder": matter("姿勢の見直し", "そのまま", "正した", about("chair", "bell", 1.45, 0.95)),
  "meal-timing": matter("食事の時刻", "食べる前", "食べた", pictured("fork", CLOCK, 1.45)),
};
