// 部屋の札、教科のノート、役所の届出、診療科の受付。同じ器に、それぞれを表す小さな絵(glyphs.mjs)を入れる
import { block, box, line, rect, show, solid } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";

// table は「絵 呼び名」を並べたもの
export const named = (prefix, table, icon) => Object.fromEntries(table.map((entry) => {
  const [name, label] = entry.split(" ");
  return [`${prefix}-${name}`, icon(name, label)];
}));

const HOOKS = line("M2 2.5h20M8 3v3M16 3v3");
export const roomPlates = named("room", [
  "server サーバー室", "medical 保健室", "book 図書室", "flask 理科室", "music 音楽室", "palette 美術室", "hammer 工作室", "pot 調理室", "basketball 体育館", "mic 放送室", "film 映写室", "sofa 応接室",
  "hanger 更衣室", "bottle 授乳室", "cigarette 喫煙室", "box 倉庫", "gear 機械室", "bolt 電気室", "teapot 給湯室", "washer 洗濯室", "bath 浴室", "bed 寝室", "teddy 子ども部屋", "desk 書斎", "printer 印刷室", "laptop パソコン室",
  "chat 会議室", "stethoscope 診察室", "baby 託児室", "safe 金庫室", "camera 撮影室", "dumbbell トレーニング室", "handset 電話室", "fork 食堂", "shoe 玄関", "broom 掃除用具室", "paw ペットの部屋", "shower シャワー室", "headphones 視聴覚室",
  "pill 調剤室", "syringe 処置室", "scales 法廷", "mail 郵便室", "trash ゴミ置き場", "snow 冷蔵室", "tv 居間", "piano 練習室", "gavel 評議室", "cctv 監視室", "game 遊戯室",
], (name, label) => [`${label}の札`, "空き", "使用中", HOOKS + engraved(box(3, 6, 18, 15.5, 2), name, 12, 13.75, 1.15)]);

const FORM = rect(3, 2, 18, 20, 1) + line("M7 15h3M7 18.5h3");
export const civilForms = named("registration", [
  "ring 婚姻届", "baby 出生届", "candle 死亡届", "truck 転入届", "plane 国外転出届", "family 戸籍の届", "stamp 印鑑登録", "car 自動車税の申告", "house 住民税の申告", "yen 補助金の申請書類", "teddy 児童手当の請求", "blocks 保育園の申し込み", "wheelchair 介護認定の申請",
  "medical 国民健康保険の届", "shop 営業許可の申請", "paw 犬の登録", "storm 罹災証明の申請", "hammer 工事の入札", "megaphone 陳情書", "bicycle 自転車の登録", "motorcycle 原付の登録", "flame 火の使用届", "tree 緑化の届", "helmet 建築の届",
], (name, label) => [label, "提出前", "受理", FORM + placedGlyph(name, 12, 8, 0.85) + show(block(12.5, 13.5, 6, 6, 1))]);

const CROSS = solid("M10.5 0h3v1.5H15v3h-1.5V6h-3V4.5H9v-3h1.5Z");
export const clinicDesks = named("clinic", [
  "eye 眼科", "tooth 歯科", "lungs 呼吸器内科", "heart 循環器内科", "brain 脳神経外科", "bone 整形外科", "baby 産婦人科", "teddy 小児科", "paw 動物病院", "bandage 外科", "pill 内科", "drop 泌尿器科", "hand 皮膚科", "moon 睡眠外来", "leaf 漢方外来",
  "wheat アレルギー科", "syringe 予防接種外来", "globe 渡航外来", "smile 精神科", "foot 足の外来", "blood 血液内科", "fork 栄養相談", "wheelchair リハビリ科", "virus 感染症科", "cigarette 禁煙外来", "ambulance 救急科", "lips 口腔外科", "nailpolish 美容外来",
], (name, label) => [`${label}の受付`, "受付終了", "受付中", CROSS + engraved(box(2, 8, 20, 14, 1), name, 12, 15, 1.1)]);

const RINGS = line("M2 7h3M2 12h3M2 17h3");
export const subjectNotes = named("subject", [
  "calculator 算数", "flask 理科", "globe 社会", "chat 英会話", "book 国語", "music 音楽", "palette 図工", "runner 体育", "sewingmachine 家庭科", "heart 道徳", "laptop 情報", "brush 習字", "map 地理", "castle 歴史", "sprout 生活科",
  "chart 統計", "gear 技術", "leaf 生物", "bolt 物理", "testtube 化学", "mountain 地学", "scales 公民", "bank 経済", "brain 心理学", "code プログラミング", "telescope 天文", "ruler 製図", "stethoscope 看護", "gavel 法学", "pot 調理実習",
], (name, label) => [`${label}のノート`, "未提出", "提出済み", RINGS + engraved(box(5, 2, 16, 20, 2), name, 13, 12, 1.15)]);
