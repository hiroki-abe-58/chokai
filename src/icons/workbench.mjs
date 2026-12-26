// ソフトウェアの画面で使う言葉(開発、運用、管理、地図、通信販売)のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { about, CHECK, CLOCK, CROSS, LOWER, pictured, PLUS } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const codeTerms = {
  "watch-expression": matter("変数の値の監視", "監視なし", "監視中", pair("code", "eye")),
  "go-to-definition": matter("定義へ移動", "使う場所", "定義の場所", pair("code", "target")),
  "tag-release": matter("版の印を付けて公開", "未公開", "公開済み", pair("pricetag", "rocket")),
  "cache-hit": matter("控えから素早く返す", "取り直し", "控えあり", pair("database", "bolt")),
  "namespace-group": matter("名前空間", "未分類", "分類済み", pair("folder", "hash")),
  observability: matter("動作の見える化", "見えない", "見えている", pair("server", "eye")),
  "network-entry": matter("外からの通信の入口", "閉鎖", "開放", pair("server", "door")),
};

export const adminTerms = {
  "role-permission": matter("役割ごとの権限", "権限なし", "権限あり", pair("idcard", "key")),
  "single-sign-on": matter("一度の認証で全部に入る", "個別に認証", "まとめて認証", pair("key", "link")),
  "seat-license": matter("人数分の利用権", "空席", "割り当て済み", pair("chair", "key")),
  "saved-view": matter("保存した表の見方", "未保存", "保存済み", pair("grid", "heart")),
  "column-filter": matter("表の列の絞り込み", "すべて表示", "絞り込み中", pair("grid", "funnel")),
  "data-expiry": matter("データの保存期間", "無期限", "期限あり", pair("database", "hourglass")),
  "language-switch": matter("表示する言語の切り替え", "元の言語", "切り替え済み", pair("globe", "letter")),
};

export const mapTerms = {
  geofence: matter("地図上の範囲の見張り", "範囲なし", "見張り中", pair("mappin", "fence")),
  "toll-road": matter("有料の道路", "無料の道", "有料の道", pair("car", "yen")),
  "avoid-route": matter("避ける道の指定", "通る", "避ける", pictured("signpost", CROSS)),
  "indoor-map": matter("建物の中の地図", "屋外", "屋内", pair("map", "stairs")),
  "offline-map": matter("手元に保存した地図", "通信が必要", "保存済み", pictured("map", LOWER)),
  "walking-route": matter("歩きの道順", "未検索", "案内中", pair("map", "foot")),
  "transit-route": matter("乗り物での道順", "未検索", "案内中", pair("map", "bus")),
  "cycling-route": matter("自転車の道順", "未検索", "案内中", pair("map", "bicycle")),
  "heatmap-layer": matter("混み具合の重ね表示", "表示なし", "表示中", pair("map", "flame")),
  "travel-time-area": matter("時間内に行ける範囲", "範囲なし", "表示中", pictured("map", CLOCK)),
  "elevation-gain": matter("道のりの高低差", "平坦", "上りあり", pair("mountain", "trend")),
};

export const storeTerms = {
  "price-alert": matter("値下がりの通知", "通知なし", "通知あり", pair("pricetag", "bell")),
  "verified-purchase": matter("購入した人の感想の印", "未確認", "購入を確認", pictured("bag", CHECK)),
  "cross-sell": matter("一緒に買う品の提案", "一品だけ", "追加で購入", pictured("bag", PLUS)),
  "store-rating": matter("店の評価", "評価なし", "高評価", pair("shop", "thumbsup")),
  "direct-shipping": matter("仕入れ先からの直送", "店から発送", "直送", pair("factory", "truck")),
  "order-packing": matter("注文品の箱詰め", "未着手", "箱詰め済み", pair("receipt", "box")),
};
