// 写真の題材、画像の加工、文章の種類、画像生成の管理で抜けていた用語。書式は controls.mjs と同じ
import { placedGlyph } from "../glyphs.mjs";
import { draw, filledCircle, hide, line, move, rect, ring, show } from "../parts.mjs";
import { typeset } from "../lettering.mjs";
import { about, CHECK, CLOCK, marked, PHOTO, pictured, REDO, seal, SHEET, YEN_SEAL as YEN } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const framed = (label, off, on, name, badge, k = 1.05) => matter(label, off, on, PHOTO + placedGlyph(name, 9, 10, k) + badge);
const written = (label, off, on, lines, badge) => matter(label, off, on, SHEET + line(lines) + badge);
const TEXT = "M8 8h4M8 12h3";

export const photoThemes = {
  "family-photo": framed("家族写真", "撮影前", "撮影済み", "family", seal("camera", 0.85)),
  "food-photo": framed("料理写真", "撮影前", "撮影済み", "cloche", seal("camera", 0.85)),
  "landscape-photo": framed("風景写真", "撮影前", "撮影済み", "mountain", seal("camera", 0.85)),
  "people-photo": framed("人物の撮影", "撮影前", "撮影済み", "user", seal("camera", 0.85)),
  "pet-photo": framed("ペットの撮影", "撮影前", "撮影済み", "dog", seal("camera", 0.85)),
  "product-photo": framed("商品の撮影", "撮影前", "撮影済み", "bottle", seal("camera", 0.85)),
  "passport-photo": framed("旅券用の写真", "撮影前", "撮影済み", "user", seal("passport", 0.8)),
  "photo-reprint": framed("写真の焼き増し", "注文前", "注文済み", "mountain", seal("printer", 0.85)),
  "photo-permit": framed("撮影の許可", "申請中", "許可", "user", seal("stamp", 0.8)),
  "framed-photo": matter("額装", "写真だけ", "額入り", rect(6, 6, 12, 12, 0.5) + line("M7 16l3.5-4 2.5 2.5 1.5-1.5 2.5 3") + show(line("M2 2h20v20H2Z")) + hide(line("M2 2h.01M22 2h.01M2 22h.01M22 22h.01"))),
  "front-light": matter("順光", "逆光", "順光に", move({ x: 14 }, ring(5, 5, 2.5)) + placedGlyph("user", 12, 15, 1.5) + line("M2 22.5h20")),
};

export const editTouches = {
  "outer-glow": matter("外側の光彩", "なし", "あり", filledCircle(12, 12, 4) + draw("M4.5 12a7.5 7.5 0 0 1 15 0") + draw("M19.5 12a7.5 7.5 0 0 1-15 0") + show(line("M12 1.5h.01M22.5 12h.01M12 22.5h.01M1.5 12h.01"))),
  "add-text": framed("画像に文字を入れる", "文字なし", "文字入り", "mountain", marked("M14.5 14.5H19.5M17 14.5V20"), 1.05),
  "blemish-fix": matter("肌の傷を消す", "そのまま", "補正済み", placedGlyph("smile", 7.5, 7.5, 1.45) + seal("bandage", 0.85)),
  "colorize-photo": framed("白黒写真に色を付ける", "白黒", "カラー", "user", seal("palette", 0.85)),
  "remove-object": framed("写り込みを消す", "写り込み", "消した", "car", marked("M14 17H20"), 1.05),
  "younger-look": matter("若く見せる", "そのまま", "若返り", placedGlyph("smile", 7.5, 7.5, 1.45) + seal("sprout", 0.9)),
  "older-look": matter("年を重ねた顔にする", "そのまま", "老け顔", placedGlyph("smile", 7.5, 7.5, 1.45) + seal("hourglass", 0.85)),
  "animate-photo": framed("写真を動かす", "静止画", "動画", "user", marked("M15.5 14.5L19.5 17L15.5 19.5Z"), 1.05),
};

export const writingKinds = {
  "grammar-check": written("文法の確認", "確認前", "誤りなし", typeset("abc", 11.5, 9, 0.85, 10), CHECK),
  "subject-line": matter("メールの件名", "未入力", "入力済み", line("M2 5h20v14H2ZM6 14h7") + hide(line("M6 9.5h.01")) + draw("M6 9.5h12")),
  "reply-draft": matter("返信文の下書き", "未作成", "作成済み", about("mail", "pen", 1.4, 0.9)),
  "essay-writing": matter("随筆", "書く前", "書き上げた", about("feather", "cup", 1.45, 0.85)),
  "book-review": matter("読書の感想文", "読書中", "書いた", about("book", "heart", 1.4, 0.9)),
  "job-ad-copy": written("求人の文章", "作成中", "掲載中", TEXT, seal("megaphone", 0.95)),
  "ad-copy": written("広告の文章", "作成中", "掲載中", TEXT, seal("megaphone", 0.85)),
  "travel-writing": written("旅行記", "執筆中", "公開済み", TEXT, seal("suitcase", 0.8)),
  "recipe-writing": written("レシピの文章", "執筆中", "公開済み", TEXT, seal("pot", 0.85)),
  "game-scenario": written("ゲームの脚本", "執筆中", "完成", TEXT, seal("game", 0.85)),
  "video-script": written("動画の台本", "執筆中", "完成", TEXT, seal("clapper", 0.85)),
  "song-lyrics": written("歌の歌詞", "作詞中", "完成", TEXT, seal("mic", 0.95)),
  "love-letter": written("恋文", "書く前", "渡した", TEXT, seal("heart", 0.95)),
  "serial-article": matter("連載", "次回を準備中", "掲載中", about("newspaper", "calendar", 1.4, 0.8)),
  "interview-notes": matter("取材のメモ", "取材前", "取材済み", about("mic", "pen", 1.45, 0.9)),
  "manuscript-fee": matter("原稿料", "未払い", "支払い済み", pictured("pen", YEN, 1.45)),
};

export const generationUpkeep = {
  "generation-history": matter("生成の履歴", "閉じる", "一覧を表示", PHOTO + placedGlyph("mountain", 9, 10, 1.05) + CLOCK),
  "generate-again": matter("もう一度生成する", "生成済み", "再生成中", PHOTO + placedGlyph("mountain", 9, 10, 1.05) + REDO),
  "usage-rights": matter("画像の利用権の確認", "未確認", "確認済み", PHOTO + placedGlyph("mountain", 9, 10, 1.05) + seal("scales", 0.8)),
  "ai-watermark": matter("AI 生成の電子透かし", "なし", "埋め込み済み", PHOTO + placedGlyph("mountain", 9, 10, 1.05) + seal("robot", 0.85)),
  "aspect-lock": matter("縦横比の固定", "自由", "固定中", PHOTO + placedGlyph("mountain", 9, 10, 1.05) + seal("lock", 0.85)),
};
