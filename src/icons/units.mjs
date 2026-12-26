// 単位(大文字と小文字は正式な表記どおり)。書式は controls.mjs と同じ
import { typeset } from "../lettering.mjs";
import { box, inverted } from "../parts.mjs";

const PLATE = box(1, 5, 22, 14, 3);
// 下に伸びる字があるときは、その分だけ持ち上げて小さく書く
const written = (word) => (/[gpqy]/.test(word) ? typeset(word, 12, 11.25, 1.3, 17) : typeset(word, 12, 12, 1.5, 17));

const UNITS = {
  px: "ピクセル単位", pt: "ポイント単位", em: "文字の幅の単位", rem: "基準の文字の大きさ", vw: "画面の幅の単位", vh: "画面の高さの単位", dpi: "印刷の細かさの単位", ppi: "画素の細かさの単位",
  nm: "ナノメートル", mm: "ミリメートル", cm: "センチメートル", m: "メートル", km: "キロメートル", in: "インチ", ft: "フィート", yd: "ヤード", mi: "マイル", ha: "ヘクタール",
  mg: "ミリグラム", g: "グラム", kg: "キログラム", t: "トンの重さ", lb: "ポンドの重さ", oz: "オンス", ct: "カラット",
  mL: "ミリリットル", dL: "デシリットル", L: "リットル", kL: "キロリットル", cc: "シーシー", gal: "ガロン",
  ms: "ミリ秒", sec: "秒の単位", min: "分の単位", hr: "時間の単位", fps: "毎秒のコマ数", rpm: "毎分の回転数", bpm: "毎分の拍数",
  Hz: "ヘルツ", kHz: "キロヘルツ", MHz: "メガヘルツ", GHz: "ギガヘルツ", dB: "デシベル",
  bit: "ビット", kB: "キロバイト", MB: "メガバイト", GB: "ギガバイト", TB: "テラバイト", PB: "ペタバイト",
  V: "電圧のボルト", A: "アンペア", mA: "ミリアンペア", W: "ワット", kW: "キロワット", MW: "メガワット", Wh: "ワット時", kWh: "キロワット時", mAh: "ミリアンペア時",
  J: "ジュール", cal: "カロリー", N: "ニュートン", Pa: "パスカル", kPa: "キロパスカル", hPa: "ヘクトパスカル", MPa: "メガパスカル", K: "ケルビン",
  mol: "モル", cd: "カンデラ", lx: "ルクス", lm: "ルーメン", ppm: "百万分率", rad: "ラジアン",
};

export const measureUnits = Object.fromEntries(
  Object.entries(UNITS).map(([word, label]) => [`unit-${word.toLowerCase()}`, [label, "未選択", "選択中", inverted(PLATE, written(word), "12 12")]]),
);
