// 音と映像。書式は controls.mjs と同じ
import {
  area, block, circle, disc, dot, draw, erase, filled, filledCircle, hide, inverted, knockout, line, move, rect, show, slashed,
} from "../parts.mjs";
import { HANDSET } from "../shapes.mjs";

export const media = {
  play: ["再生", "再生", "一時停止",
    line("M7 4.5v15") +
    '<path class="ck-tip ck-tone" fill="currentColor" fill-opacity="0" d="M7 4.5 19 12 7 19.5" pathLength="1"/>' +
    '<path class="ck-bar" d="M17 4.5v15" pathLength="1" opacity="0"/>'],
  record: ["録画", "録画", "停止", circle(12, 12, 9) + hide(dot(12, 12, 4.5)) + show(block(8.25, 8.25, 7.5, 7.5, 1.5))],
  repeat: ["1曲リピート", "リピート", "1曲リピート",
    line("M5 11V9a3 3 0 0 1 3-3h11M16 3l3 3-3 3M19 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3") + draw("M11 10.7l1.5-1v4.8")],
  volume: ["消音", "音あり", "消音",
    area("M11 5 6.5 9h-3v6h3L11 19Z") + erase("M14.5 9a4.2 4.2 0 0 1 0 6") + erase("M17.3 6.2a8.2 8.2 0 0 1 0 11.6") +
    draw("M15.5 9.5l5 5") + draw("M20.5 9.5l-5 5")],
  mic: ["マイクをミュート", "マイク", "マイクオフ",
    slashed(rect(9, 3, 6, 11.5, 3), line("M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"))],
  video: ["カメラをオフ", "カメラ", "カメラオフ",
    slashed(rect(2.5, 6, 13, 12, 2.5), area("M15.5 10.5 21.5 7v10l-6-3.5"))],
  "screen-share": ["画面共有", "共有する", "共有を停止",
    rect(3, 4, 18, 12.5, 2.5) + line("M8.5 20.5h7") + hide(line("M12 13V7.5M9.5 10 12 7.5l2.5 2.5")) +
    draw("M9.7 7.9l4.6 4.6") + draw("M14.3 7.9l-4.6 4.6")],
  phone: ["通話", "発信", "終話", move({ r: 135, y: 3 }, area(HANDSET))],

  // 再生を操作する
  "play-circle": ["動画を見る", "未視聴", "視聴済み", knockout(disc(12, 12, 9), "M10 7.8l6.3 4.2-6.3 4.2Z")],
  "skip-next": ["曲送り", "次の曲", "前の曲", move({ r: 180 }, area("M5.5 5 16 12 5.5 19Z"), line("M19 5v14"))],
  "fast-forward": ["早送り・巻き戻し", "早送り", "巻き戻し", move({ r: 180 }, area("M3.5 6l8 6-8 6Z"), area("M12.5 6l8 6-8 6Z"))],
  "skip-10": ["10秒移動", "10秒戻す", "10秒送る",
    hide(line("M12 4.5A8.5 8.5 0 1 1 3.5 13M14.5 2 12 4.5 14.5 7")) + show(line("M12 4.5A8.5 8.5 0 1 0 20.5 13M9.5 2 12 4.5 9.5 7")) +
    line("M8 11.2 9.6 10v6") + rect(12.6, 10, 3.6, 6, 1.8)],
  shuffle: ["シャッフル再生", "オフ", "オン",
    line("M3 7h3.5l9 10h2M3 17h3.5l2.7-3M12.8 10l2.7-3h2") + filled("M17.5 4l4 3-4 3Z", "19 7") + filled("M17.5 14l4 3-4 3Z", "19 17") + show(dot(11, 19, 2))],
  playlist: ["プレイリスト", "未追加", "追加済み", line("M3.5 6h13M3.5 11h8M3.5 16h6M17.7 18V9l3.8 1.5") + filledCircle(15, 18, 2.7)],
  eject: ["取り出し", "挿入中", "取り出し済み", filled("M12 4l8 10H4Z", "12 10") + line("M4 19h16")],

  // 聴く・観る
  vinyl: ["レコード", "停止中", "再生中", inverted(disc(12, 12, 9), "M7 12a5 5 0 0 1 5-5M17 12a5 5 0 0 1-5 5M12 12h.01")],
  "fm-radio": ["ラジオ", "停止中", "放送中", rect(2.5, 9, 19, 12, 2.5) + line("M6 9l11-6M14.5 13H18M14.5 17H18") + filledCircle(8.5, 15, 3)],
  "video-quality": ["画質", "標準画質", "高画質",
    rect(2.5, 4.5, 19, 15, 2.5) + line("M14 8.5v7h.5a3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3Z") +
    hide(line("M10.5 8.5H8.3a1.7 1.7 0 0 0 0 3.5h.5a1.7 1.7 0 0 1 0 3.5H6.5")) + show(line("M6.5 8.5v7M10.5 8.5v7M6.5 12h4"))],
};
