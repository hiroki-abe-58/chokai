// 在席の状態、あいさつの返事、空模様の言い方、街の店、道具のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { draw, fill, filled, line, rect } from "../parts.mjs";
import { about, ALERT, CLOCK, CROSS, LOWER, MINUS, pictured, UP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const presenceStates = {
  "status-out": matter("外出中", "在席", "外出中", pair("user", "shoe")),
  "status-in-meeting": matter("会議中", "在席", "会議中", pair("user", "chat")),
  "status-at-lunch": matter("昼食で離席中", "在席", "昼食中", pair("user", "fork")),
  "status-on-break": matter("休憩で離席中", "在席", "休憩中", pair("user", "cup")),
  "status-do-not-disturb": matter("取り込み中", "話しかけてよい", "取り込み中", pictured("user", MINUS)),
  "status-commuting": matter("移動中", "在席", "移動中", pair("user", "train")),
  "status-remote": matter("在宅で勤務中", "出社", "在宅", pair("user", "house")),
  "status-on-vacation": matter("休暇で不在", "勤務中", "休暇中", pair("user", "palmtree")),
  "status-sick-leave": matter("体調不良で不在", "勤務中", "療養中", pair("user", "thermometer")),
  "status-focusing": matter("集中して作業中", "通常", "集中中", pair("user", "headphones")),
  "status-on-phone": matter("電話で応対中", "空いている", "電話中", pair("user", "handset")),
  "status-driving": matter("運転で応答できない", "停車中", "運転中", pair("user", "steering")),
  "status-sleeping": matter("就寝中", "起きている", "就寝中", pair("user", "moon")),
};

export const replyWords = {
  "good-morning": matter("朝のあいさつ", "未送信", "送信済み", pair("chat", "sunrise")),
  "good-night": matter("おやすみのあいさつ", "未送信", "送信済み", pair("chat", "moon")),
  congratulations: matter("お祝いの言葉", "未送信", "送信済み", pair("chat", "cake")),
  "thank-you": matter("お礼の言葉", "未送信", "送信済み", pair("chat", "flower")),
  "good-work": matter("ねぎらいの言葉", "未送信", "送信済み", pair("chat", "cup")),
  "running-late": matter("遅れるという連絡", "時間どおり", "遅れる", pictured("chat", CLOCK)),
  "urgent-reply": matter("至急の返信", "通常", "至急", pair("chat", "siren")),
  "cannot-attend": matter("参加できないという連絡", "出席", "欠席", pictured("calendar", CROSS)),
};

export const skyWords = {
  "torrential-rain": matter("豪雨への警戒", "平常", "警戒中", pictured("rain", ALERT)),
  "evening-shower": matter("夕立", "晴れ間", "降っている", pair("rain", "sunrise")),
  sleet: matter("みぞれ", "雨", "みぞれ", pair("rain", "snow")),
  "snow-depth": matter("積雪の深さ", "積雪なし", "積もった", pair("snow", "ruler")),
  "gentle-breeze": matter("そよ風", "無風", "風あり", pair("wind", "feather")),
  "cherry-front": matter("桜の開花の予想", "つぼみ", "開花", pair("map", "flower")),
  "autumn-front": matter("紅葉の見ごろの予想", "青葉", "見ごろ", pair("map", "maple")),
  "first-snowfall": matter("初雪の日", "まだ", "初雪", pair("calendar", "snow")),
  "temperature-rise": matter("気温の上昇", "平年並み", "上昇", pictured("thermometer", UP)),
  "temperature-fall": matter("気温の低下", "平年並み", "低下", pictured("thermometer", LOWER)),
  "wind-chill": matter("体に感じる寒さ", "気温どおり", "もっと寒い", pair("thermometer", "wind")),
};

export const townPlaces = {
  "children-center": matter("児童館", "閉館", "開館中", pair("house", "blocks")),
  "station-front": matter("駅前", "離れている", "駅前", pair("train", "shop")),
  "star-theater": matter("星を映す館", "上映前", "上映中", pair("telescope", "film")),
  "internet-cafe": matter("ネットカフェ", "空席", "利用中", pair("laptop", "cup")),
  "standing-noodles": matter("立ち食いの店", "空き", "食事中", pair("ramen", "foot")),
  "bone-setter": matter("整骨院", "閉院", "診療中", pair("bone", "hand")),
  "driving-school": matter("自動車の教習所", "申込前", "教習中", pair("car", "school")),
  "capsule-hotel": matter("寝床だけの宿", "空き", "利用中", rect(2, 3, 20, 8, 2) + rect(2, 13, 20, 8, 2) + line("M6 8h4M6 18h4") + fill("M14 13h6a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-6Z", "22 17")),
};

export const benchTools = {
  "glue-tube": matter("接着剤", "閉じている", "出している", filled("M8 8h8l2 11H6Z", "12 14") + line("M10 8l1-5h2l1 5M5 22h14") + draw("M12 1v.01")),
  "plywood-board": matter("合板", "一枚", "重ねた", line("M3 9 14 3l7 4-11 6ZM3 9v4l7 4v-4M10 17l11-6V7") + draw("M3 17l7 4 11-6")),
};
