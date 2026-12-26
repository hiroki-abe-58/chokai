// 「物+状態」の組の追加分(評価・押印・組織・識別子・公開・現場の仕事)。印と言葉は combos.mjs のものを使う
import { circle, line } from "../parts.mjs";
import { cornered } from "./combos.mjs";

const STAR = line("M9.5 17.5 5.5 20l1.2-6.8L2 8.5l6.7-1L12 1.5l3.3 6 6.7 1-1 1");
const EMOJI = line("M22 10A10 10 0 1 0 10 22M8.5 9v.01M15 9v.01M8 14c.5 1 1 1.5 2 2");
const EYE = line("M10 18.5C5 18 2 12 2 12s4-7 10-7 10 6 10 6") + circle(11.5, 10.5, 2);

const STAMP = line("M9 21H3M9 17H3v-3a2 2 0 0 1 2-2h4c0-3-1.5-3-1.5-6a4.5 4.5 0 0 1 9 0c0 1-.4 2-.8 3");
const ORG = line("M8 2h8v5H8ZM12 7v3M5 14v-3h14v-1M2 14h6v6H2Z");

const BARCODE = line("M3 4v16M7 4v13M11 4v6M15 4v5M20 4v5M7 20h2");
const QR = line("M3 3h7v7H3ZM14 3h7v6M3 14h7v7H3ZM14 3v7M6.5 6.5v.01M6.5 17.5v.01");
const FINGERPRINT = line("M4 16V11a8 8 0 0 1 16-1M8 20v-9a4 4 0 0 1 8-1M12 11v-.01M3 6l1-1");

const ROUTER = line("M9 20H3v-7h17M6 16.5v.01M7 13V9M17 13V9M9 5a4.5 4.5 0 0 1 6 0M6 2a9 9 0 0 1 12 0");
const ROUTE = circle(5, 19, 2.5) + circle(19, 5, 2.5) + line("M16 5H8a3.5 3.5 0 0 0 0 7h2");
const ROCKET = line("M7 14C7 8 12 2 21 2c0 3-.6 5.5-1.7 7.6M7 14l3 3M8 10H4l-2 4 5 .5M4 17c-1 1-1.5 3-1.5 4.5C4 21.5 6 21 7 20") + circle(14.5, 8, 1.8);
const WAVEFORM = line("M2 10v4M6 6v12M10 2v14M14 6v4M18 4v5M22 7v2");

const SYRINGE = line("M17 2l5 5M19.5 4.5 16 8M12 5l7 7M9 18H6v-5l7.5-7.5M6 18l-4 4M9 10l2 2");
const FLASK = line("M9 2h7M10 2v6L4 18a2 2 0 0 0 2 3h3M15 2v6M7 14h3");
const WRENCH = line("M10 14l-4 4.5A2.5 2.5 0 0 1 2.5 15L10 9a6 6 0 0 1 8-7l-3.5 3.5.5 3 3 .5 3.5-3.5A6 6 0 0 1 21 9");

const CURSOR = line("M9 17 3 3l17 6-6 2.4");
export const cursorDoublets = cornered("cursor", "ポインター", CURSOR, ["ai", "plus", "minus", "check", "x", "lock", "edit", "clock", "question", "search", "user", "linked"]);

export const ratingDoublets = {
  ...cornered("star", "評価の星", STAR, ["plus", "minus", "check", "x", "search", "lock", "user"]),
  ...cornered("emoji", "絵文字", EMOJI, ["plus", "minus", "check", "x", "search", "heart", "star", "clock", "ai"]),
};
export const visibilityDoublets = cornered("eye", "閲覧範囲", EYE, ["plus", "minus", "check", "x", "alert", "search", "lock", "clock", "user", "cog", "question"]);
export const sealDoublets = cornered("stamp", "押印", STAMP, ["plus", "check", "x", "alert", "clock", "user", "return", "forward", "question"]);
export const orgDoublets = cornered("org-chart", "組織図", ORG, ["ai", "plus", "minus", "check", "x", "alert", "search", "lock", "edit", "clock", "user", "down", "view"]);
export const codeDoublets = {
  ...cornered("barcode", "バーコード", BARCODE, ["plus", "check", "x", "alert", "search", "edit", "down"]),
  ...cornered("qr-code", "二次元コード", QR, ["view", "user", "star", "cog","plus", "check", "x", "alert", "search", "lock", "clock", "down", "yen", "linked"]),
};
export const identityDoublets = cornered("fingerprint", "指紋の登録", FINGERPRINT, ["plus", "minus", "check", "x", "alert", "search", "lock"]);
export const routerDoublets = cornered("router", "ルーター", ROUTER, ["plus", "check", "x", "alert", "search", "lock", "cog", "sync"]);
export const releaseDoublets = cornered("rocket", "リリース", ROCKET, ["plus", "check", "x", "alert", "clock", "lock", "pause", "return", "user"]);
export const routeDoublets = cornered("route", "経路", ROUTE, ["ai", "user", "lock", "view", "heart","plus", "minus", "check", "x", "alert", "search", "edit", "clock", "star", "yen"]);
export const waveDoublets = cornered("waveform", "音声波形", WAVEFORM, ["ai", "plus", "check", "x", "alert", "search", "lock", "down", "play"]);
export const careDoublets = cornered("syringe", "予防接種", SYRINGE, ["plus", "check", "x", "alert", "clock", "question", "bell", "yen"]);
export const labDoublets = cornered("flask", "実験", FLASK, ["ai", "plus", "check", "x", "alert", "search", "clock", "star", "play"]);
export const repairDoublets = cornered("wrench", "修理", WRENCH, ["plus", "check", "x", "alert", "search", "clock", "user", "yen", "question", "bell"]);
