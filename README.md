# <img src="brand/logo.svg" alt="chokai" height="64">

1つの SVG が、太さ・面・オン/オフの状態まで持つアイコン集。矢印や設定のような定番から、写真・動画の編集、画像生成、契約、人事、不動産といった制作と業務の題材まで、82分類・27,307個を収める。

数の多くは組み合わせでできている。「虫眼鏡の中に魚」「書類にチェック」のように、器や印と小さな絵を規則で掛け合わせたもので、独立した題材が27,307種あるわけではない。

## 方針

Material Symbols は Rounded だけで 4,304 グリフある(2026-12-24 に公式リポジトリの codepoints で計数)。chokai の個数は組み合わせを含むので、そのまま比べられる数字ではない。題材の網羅は名前の照合で測っている(2026-12-26)。

- Material Symbols: Google Fonts の人気順で上位 500 の名前のうち 498、上位 1,000 のうち 992 に対応する絵がある
- Lucide: 2,212 の名前のうち 2,010 に対応する絵がある

設計の中心に置くのは「状態」。Material では `notifications` と `notifications_off` のような状態違いが別グリフで、`_off` で終わる名前だけで 181 個ある。chokai では1つの SVG が両方の状態を持ち、`aria-pressed` などの属性に連動して変形する。

| | Material Symbols | chokai |
|---|---|---|
| 状態の切り替え | 別グリフに差し替え(塗りは FILL 軸で連続変化) | 同じ SVG が連続変化 |
| 太さの変更 | 可変フォント(全軸入り woff2 で 5.4MB、サブセット化可)か、太さ別の SVG | CSS 変数1つ |
| 2トーン | なし(旧 Material Icons にはある) | CSS 変数1つ |
| 数 | 4,304 | 27,307(組み合わせを含む) |
| 小サイズ用の補正 | `opsz` 軸あり | なし |

## 使い方

```sh
npm install @genelab/chokai
```

CSS は `@genelab/chokai/chokai.css`、SVG は `@genelab/chokai/icons/bell.svg` のように参照する。npm を使わないときは、このリポジトリの `chokai.css` と `icons/` から必要なものをコピーする。

`chokai.css` を読み込み、SVG をボタンの**直下**にインラインで置く。

```html
<button aria-pressed="false" aria-label="通知をミュート">
  <!-- icons/bell.svg の中身 -->
</button>
```

状態は `aria-pressed` が伝えるので、`aria-label` はオンでもオフでも同じ文言にしておく。

| 変数 | 範囲 | 初期値 | 意味 |
|---|---|---|---|
| `--ck-weight` | 1〜3 | 2 | 線の太さ |
| `--ck-tone` | 0〜1 | 0 | 面の濃さ。2トーンは 0.15〜0.25 が目安 |
| `--ck-on` | 0〜1 | 0 | 状態。途中の値も指定できる |

次のどれかでオンになる。

- 親の `aria-pressed` / `aria-expanded` / `aria-checked` / `aria-selected` が `true`
- 親の `aria-current` が `page`
- 直前の `input` が `:checked`
- SVG 自身に `data-on` がある

収録アイコンは、`npm run build` で作られる `preview/index.html` をブラウザで開いて探せる(依存パッケージはなく、Node.js だけで動く)。`shopping_cart` のような Material Symbols や Lucide での名前、「握手」のような絵の見た目でも引ける。オフ/オンの意味は `src/icons/` の定義に書いてある。

## アイコンを足す

1. `src/icons/` の該当する分類に1件足す。`src/parts.mjs` の `draw`(線を描く)、`erase`(線を消す)、`hide` / `show`、`move`、`slashed`(斜線)、`filled`(塗り)、`inverted`(塗りに変わり、中の線が白く抜ける)などを組み合わせる。紙や家のように何度も使う形は `src/shapes.mjs` にある
2. 新しい分類を作ったときは `src/icons.mjs` に登録する
3. 名前とラベルで引けない言葉があれば、`src/aliases.mjs` に検索用の別名を足す
4. `npm run build` を実行し、`preview/index.html` で確かめる。名前の重複はここで止まる

組み合わせのアイコンは、次のファイルが受け持つ。

| ファイル | 役割 |
|---|---|
| `src/glyphs.mjs` | 器の中に置く小さな絵 |
| `src/assortment.mjs` | どの絵をどの器に入れるか。意味の通らない組はここで除く |
| `src/seals.mjs` | 右下に重ねる丸い印と、「物+印」の組み立て |
| `src/icons/combos.mjs` | 「物+状態」(追加、確認、保護など)の言葉と印の形 |
| `src/alias-rules.mjs` | 組み合わせの名前から検索用の別名を作る規則 |
| `src/callnames.mjs` | 職業と店の呼び名 |
| `src/equivalents.mjs` | Lucide と Material Symbols での名前 |
| `src/synonyms.mjs` | 既にあるアイコンに足す呼び名 |

表に同じキーを2回書くと、後の行が黙って勝つ。足す前に検索する。

`chokai.css`、`icons/`、`brand/` の SVG、`preview/index.html` は生成物なので、直接編集しない。CSS を直すときは `src/base.css`、ロゴは `src/brand.mjs` を編集する。

`brand/` の PNG と ICO は、favicon を変えたときだけ手で作り直す(librsvg と ImageMagick が必要)。

```sh
rsvg-convert -w 180 brand/favicon.svg -o brand/apple-touch-icon.png
rsvg-convert -w 256 brand/favicon.svg -o brand/favicon-256.png
magick brand/favicon-256.png -define icon:auto-resize=48,32,16 brand/favicon.ico
```

### 作図ルール

- オフの絵だけで題材が分かるようにし、ほかのアイコンのオフと同じ絵にしない。同じ物の別の状態(`package-off` と `face-select` など)は、オンの違いで見分けられればよい
- ほかのアイコン集のパスは写さない。企業や規格のロゴも描かない
- 24×24 の viewBox。線の端が 2〜22 に収まるのを基本とする
- 線は既定 2、端と角は丸
- 点線は `dotted` に点の数を渡して描く。`stroke-dasharray` で描くと、曲線の測り方がブラウザごとに違うので点がずれる
- 状態は `--ck-on` からの `calc()` だけで描く。キーフレームや JavaScript は使わない
- `stroke-dasharray` などの `calc()` には `px` を付ける。Firefox は単位なしの `calc()` を無視する
- 動きの値は `chokai.css` の共有クラス `ckv-*` に入る。名前は値から自動で決まるので、手で書かない
- `id` を使わない。同じアイコンを同じページに何個置いても干渉させないため
- アイコン名に `move` や `fill` など、`src/base.css` の `.ck-*` と同じ名前を付けない。クラスが衝突する
- AI が生成したものは、4つの角を持つ星 (`spark`) で示す
- CSS なしで開いたときはオフの絵になるよう、属性にも初期値を書く

## 制約

- `<img>` で読み込むとオフの絵で固定される
- 16px では、線の多い絵、斜線の付いた絵、器の中に絵が入ったものが混み合う。20px 以上を勧める
- `no-*` と `*-off` の一部はオフが塗りの絵なので、`--ck-weight` を変えても太さが変わらない
- npm パッケージは展開すると約 24MB になる(SVG 1個は平均 約 0.9KB、`chokai.css` は約 50KB)。使うアイコンだけをインラインで置く前提の作り
- `@property` と `clip-path` の `view-box` に対応したブラウザが必要
- 確認済みの環境は Chrome 159、Firefox 162、Safari 18.6(いずれも macOS)

## ライセンス

MIT。`preview/material/` だけは比較用に置いた Material Symbols(Google、[Apache License 2.0](preview/material/LICENSE))で、npm パッケージには含めない。
