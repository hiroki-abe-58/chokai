// 人づきあい、子育て、家事、音楽、試合、ゲーム、職場、観察の用語のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { about, ALERT, CHECK, CLOCK, CROSS, pictured, REDO, SWAP } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const bondTerms = {
  "best-friends": matter("親友", "知り合い", "親友", pair("couple", "star")),
  breakup: matter("別れ", "一緒", "別れた", pictured("couple", CROSS)),
  quarrel: matter("けんか", "仲よし", "けんか中", pair("couple", "bolt")),
  "make-up": matter("仲直り", "けんか中", "仲直りした", pair("couple", "flower")),
  "family-meeting": matter("家族での話し合い", "集まる前", "話し合い中", pair("family", "chat")),
  "first-meeting": matter("初対面", "会う前", "あいさつ済み", pair("couple", "hand")),
  "long-distance": matter("遠距離のつきあい", "近い", "離れている", pair("couple", "plane")),
  encouragement: matter("励まし", "落ち込み", "元気が出た", pair("chat", "sun")),
  "secret-talk": matter("内緒話", "公開", "内緒", pair("chat", "lock")),
  "family-trip": matter("家族旅行", "計画中", "旅行中", pair("family", "suitcase")),
};

export const infantTerms = {
  "baby-first-steps": matter("初めの一歩", "はいはい", "歩いた", pair("baby", "foot")),
  "daycare-booking": matter("一時保育", "予約前", "預けている", pair("baby", "clock")),
  "after-school-care": matter("学童保育", "下校前", "預かり中", pair("school", "house")),
  "nursery-recital": matter("お遊戯会", "練習中", "本番", pair("baby", "music")),
  "story-time": matter("絵本の読み聞かせ", "読む前", "読んでいる", pair("book", "baby")),
  "child-helping": matter("子どものお手伝い", "頼む前", "手伝い中", pair("broom", "smile")),
  "stroller-parking": matter("ベビーカー置き場", "空き", "利用中", pair("stroller", "parking")),
  "baby-weight": matter("赤ちゃんの体重", "計測前", "記録済み", pair("baby", "gauge")),
  "baby-bath-time": matter("沐浴の時間", "入浴前", "入浴中", pair("baby", "bath")),
};

export const choreTerms = {
  "mold-removal": matter("カビ取り", "カビあり", "落とした", pair("bath", "spray")),
  "laundry-drying": matter("洗濯物を外に干す", "ぬれている", "乾いた", pair("hanger", "sun")),
  "bulb-replacement": matter("照明の球の交換", "切れた", "交換済み", pictured("bulb", REDO)),
  "aircon-cleaning": matter("空調のフィルター掃除", "汚れあり", "掃除済み", pair("aircon", "broom")),
  "snow-shoveling": matter("雪かき", "積もった", "どかした", pair("shovel", "snow")),
  "yard-work": matter("庭の手入れ", "伸び放題", "手入れ済み", pair("shovel", "flower")),
  "junk-pickup": matter("不用品の回収", "依頼前", "回収済み", pair("sofa", "truck")),
  hospitality: matter("おもてなし", "準備中", "おもてなし中", pair("teapot", "heart")),
  "fridge-cleanup": matter("冷蔵庫の整理", "いっぱい", "整理済み", pair("fridge", "broom")),
};

export const musicWork = {
  "song-arrangement": matter("編曲", "原曲", "編曲済み", pair("music", "sliders")),
  "music-recital": matter("音楽の発表会", "練習中", "本番", pair("piano", "flower")),
  "singing-with-guitar": matter("弾き語り", "演奏のみ", "歌あり", pair("guitar", "mic")),
  "audio-mastering": matter("音の最終仕上げ", "調整前", "仕上げ済み", pair("vinyl", "sliders")),
  "perfect-pitch": matter("絶対音感", "普通", "聴き分ける", pair("music", "brain")),
  "piano-lesson": matter("ピアノの稽古", "休み", "稽古中", pair("piano", "user")),
  "song-request": matter("曲の希望", "受付中", "受け付けた", pair("music", "chat")),
};

export const matchTerms = {
  "warm-up": matter("準備運動", "体が冷えている", "温まった", pair("runner", "flame")),
  "endurance-run": matter("持久走", "走り出し", "走り続ける", pair("runner", "heartbeat")),
  "match-schedule": matter("試合の予定", "未定", "決定", pair("soccer", "calendar")),
  "watching-match": matter("試合の観戦", "試合前", "観戦中", pair("soccer", "eye")),
  "training-camp": matter("合宿", "出発前", "合宿中", pair("dumbbell", "bed")),
  "doping-test": matter("薬物の検査", "検査前", "陰性", pair("medal", "testtube")),
  "tournament-entry": matter("大会の申し込み", "申込前", "申込済み", pair("trophy", "pen")),
};

export const gamingTerms = {
  "single-player": matter("一人用の遊び", "多人数", "一人用", pair("game", "user")),
  "two-player": matter("二人用の遊び", "一人用", "二人用", pair("game", "couple")),
  "boss-battle": matter("ボスとの戦い", "遭遇前", "戦闘中", pair("sword", "skull")),
  "strategy-guide": matter("攻略の手引き", "未読", "既読", pair("book", "game")),
  "spoiler-warning": matter("ネタバレ注意", "読んでいない", "ネタバレあり", pictured("film", ALERT)),
  "game-controls": matter("操作の設定", "標準", "変更済み", pair("joystick", "sliders")),
  "game-maintenance": matter("遊べない保守の時間", "遊べる", "保守中", pair("game", "wrench")),
  "play-time-limit": matter("遊ぶ時間の制限", "制限なし", "制限中", pictured("game", CLOCK)),
};

export const deskDuties = {
  "phone-duty": matter("電話当番", "非番", "当番中", pair("handset", "user")),
  "visitor-reception": matter("来客の対応", "来客なし", "対応中", pair("office", "hand")),
  "supply-order": matter("備品の発注", "在庫あり", "発注済み", pair("stapler", "cart")),
  "owner-change": matter("担当の変更", "前任", "後任", pictured("user", SWAP)),
  "complaint-handling": matter("苦情への対応", "受付", "解決済み", pictured("handset", CHECK)),
  "desk-tidying": matter("机まわりの整頓", "散らかった", "片づいた", pair("desk", "broom")),
  "weekly-digest": matter("週ごとの報告", "未提出", "提出済み", pair("calendar", "page")),
};

export const observationTerms = {
  "specimen-viewing": matter("顕微鏡での観察", "観察前", "観察中", pair("microscope", "eye")),
  "observation-diary": matter("観察日記", "未記入", "記入済み", pair("notebook", "sprout")),
  "chemical-reaction": matter("化学反応", "混ぜる前", "反応中", pair("flask", "bolt")),
  "hygrometer-reading": matter("湿度の計測", "乾燥", "多湿", pair("gauge", "drop")),
  "paper-submission": matter("論文の投稿", "執筆中", "投稿済み", pair("page", "paperplane")),
  "academic-talk": matter("学会での発表", "準備中", "発表中", pair("microscope", "mic")),
  "fossil-dig": matter("化石の発掘", "掘る前", "見つけた", pair("shovel", "bone")),
};
