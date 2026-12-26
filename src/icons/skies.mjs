// 晴れや月と雲が重なる空模様。オンで本降りになる。書式は controls.mjs と同じ
import { dot, draw, filled, line, show } from "../parts.mjs";

const CLOUD = filled("M10 15.5a3.6 3.6 0 0 1-.4-7.2 5 5 0 0 1 9.6.8 3.2 3.2 0 0 1-.4 6.4Z", "14 12");
const SUN = line("M4 9.2a3.7 3.7 0 0 1 5.8-4.5M6.8 1.2v.01M2.6 2.8v.01M1.2 7v.01");
const MOON = line("M4.2 11.4A5.6 5.6 0 0 1 7 2a4 4 0 0 0 3 2.8");
const sky = (label, on, back, fall) => [label, "やんでいる", on, back + CLOUD + fall];
const RAIN = line("M9 19v.5M14 19v.5M19 19v.5") + draw("M9 19v3.5") + draw("M14 19v3.5") + draw("M19 19v3.5");
const SNOW = dot(9, 20, 1.3) + dot(19, 20, 1.3) + show(dot(14, 19.2, 1.3), dot(11.5, 22.6, 1.2), dot(16.5, 22.6, 1.2));
const BOLT = line("M15 18l-2.5 3h3.5L13.5 24") + draw("M8.5 18.5v3.5") + draw("M20 18.5v3.5");

export const skies = {
  "sun-rain": sky("晴れ時々雨", "雨", SUN, RAIN),
  "sun-snow": sky("晴れ時々雪", "雪", SUN, SNOW),
  "sun-thunder": sky("晴れ時々雷", "雷雨", SUN, BOLT),
  "moon-rain": sky("夜の雨", "雨", MOON, RAIN),
  "moon-snow": sky("夜の雪", "雪", MOON, SNOW),
  "moon-thunder": sky("夜の雷", "雷雨", MOON, BOLT),
};
