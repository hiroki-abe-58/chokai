// ロゴと favicon。右端が開いたトグルスイッチが c に見え、つまみが開口部に収まる
const INK = "#17122b";
const FIELD = "#c9b8ff";
const HOT = "#c92f08";

const TRACK = "M14 5h-4a7 7 0 0 0 0 14h4";
const knob = (color) => `<circle cx="16.5" cy="12" r="3.6" fill="${color}" stroke="none"/>`;
const strokes = (color) => `fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`;
const mark = (color, accent) => `<path d="${TRACK}"/>${knob(accent)}`;

// c はマークが兼ねるので、残りの hokai だけを同じ太さの線で描く
const WORD =
  "M27 -3v22M27 11a6 6 0 0 1 12 0v8" + // h
  "M52 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" + // o
  "M65.5 -3v22M75.5 5l-10 8.5M69.3 10.3l6.7 8.7" + // k
  "M88 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM95 5v14" + // a
  "M102 5v14"; // i

const wordmark = (color, accent) =>
  `<g ${strokes(color)}>${mark(color, accent)}<path d="${WORD}"/></g><circle cx="102" cy="-1.5" r="2.2" fill="${accent}"/>`;

const svg = (viewBox, body, attr = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${attr}>${body}</svg>`;

const LOGO_BOX = "0 -6 106 28";
const TITLE = ' role="img" aria-label="chokai"';

export const BRAND = {
  "mark.svg": svg("0 0 24 24", `<g ${strokes(INK)}>${mark(INK, HOT)}</g>`, TITLE),
  "logo.svg": svg(LOGO_BOX, wordmark(INK, HOT), TITLE),
  "logo-dark.svg": svg(LOGO_BOX, wordmark("#efe9ff", "#ff8a66"), TITLE),
  "favicon.svg": svg("0 0 32 32", `<rect width="32" height="32" rx="7" fill="${FIELD}"/><g transform="translate(4.5 4)" ${strokes(INK)}>${mark(INK, HOT)}</g>`),
};

/** ページの配色に追従するロゴ */
export const inlineLogo = svg(LOGO_BOX, wordmark("currentColor", "var(--hot)"), ' aria-hidden="true"');
