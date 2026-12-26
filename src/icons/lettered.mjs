// 短い文字を入れた表示・キーボードのキー・丸数字。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { box, disc, inverted, line } from "../parts.mjs";

export const sign = (label, word, off = "対象外", on = "対象") => [label, off, on, inverted(box(1, 6, 22, 12, 3), spell(word, 12, 12), "12 12")];
// 手前に厚みのあるキー
const keycap = (label, mark) => [label, "離す", "押す", inverted(box(2, 3, 20, 14, 2), mark, "12 10") + line("M5 21h14")];
const keyword = (label, word) => keycap(label, spell(word, 12, 10));
const circled = (label, letter) => [label, "未選択", "選択中", inverted(disc(12, 12, 9.5), spell(letter, 12, 12, 1.6), "12 12")];
const heading = (n) => [`見出し${n}`, "適用前", "適用済み", inverted(box(1, 4, 22, 16, 3), spell(`H${n}`, 12, 12, 1.6), "12 12")];
const each = (values, name, icon) => Object.fromEntries(values.map((value) => [`${name}-${String(value).toLowerCase()}`, icon(value)]));

export const shortSigns = {
  "label-pro": sign("PRO の印", "PRO", "通常版", "有料版"),
  "label-vip": sign("VIP の印", "VIP"),
  "label-hot": sign("人気の印", "HOT"),
  "label-top": sign("TOP の印", "TOP"),
  "label-end": sign("終わりの印", "END", "続く", "終了"),
  "label-ok": sign("OK の印", "OK", "未確認", "確認済み"),
  "label-no": sign("NO の印", "NO", "未回答", "不可"),
  "label-ad": sign("広告の印", "AD", "通常", "広告"),
  "label-am": sign("午前", "AM", "未選択", "選択中"),
  "label-pm": sign("午後", "PM", "未選択", "選択中"),
  "label-wc": sign("WC の表示", "WC", "使用中", "空き"),
  "label-url": sign("URL の入力", "URL", "未入力", "入力済み"),
  "label-tel": sign("電話番号の入力", "TEL", "未入力", "入力済み"),
  "label-pin": sign("暗証番号の入力", "PIN", "未入力", "入力済み"),
  "label-sku": sign("商品番号", "SKU", "未入力", "入力済み"),
  "label-pos": sign("POS レジ", "POS", "停止", "稼働中"),
  "label-iot": sign("IoT 機器", "IOT", "未接続", "接続中"),
  "label-seo": sign("SEO 対策", "SEO", "対策前", "対策済み"),
  "label-kpi": sign("KPI の達成", "KPI", "未達", "達成"),
  "label-roi": sign("ROI の計測", "ROI", "未計測", "計測済み"),
  "label-crm": sign("CRM との連携", "CRM", "未連携", "連携中"),
  "label-erp": sign("ERP との連携", "ERP", "未連携", "連携中"),
  "label-llm": sign("LLM の利用", "LLM", "オフ", "オン"),
  "label-rag": sign("RAG の利用", "RAG", "オフ", "オン"),
  "label-ocr": sign("OCR の実行", "OCR", "未処理", "処理済み"),
  "label-faq": sign("FAQ の表示", "FAQ", "閉じる", "表示中"),
  "label-new": sign("NEW の印", "NEW", "既読", "新着"),
  "quality-sd": sign("SD 画質", "SD", "未選択", "選択中"),
  "quality-hd": sign("HD 画質", "HD", "未選択", "選択中"),
  "quality-4k": sign("4K 画質", "4K", "未選択", "選択中"),
  "quality-8k": sign("8K 画質", "8K", "未選択", "選択中"),
  "network-4g": sign("4G 回線", "4G", "圏外", "接続中"),
  "network-5g": sign("5G 回線", "5G", "圏外", "接続中"),
  "network-lte": sign("LTE 回線", "LTE", "圏外", "接続中"),
  "signal-gps": sign("GPS の測位", "GPS", "オフ", "測位中"),
  "signal-nfc": sign("NFC", "NFC", "オフ", "オン"),
  "message-sms": sign("SMS", "SMS", "未送信", "送信済み"),
  "message-mms": sign("MMS", "MMS", "未送信", "送信済み"),
  "view-ar": sign("AR 表示", "AR", "オフ", "オン"),
  "view-vr": sign("VR 表示", "VR", "オフ", "オン"),
  "view-2d": sign("2D 表示", "2D", "オフ", "オン"),
  "view-3d": sign("3D 表示", "3D", "オフ", "オン"),
  "fps-30": sign("毎秒30コマ", "30", "未選択", "選択中"),
  "fps-60": sign("毎秒60コマ", "60", "未選択", "選択中"),
};

export const keycaps = {
  "key-esc": keyword("Esc キー", "ESC"),
  "key-tab": keyword("Tab キー", "TAB"),
  "key-alt": keyword("Alt キー", "ALT"),
  "key-ctrl": keyword("Ctrl キー", "CTL"),
  "key-cmd": keyword("Command キー", "CMD"),
  "key-del": keyword("Delete キー", "DEL"),
  "key-ins": keyword("Insert キー", "INS"),
  "key-end": keyword("End キー", "END"),
  "key-fn": keyword("Fn キー", "FN"),
  "key-up": keycap("上矢印キー", "M12 14V6M9 9l3-3 3 3"),
  "key-down": keycap("下矢印キー", "M12 6v8M9 11l3 3 3-3"),
  "key-left": keycap("左矢印キー", "M16 10H8M11 7l-3 3 3 3"),
  "key-right": keycap("右矢印キー", "M8 10h8M13 7l3 3-3 3"),
  "key-enter": keycap("Enter キー", "M17 7v4H8M11 8l-3 3 3 3"),
  "key-shift": keycap("Shift キー", "M12 6l5 4h-3v4h-4v-4H7Z"),
  "key-space": keycap("スペースキー", "M7 10v3h10v-3"),
  "key-backspace": keycap("Backspace キー", "M10 6h8v8h-8l-4-4ZM12.5 9l2 2M14.5 9l-2 2"),
  "key-caps": keycap("Caps Lock キー", "M12 5l4 4h-2v2h-4V9H8ZM9 14h6"),
};

export const functionKeys = {
  ...each(Array.from({ length: 12 }, (_, i) => `F${i + 1}`), "key", (word) => keyword(`${word} キー`, word)),
  "key-opt": keyword("Option キー", "OPT"),
  "key-print": keyword("PrintScreen キー", "PRT"),
  "key-num": keyword("NumLock キー", "NUM"),
  "key-home": keycap("Home キー", "M16 14 8 6M8 11V6H13"),
  "key-page-up": keycap("PageUp キー", "M12 14V9M9 11L12 8L15 11M8 6H16"),
  "key-page-down": keycap("PageDown キー", "M12 6V11M9 9L12 12L15 9M8 14H16"),
  "key-plus-sign": keycap("プラスのキー", "M12 6V14M8 10H16"),
  "key-minus-sign": keycap("マイナスのキー", "M8 10H16"),
  "key-equal": keycap("イコールのキー", "M8 8H16M8 12H16"),
  "key-slash": keycap("スラッシュのキー", "M14 5L10 15"),
  "key-question": keycap("はてなのキー", "M9.5 7.5A2.5 2.5 0 1 1 12 10V11M12 14H12.1"),
  "key-hash": keycap("シャープのキー", "M10.5 6L9.5 14M14.5 6L13.5 14M8 8.5H16.5M7.5 11.5H16"),
  "key-asterisk": keycap("アスタリスクのキー", "M12 6V14M8.5 8L15.5 12M15.5 8L8.5 12"),
};
const characterKey = (character) => keycap(`${character} のキー`, spell(character, 12, 10, 1.4));
export const characterKeys = {
  ...each([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], "key-letter", characterKey),
  ...each([..."0123456789"], "key-digit", characterKey),
};

// 柱の付いた標識に、時速を入れる。三桁は高速道路の電光表示にならって四角い板
const limited = (speed, plate, k) => [`時速${speed}キロまで`, "区間外", "制限中", inverted(plate, spell(String(speed), 12, 9.5, k), "12 9.5") + line("M12 19v4")];
export const speedLimits = {
  ...each([20, 30, 40, 50, 60, 70, 80, 90], "speed-limit", (speed) => limited(speed, disc(12, 9.5, 8.5), 1.1)),
  ...each([100, 110, 120], "speed-limit", (speed) => limited(speed, box(1.5, 1, 21, 17, 3), 1.1)),
};

export const circledNumbers =each([..."0123456789"], "number", (n) => circled(`丸数字の${n}`, n));
const squared = (label, letter) => [label, "未選択", "選択中", inverted(box(3, 3, 18, 18, 3), spell(letter, 12, 12, 1.6), "12 12")];
export const twoDigitNumbers = each([10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], "number", (n) =>
  [`丸数字の${n}`, "未選択", "選択中", inverted(disc(12, 12, 10), spell(String(n), 12, 12, 1.2), "12 12")]);
export const squaredNumbers = each([..."0123456789"], "square-number", (n) => squared(`四角に数字の${n}`, n));
export const squaredLetters = each([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], "square-letter", (letter) => squared(`四角に英字の${letter}`, letter));
export const circledLetters =each([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], "letter", (letter) => circled(`丸に英字の${letter}`, letter));
export const headingLevels = each([1, 2, 3, 4, 5, 6], "heading", heading);
