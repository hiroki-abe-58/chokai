// 制作の現場の用語(音声と字幕、撮影、描画、契約書、文章、生成)。書式は controls.mjs と同じ
import { draw, line, rect } from "../parts.mjs";
import { about, ALERT, CHECK, CLOCK, CROSS, pictured, PLUS, REDO, SWAP, YEN_SEAL } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];
const pair = (name, sealed) => about(name, sealed, 1.4, 0.95);

export const trackWork = {
  "sign-language-video": matter("手話の映像", "なし", "あり", pair("videocam", "hand")),
  "sound-library": matter("効果音の素材集", "未整理", "整理済み", pair("folder", "waveform")),
  "silence-detect": matter("無音の検出", "検出前", "見つかった", pair("waveform", "search")),
  "waveform-cut": matter("音声の切り分け", "一続き", "切り分けた", pair("waveform", "scissors")),
  "waveform-clean": matter("音声の雑音取り", "雑音あり", "きれい", pair("waveform", "broom")),
  "loudness-meter": matter("音量感の測定", "測定前", "基準どおり", pair("waveform", "gauge")),
  "translated-subtitles": matter("字幕の翻訳", "原語", "翻訳済み", pair("subtitle", "globe")),
  "subtitle-timing": matter("字幕の出る時刻", "ずれている", "合わせた", pictured("subtitle", CLOCK)),
  "subtitle-font": matter("字幕の書体", "標準", "変更した", pair("subtitle", "letter")),
  "dubbed-audio": matter("吹き替えの音声", "原語", "吹き替え", pair("mic", "globe")),
  "export-still": matter("一コマを画像で保存", "動画", "静止画", pair("film", "picture")),
  "camera-match-3d": matter("カメラの動きの解析", "解析前", "解析済み", pair("videocam", "cube")),
  "picture-animate": matter("絵に動きを付ける", "静止画", "動く絵", pair("picture", "keyframe")),
  "timeline-cut": matter("時間軸で切る", "一続き", "切った", pair("timeline", "scissors")),
  "timeline-add": matter("時間軸に素材を足す", "そのまま", "追加した", pictured("timeline", PLUS)),
  "timeline-music": matter("時間軸に音楽を敷く", "無音", "音楽あり", pair("timeline", "music")),
  "timeline-zoom": matter("時間軸を拡大する", "全体", "拡大中", pair("timeline", "search")),
};

export const shootingWork = {
  "shutter-time": matter("シャッターの速さ", "遅い", "速い", pair("aperture", "stopwatch")),
  "aperture-adjust": matter("絞りの調整", "自動", "手動", pair("aperture", "sliders")),
  "exposure-meter": matter("明るさの測定", "測定前", "適正", pair("contrast", "gauge")),
  "contrast-adjust": matter("明暗差の調整", "標準", "調整した", pair("contrast", "sliders")),
  "panning-shot": matter("流し撮り", "構える前", "撮影中", pair("camera", "runner")),
  "fill-light": matter("補助の光", "消灯", "点灯", pair("camera", "bulb")),
  "reflector-board": matter("反射板", "しまった", "当てている", pair("sun", "mirror")),
  "backlight-fix": matter("逆光の補正", "暗い", "明るい", pair("sun", "contrast")),
  "face-detect": matter("撮影中の顔検出", "切", "入", pair("camera", "smile")),
  "eye-autofocus": matter("瞳にピントを合わせる", "切", "入", pair("crosshair", "eye")),
  "underwater-shot": matter("水中の撮影", "陸", "水中", pair("camera", "wave")),
  "film-develop": matter("フィルムの現像", "撮影済み", "現像済み", pair("filmroll", "drop")),
  "photo-exhibition": matter("写真展", "開催前", "開催中", pair("picture", "coupon")),
  "shooting-consent": matter("撮影の同意", "確認前", "同意済み", pair("camera", "agreement")),
};

export const drawingWork = {
  "path-join": matter("パスをつなぐ", "離れている", "つながった", pictured("bezier", PLUS)),
  "path-split": matter("パスを切り離す", "一続き", "切り離した", pair("bezier", "scissors")),
  "path-simplify": matter("パスの点を減らす", "点が多い", "整理した", pair("bezier", "broom")),
  "partial-erase": matter("一部だけ消す", "残っている", "消した", pair("eraser", "crosshair")),
  "erase-all": matter("全部消す", "残っている", "白紙", pair("eraser", "trash")),
  "eraser-size": matter("消しゴムの大きさ", "細い", "太い", pair("eraser", "ruler")),
  hatching: matter("斜線で影を付ける", "半分だけ", "斜線入り", rect(3, 3, 18, 18, 2) + line("M4 12l8-8") + draw("M4 20 20 4") + draw("M12 20l8-8")),
  screentone: matter("網点を貼る", "途中まで", "網点入り", rect(3, 3, 18, 18, 2) + line("M8 8h.01M12 8h.01M16 8h.01M8 12h.01") + draw("M12 12h.01M16 12h.01") + draw("M8 16h.01M12 16h.01M16 16h.01")),
  "auto-colorize": matter("自動で色を塗る", "線画", "着色済み", pair("palette", "robot")),
  "watercolor-brush": matter("水彩の筆", "乾いた筆", "水を含んだ筆", pair("brush", "drop")),
  "paint-mixing": matter("絵の具を混ぜる", "混ぜる前", "混ざった", pictured("palette", SWAP)),
  "left-handed": matter("左手で描く", "右利き", "左利き", pair("hand", "pen")),
  "pen-display": matter("画面に描くタブレット", "消えた", "表示中", pair("tabletpc", "pen")),
  "pen-calibration": matter("ペン位置の補正", "ずれている", "合わせた", pair("pentablet", "crosshair")),
  "pick-from-image": matter("写真から色を取る", "選択前", "色を取った", pair("dropper", "picture")),
  "letter-to-path": matter("文字を図形にする", "文字", "図形", pair("letter", "bezier")),
  "letter-measure": matter("文字の寸法", "標準", "指定した", pair("letter", "ruler")),
  "letter-color": matter("文字の配色", "黒", "色付き", pair("letter", "palette")),
};

export const agreementWork = {
  "contract-ledger": matter("契約の台帳", "未登録", "登録済み", pair("bookstack", "agreement")),
  "contract-cancel-notice": matter("解約の通知", "継続中", "通知済み", pictured("agreement", CROSS)),
  "corrective-request": matter("契約違反の是正勧告", "守られている", "勧告済み", pictured("agreement", ALERT)),
  "contract-fee": matter("契約金", "未払い", "支払い済み", pictured("agreement", YEN_SEAL)),
  "contract-renewal": matter("契約書の作り直し", "旧契約", "新契約", pictured("agreement", REDO)),
  "non-compete": matter("競業の禁止", "制限なし", "禁止中", pair("briefcase", "lock")),
  "ip-ownership": matter("知的財産の持ち主", "未定", "決定", pair("bulb", "user")),
  "consultation-clause": matter("協議して決める条項", "協議前", "合意した", pair("agreement", "chat")),
  "signing-date": matter("契約の締結日", "日付なし", "日付あり", pair("agreement", "calendar")),
  "effective-date": matter("効力の発生日", "発効前", "有効", pair("agreement", "flag")),
  "contract-translation": matter("契約書の翻訳", "原文", "翻訳済み", pair("agreement", "globe")),
  "clause-compare": matter("条項の見比べ", "一方だけ", "比較中", pair("agreement", "scales")),
  "contract-by-mail": matter("契約書の送付", "手元", "送付済み", pair("agreement", "mail")),
};

export const wordingWork = {
  readability: matter("文章の読みやすさ", "読みにくい", "読みやすい", pair("letter", "eye")),
  "notation-unify": matter("表記の統一", "ばらばら", "統一した", pictured("letter", SWAP)),
  "typo-check": matter("誤字の確認", "確認前", "誤字なし", pictured("letter", CHECK)),
  "motive-statement": matter("志望の動機", "書く前", "書けた", pair("page", "heart")),
  "step-count": matter("生成の段階数", "少ない", "多い", pair("picture", "stairs")),
  "generation-failed": matter("生成の失敗", "生成中", "失敗", pictured("wand", CROSS)),
  "prompt-share": matter("指示文の共有", "自分だけ", "共有中", pair("quote", "network")),
  "ai-made-label": matter("AI 製の表示", "表示なし", "表示あり", pair("picture", "robot")),
  "training-opt-out": matter("学習への利用を断る", "許可", "拒否", pictured("robot", CROSS)),
};
