// 国・地域の2文字コード(ISO 3166-1 alpha-2)を書いた旗。書式は controls.mjs と同じ
import { spell } from "../lettering.mjs";
import { box, inverted, line } from "../parts.mjs";

const POLE = line("M3 2v20"), CLOTH = box(3, 3, 20, 13, 1);
const REGIONS = `
JP 日本 KR 韓国 CN 中国 TW 台湾 HK 香港 MO マカオ MN モンゴル SG シンガポール TH タイ VN ベトナム
ID インドネシア MY マレーシア PH フィリピン MM ミャンマー KH カンボジア LA ラオス BN ブルネイ IN インド PK パキスタン BD バングラデシュ
LK スリランカ NP ネパール KZ カザフスタン UZ ウズベキスタン AE アラブ首長国連邦 SA サウジアラビア QA カタール KW クウェート OM オマーン IL イスラエル
JO ヨルダン TR トルコ IR イラン IQ イラク EG エジプト MA モロッコ TN チュニジア NG ナイジェリア KE ケニア ET エチオピア
GH ガーナ TZ タンザニア ZA 南アフリカ GB イギリス IE アイルランド FR フランス DE ドイツ IT イタリア ES スペイン PT ポルトガル
NL オランダ BE ベルギー LU ルクセンブルク CH スイス AT オーストリア DK デンマーク SE スウェーデン NO ノルウェー FI フィンランド IS アイスランド
PL ポーランド CZ チェコ SK スロバキア HU ハンガリー RO ルーマニア BG ブルガリア GR ギリシャ HR クロアチア SI スロベニア RS セルビア
UA ウクライナ RU ロシア EE エストニア LV ラトビア LT リトアニア US アメリカ CA カナダ MX メキシコ BR ブラジル AR アルゼンチン
CL チリ CO コロンビア PE ペルー EC エクアドル UY ウルグアイ PY パラグアイ VE ベネズエラ CU キューバ CR コスタリカ PA パナマ
JM ジャマイカ AU オーストラリア NZ ニュージーランド FJ フィジー EU 欧州連合`;

export const regionFlags = Object.fromEntries(
  [...REGIONS.matchAll(/([A-Z]{2}) (\S+)/g)].map(([, code, name]) => [
    `country-${code.toLowerCase()}`,
    [`${name}の国・地域コード`, "未選択", "選択中", POLE + inverted(CLOTH, spell(code, 13.2, 9.5, 1.4), "13 9.5")],
  ]),
);
